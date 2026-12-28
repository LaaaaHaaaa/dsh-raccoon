/**
 * 面板路由（前缀 /plugins/dsh-raccoon）：把网关的平台账号 / 额度 / 日志
 * 投影给 DSH 客户端，并补上插件自己的目录与连通性状态。
 *
 * 鉴权：仅 owner principal（与 dsh-qwenwork 同口径）——这些接口能触发
 * 上游签到、读取账号信息，不给匿名 peer。
 *
 * 网关密钥只留在 Host 侧：所有响应都经过 redact，绝不回传 apiKey。
 */

import { PROVIDER_ID, ROUTE_PREFIX } from './config.js';
import { redact } from './gateway.js';

const MAX_BODY_BYTES = 64 * 1024;
const READ_BODY_TIMEOUT_MS = 15_000;

export function pathnameOf(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl === '') return '/';
  const q = rawUrl.indexOf('?');
  return q === -1 ? rawUrl : rawUrl.slice(0, q);
}

export function queryOf(rawUrl) {
  const q = typeof rawUrl === 'string' ? rawUrl.indexOf('?') : -1;
  if (q === -1) return new URLSearchParams();
  try {
    return new URLSearchParams(rawUrl.slice(q + 1));
  } catch {
    return new URLSearchParams();
  }
}

export function sendJson(res, status, payload) {
  if (res.writableEnded || res.destroyed) return;
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    const timer = setTimeout(() => fail(new Error('读取请求体超时')), READ_BODY_TIMEOUT_MS);
    timer.unref?.();
    const cleanup = () => clearTimeout(timer);
    const fail = (error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error);
    };
    const succeed = (value) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(value);
    };
    req.on('data', (piece) => {
      total += piece.length;
      if (total > MAX_BODY_BYTES) {
        fail(new Error('请求体过大'));
        req.destroy?.();
        return;
      }
      chunks.push(piece);
    });
    req.on('end', () => {
      if (chunks.length === 0) return succeed({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        succeed(parsed !== null && typeof parsed === 'object' ? parsed : {});
      } catch (error) {
        fail(error);
      }
    });
    req.on('error', fail);
  });
}

function isOwnerPeer(peer) {
  return peer?.principal?.kind === 'owner';
}

/** 平台账号是否属于小浣熊通道（targets 里含 raccoon*）。 */
function isRaccoonAccount(account) {
  const list = Array.isArray(account?.targets) ? account.targets : [];
  return list.some((target) => typeof target === 'string' && target.startsWith('raccoon'));
}

function pickAccountView(account) {
  const quota = account?.quota?.snapshot ?? null;
  const packages = Array.isArray(quota?.packages)
    ? quota.packages
      .filter((item) => item && item.hidden !== true)
      .map((item) => ({
        name: item.name ?? '',
        unit: item.unit ?? 'points',
        total: typeof item.total === 'number' ? item.total : null,
        used: typeof item.used === 'number' ? item.used : null,
        unlimited: item.unlimited === true,
        expiresAt: typeof item.expires_at === 'string' ? item.expires_at : '',
      }))
    : [];
  return {
    id: account?.account_id ?? '',
    name: account?.name ?? '',
    targets: Array.isArray(account?.targets) ? account.targets : [],
    groups: Array.isArray(account?.groups) ? account.groups : [],
    priority: typeof account?.priority === 'number' ? account.priority : 0,
    disabled: account?.disabled === true,
    paused: account?.paused === true,
    manualDisabled: account?.manual_disabled === true,
    validated: account?.validated === true,
    inFlight: typeof account?.in_flight === 'number' ? account.in_flight : 0,
    coolUntil: typeof account?.cool_until === 'string' ? account.cool_until : '',
    error: typeof account?.error === 'string' ? account.error : '',
    modelCount: Array.isArray(account?.models) ? account.models.length : 0,
    blockedModels: Array.isArray(account?.blocked_models) ? account.blocked_models : [],
    livenessModel: account?.liveness_model ?? '',
    lastLiveness: account?.last_liveness ?? null,
    lastCheckin: account?.last_checkin ?? null,
    mobileReward: account?.mobile_reward ?? null,
    proxyId: account?.proxy_id ?? '',
    quota: quota === null
      ? null
      : {
        unit: quota.unit ?? 'points',
        balance: typeof quota.balance === 'number' ? quota.balance : null,
        used: typeof quota.used === 'number' ? quota.used : null,
        total: typeof quota.total === 'number' ? quota.total : null,
        exceeded: quota.exceeded === true,
        fetchedAt: typeof quota.fetched_at === 'string' ? quota.fetched_at : '',
        checkedAt: typeof account?.quota?.checked_at === 'string' ? account.quota.checked_at : '',
        error: typeof account?.quota?.error === 'string' ? account.quota.error : '',
        packages,
      },
  };
}

/**
 * 创建路由处理器。
 * @param deps.deps { ctx, getConfig, gateway, catalog, quotaCache, logger }
 * @returns async (req, res, peer) => boolean（true 表示已处理）
 */
export function createRaccoonRoutesHandler(deps) {
  const { getConfig, gateway, catalog, quotaCache, logger } = deps;

  async function buildState({ refresh = false } = {}) {
    const cfg = getConfig();
    const providers = await quotaCache.providers({ force: refresh }).catch((error) => {
      deps.lastError = error?.message ?? String(error);
      return null;
    });
    const accounts = providers?.accounts ?? [];
    const raccoon = accounts.filter(isRaccoonAccount).map(pickAccountView);
    const totals = { points: 0, accounts: raccoon.length, usable: 0, lowestExpiry: '' };
    for (const account of raccoon) {
      const balance = account.quota?.balance;
      if (typeof balance === 'number') totals.points += balance;
      if (!account.disabled && !account.paused && !account.manualDisabled) totals.usable += 1;
      const expiry = account.quota?.packages?.find?.((p) => p.expiresAt)?.expiresAt;
      if (typeof expiry === 'string' && expiry !== '' && (totals.lowestExpiry === '' || expiry < totals.lowestExpiry)) {
        totals.lowestExpiry = expiry;
      }
    }
    const models = refresh ? await catalog.refresh().catch(() => catalog.peek()) : await catalog.list().catch(() => catalog.peek());
    // 概况（含网关模型锁）单独取一次，失败不影响主状态。
    let modelLocks = null;
    if (cfg.panel.showModelLocks) {
      modelLocks = await gateway.overview()
        .then((overview) => overview?.model_locks ?? null)
        .catch(() => null);
    }
    return {
      provider: PROVIDER_ID,
      enabled: cfg.enabled,
      baseUrl: cfg.baseUrl,
      baseUrlError: cfg.baseUrlError,
      hasApiKey: cfg.apiKey !== '',
      targets: cfg.targets,
      imageMode: cfg.images.mode,
      // 输入框胶囊的两道闸门：插件是否启用、用户是否要胶囊。前端先按 provider 门控，再读这里。
      quotaPill: cfg.enabled && cfg.panel.showQuotaPill,
      lowPointsThreshold: cfg.panel.lowPointsThreshold,
      models: models.map((entry) => ({
        id: entry.id,
        bare: entry.bare,
        target: entry.target,
        name: entry.name,
        description: entry.description,
        credits: entry.credits,
        tags: entry.tags,
        isDefault: entry.isDefault,
        supportsImages: entry.supportsImages,
        supportsReasoning: entry.supportsReasoning,
        supportsToolCall: entry.supportsToolCall,
        efforts: entry.efforts,
        defaultEffort: entry.defaultEffort,
        contextWindow: entry.contextWindow,
      })),
      accounts: raccoon,
      usage: Array.isArray(providers?.usage)
        ? providers.usage
          .filter((row) => typeof row?.target === 'string' && row.target.startsWith('raccoon'))
          .map((row) => ({
            account: row.account_id ?? '',
            model: row.model ?? '',
            requests: row.requests ?? 0,
            failed: row.failed ?? 0,
            promptTokens: row.prompt_tokens ?? 0,
            completionTokens: row.completion_tokens ?? 0,
            charge: row.charge ?? 0,
            unit: row.unit ?? '',
          }))
        : [],
      totals,
      allowlist: cfg.modelAllowlist,
      blocklist: cfg.modelBlocklist,
      modelLocks,
      catalogError: catalog.error()?.message ?? '',
      panelError: quotaCache.lastError ?? '',
      lastSyncAt: quotaCache.lastSyncAt ?? 0,
      panelPath: ROUTE_PREFIX,
    };
  }

  return async function handle(req, res, peer) {
    const path = pathnameOf(req.url);
    if (!path.startsWith(ROUTE_PREFIX)) return false;
    const sub = path.slice(ROUTE_PREFIX.length) || '/';
    const method = (req.method ?? 'GET').toUpperCase();

    if (!isOwnerPeer(peer)) {
      sendJson(res, 403, { error: 'owner-only', message: '该接口仅面板自身（owner）可访问' });
      return true;
    }

    try {
      if (method === 'GET' && sub === '/state') {
        sendJson(res, 200, await buildState({}));
        return true;
      }

      if (method === 'POST' && sub === '/refresh') {
        quotaCache.invalidate();
        sendJson(res, 200, await buildState({ refresh: true }));
        return true;
      }

      if (method === 'POST' && sub === '/test') {
        const body = await readJsonBody(req);
        const cfg = getConfig();
        const probeModel = typeof body.model === 'string' && body.model !== '' ? body.model : null;
        const list = await catalog.list({ force: probeModel === null });
        const target = probeModel ?? list[0]?.id ?? cfg.targets[0] ?? 'raccoon:cn';
        const started = Date.now();
        const payload = await gateway.chatOnce({
          model: target,
          messages: [{ role: 'user', content: typeof body.prompt === 'string' && body.prompt !== '' ? body.prompt : '只回复：OK' }],
          max_tokens: 32,
          stream: false,
        });
        const choice = Array.isArray(payload?.choices) ? payload.choices[0] : null;
        sendJson(res, 200, {
          ok: true,
          model: target,
          latencyMs: Date.now() - started,
          reply: typeof choice?.message?.content === 'string' ? choice.message.content.slice(0, 200) : '',
          usage: payload?.usage ?? null,
        });
        return true;
      }

      if (method === 'GET' && (sub === '/providers' || sub === '/accounts')) {
        const providers = await quotaCache.providers({ force: queryOf(req.url).get('force') === '1' });
        sendJson(res, 200, {
          accounts: (providers?.accounts ?? []).filter(isRaccoonAccount).map(pickAccountView),
          targets: providers?.targets ?? [],
        });
        return true;
      }

      if (method === 'POST' && sub.startsWith('/account/')) {
        const id = decodeURIComponent(sub.slice('/account/'.length));
        if (id === '' || id.length > 128) {
          sendJson(res, 400, { error: 'bad-id' });
          return true;
        }
        const body = await readJsonBody(req);
        const action = typeof body.action === 'string' ? body.action : '';
        const allowed = {
          quota: ['POST', `/panel/api/providers/accounts/${id}/quota`, { force: body.force === true }],
          models: ['POST', `/panel/api/providers/accounts/${id}/models`, {}],
          liveness: ['POST', `/panel/api/providers/accounts/${id}/liveness`, {}],
          checkin: ['POST', `/panel/api/providers/accounts/${id}/checkin`, {}],
          'mobile-reward': ['POST', `/panel/api/providers/accounts/${id}/raccoon/mobile-reward`, {}],
          delete: ['POST', `/panel/api/providers/accounts/${id}/delete`, {}],
          update: ['POST', `/panel/api/providers/accounts/${id}`, body.patch ?? {}],
        };
        const hit = allowed[action];
        if (hit === undefined) {
          sendJson(res, 400, { error: 'unknown-action', action });
          return true;
        }
        if (action === 'delete') {
          const cfg = getConfig();
          if (typeof cfg.apiKey !== 'string' || cfg.apiKey === '') {
            logger?.warn?.('dsh-raccoon: 删除平台账号被拒（缺少网关密钥）');
          }
        }
        const [httpMethod, panelPath, panelBody] = hit;
        const out = await gateway.panelRequest(httpMethod, panelPath, panelBody);
        quotaCache.invalidate();
        sendJson(res, 200, { ok: true, action, result: out ?? null });
        return true;
      }

      if (method === 'GET' && sub === '/logs') {
        const limit = Math.min(500, Math.max(1, Number(queryOf(req.url).get('limit') ?? 120) || 120));
        const payload = await gateway.panelGet(`/panel/api/logs?limit=${limit}`);
        sendJson(res, 200, payload ?? { entries: [] });
        return true;
      }

      if (method === 'GET' && sub === '/request-logs') {
        const q = queryOf(req.url);
        const params = new URLSearchParams();
        params.set('limit', String(Math.min(1000, Math.max(1, Number(q.get('limit') ?? 100) || 100))));
        if (q.get('outcome')) params.set('outcome', q.get('outcome'));
        if (q.get('account')) params.set('account', q.get('account'));
        if (q.get('model')) params.set('model', q.get('model'));
        sendJson(res, 200, await gateway.panelGet(`/panel/api/request_logs?${params.toString()}`) ?? {});
        return true;
      }

      if (method === 'GET' && sub === '/keys') {
        sendJson(res, 200, await gateway.panelGet('/panel/api/keys') ?? {});
        return true;
      }

      if (method === 'GET' && sub === '/overview') {
        const cfg = getConfig();
        const overview = await gateway.overview();
        const accounts = Array.isArray(overview?.accounts) ? overview.accounts : [];
        sendJson(res, 200, {
          version: overview?.version ?? '',
          totals: {
            total: overview?.total ?? 0,
            healthy: overview?.healthy ?? 0,
            cooling: overview?.cooling ?? 0,
            disabled: overview?.disabled ?? 0,
            paused: overview?.paused ?? 0,
            proxyBlocked: overview?.proxy_blocked ?? 0,
          },
          // WorkBuddy 账号池不属于小浣熊，只在面板做「同机网关概况」提示。
          workbuddyAccounts: accounts.length,
          modelLocks: cfg.panel.showModelLocks ? overview?.model_locks ?? null : null,
          proxies: overview?.proxies ?? null,
        });
        return true;
      }

      sendJson(res, 404, { error: 'not-found', path: sub });
      return true;
    } catch (error) {
      const cfg = getConfig();
      const message = redact(error instanceof Error ? error.message : String(error), [cfg.apiKey]);
      logger?.warn?.(`dsh-raccoon: 路由 ${method} ${sub} 失败：${message}`);
      sendJson(res, error?.code === 'TIMEOUT' ? 504 : 502, {
        error: 'gateway-error',
        code: error?.code ?? 'UNKNOWN',
        status: error?.status ?? 0,
        message,
      });
      return true;
    }
  };
}

/**
 * 平台账号 / 额度缓存：面板轮询与账户卡片共用一份，避免每次都打网关。
 */
export function createQuotaCache({ gateway, getConfig }) {
  let cached = null;
  let fetchedAt = 0;
  let inflight = null;
  let lastError = '';
  let lastSyncAt = 0;

  const ttlMs = () => {
    const minutes = getConfig()?.panel?.quotaRefreshMinutes ?? 0;
    return minutes > 0 ? minutes * 60_000 : 30_000;
  };

  return {
    get lastError() {
      return lastError;
    },
    get lastSyncAt() {
      return lastSyncAt;
    },
    invalidate() {
      cached = null;
      fetchedAt = 0;
    },
    async providers({ force = false } = {}) {
      if (!force && cached !== null && Date.now() - fetchedAt < ttlMs()) return cached;
      if (inflight !== null) return inflight;
      inflight = (async () => {
        try {
          const out = await gateway.panelGet('/panel/api/providers');
          cached = out;
          fetchedAt = Date.now();
          lastSyncAt = fetchedAt;
          lastError = '';
          return out;
        } catch (error) {
          lastError = error instanceof Error ? error.message : String(error);
          if (cached !== null) return cached;
          throw error;
        } finally {
          inflight = null;
        }
      })();
      return inflight;
    },
  };
}

export { ROUTE_PREFIX };
