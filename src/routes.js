/**
 * 面板路由（前缀 /plugins/dsh-raccoon）：登录、账号、额度、模型目录与自检。
 *
 * 鉴权：仅 owner principal（能触发登录与账号操作）。
 * 令牌只在 Host 侧；所有响应都经过脱敏，绝不回传 access_token / refresh_token。
 */

import crypto from 'node:crypto';
import { PROVIDER_ID, ROUTE_PREFIX } from './config.js';
import { UPSTREAM_CODE, UpstreamError, redact } from './http.js';
import { ENDPOINTS, agentHeaders, formatSessionId, mobileGrantHeaders, newTurnId } from './upstream.js';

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

/** 用流式接口打一次最小请求（自检用）。 */
async function probe({ upstream, pool, catalog, model, prompt, signal }) {
  const entry = model !== null
    ? await catalog.resolve(model, { signal })
    : (await catalog.list({ force: true }))[0];
  if (entry === null || entry === undefined) throw new UpstreamError('目录里没有可用模型', { code: UPSTREAM_CODE.UNKNOWN_MODEL });
  const account = await pool.acquire();
  const response = await upstream.openStream(ENDPOINTS.chatCompletions, {
    body: {
      model: entry.id,
      stream: true,
      stream_options: { include_usage: true },
      messages: [{ role: 'user', content: String(prompt || '只回复：OK') }],
      max_tokens: 32,
    },
    headers: agentHeaders(account.device, {
      token: account.accessToken,
      orgCode: account.orgCode,
      sessionId: formatSessionId(`probe-${crypto.randomUUID()}`),
      turnId: newTurnId(),
    }),
    signal,
    secrets: [account.accessToken, account.refreshToken],
  });
  const { sseEvents } = await import('./http.js');
  let text = '';
  let usage = null;
  for await (const event of sseEvents(response, { idleMs: 60_000, totalMs: 120_000, signal })) {
    const delta = event?.choices?.[0]?.delta;
    if (typeof delta?.content === 'string') text += delta.content;
    if (event?.usage) usage = event.usage;
    if (text.length > 200) break;
  }
  return { model: entry.id, account: account.name, reply: text.slice(0, 200), usage };
}

/**
 * 创建路由处理器。
 * @param deps { getConfig, upstream, pool, catalog, login, logger }
 */
export function createRaccoonRoutesHandler(deps) {
  const { getConfig, upstream, pool, catalog, login, logger } = deps;
  let lastSyncAt = 0;

  async function buildState({ refreshQuota = false } = {}) {
    const cfg = getConfig();
    await pool.load();
    if (refreshQuota) {
      for (const account of pool.list()) {
        if (account.disabled) continue;
        await pool.fetchBalance(account.id).catch(() => null);
      }
      lastSyncAt = Date.now();
    }
    const views = pool.views();
    const totals = { points: 0, accounts: views.length, usable: 0, expiringSoon: 0 };
    const now = Math.floor(Date.now() / 1000);
    for (const view of views) {
      const balance = view.quota?.balance;
      if (typeof balance === 'number') totals.points += balance;
      if (!view.disabled) totals.usable += 1;
      if (view.expiresInSec > 0 && view.expiresInSec < 24 * 3600) totals.expiringSoon += 1;
    }
    void now;
    const models = cfg.enabled ? await catalog.list().catch(() => []) : [];
    return {
      provider: PROVIDER_ID,
      enabled: cfg.enabled,
      baseUrl: cfg.baseUrl,
      baseUrlError: cfg.baseUrlError,
      hasAccounts: views.length > 0,
      accounts: views,
      models: models.map((entry) => ({
        id: entry.id,
        name: entry.name,
        description: entry.description,
        contextWindow: entry.contextWindow,
        supportsImages: entry.supportsImages,
        supportsToolCall: entry.supportsToolCall,
        visible: entry.visible,
        efforts: entry.efforts,
        defaultEffort: entry.defaultEffort,
      })),
      totals,
      quotaPill: cfg.enabled && cfg.panel.showQuotaPill,
      lowPointsThreshold: cfg.panel.lowPointsThreshold,
      autoSelect: cfg.accounts.autoSelect,
      catalogError: catalog.error()?.message ?? '',
      lastSyncAt,
      login: { callbackPort: cfg.login.callbackPort, sessionTtlMinutes: cfg.login.sessionTtlMinutes },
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
      // 每次进路由都确保账号池已从凭据服务读过（进程刚起、或别的进程改过凭据）。
      await pool.load();
      if (method === 'GET' && sub === '/state') {
        sendJson(res, 200, await buildState({ refreshQuota: queryOf(req.url).get('quota') === '1' }));
        return true;
      }

      // —— 登录 ——
      if (method === 'POST' && sub === '/login/start') {
        const started = await login.start();
        sendJson(res, 200, started);
        return true;
      }
      if (method === 'GET' && sub === '/login/poll') {
        sendJson(res, 200, login.poll(queryOf(req.url).get('sessionId') ?? ''));
        return true;
      }
      if (method === 'POST' && sub === '/login/code') {
        const body = await readJsonBody(req);
        const out = await login.submitCode(body.code ?? '');
        sendJson(res, out.status === 'success' ? 200 : 400, out);
        return true;
      }
      if (method === 'POST' && sub === '/login/cancel') {
        const body = await readJsonBody(req);
        sendJson(res, 200, { ok: login.cancel(body.sessionId ?? '') });
        return true;
      }

      // —— 账号操作 ——
      if (method === 'POST' && sub.startsWith('/account/')) {
        const rest = sub.slice('/account/'.length);
        const slash = rest.indexOf('/');
        const id = decodeURIComponent(slash === -1 ? rest : rest.slice(0, slash));
        const action = slash === -1 ? ((await readJsonBody(req)).action ?? '') : rest.slice(slash + 1);
        if (id === '' || id.length > 128) {
          sendJson(res, 400, { error: 'bad-id' });
          return true;
        }
        const account = pool.get(id);
        if (account === undefined) {
          sendJson(res, 404, { error: 'not-found', message: '账号不存在' });
          return true;
        }
        switch (action) {
          case 'quota': {
            const quota = await pool.fetchBalance(id);
            lastSyncAt = Date.now();
            sendJson(res, 200, { ok: true, quota });
            return true;
          }
          case 'refresh': {
            await pool.refresh(id, { force: true });
            await pool.syncUserInfo(id).catch(() => undefined);
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === id) ?? null });
            return true;
          }
          case 'heartbeat': {
            const ok = await pool.heartbeat(id);
            sendJson(res, 200, { ok });
            return true;
          }
          case 'disable':
          case 'enable': {
            await pool.update(id, { disabled: action === 'disable' });
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === id) ?? null });
            return true;
          }
          case 'remove': {
            await pool.remove(id);
            catalog.reset();
            sendJson(res, 200, { ok: true });
            return true;
          }
          case 'mobile-grant': {
            const cfg = getConfig();
            const installId = crypto.randomUUID();
            try {
              const payload = await upstream.json(ENDPOINTS.mobileGrant, {
                method: 'POST',
                headers: mobileGrantHeaders(account.device, account.accessToken, account.orgCode, installId),
                body: {},
                timeoutMs: cfg.timeouts.catalogMs,
                secrets: [account.accessToken],
              });
              sendJson(res, 200, { ok: true, points: Number(payload?.data?.points ?? 0) });
            } catch (error) {
              sendJson(res, 409, { ok: false, message: redact(error?.message ?? String(error)) });
            }
            return true;
          }
          case 'models': {
            const entries = await catalog.forAccount(account, { force: true });
            sendJson(res, 200, { ok: true, count: entries.length, models: entries.map((entry) => entry.id) });
            return true;
          }
          default:
            sendJson(res, 400, { error: 'unknown-action', action });
            return true;
        }
      }

      if (method === 'POST' && sub === '/refresh') {
        catalog.reset();
        sendJson(res, 200, await buildState({ refreshQuota: true }));
        return true;
      }

      if (method === 'POST' && sub === '/test') {
        const body = await readJsonBody(req);
        const started = Date.now();
        const out = await probe({
          upstream,
          pool,
          catalog,
          model: typeof body.model === 'string' && body.model !== '' ? body.model : null,
          prompt: body.prompt,
          signal: AbortSignal.timeout?.(60_000),
        });
        sendJson(res, 200, { ok: true, latencyMs: Date.now() - started, ...out });
        return true;
      }

      sendJson(res, 404, { error: 'not-found', path: sub });
      return true;
    } catch (error) {
      const message = redact(error instanceof Error ? error.message : String(error));
      logger?.warn?.(`dsh-raccoon: 路由 ${method} ${sub} 失败：${message}`);
      const status = error?.code === UPSTREAM_CODE.TIMEOUT ? 504
        : error?.code === UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED ? 401
          : error?.code === UPSTREAM_CODE.RATE_LIMIT ? 429
            : error?.code === UPSTREAM_CODE.QUOTA ? 402
              : 502;
      sendJson(res, status, { error: 'upstream-error', code: error?.code ?? 'UNKNOWN', message });
      return true;
    }
  };
}

export { ROUTE_PREFIX };
