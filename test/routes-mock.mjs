// 面板路由：起真 HTTP 服务挂载 handler，验证鉴权、过滤、代理与错误映射。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import http from 'node:http';

const { readRaccoonConfig } = await import('../src/config.js');
const { createQuotaCache, createRaccoonRoutesHandler } = await import('../src/routes.js');
const { createCatalog } = await import('../src/catalog.js');
const { GatewayError } = await import('../src/gateway.js');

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

const PROVIDERS = {
  targets: ['raccoon:cn', 'workbuddy:cn'],
  accounts: [
    {
      account_id: 'rac-1',
      targets: ['raccoon:cn'],
      name: '小浣熊 A',
      validated: true,
      priority: 3,
      groups: ['主号'],
      models: [{ id: 'glm-5' }, { id: 'vl-2' }],
      blocked_models: ['sleepy'],
      quota: {
        snapshot: {
          unit: 'points',
          balance: 1200,
          used: 300,
          total: 1500,
          fetched_at: '2026-12-28T09:00:00Z',
          packages: [
            { name: '每日积分', unit: 'points', total: 200 },
            { name: '隐藏包', unit: 'points', total: 9, hidden: true },
          ],
        },
        checked_at: '2026-12-28T09:00:00Z',
      },
      last_checkin: { done: true },
    },
    { account_id: 'rac-2', targets: ['raccoon:cn'], name: '小浣熊 B（停用）', disabled: true, quota: { snapshot: { balance: 80, unit: 'points' } } },
    { account_id: 'wb-1', targets: ['workbuddy:cn'], name: 'WorkBuddy 号（不该出现）', quota: { snapshot: { balance: 9999 } } },
  ],
  usage: [{ target: 'raccoon:cn', account_id: 'rac-1', model: 'glm-5', requests: 12, failed: 1, prompt_tokens: 900, completion_tokens: 300, charge: 0.4, unit: '积分' }],
};

function buildHarness({ broken = false } = {}) {
  const calls = [];
  const cfg = readRaccoonConfig({ baseUrl: 'http://gateway.test', apiKey: 'sk-topsecret-123456' });
  const gateway = {
    async panelGet(path) {
      calls.push({ kind: 'panelGet', path });
      if (broken) throw new GatewayError('网关挂了', { code: 'SERVER', status: 500, retriable: true });
      if (path.startsWith('/panel/api/providers')) return PROVIDERS;
      if (path.startsWith('/panel/api/logs')) return { entries: [{ at: 1, level: 'info', text: 'raccoon ok' }] };
      return {};
    },
    async panelRequest(method, path, body) {
      calls.push({ kind: 'panelRequest', method, path, body });
      return { ok: true };
    },
    async overview() {
      return { version: '1.16.1', total: 2, healthy: 2, accounts: [{ uid: 'wb' }], model_locks: { 'glm-5': 1 }, proxies: { pools: 1 } };
    },
    async chatOnce(body) {
      calls.push({ kind: 'chatOnce', body });
      return { choices: [{ message: { content: 'OK' } }], usage: { prompt_tokens: 2, completion_tokens: 1, total_tokens: 3 } };
    },
    async listModels() {
      if (broken) throw new GatewayError('目录不可用', { code: 'TRANSPORT' });
      return [
        { id: 'raccoon:cn:glm-5', name: 'GLM-5', supports_images: false },
        { id: 'raccoon:cn:vl-2', name: 'VL-2', supports_images: true },
        { id: 'workbuddy:cn:hy3', name: 'HY3' },
      ];
    },
  };
  const catalog = createCatalog({ gateway, getConfig: () => cfg, logger: null });
  const quotaCache = createQuotaCache({ gateway, getConfig: () => cfg });
  const handler = createRaccoonRoutesHandler({ getConfig: () => cfg, gateway, catalog, quotaCache, logger: null });
  return { handler, calls, quotaCache, catalog };
}

function serve(handler) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      handler(req, res, { principal: { kind: req.headers['x-fake-peer'] === 'guest' ? 'guest' : 'owner' } })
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

const harness = buildHarness();
const listener = await serve(harness.handler);

async function get(path, { guest = false, method = 'GET', body } = {}) {
  const response = await fetch(`${listener.base}${path}`, {
    method,
    ...(body === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    ...(guest ? { headers: { 'x-fake-peer': 'guest' } } : {}),
  });
  return { status: response.status, json: await response.json().catch(() => null) };
}

await t('非 owner peer 一律 403', async () => {
  const out = await get('/plugins/dsh-raccoon/state', { guest: true });
  assert.equal(out.status, 403);
  assert.equal(out.json.error, 'owner-only');
});

await t('GET /state 给出模型与账号，且绝不回传密钥', async () => {
  const out = await get('/plugins/dsh-raccoon/state');
  assert.equal(out.status, 200);
  assert.deepEqual(out.json.models.map((m) => m.id), ['raccoon:cn:glm-5', 'raccoon:cn:vl-2']);
  assert.deepEqual(out.json.accounts.map((a) => a.id), ['rac-1', 'rac-2']);
  assert.equal(out.json.totals.points, 1280);
  assert.equal(out.json.totals.usable, 1);
  assert.equal(out.json.accounts[0].quota.packages.length, 1, 'hidden 包被过滤');
  assert.equal(out.json.accounts[0].priority, 3);
  assert.equal(out.json.usage[0].model, 'glm-5');
  const raw = JSON.stringify(out.json);
  assert.ok(!raw.includes('sk-topsecret-123456'), '响应里不得出现网关密钥');
  assert.equal(out.json.hasApiKey, true);
  assert.equal(out.json.quotaPill, true, '胶囊开关要下发给前端');
  assert.equal(out.json.lowPointsThreshold, 100);
});

await t('providers 结果被缓存，refresh 才穿透', async () => {
  const before = harness.calls.filter((c) => c.kind === 'panelGet' && c.path.startsWith('/panel/api/providers')).length;
  await get('/plugins/dsh-raccoon/state');
  const afterCacheHit = harness.calls.filter((c) => c.kind === 'panelGet' && c.path.startsWith('/panel/api/providers')).length;
  assert.equal(afterCacheHit, before, 'TTL 内不该重复打网关');
  await get('/plugins/dsh-raccoon/refresh', { method: 'POST' });
  const afterRefresh = harness.calls.filter((c) => c.kind === 'panelGet' && c.path.startsWith('/panel/api/providers')).length;
  assert.equal(afterRefresh, before + 1);
});

await t('POST /test 走非流式并回报延迟', async () => {
  const out = await get('/plugins/dsh-raccoon/test', { method: 'POST', body: { prompt: 'ping' } });
  assert.equal(out.json.ok, true);
  assert.equal(out.json.reply, 'OK');
  assert.equal(harness.calls.at(-1).kind, 'chatOnce');
  assert.equal(harness.calls.at(-1).body.messages.at(-1).content, 'ping');
});

await t('账号操作映射到网关私有路径', async () => {
  const out = await get(`/plugins/dsh-raccoon/account/${encodeURIComponent('rac-1')}`, { method: 'POST', body: { action: 'quota', force: true } });
  assert.equal(out.status, 200);
  const call = harness.calls.at(-1);
  assert.equal(call.path, '/panel/api/providers/accounts/rac-1/quota');
  assert.deepEqual(call.body, { force: true });

  const bad = await get('/plugins/dsh-raccoon/account/rac-1', { method: 'POST', body: { action: 'drop-table' } });
  assert.equal(bad.status, 400);
});

await t('未知子路径 404', async () => {
  const out = await get('/plugins/dsh-raccoon/nope');
  assert.equal(out.status, 404);
});

await t('网关异常时 /state 仍可出（带 panelError），硬失败路径映射 502', async () => {
  const broken = buildHarness({ broken: true });
  const listener2 = await serve(broken.handler);
  const state = await fetch(`${listener2.base}/plugins/dsh-raccoon/state`).then(async (r) => ({ status: r.status, json: await r.json() }));
  assert.equal(state.status, 200);
  assert.match(state.json.panelError, /网关挂了/u);
  assert.equal(state.json.imageMode, 'auto');
  const logs = await fetch(`${listener2.base}/plugins/dsh-raccoon/logs`).then(async (r) => ({ status: r.status, json: await r.json() }));
  assert.equal(logs.status, 502);
  assert.equal(logs.json.code, 'SERVER');
  await listener2.close();
});

await t('/overview 只回概况，不夹带账号明细', async () => {
  const out = await get('/plugins/dsh-raccoon/overview');
  assert.equal(out.json.version, '1.16.1');
  assert.equal(out.json.workbuddyAccounts, 1);
  assert.deepEqual(out.json.totals, { total: 2, healthy: 2, cooling: 0, disabled: 0, paused: 0, proxyBlocked: 0 });
  assert.deepEqual(out.json.modelLocks, { 'glm-5': 1 });
});

await listener.close();

if (fail.length > 0) {
  console.error(`routes-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('routes-mock: 全部通过');
