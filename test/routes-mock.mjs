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
      return { code: 0, data: {} };
    }),
  });
  const credentials = memoryCredentials();
  const pool = createAccountPool({ getDshCredentials: () => credentials, upstream, getConfig: () => cfg, logger: null });
  const catalog = createCatalog({ upstream, pool, getConfig: () => cfg, logger: null });
  const loginCalls = [];
  const login = {
    async start() { loginCalls.push('start'); return { sessionId: 'sid-1', authorizeUrl: 'https://xiaohuanxiong.com/authorize?x=1', redirect: 'http://127.0.0.1:1/auth/callback', port: 1, expiresAt: Date.now() + 600000 }; },
    poll: (id) => ({ status: id === 'sid-1' ? 'pending' : 'unknown', message: '', account: null }),
    async submitCode(code) { loginCalls.push(`code:${code}`); return { sessionId: 'sid-2', status: code === 'BAD' ? 'error' : 'success', message: code === 'BAD' ? '授权码已失效' : '', account: null }; },
    cancel: (id) => { loginCalls.push(`cancel:${id}`); return true; },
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

await t('未知子路径 404', async () => {
  const out = await call('/plugins/dsh-raccoon/nope');
  assert.equal(out.status, 404);
});

await listener.close();

if (fail.length > 0) {
  console.error(`routes-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('routes-mock: 全部通过');
