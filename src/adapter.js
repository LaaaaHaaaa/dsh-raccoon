/**
 * 商汤小浣熊 LLM 适配器：直连官方 `POST /api/web/llm/v2/chat/completions`（SSE）。
 *
 * 账号选择、令牌刷新、设备画像都由账号池负责；这里只关心「一次对话」：
 * 取账号 → 组请求 → 发流 → 投影回 DSH 的 StreamChunk。
 *
 * 重试纪律：只在首帧之前失败时重试（未产出任何块，重试不会重复内容）；
 * 流一旦开始，失败就作为终态 error 上抛。令牌失效会强制刷新一次账号再试。
 */

import { LlmError, LlmAdapter } from '@deepseek-ai/dsh-llm';
import { PROVIDER_ID, PROVIDER_LABEL } from './config.js';
import { ENDPOINTS, agentHeaders, formatSessionId, newTurnId } from './upstream.js';
import { UPSTREAM_CODE, UpstreamError, requestSignal, sseEvents } from './http.js';
import { ChunkProjector, buildChatBody, collectSystemText } from './translate.js';

const SLEEP_TOLERANCE_MS = 25;

function delay(ms, signal) {
  return new Promise((resolve) => {
    // 故意不 unref：退避等待必须把当前流式调用保持住。
    const timer = setTimeout(resolve, Math.max(0, ms));
    if (signal) {
      if (signal.aborted) {
        clearTimeout(timer);
        resolve();
        return;
      }
      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
    }
  });
}

/** UpstreamError → LlmError（保留码 / 状态 / 重试提示）。 */
export function toLlmError(error, fallbackCode = 'TRANSPORT') {
  if (error instanceof LlmError) return error;
  if (error instanceof UpstreamError) {
    return new LlmError(error.message, error.code, {
      ...(error.status > 0 ? { status: error.status } : {}),
      ...(error.retryAfterMs === undefined ? {} : { providerRetryAfterMs: error.retryAfterMs }),
      ...(error.requestId === undefined ? {} : { requestId: error.requestId }),
      cause: error.cause ?? error,
    });
  }
  return new LlmError(error instanceof Error ? error.message : String(error), fallbackCode, { cause: error });
}

const AUTH_CODES = new Set([UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED, UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID, UPSTREAM_CODE.AUTH]);

export class RaccoonAdapter extends LlmAdapter {
  constructor({ upstream, catalog, pool, getConfig, logger, getAttachments, pacing = { last: 0 } }) {
    super();
    this.upstream = upstream;
    this.catalog = catalog;
    this.pool = pool;
    this.getConfig = getConfig;
    this.logger = logger;
    this.getAttachments = getAttachments;
    this.pacing = pacing;
  }

  providerInfo(provider) {
    return { id: provider ?? PROVIDER_ID, name: PROVIDER_LABEL };
  }

  async listModels(_provider) {
    const cfg = this.getConfig();
    if (!cfg.enabled) return [];
    const blocked = new Set(cfg.catalog?.disabledModels ?? []);
    const entries = (await this.catalog.list().catch(() => [])).filter((entry) => !blocked.has(entry.id));
    return entries.map((entry) => this.catalog.toModelInfo(entry));
  }

  async resolveModel(_provider, model, signal) {
    const cfg = this.getConfig();
    const entry = await this.catalog.resolve(model, { signal });
    if (entry === null) {
      throw new LlmError(`小浣熊目录里没有模型「${model}」——先在 设置 → 商汤小浣熊 登录并刷新模型目录`, 'UNKNOWN_MODEL');
    }
    return this.catalog.toResolvedModel(entry, cfg);
  }

  imageRequestTarget(_provider, _model, image) {
    const cfg = this.getConfig();
    const perImage = Math.min(cfg.images.maxPerImageBytes, image.bytes ?? cfg.images.maxPerImageBytes);
    return { width: image.width, height: image.height, maxImageBytes: perImage, imageTargetBytes: perImage };
  }

  async prepareCall(provider, model, signal) {
    const resolved = await this.resolveModel(provider, model, signal);
    // 选择器列表（resolveModel）保持干净；此处仅为运行时校验额外接纳旧会话遗留的 DSH 档位名，
    // 实际发送给上游时 buildChatBody 会统一映射为该模型真实的 level_1…level_5 / off。
    if (resolved.reasoning && Array.isArray(resolved.reasoning.efforts)) {
      const existing = new Set(resolved.reasoning.efforts.map((e) => e.id));
      const extra = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh']
        .filter((id) => !existing.has(id))
        .map((id) => ({ id, name: id }));
      resolved.reasoning = { ...resolved.reasoning, efforts: [...resolved.reasoning.efforts, ...extra] };
    }
    return { model: resolved, stream: (options) => this.#dispatch(options) };
  }

  stream(options) {
    return this.#dispatch(options);
  }

  /** 读取图片附件为 data URL。 */
  async #collectImages(messages, entry, cfg, signal) {
    const urls = new Map();
    if (cfg.images.mode === 'off') return urls;
    if (cfg.images.mode !== 'on' && !entry.supportsImages) return urls;
    const attachments = this.getAttachments?.();
    if (attachments === undefined) return urls;
    const refs = [];
    for (const message of messages) {
      for (const block of message?.content ?? []) {
        if (block?.type === 'image' && block.attachment?.attachmentId && block.offloaded !== true) refs.push(block.attachment);
      }
    }
    if (refs.length === 0 || cfg.images.maxImages === 0) return urls;
    let total = 0;
    for (const ref of refs.slice(Math.max(0, refs.length - cfg.images.maxImages))) {
      const target = this.imageRequestTarget(PROVIDER_ID, entry.id, ref);
      const version = await attachments.readImageRequest(ref, target, signal);
      const bytes = version?.data instanceof Uint8Array ? version.data : new Uint8Array(version?.data ?? []);
      if (total + bytes.byteLength > cfg.images.maxTotalBytes) continue;
      total += bytes.byteLength;
      const base64 = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
      urls.set(ref.attachmentId, `data:${version.mediaType ?? 'image/png'};base64,${base64}`);
    }
    return urls;
  }

  /** 真正派发（含节流、首帧前重试、401 换令牌重试）。 */
  async *#dispatch(options) {
    const cfg = this.getConfig();
    if (!cfg.enabled) throw new LlmError('dsh-raccoon 已被停用（设置 → 商汤小浣熊 → 启用）', 'INVALID_CONFIG');

    const entry = await this.catalog.resolve(options.model, { signal: options.signal });
    if (entry === null) throw new LlmError(`小浣熊目录里没有模型「${options.model}」`, 'UNKNOWN_MODEL');

    const imageUrls = await this.#collectImages(options.messages ?? [], entry, cfg, options.signal);
    const body = buildChatBody({
      model: entry.id,
      options,
      cfg,
      entry,
      imageUrls,
      systemText: collectSystemText(options),
    });

    // 换号场景下尝试次数至少要够把池里可用账号轮完一遍（上限 20），不能只按单号 maxAttempts 截断
    const poolSize = (this.pool.list?.() || []).filter((a) => !a.disabled).length || 1;
    const attempts = Math.min(20, Math.max(1, cfg.retry.maxAttempts + 1, poolSize + 1));
    const triedAccounts = [];
    let lastError = null;
    let refreshedOnce = false;

    for (let attempt = 1; attempt <= attempts; attempt += 1) {
      if (options.signal?.aborted === true) {
        yield { type: 'finish', reason: { kind: 'aborted', failure: { code: 'ABORTED', message: '请求已取消' } } };
        return;
      }
      if (cfg.pacing.enabled && cfg.pacing.minIntervalMs > 0) {
        const waitMs = this.pacing.last + cfg.pacing.minIntervalMs - Date.now();
        if (waitMs > SLEEP_TOLERANCE_MS) await delay(waitMs, options.signal);
      }
      this.pacing.last = Date.now();

      let account;
      try {
        account = await this.pool.acquire({ exclude: triedAccounts });
      } catch (error) {
        // 如果已经因为换号排除了部分账号导致无号可挑，抛出最后一次真实失败原因（如积分不足/权限被拒），而不是误报「未登录」
        if (lastError) throw toLlmError(lastError, 'TRANSPORT');
        throw toLlmError(error, 'ACCOUNT_SIGN_IN_REQUIRED');
      }

      const device = account.device;
      const gate = requestSignal(options.signal, cfg.timeouts.totalMs);
      const projector = new ChunkProjector();
      let emitted = false;
      const startedAt = Date.now();
      try {
        const response = await this.upstream.openStream(ENDPOINTS.chatCompletions, {
          body,
          headers: agentHeaders(device, {
            token: account.accessToken,
            orgCode: account.orgCode,
            sessionId: formatSessionId(options.sessionId ?? ''),
            turnId: newTurnId(),
          }),
          signal: gate.signal,
          secrets: [account.accessToken, account.refreshToken],
        });
        for await (const event of sseEvents(response, {
          idleMs: cfg.timeouts.idleMs,
          totalMs: cfg.timeouts.totalMs,
          signal: gate.signal,
        })) {
          for (const out of projector.push(event)) {
            emitted = true;
            yield out;
          }
        }
        const abortedDuringStream = options.signal?.aborted === true;
        for (const out of projector.finalize(abortedDuringStream
          ? { aborted: true, failure: { code: 'ABORTED', message: '请求已取消' } }
          : {})) {
          emitted = true;
          yield out;
        }
        if (cfg.debug.logRequests) {
          const usage = projector.usage;
          this.logger?.info?.(`dsh-raccoon: ${entry.id} ${Date.now() - startedAt}ms account=${account.name} in=${usage?.inputTokens ?? '?'} out=${usage?.outputTokens ?? '?'}`);
        }
        void this.pool.markHealthy?.(account.id).catch(() => undefined);
        void this.pool.markUsed(account.id, this.pool.effective?.().reason ?? '').catch(() => undefined);
        return;
      } catch (error) {
        const aborted = options.signal?.aborted === true;
        if (aborted) {
          yield* projector.finalize({ aborted: true, failure: { code: 'ABORTED', message: '请求已取消' } });
          return;
        }
        const code = error instanceof UpstreamError ? error.code : 'TRANSPORT';
        if (cfg.debug.logStreamErrors) {
          this.logger?.warn?.(`dsh-raccoon: ${entry.id} 失败（第 ${attempt}/${attempts} 次，${emitted ? '流中' : '首帧前'}，${code}）：${error?.message ?? error}`);
        }
        // 令牌失效：强制刷新一次再重试（不算「流中」，前提是还没产出内容）。
        if (!emitted && AUTH_CODES.has(code) && !refreshedOnce && cfg.accounts.autoKeepAlive !== false) {
          refreshedOnce = true;
          // 刷新后重新用同一个号（它刚失败但令牌已换新），所以不把它加入排除列表。
          triedAccounts.length = 0;
          try {
            await this.pool.refresh(account.id, { force: true });
            if (attempt < attempts) continue;
          } catch (refreshError) {
            this.logger?.warn?.(`dsh-raccoon: 强制刷新令牌失败：${refreshError?.message ?? refreshError}`);
            void this.pool.markUnavailable?.(account.id, { outcome: 'rejected', message: '凭据被拒且刷新令牌失败' }).catch(() => undefined);
          }
        }
        // 限流：给这个账号设冷却，避免下一轮又挑到它。
        if (code === UPSTREAM_CODE.RATE_LIMIT) {
          const coolMs = error instanceof UpstreamError && error.retryAfterMs !== undefined
            ? error.retryAfterMs
            : 5 * 60_000;
          void this.pool.setCooldown?.(account.id, coolMs, '上游限流，冷却中').catch(() => undefined);
        }
        // 只有「账号本身有问题」（鉴权 / 配额）才换下一个号；传输 / 服务端错误沿用同一个号重试。
        if ((AUTH_CODES.has(code) || code === UPSTREAM_CODE.QUOTA) && !triedAccounts.includes(account.id)) {
          triedAccounts.push(account.id);
        }
        if (code === UPSTREAM_CODE.RATE_LIMIT && !triedAccounts.includes(account.id)) {
          triedAccounts.push(account.id);
        }
        // 记录一次换号（下一次循环会取别的号），给诊断页看。
        // 模型权限被拒（200114）：当前账号设备/模型权限异常，排除该号换下一个健康账号再试。
        if (code === UPSTREAM_CODE.MODEL_FORBIDDEN && !emitted && !triedAccounts.includes(account.id)) {
          triedAccounts.push(account.id);
          if (attempt < attempts && this.pool.select?.({ exclude: triedAccounts })) {
            continue;
          }
          // 所有号都试过仍被拒：直接给出清晰的小浣熊模型权限错误，不冒充登录 DeepSeek 失效。
          const total = this.pool.list?.().filter((a) => !a.disabled).length ?? 0;
          throw toLlmError(new UpstreamError(
            `小浣熊模型「${entry.id}」拒绝了全部 ${total || triedAccounts.length} 个可用账号的访问（${error?.message || '403 无权访问模型服务'}）`,
            { code: UPSTREAM_CODE.MODEL_FORBIDDEN, status: 403, retriable: false },
          ));
        }
        if (triedAccounts.includes(account.id) && attempt < attempts) {
          const nextPick = this.pool.select?.({ exclude: triedAccounts });
          if (nextPick !== undefined) {
            this.pool.recordFailover?.({ fromId: account.id, toId: nextPick.id, reason: `${code}：${error?.message ?? ''}` });
          }
        }
        const retriable = error instanceof UpstreamError ? error.retriable : true;
        // 换号重试与「同号重试」分离：
        // 已把坏号放进 triedAccounts 且池里还有别的可换账号时，即便 retriable=false（如积分不足 1000007）
        // 也必须进入下一轮循环换号，绝不能直接 throw。
        const canSwitchToAnother = triedAccounts.includes(account.id)
          && !emitted
          && attempt < attempts
          && this.pool.select?.({ exclude: triedAccounts }) !== undefined;
        if (canSwitchToAnother) {
          lastError = error;
          await delay(Math.min(600, 150 * attempt), options.signal);
          continue;
        }
        if (emitted || !retriable || attempt >= attempts) {
          if (emitted) {
            yield* projector.finalize({ failure: { code, message: error?.message ?? String(error) } });
            return;
          }
          if (AUTH_CODES.has(code)) {
            void this.pool.markUnavailable?.(account.id, { outcome: 'rejected', message: error?.message ?? '凭据被拒' }).catch(() => undefined);
          } else if (code === UPSTREAM_CODE.TRANSPORT || code === UPSTREAM_CODE.TIMEOUT || code === UPSTREAM_CODE.SERVER) {
            void this.pool.markUnavailable?.(account.id, { outcome: 'failed', message: error?.message ?? '连通性失败' }).catch(() => undefined);
          }
          void this.pool.markError(account.id, error?.message ?? String(error)).catch(() => undefined);
          throw toLlmError(error, 'TRANSPORT');
        }
        lastError = error;
        const backoffBase = error instanceof UpstreamError && error.retryAfterMs !== undefined
          ? error.retryAfterMs
          : cfg.retry.baseMs * 2 ** (attempt - 1);
        await delay(Math.min(cfg.retry.maxMs, backoffBase), options.signal);
      } finally {
        gate.release();
      }
    }

    throw toLlmError(lastError ?? new Error('未知失败'), 'TRANSPORT');
  }
}
