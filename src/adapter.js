/**
 * 商汤小浣熊 LLM 适配器：把 DSH 的 GenerateOptions 打到
 * workbuddy2api 的 POST /v1/chat/completions（SSE），再投影回 StreamChunk。
 *
 * 重试纪律：只在「首帧之前」失败时重试（未产出任何块，重试不会重复内容）；
 * 流一旦开始，失败就作为终态 error 上抛，交给 harness 的会话级策略。
 */

import { LlmError, LlmAdapter, attributionHeaders } from '@deepseek-ai/dsh-llm';
import { PROVIDER_ID, PROVIDER_LABEL } from './config.js';
import { GatewayError, requestSignal, sseChunks } from './gateway.js';
import { ChunkProjector, buildChatBody, collectSystemText } from './translate.js';

const SLEEP_TOLERANCE_MS = 25;

function delay(ms, signal) {
  return new Promise((resolve) => {
    // 这里故意不 unref：退避等待必须把当前流式调用保持住，否则调用方会提前拿到未完成的结果。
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

/** GatewayError → LlmError（保留码 / 状态 / 重试提示）。 */
export function toLlmError(error, fallbackCode = 'TRANSPORT') {
  if (error instanceof LlmError) return error;
  if (error instanceof GatewayError) {
    return new LlmError(error.message, error.code, {
      ...(error.status > 0 ? { status: error.status } : {}),
      ...(error.retryAfterMs === undefined ? {} : { providerRetryAfterMs: error.retryAfterMs }),
      ...(error.requestId === undefined ? {} : { requestId: error.requestId }),
      cause: error.cause ?? error,
    });
  }
  return new LlmError(error instanceof Error ? error.message : String(error), fallbackCode, { cause: error });
}

export class RaccoonAdapter extends LlmAdapter {
  constructor({ gateway, catalog, getConfig, logger, getAttachments, pacing = { last: 0 } }) {
    super();
    this.gateway = gateway;
    this.catalog = catalog;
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
    const entries = await this.catalog.list();
    return entries.map((entry) => this.catalog.toModelInfo(entry));
  }

  async resolveModel(_provider, model, signal) {
    const cfg = this.getConfig();
    const entry = await this.catalog.resolve(model, { signal });
    if (entry === null) {
      throw new LlmError(`网关目录里没有模型「${model}」（检查 baseUrl / api_key / 通道配置，或先刷新模型目录）`, 'UNKNOWN_MODEL');
    }
    return this.catalog.toResolvedModel(entry, cfg);
  }

  imageRequestTarget(_provider, _model, image) {
    const cfg = this.getConfig();
    const perImage = Math.min(cfg.images.maxPerImageBytes, image.bytes ?? cfg.images.maxPerImageBytes);
    return {
      width: image.width,
      height: image.height,
      maxImageBytes: perImage,
      imageTargetBytes: perImage,
    };
  }

  async prepareCall(provider, model, signal) {
    const cfg = this.getConfig();
    const entry = await this.resolveModel(provider, model, signal);
    const snapshot = { cfg, entry };
    return {
      model: entry,
      stream: (options) => this.#dispatch(options, snapshot),
    };
  }

  stream(options) {
    const self = this;
    async function* go() {
      const cfg = self.getConfig();
      const entry = await self.catalog.resolve(options.model, { signal: options.signal });
      if (entry === null) {
        throw new LlmError(`网关目录里没有模型「${options.model}」`, 'UNKNOWN_MODEL');
      }
      yield* self.#dispatch(options, { cfg, entry });
    }
    return go();
  }

  /** 读取图片附件为 data URL（只读被本次请求保留的 image 块）。 */
  async #collectImages(messages, entry, cfg, signal) {
    const urls = new Map();
    if (cfg.images.mode === 'off') return urls;
    const supportsImages = cfg.images.mode === 'on' || entry.supportsImages;
    if (!supportsImages) return urls;
    const attachments = this.getAttachments?.();
    if (attachments === undefined) return urls;
    const refs = [];
    for (const message of messages) {
      for (const block of message?.content ?? []) {
        if (block?.type === 'image' && block.attachment?.attachmentId && block.offloaded !== true) {
          refs.push(block.attachment);
        }
      }
    }
    if (refs.length === 0) return urls;
    if (cfg.images.maxImages === 0) return urls;
    let total = 0;
    const picked = refs.slice(Math.max(0, refs.length - cfg.images.maxImages));
    for (const ref of picked) {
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

  /** 实际派发（含节流与首帧前重试）。 */
  async *#dispatch(options, snapshot) {
    const cfg = snapshot.cfg;
    if (!cfg.enabled) {
      throw new LlmError('dsh-raccoon 已被停用（设置 → 商汤小浣熊 → 启用）', 'INVALID_CONFIG');
    }
    const entry = await this.catalog.resolve(options.model, { signal: options.signal });
    if (entry === null) {
      throw new LlmError(`网关目录里没有模型「${options.model}」`, 'UNKNOWN_MODEL');
    }

    const imageUrls = await this.#collectImages(options.messages ?? [], entry, cfg, options.signal);
    const body = buildChatBody({
      model: entry.id,
      options,
      cfg,
      entry,
      imageUrls,
      systemText: collectSystemText(options),
    });

    const attempts = Math.max(1, cfg.retry.maxAttempts + 1);
    let lastError = null;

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

      const gate = requestSignal(options.signal, cfg.timeouts.totalMs);
      const projector = new ChunkProjector();
      let emitted = false;
      const startedAt = Date.now();
      try {
        const response = await this.gateway.openChatStream(body, gate.signal);
        for await (const chunk of sseChunks(response, {
          idleMs: cfg.timeouts.idleMs,
          totalMs: cfg.timeouts.totalMs,
          signal: gate.signal,
        })) {
          for (const out of projector.push(chunk)) {
            emitted = true;
            yield out;
          }
        }
        // 正常结束 vs 被取消：sseChunks 在取消时静默返回，这里补上 aborted 终态。
        const abortedDuringStream = options.signal?.aborted === true;
        for (const out of projector.finalize(abortedDuringStream
          ? { aborted: true, failure: { code: 'ABORTED', message: '请求已取消' } }
          : {})) {
          emitted = true;
          yield out;
        }
        if (cfg.debug.logRequests) {
          const usage = projector.usage;
          this.logger?.info?.(
            `dsh-raccoon: ${entry.id} ${Date.now() - startedAt}ms in=${usage?.inputTokens ?? '?'} out=${usage?.outputTokens ?? '?'}`,
          );
        }
        return;
      } catch (error) {
        const aborted = options.signal?.aborted === true;
        if (aborted) {
          yield* projector.finalize({
            aborted: true,
            failure: { code: 'ABORTED', message: '请求已取消' },
          });
          return;
        }
        const retriable = !(error instanceof GatewayError) || error.retriable;
        if (cfg.debug.logStreamErrors) {
          this.logger?.warn?.(`dsh-raccoon: ${entry.id} 请求失败（第 ${attempt}/${attempts} 次，${emitted ? '流中' : '首帧前'}）：${error?.message ?? error}`);
        }
        if (emitted || !retriable || attempt >= attempts) {
          if (emitted) {
            const code = error instanceof GatewayError ? error.code : 'TRANSPORT';
            yield* projector.finalize({
              failure: { code, message: error?.message ?? String(error) },
            });
            return;
          }
          throw toLlmError(error, 'TRANSPORT');
        }
        lastError = error;
        const backoffBase = error instanceof GatewayError && error.retryAfterMs !== undefined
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

/** 归因头（DSH 要求每个 provider 请求都带）。 */
export function raccoonAttributionHeaders() {
  try {
    return attributionHeaders();
  } catch {
    return {};
  }
}
