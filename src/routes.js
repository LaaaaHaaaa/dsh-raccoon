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
import { runCommunityCheckinForAccount, runDailyClaimForAccount } from './auto-checkin.js';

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

/** 把嵌套 patch 摊平成官方 settings.mutate 的 path ops。 */
export function flattenPatchOps(patch, prefix = []) {
  const ops = [];
  for (const [key, value] of Object.entries(patch ?? {})) {
    const path = [...prefix, key];
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      ops.push(...flattenPatchOps(value, path));
    } else {
      ops.push({ op: 'set', path, value });
    }
  }
  return ops;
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
  let lastPhoneBackfillAt = 0;

  function backfillMissingPhones() {
    if (Date.now() - lastPhoneBackfillAt < 5 * 60_000) return;
    const missing = pool.list().filter((a) => !a.disabled && !a.phone);
    if (missing.length === 0) return;
    lastPhoneBackfillAt = Date.now();
    void (async () => {
      for (const account of missing) {
        await pool.syncUserInfo(account.id).catch(() => undefined);
      }
    })();
  }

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
      if (view.usable) totals.usable += 1;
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
        upstreamContextWindow: entry.upstreamContextWindow ?? entry.contextWindow,
        disabled: (cfg.catalog.disabledModels ?? []).includes(entry.id),
        supportsImages: entry.supportsImages,
        supportsToolCall: entry.supportsToolCall,
        visible: entry.visible,
        efforts: entry.efforts,
        defaultEffort: entry.defaultEffort,
      })),
      totals,
      pool: pool.readState(),
      effective: pool.effective(),
      lastFailover: pool.readState().lastFailover ?? null,
      desktop: (() => {
        const probe = pool.probeDesktop();
        return { detected: probe.ok === true, path: probe.path ?? '', reason: probe.reason ?? '' };
      })(),
      version: deps.version ?? '',
      keepAlive: pool.keepAliveStatus(),
      autoCheckin: deps.autoCheckin?.status?.() ?? null,
      quotaPill: cfg.enabled && cfg.panel.showQuotaPill,
      lowPointsThreshold: cfg.panel.lowPointsThreshold,
      autoSelect: cfg.accounts.autoSelect,
      catalogError: catalog.error()?.message ?? '',
      catalogConfig: {
        contextWindowOverride: cfg.catalog.contextWindowOverride ?? 0,
        modelContextWindows: cfg.catalog.modelContextWindows ?? {},
        modelEfforts: cfg.catalog.modelEfforts ?? {},
      },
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
      backfillMissingPhones();
      if (method === 'GET' && sub === '/state') {
        sendJson(res, 200, await buildState({ refreshQuota: queryOf(req.url).get('quota') === '1' }));
        return true;
      }

      // —— 插件配置读写（直接走 DSH settings 服务落盘 cordis.patch.yml，不依赖页面 form 注入） ——
      if (sub === '/config') {
        const settingsSvc = deps.getSettingsService ? deps.getSettingsService() : null;
        if (!settingsSvc || typeof settingsSvc.describe !== 'function' || typeof settingsSvc.mutate !== 'function') {
          sendJson(res, 503, { error: 'settings-unavailable', message: '宿主 settings 服务不可用' });
          return true;
        }
        const ns = String(deps.settingsNamespace || 'llm-raccoon');
        if (method === 'GET') {
          const row = settingsSvc.describe({ redactSecrets: true }).find((d) => d.ns === ns) ?? null;
          sendJson(res, 200, {
            ns,
            revision: row?.revision ?? 0,
            value: { ...getConfig(), ...(row?.value ?? {}) },
          });
          return true;
        }
        if (method === 'POST' || method === 'PUT') {
          const body = await readJsonBody(req);
          const patch = body.patch && typeof body.patch === 'object' ? body.patch : {};
          const ops = Array.isArray(body.ops) && body.ops.length > 0 ? body.ops : flattenPatchOps(patch);
          if (ops.length === 0) {
            sendJson(res, 200, { ok: true, value: getConfig() });
            return true;
          }
          try {
            const current = settingsSvc.describe({ redactSecrets: true }).find((d) => d.ns === ns);
            const rev = Number.isInteger(body.revision) ? body.revision : current?.revision;
            await settingsSvc.mutate(ns, ops, rev);
            catalog.reset();
            // 通知 DSH 刷新 provider 模型目录（停用勾选 / 上下文覆盖立即对选择器生效）
            deps.onConfigUpdated?.();
            const row = settingsSvc.describe({ redactSecrets: true }).find((d) => d.ns === ns) ?? null;
            sendJson(res, 200, { ok: true, revision: row?.revision ?? 0, value: getConfig() });
          } catch (err) {
            sendJson(res, 400, { ok: false, error: 'save-failed', message: String(err?.message ?? err) });
          }
          return true;
        }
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
      if (method === 'POST' && sub === '/login/qr/start') {
        sendJson(res, 200, await login.startQr());
        return true;
      }
      if (method === 'GET' && sub === '/login/qr/poll') {
        sendJson(res, 200, await login.pollQr(queryOf(req.url).get('sessionId') ?? ''));
        return true;
      }
      if (method === 'POST' && sub === '/accounts/adopt-desktop') {
        const out = await pool.adoptDesktop();
        if (out.ok === true) catalog.reset();
        sendJson(res, out.ok === true ? 200 : 409, out);
        return true;
      }
      if (method === 'POST' && sub === '/accounts/sync-info') {
        const body = await readJsonBody(req).catch(() => ({}));
        const onlyMissing = body.onlyMissing !== false;
        const results = [];
        for (const account of pool.list()) {
          if (onlyMissing && account.phone) continue;
          try {
            await pool.syncUserInfo(account.id);
            results.push({ id: account.id, ok: true, phone: pool.get(account.id)?.phone ?? '' });
          } catch (error) {
            results.push({ id: account.id, ok: false, message: redact(error?.message ?? String(error)) });
          }
        }
        sendJson(res, 200, { ok: true, results });
        return true;
      }
      if (method === 'GET' && sub === '/accounts/desktop-probe') {
        sendJson(res, 200, pool.probeDesktop());
        return true;
      }
      if (method === 'POST' && sub === '/accounts/import') {
        const body = await readJsonBody(req);
        const out = await pool.importAccounts(body.text ?? body);
        catalog.reset();
        sendJson(res, 200, out);
        return true;
      }
      if (method === 'POST' && sub === '/accounts/export') {
        const body = await readJsonBody(req);
        const ids = Array.isArray(body.ids) && body.ids.length > 0 ? body.ids.map(String) : pool.list().map((account) => account.id);
        sendJson(res, 200, await pool.exportAccounts(ids));
        return true;
      }
      if (method === 'POST' && sub === '/accounts/batch') {
        const body = await readJsonBody(req);
        const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
        const action = String(body.action ?? '');
        const results = [];
        for (const id of ids) {
          const account = pool.get(id);
          if (account === undefined) {
            results.push({ id, ok: false, message: '账号不存在' });
            continue;
          }
          try {
            if (action === 'disable') await pool.update(id, { disabled: true });
            else if (action === 'enable') await pool.update(id, { disabled: false });
            else if (action === 'remove') await pool.remove(id);
            else if (action === 'in-pool') await pool.update(id, { inPool: true });
            else if (action === 'out-pool') await pool.update(id, { inPool: false });
            else if (action === 'quota') await pool.fetchBalance(id);
            else if (action === 'checkin') {
              // 只查状态不执行打卡：一次返回该账号「积分每日签到 + 社区打卡」两个维度
              const [daily, calendar] = await Promise.all([
                pool.checkinStatus(id),
                pool.checkinCalendar(id, String(body.activityCode || '2026-winter')).catch(() => null),
              ]);
              results.push({ id, ok: true, ...daily, daily, calendar });
              continue;
        } else if (action === 'run-checkin') {
              const community = await runCommunityCheckinForAccount(account, String(body.activityCode || '2026-winter'), {
                baseUrl: getConfig().baseUrl, getConfig, logger,
              });
              results.push({ id, ok: community.ok, community });
              continue;
            } else if (action === 'remark') {
              await pool.setRemark(id, body.remark ?? '');
              results.push({ id, ok: true });
              continue;
            } else throw new UpstreamError(`不支持的批量动作 ${action}`, { code: UPSTREAM_CODE.INVALID_REQUEST });
            results.push({ id, ok: true });
          } catch (error) {
            results.push({ id, ok: false, message: redact(error?.message ?? String(error)) });
          }
        }
        catalog.reset();
        sendJson(res, 200, { results });
        return true;
      }
      if (method === 'GET' && sub === '/keepalive') {
        sendJson(res, 200, pool.keepAliveStatus());
        return true;
      }
      if (method === 'POST' && sub === '/keepalive/run') {
        sendJson(res, 200, await pool.keepAliveAll({ force: true }));
        return true;
      }
      if (method === 'POST' && sub === '/pool') {
        const body = await readJsonBody(req);
        const patch = {};
        if (typeof body.enabled === 'boolean') patch.poolEnabled = body.enabled;
        if (typeof body.selectedId === 'string') patch.selectedId = body.selectedId;
        sendJson(res, 200, { ok: true, pool: pool.setPool(patch) });
        return true;
      }
      if (method === 'POST' && sub === '/tasks/run') {
        const body = await readJsonBody(req);
        const ids = Array.isArray(body.ids) && body.ids.length > 0 ? body.ids.map(String) : pool.list().filter((a) => !a.disabled).map((a) => a.id);
        const results = [];
        for (const id of ids) {
          results.push(await pool.runAutoTasks(id).catch((error) => ({ id, ok: false, message: redact(error?.message ?? String(error)) })));
        }
        sendJson(res, 200, { results });
        return true;
      }
      if (method === 'POST' && sub === '/tasks/claim-daily') {
        const body = await readJsonBody(req);
        const results = [];
        const ids = Array.isArray(body.ids) && body.ids.length > 0 ? body.ids.map(String) : pool.list().filter((a) => !a.disabled).map((a) => a.id);
        for (const id of ids) {
          results.push(await pool.claimDaily(id, String(body.captchaParam ?? '')).catch((error) => ({ id, status: 'error', message: redact(error?.message ?? String(error)) })));
        }
        sendJson(res, 200, { results });
        return true;
      }
      if (method === 'GET' && sub === '/checkin/calendar') {
        const id = queryOf(req.url).get('accountId') ?? undefined;
        sendJson(res, 200, await pool.checkinCalendar(id));
        return true;
      }
      if (method === 'GET' && sub === '/checkin/auto-status') {
        sendJson(res, 200, deps.autoCheckin?.status?.() ?? { enabled: false });
        return true;
      }
      if (method === 'POST' && sub === '/checkin/batch') {
        if (!deps.autoCheckin?.startCommunityBatch) {
          sendJson(res, 501, { ok: false, message: '后台打卡模块未挂载' });
          return true;
        }
        const body = await readJsonBody(req).catch(() => ({}));
        sendJson(res, 200, deps.autoCheckin.startCommunityBatch({
          accountIds: Array.isArray(body.accountIds) ? body.accountIds.map(String) : null,
          activityCode: typeof body.activityCode === 'string' && body.activityCode ? body.activityCode : '2026-winter',
          includeDaily: body.includeDaily === true,
        }));
        return true;
      }
      if (method === 'POST' && sub === '/checkin/batch-skip') {
        const body = await readJsonBody(req).catch(() => ({}));
        const out = deps.autoCheckin?.skipCommunityAccount?.(String(body.taskId || ''), String(body.accountId || ''));
        sendJson(res, out?.ok === false ? 400 : 200, out || { ok: false, message: '后台打卡模块未挂载' });
        return true;
      }
      if (method === 'POST' && sub === '/checkin/batch-cancel') {
        const body = await readJsonBody(req).catch(() => ({}));
        const out = deps.autoCheckin?.cancelCommunityBatch?.(String(body.taskId || ''));
        sendJson(res, out?.ok === false ? 400 : 200, out || { ok: false, message: '后台打卡模块未挂载' });
        return true;
      }
      if (method === 'POST' && sub === '/checkin/batch-dismiss') {
        const body = await readJsonBody(req).catch(() => ({}));
        const out = deps.autoCheckin?.dismissCommunityBatch?.(String(body.taskId || ''), String(body.accountId || ''));
        sendJson(res, 200, out || { ok: true });
        return true;
      }
      if (method === 'GET' && sub === '/checkin/batch-status') {
        const tid = queryOf(req.url).get('taskId') || '';
        sendJson(res, 200, { ok: true, task: deps.autoCheckin?.getCommunityBatch?.(tid) ?? null });
        return true;
      }
      // 保留旧路由路径以兼容外部调用，但内部改为后台异步无头执行并立即返回任务句柄
      if (method === 'POST' && sub === '/checkin/desktop-auto') {
        if (!deps.autoCheckin?.startCommunityBatch) {
          sendJson(res, 501, { ok: false, message: '后台打卡模块未挂载' });
          return true;
        }
        const body = await readJsonBody(req).catch(() => ({}));
        const includeDaily = body.includeDaily === true;
        const includeCommunity = body.includeCommunity !== false;
        if (!includeCommunity && includeDaily) {
          sendJson(res, 200, await deps.autoCheckin.runDailyNow({ accountIds: Array.isArray(body.accountIds) ? body.accountIds.map(String) : null, force: true }));
          return true;
        }
        sendJson(res, 200, deps.autoCheckin.startCommunityBatch({
          accountIds: Array.isArray(body.accountIds) ? body.accountIds.map(String) : null,
          activityCode: typeof body.activityCode === 'string' && body.activityCode ? body.activityCode : '2026-winter',
          includeDaily,
        }));
        return true;
      }
      // 按账号汇总「积分每日签到 + 社区活动打卡」今日状态（绝不混用当前选用账号）
      if (method === 'GET' && sub === '/checkin/overview') {
        const query = queryOf(req.url);
        const idsParam = query.get('ids');
        const filterIds = idsParam ? idsParam.split(',').map((s) => s.trim()).filter(Boolean) : null;
        const activityCode = query.get('activityCode') || '2026-winter';
        const targets = pool.list().filter((a) => !a.disabled && (!filterIds || filterIds.includes(a.id)));
        const rows = [];
        for (const account of targets) {
          const [daily, calendar] = await Promise.all([
            pool.checkinStatus(account.id).catch((error) => ({ status: 'error', claimable: false, points: 0, message: redact(error?.message ?? String(error)) })),
            pool.checkinCalendar(account.id, activityCode).catch((error) => ({ activityStatus: 'error', status: 'error', done: false, consecutiveDays: 0, message: redact(error?.message ?? String(error)) })),
          ]);
          rows.push({ id: account.id, daily, calendar });
        }
        sendJson(res, 200, { activityCode, accounts: rows, auto: deps.autoCheckin?.status?.() ?? null, syncedAt: Date.now() });
        return true;
      }
      if (method === 'POST' && sub === '/checkin/run') {
        const body = await readJsonBody(req);
        const id = typeof body.accountId === 'string' && body.accountId !== '' ? body.accountId : '';
        const account = id ? pool.get(id) : null;
        if (!account) {
          sendJson(res, 400, { error: 'account-required', message: '打卡必须指定具体账号（accountId）' });
          return true;
        }
        const out = await runCommunityCheckinForAccount(account, String(body.activityCode || '2026-winter'), {
          baseUrl: getConfig().baseUrl, getConfig, logger, pool,
        });
        const calendar = await pool.checkinCalendar(account.id, out.activityCode || '2026-winter').catch(() => null);
        sendJson(res, 200, { ...out, id: account.id, status: out.ok ? (out.already ? 'already' : 'success') : (out.skipped ? 'skipped' : 'failed'), calendar });
        return true;
      }
      if (method === 'GET' && sub === '/activities') {
        const id = queryOf(req.url).get('accountId') ?? undefined;
        const [tasks, checkin] = await Promise.all([
          pool.fetchTasks(id ?? undefined).catch(() => null),
          pool.checkinStatus(id ?? undefined).catch(() => null),
        ]);
        sendJson(res, 200, { tasks, checkin });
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
        // 请求体流只能读一次：统一在此读出，后续 action / body 分支共用。
        const body = await readJsonBody(req).catch(() => ({}));
        const action = slash === -1 ? (body.action ?? '') : rest.slice(slash + 1);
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
          case 'remark': {
            const updated = await pool.setRemark(id, body.remark ?? '');
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === id) ?? null, remark: updated?.remark ?? '' });
            return true;
          }
          case 'sync-info': {
            await pool.syncUserInfo(id);
            await pool.fetchBalance(id).catch(() => null);
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === id) ?? null });
            return true;
          }
          case 'quota': {
            const quota = await pool.fetchBalance(id);
            lastSyncAt = Date.now();
            sendJson(res, 200, { ok: true, quota });
            return true;
          }
          case 'refresh': {
            if (getConfig().accounts.autoKeepAlive === false) {
              sendJson(res, 409, { error: 'auto-keepalive-disabled', message: '自动保活已关闭：本机不会刷新令牌（避免踢掉另一台电脑的登录态）' });
              return true;
            }
            await pool.refresh(id, { force: true });
            await pool.syncUserInfo(id).catch(() => undefined);
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === id) ?? null });
            return true;
          }
          case 'test': {
            const started = Date.now();
            try {
              const entries = await catalog.list();
              const modelId = entries[0]?.id;
              if (modelId === undefined) throw new UpstreamError('目录里没有模型，先刷新目录', { code: UPSTREAM_CODE.UNKNOWN_MODEL });
              const body = { model: modelId, stream: true, stream_options: { include_usage: true }, messages: [{ role: 'user', content: '只回复：OK' }], max_tokens: 16 };
              const response = await upstream.openStream(ENDPOINTS.chatCompletions, {
                body,
                headers: agentHeaders(account.device, {
                  token: account.accessToken,
                  orgCode: account.orgCode,
                  sessionId: formatSessionId(`test-${crypto.randomUUID()}`),
                  turnId: newTurnId(),
                }),
                signal: AbortSignal.timeout?.(45_000),
                secrets: [account.accessToken],
              });
              const { sseEvents } = await import('./http.js');
              let text = '';
              for await (const event of sseEvents(response, { idleMs: 30_000, totalMs: 45_000 })) {
                const delta = event?.choices?.[0]?.delta;
                if (typeof delta?.content === 'string') text += delta.content;
                if (text.length >= 8) break;
              }
              const probe = { outcome: 'ok', message: (text.trim() || '可用').slice(0, 60), atMs: Date.now(), latencyMs: Date.now() - started };
              await pool.update(id, { lastProbe: probe, coolUntil: 0, lastError: '' });
              sendJson(res, 200, { ok: true, probe });
            } catch (error) {
              const code = error?.code ?? 'UNKNOWN';
              const outcome = code === UPSTREAM_CODE.RATE_LIMIT ? 'rate-limited'
                : code === UPSTREAM_CODE.QUOTA ? 'out-of-credit'
                  : code === UPSTREAM_CODE.MODEL_FORBIDDEN ? 'model-forbidden'
                  : code === UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED || code === UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID ? 'rejected' : 'failed';
              const probe = { outcome, message: redact(error?.message ?? String(error)), atMs: Date.now(), latencyMs: Date.now() - started };
              await pool.update(id, {
                lastProbe: probe,
                ...(outcome === 'model-forbidden' ? { lastError: '模型调用被拒（200114），需重新登录后打卡' } : {}),
                ...(outcome === 'rate-limited' ? { coolUntil: Date.now() + 5 * 60_000 } : {}),
                ...(outcome === 'rejected' ? { disabled: true } : {}),
              });
              sendJson(res, 200, { ok: false, probe });
            }
            return true;
          }
          case 'keepalive': {
            sendJson(res, 200, await pool.keepAliveOne(id));
            return true;
          }
          case 'heartbeat': {
            if (getConfig().accounts.autoKeepAlive === false) {
              sendJson(res, 409, { error: 'auto-keepalive-disabled', message: '自动保活已关闭：本机不发送设备心跳' });
              return true;
            }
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
          case 'checkin-calendar': {
            sendJson(res, 200, { ok: true, calendar: await pool.checkinCalendar(id) });
            return true;
          }
          case 'checkin-activity': {
            const out = await runCommunityCheckinForAccount(account, String(body.activityCode || '2026-winter'), {
              baseUrl: getConfig().baseUrl, getConfig, logger, pool,
            });
            sendJson(res, 200, { ...out, id, status: out.ok ? (out.already ? 'already' : 'success') : (out.skipped ? 'skipped' : 'failed') });
            return true;
          }
          case 'claim-daily': {
            const captchaParam = String(body.captchaParam ?? '');
            if (!captchaParam.trim()) {
              sendJson(res, 200, await runDailyClaimForAccount(account, { upstream, getConfig, logger }));
              return true;
            }
            sendJson(res, 200, await pool.claimDaily(id, captchaParam));
            return true;
          }
          case 'run-tasks': {
            sendJson(res, 200, await pool.runAutoTasks(id));
            return true;
          }
          case 'checkin': {
            sendJson(res, 200, { ok: true, checkin: await pool.checkinStatus(id) });
            return true;
          }
          case 'bills': {
            sendJson(res, 200, { ok: true, bills: await pool.fetchBills(id) });
            return true;
          }
          case 'tasks': {
            sendJson(res, 200, { ok: true, tasks: await pool.fetchTasks(id) });
            return true;
          }
          case 'in-pool':
          case 'out-pool': {
            const account = await pool.update(id, { inPool: action === 'in-pool' });
            sendJson(res, 200, { ok: true, account: pool.views().find((view) => view.id === account.id) ?? null });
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
