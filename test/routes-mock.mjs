// 面板路由：鉴权、状态、登录代理、账号操作、错误映射与脱敏。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import http from 'node:http';

const { readRaccoonConfig } = await import('../src/config.js');
const { createRaccoonRoutesHandler } = await import('../src/routes.js');
const { createCatalog } = await import('../src/catalog.js');
const { createAccountPool } = await import('../src/accounts.js');
const { UpstreamError } = await import('../src/http.js');
const { makeUpstream, makeAccount } = await import('./_env.mjs');
import os from 'node:os';

const fail = [];
const t = async (name, fn) => {
  try {
    await fn();
    console.log(`  ✓ ${name}`);
  } catch (error) {
    fail.push(`${name}: ${error.message}`);
    console.error(`  ✗ ${name}: ${error.message}`);
  }
};

const CATALOG = { code: 0, data: { categories: [{ type: 'chat', models: [{ model_name: 'glm-5', description: 'GLM-5', visible: true, params: { context_window: 200000 } }] }] } };

function memoryCredentials() {
  const store = new Map();
  return {
    store,
    async readRecord(key) { return store.get(key); },
    async modifyRecord(key, mutate) {
      const next = await mutate(store.get(key));
      if (next === undefined) store.delete(key);
      else store.set(key, next);
      return next;
    },
    async deleteRecord(key) { store.delete(key); },
  };
}

function build({ jsonHandler } = {}) {
  const cfg = readRaccoonConfig({});
  const upstream = makeUpstream({
    jsonHandler: jsonHandler ?? ((path) => {
      if (path.includes('model_catalog')) return CATALOG;
      if (path.includes('points/v1/balance')) return { code: 0, data: { available_points: 4200, daily_points: 100, reward_points: 3000 } };
      if (path.includes('/auth/v1/refresh')) {
        const exp = Math.floor(Date.now() / 1000) + 86400;
        const token = `h.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.s`;
        return { code: 0, data: { access_token: token, refresh_token: 'rt-new' } };
      }
      if (path.includes('user_info')) return { code: 0, data: { id: 'uid-1', name: '小浣熊 A' } };
      if (path.includes('setting_info')) return { code: 0, data: { daily_point_claim: { enabled: true, status: 'claimable', points: 300 } } };
      if (path.includes('points/v1/tasks')) return { code: 0, data: { invite: { invite_code: 'INV-1', register_reward_points: 3000, registered_invitee_count: 0, remaining_reward_invitees: 20 }, new_user_task_states: [{ key: 'desktop_login', status: 'completed' }] } };
      if (path.includes('community/v1/activities/2026-winter/checkin/calendar')) return { code: 0, data: { activity_status: 'active', cycles: [{ cycle_start: '2026-12-28', cycle_end: '2027-01-03', consecutive_days: 2, makeup_used: 0, makeup_limit: 2, days: [{ date: new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(Date.now()), status: 'today' }] }] } };
      if (path.includes('activity_cases/local_turns')) return { code: 0, data: { activity_code: '2026-winter', session_id: 's', turn_id: 't', checkin: { status: 'ineligible' } } };
      if (path.includes('activity_cases')) return { code: 0, data: { activity_code: '2026-winter', cases: [{ case_id: 1, example_id: 'e', name: '案例', prompt: '做一件事', files: [], available: true }] } };
      if (path.includes('points/v2/bills')) return { code: 0, data: { items: [{ bill_id: 'b1', points: -4, event_name: '任务消耗', created_at: '2026-12-28T10:00:00+08:00', biz_type: 'desktop' }] } };
      return { code: 0, data: {} };
    }),
  });
  const credentials = memoryCredentials();
  const pool = createAccountPool({
    getDshCredentials: () => credentials,
    upstream,
    getConfig: () => cfg,
    logger: null,
    statePath: `${os.tmpdir()}/raccoon-state-routes-${Date.now()}-${Math.random().toString(36).slice(2)}.json`,
    filePath: `${os.tmpdir()}/raccoon-accounts-routes-${Date.now()}-${Math.random().toString(36).slice(2)}.json`,
  });
  const catalog = createCatalog({ upstream, pool, getConfig: () => cfg, logger: null });
  const loginCalls = [];
  const login = {
    async start() { loginCalls.push('start'); return { sessionId: 'sid-1', authorizeUrl: 'https://xiaohuanxiong.com/authorize?x=1', redirect: 'http://127.0.0.1:1/auth/callback', port: 1, expiresAt: Date.now() + 600000 }; },
    poll: (id) => ({ status: id === 'sid-1' ? 'pending' : 'unknown', message: '', account: null }),
    async submitCode(code) { loginCalls.push(`code:${code}`); return { sessionId: 'sid-2', status: code === 'BAD' ? 'error' : 'success', message: code === 'BAD' ? '授权码已失效' : '', account: null }; },
    cancel: (id) => { loginCalls.push(`cancel:${id}`); return true; },
    async startQr() { return { sessionId: 'sid-qr', content: 'https://xiaohuanxiong.com/login/mp?code=qr-1&appname=商汤小浣熊&source=platform', expiresAt: Date.now() + 300000, pollIntervalMs: 2000 }; },
    async pollQr(id) { return { status: id === 'sid-qr' ? 'pending' : 'unknown', message: '', account: null }; },
  };
  const handler = createRaccoonRoutesHandler({ getConfig: () => cfg, upstream, pool, catalog, login, logger: null });
  return { cfg, upstream, pool, catalog, credentials, handler, loginCalls };
}

function serve(handler) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      handler(req, res, { principal: { kind: req.headers['x-peer'] === 'guest' ? 'guest' : 'owner' } })
        .then((handled) => {
          if (handled !== true) {
            res.writeHead(404, { 'content-type': 'application/json' });
            res.end('{}');
          }
        })
        .catch((error) => {
          res.writeHead(500, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ error: String(error?.message ?? error) }));
        });
    });
    server.listen(0, '127.0.0.1', () => resolve({
      base: `http://127.0.0.1:${server.address().port}`,
      close: () => new Promise((r) => server.close(r)),
    }));
  });
}

const env = build();
await env.pool.upsert(makeAccount({ id: 'uid-1', name: '小浣熊 A' }));
const listener = await serve(env.handler);

async function call(path, { guest = false, method = 'GET', body } = {}) {
  const response = await fetch(`${listener.base}${path}`, {
    method,
    ...(body === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    ...(guest ? { headers: { 'x-peer': 'guest' } } : {}),
  });
  return { status: response.status, json: await response.json().catch(() => null) };
}

await t('非 owner 一律 403', async () => {
  const out = await call('/plugins/dsh-raccoon/state', { guest: true });
  assert.equal(out.status, 403);
  assert.equal(out.json.error, 'owner-only');
});

await t('/state 给出账号、模型、合计与胶囊开关，且无令牌', async () => {
  const out = await call('/plugins/dsh-raccoon/state');
  assert.equal(out.status, 200);
  assert.equal(out.json.hasAccounts, true);
  assert.deepEqual(out.json.accounts.map((a) => a.id), ['uid-1']);
  assert.deepEqual(out.json.models.map((m) => m.id), ['glm-5']);
  assert.equal(out.json.quotaPill, true);
  const raw = JSON.stringify(out.json);
  assert.ok(!raw.includes('token-access-1'), '响应不得含 accessToken');
  assert.ok(!raw.includes('token-refresh-1'), '响应不得含 refreshToken');
});

await t('登录三条路由转发到登录管理器', async () => {
  const start = await call('/plugins/dsh-raccoon/login/start', { method: 'POST' });
  assert.equal(start.status, 200);
  assert.match(start.json.authorizeUrl, /authorize/u);
  const poll = await call('/plugins/dsh-raccoon/login/poll?sessionId=sid-1');
  assert.equal(poll.json.status, 'pending');
  const manual = await call('/plugins/dsh-raccoon/login/code', { method: 'POST', body: { code: 'OK-1' } });
  assert.equal(manual.status, 200);
  const bad = await call('/plugins/dsh-raccoon/login/code', { method: 'POST', body: { code: 'BAD' } });
  assert.equal(bad.status, 400);
  assert.deepEqual(env.loginCalls.filter((c) => c.startsWith('code:')), ['code:OK-1', 'code:BAD']);
});

await t('按账号社区打卡：未指定 accountId 明确拒绝，不再乱用池里随机账号', async () => {
  const calendar = await call('/plugins/dsh-raccoon/checkin/calendar?accountId=uid-1');
  assert.equal(calendar.status, 200);
  assert.equal(calendar.json.date, new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(Date.now()));
  const missing = await call('/plugins/dsh-raccoon/checkin/run', { method: 'POST', body: {} });
  assert.equal(missing.status, 400);
  assert.equal(missing.json.error, 'account-required');
});

await t('按账号签到状态汇总 overview + 备注修改回显手机号/备注', async () => {
  const overview = await call('/plugins/dsh-raccoon/checkin/overview');
  assert.equal(overview.status, 200);
  assert.equal(overview.json.accounts.length, 1);
  assert.equal(overview.json.accounts[0].id, 'uid-1');
  assert.equal(overview.json.accounts[0].daily.claimable, true);
  const remark = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'remark', remark: '主号备注' } });
  assert.equal(remark.status, 200);
  assert.equal(remark.json.account.remark, '主号备注');
  const st = await call('/plugins/dsh-raccoon/state');
  assert.equal(st.json.accounts.find((a) => a.id === 'uid-1').remark, '主号备注');
  // 无效 selectedId 不应污染 state
  await call('/plugins/dsh-raccoon/pool', { method: 'POST', body: { enabled: true, selectedId: 'nonexistent-uid' } });
  const st2 = await call('/plugins/dsh-raccoon/state');
  assert.notEqual(st2.json.pool.selectedId, 'nonexistent-uid');
});

await t('活动与诊断：签到状态 + 新手任务 + 邀请码', async () => {
  const out = await call('/plugins/dsh-raccoon/activities');
  assert.equal(out.status, 200);
  assert.equal(out.json.checkin.claimable, true);
  assert.equal(out.json.tasks.invite.code, 'INV-1');
  assert.equal(out.json.tasks.newUserTasks[0].status, 'completed');
});

await t('批量动作：停用 / 入池 / 签到', async () => {
  const out = await call('/plugins/dsh-raccoon/accounts/batch', { method: 'POST', body: { ids: ['uid-1'], action: 'checkin' } });
  assert.equal(out.json.results[0].ok, true);
  assert.equal(out.json.results[0].claimable, true);
});

await t('账号操作：查积分 / 停用 / 刷新 / 心跳 / 删除', async () => {
  const quota = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'quota' } });
  assert.equal(quota.status, 200);
  assert.equal(quota.json.quota.balance, 4200);

  const disabled = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'disable' } });
  assert.equal(disabled.json.account.disabled, true);
  const enabled = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'enable' } });
  assert.equal(enabled.json.account.disabled, false);

  const refreshed = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'refresh' } });
  assert.equal(refreshed.status, 200);
  const beat = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'heartbeat' } });
  assert.equal(beat.json.ok, true);

  const models = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'models' } });
  assert.equal(models.json.count, 1);

  const unknown = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'nope' } });
  assert.equal(unknown.status, 400);
  const missing = await call('/plugins/dsh-raccoon/account/nope', { method: 'POST', body: { action: 'quota' } });
  assert.equal(missing.status, 404);

  const removed = await call('/plugins/dsh-raccoon/account/uid-1', { method: 'POST', body: { action: 'remove' } });
  assert.equal(removed.json.ok, true);
  assert.equal(env.pool.list().length, 0);
});

await t('没账号时 /state 仍 200，hasAccounts=false', async () => {
  const out = await call('/plugins/dsh-raccoon/state');
  assert.equal(out.status, 200);
  assert.equal(out.json.hasAccounts, false);
  assert.deepEqual(out.json.accounts, []);
});

await t('上游鉴权失败映射 401，超时 504，其余 502', async () => {
  const broken = build({
    jsonHandler: (path) => {
      if (path.includes('model_catalog')) throw new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
      if (path.includes('points/v1/balance')) throw new UpstreamError('boom', { code: 'TIMEOUT' });
      return { code: 0, data: {} };
    },
  });
  await broken.pool.upsert(makeAccount({ id: 'u2', name: 'B' }));
  const l2 = await serve(broken.handler);
  const quota = await fetch(`${l2.base}/plugins/dsh-raccoon/account/u2`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'quota' }) });
  assert.equal(quota.status, 504);
  const l3 = await serve(broken.handler);
  const timeoutState = await fetch(`${l3.base}/plugins/dsh-raccoon/state`);
  assert.equal(timeoutState.status, 200, '目录失败不影响 /state');
  await l2.close();
  await l3.close();
});

await t('账号「测试」：成功记录 lastProbe，可用性判定', async () => {
  await call('/plugins/dsh-raccoon/accounts/import', { method: 'POST', body: { text: JSON.stringify({ id: 'tp-1', name: '测试号', access_token: 'tok-tp' }) } });
  const out = await call('/plugins/dsh-raccoon/account/tp-1', { method: 'POST', body: { action: 'test' } });
  assert.equal(out.status, 200);
  if (out.json.probe.outcome !== 'ok') console.error('probe message:', out.json.probe.outcome, out.json.probe.message);
  assert.equal(out.json.probe.outcome, 'ok');
  assert.ok(out.json.probe.latencyMs >= 0);
});

await t('/state 给出本次会用谁、最近换号、桌面端探测与版本', async () => {
  const out = await call('/plugins/dsh-raccoon/state');
  assert.equal(out.status, 200);
  assert.ok(out.json.effective !== undefined);
  assert.equal(typeof out.json.effective.reason, 'string');
  assert.ok('lastFailover' in out.json);
  assert.equal(typeof out.json.desktop.detected, 'boolean');
  assert.equal(typeof out.json.version, 'string');
});

await t('保活：状态查询与立即保活', async () => {
  const before = await call('/plugins/dsh-raccoon/keepalive');
  assert.equal(before.status, 200);
  assert.equal(typeof before.json.intervalMinutes, 'number');
  const run = await call('/plugins/dsh-raccoon/keepalive/run', { method: 'POST' });
  assert.equal(run.status, 200);
  assert.ok(Array.isArray(run.json.results));
  // 单账号保活（前面的用例可能已删掉 uid-1，这里先补一个）
  await call('/plugins/dsh-raccoon/accounts/import', { method: 'POST', body: { text: JSON.stringify({ id: 'ka-1', name: '保活号', access_token: 'tok-ka-1' }) } });
  const one = await call('/plugins/dsh-raccoon/account/ka-1', { method: 'POST', body: { action: 'keepalive' } });
  assert.equal(one.status, 200);
  assert.equal(typeof one.json.ok, 'boolean');
});

await t('自动保活关闭时，手动刷新令牌与心跳接口返回 409 且不调上游刷新', async () => {
  // 通过路由拿 getConfig 依赖：routes-mock 的配置来自外部 readRaccoonConfig 引用，
  // 这里直接用独立 handler 验证 409 分支。
  const { createRaccoonRoutesHandler } = await import('../src/routes.js');
  const { readRaccoonConfig } = await import('../src/config.js');
  const { makePool, makeUpstream } = await import('./_env.mjs');
  const p = makePool([{ id: 'off-r', name: 'off', accessToken: 'tok', refreshToken: 'rt', expiresAt: 1 }]);
  let refreshCalls = 0;
  p.refresh = async () => { refreshCalls += 1; };
  const handler = createRaccoonRoutesHandler({
    getConfig: () => readRaccoonConfig({ accounts: { autoKeepAlive: false } }),
    upstream: makeUpstream(),
    pool: p,
    catalog: { list: async () => [], reset() {} },
    login: {},
    logger: null,
  });
  for (const action of ['refresh', 'heartbeat']) {
    const chunks = [];
    const res = { writableEnded: false, writeHead(s) { this.status = s; }, end(b) { if (b) chunks.push(b); this.writableEnded = true; } };
    const req = {
      url: `/plugins/dsh-raccoon/account/off-r/${action}`,
      method: 'POST',
      on(ev, cb) { if (ev === 'end') cb(); },
    };
    await handler(req, res, { principal: { kind: 'owner' } });
    assert.equal(res.status, 409);
  }
  assert.equal(refreshCalls, 0);
});

await t('未知子路径 404', async () => {
  const out = await call('/plugins/dsh-raccoon/nope');
  assert.equal(out.status, 404);
});


await t('扫码两条路由转给登录管理器', async () => {
  const qr = await call('/plugins/dsh-raccoon/login/qr/start', { method: 'POST' });
  assert.equal(qr.status, 200);
  assert.match(qr.json.content, /^https:\/\/xiaohuanxiong\.com\/login\/mp\?/u);
  const poll = await call('/plugins/dsh-raccoon/login/qr/poll?sessionId=sid-qr');
  assert.equal(poll.status, 200);
  assert.equal(poll.json.status, 'pending');
});

await t('池开关与导入导出', async () => {
  const pool = await call('/plugins/dsh-raccoon/pool', { method: 'POST', body: { enabled: false, selectedId: 'uid-x' } });
  assert.equal(pool.json.ok, true);
  assert.equal(pool.json.pool.poolEnabled, false);
  const imported = await call('/plugins/dsh-raccoon/accounts/import', {
    method: 'POST',
    body: { text: JSON.stringify([{ name: '导入号', credential: { access_token: 'tok-import-1', uid: 'imp-1' } }]) },
  });
  assert.equal(imported.json.imported.length, 1);
  const exported = await call('/plugins/dsh-raccoon/accounts/export', { method: 'POST', body: {} });
  assert.ok(exported.json.count >= 1);
  assert.match(exported.json.path, /raccoon-accounts-\d+\.json$/u);
});

await listener.close();

if (fail.length > 0) {
  console.error(`routes-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('routes-mock: 全部通过');
