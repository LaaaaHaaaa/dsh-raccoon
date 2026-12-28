// Host 装配：假 ctx + 假上游，验证 provider 注册、目录预热、面板路由与停用行为。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

// 隔离插件状态与账号文件，避免读到本机真实账号。
process.env.RACCOON_STATE_FILE = path.join(os.tmpdir(), `raccoon-state-index-${process.pid}.json`);
process.env.RACCOON_ACCOUNTS_FILE = path.join(os.tmpdir(), `raccoon-accounts-index-${process.pid}.json`);

const plugin = await import('../src/index.js');
const { makeAccount } = await import('./_env.mjs');

/** 本地假官方站点：只回目录 / 余额 / 用户信息。 */
const official = await new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    const send = (payload) => {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(payload));
    };
    if (req.url === '/api/web/llm/v2/model_catalog') {
      return send({ code: 0, data: { categories: [{ type: 'chat', models: [{ model_name: 'glm-5', description: 'GLM-5', visible: true, params: { context_window: 200000 } }] }] } });
    }
    if (req.url === '/api/web/points/v1/balance') return send({ code: 0, data: { available_points: 4200 } });
    if (req.url === '/api/web/auth/v1/user_info') return send({ code: 0, data: { id: 'uid-1', name: '小浣熊 A' } });
    if (req.url === '/api/web/auth/v1/devices_current_heartbeat') return send({ code: 0, data: {} });
    return send({ code: 0, data: {} });
  });
  server.listen(0, '127.0.0.1', () => resolve({ baseUrl: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) }));
});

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

function memoryCredentials(seed = []) {
  const store = new Map();
  if (seed.length > 0) store.set('dsh-raccoon/pool', { kind: 'grant', payload: { accounts: seed } });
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

/** 最小 cordis ctx。 */
function fakeCtx({ credentials } = {}) {
  const captured = { adapters: [], directory: [], emits: [], effects: [], routes: [] };
  const webServer = {
    register: (entry) => {
      captured.routes.push(entry);
      return () => {};
    },
  };
  const ctx = {
    logger: { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} },
    emit: (event, payload) => captured.emits.push({ event, payload }),
    effect: (fn) => { captured.effects.push(fn); },
    inject: (deps, callback) => {
      if (deps.includes('webServer')) {
        callback({ get: (name) => (name === 'webServer' ? webServer : undefined), effect: (fn) => captured.effects.push(fn) });
      }
      return { dispose: () => {} };
    },
    get: (name) => (name === 'credentials' ? credentials : undefined),
    llm: {
      registerAdapter: (providers, adapter) => {
        captured.adapters.push({ providers, adapter });
        return Object.assign(() => {}, { replace: () => {} });
      },
      registerConfigurableProviders: (entries) => {
        captured.directory.push(entries);
        return { replace: () => {} };
      },
    },
    fiber: { entry: { options: { id: 'dsh-raccoon' } } },
  };
  return { ctx, captured };
}

function makeRes() {
  const chunks = [];
  return {
    res: {
      writableEnded: false,
      writeHead(status) { this.statusCode = status; },
      end(payload) { if (payload !== undefined) chunks.push(String(payload)); this.writableEnded = true; },
    },
    body: () => chunks.join(''),
  };
}

await t('导出契约', () => {
  assert.equal(plugin.name, 'llm-raccoon');
  assert.deepEqual(plugin.inject, ['llm']);
  assert.equal(typeof plugin.apply, 'function');
  assert.equal(plugin.Config.type, 'object');
});

await t('启用时注册 provider、可配置目录与面板路由', async () => {
  const credentials = memoryCredentials([makeAccount({ id: 'uid-1', name: '小浣熊 A' })]);
  const { ctx, captured } = fakeCtx({ credentials });
  plugin.apply(ctx, { enabled: true, baseUrl: official.baseUrl });
  assert.equal(captured.adapters.length, 1);
  assert.deepEqual(captured.adapters[0].providers, ['raccoon']);
  assert.deepEqual(captured.directory[0], [
    { provider: 'raccoon', displayName: '商汤小浣熊', settingsNs: 'dsh-raccoon', settingsPath: [] },
  ]);
  assert.equal(captured.routes.length, 1);
  assert.equal(captured.routes[0].path, '/plugins/dsh-raccoon');
  // 等目录预热
  const ok = await waitFor(async () => {
    try {
      const models = await captured.adapters[0].adapter.listModels('raccoon');
      return models.length > 0;
    } catch {
      return false;
    }
  });
  assert.ok(ok, '目录应能读到 glm-5');
});

await t('面板路由经 apply 挂载后可访问，返回账号但不含令牌', async () => {
  const credentials = memoryCredentials([makeAccount({ id: 'uid-1', name: '小浣熊 A' })]);
  const { ctx, captured } = fakeCtx({ credentials });
  plugin.apply(ctx, { enabled: true, baseUrl: official.baseUrl });
  await new Promise((resolve) => setTimeout(resolve, 120));
  const route = captured.routes[0];
  const fakeRes = makeRes();
  await route.handler({ url: '/plugins/dsh-raccoon/state', method: 'GET' }, fakeRes.res, { principal: { kind: 'owner' } });
  const payload = JSON.parse(fakeRes.body());
  assert.equal(payload.provider, 'raccoon');
  assert.deepEqual(payload.accounts.map((a) => a.id), ['uid-1']);
  assert.ok(!JSON.stringify(payload).includes('token-access-1'));
});

await t('停用配置不注册任何东西', () => {
  const { ctx, captured } = fakeCtx({ credentials: memoryCredentials() });
  plugin.apply(ctx, { enabled: false, baseUrl: official.baseUrl });
  assert.equal(captured.adapters.length, 0);
  assert.equal(captured.directory.length, 0);
});

await t('全新安装（无账号）apply 不抛错，/state 提示要登录', async () => {
  const credentials = memoryCredentials();
  const { ctx, captured } = fakeCtx({ credentials });
  assert.doesNotThrow(() => plugin.apply(ctx, { enabled: true }));
  await new Promise((resolve) => setTimeout(resolve, 120));
  const fakeRes = makeRes();
  await captured.routes[0].handler({ url: '/plugins/dsh-raccoon/state', method: 'GET' }, fakeRes.res, { principal: { kind: 'owner' } });
  const payload = JSON.parse(fakeRes.body());
  assert.equal(payload.hasAccounts, false);
  assert.match(JSON.stringify(payload), /"accounts":\[\]/u);
});

await t('上游不可达时 apply 不抛错，目录为空', async () => {
  const credentials = memoryCredentials([makeAccount({ id: 'uid-1' })]);
  const { ctx, captured } = fakeCtx({ credentials });
  assert.doesNotThrow(() => plugin.apply(ctx, { enabled: true, baseUrl: 'http://127.0.0.1:1', timeouts: { catalogMs: 800 } }));
  const models = await captured.adapters[0].adapter.listModels('raccoon');
  assert.deepEqual(models, []);
});

async function waitFor(predicate, timeoutMs = 4000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return predicate();
}

if (fail.length > 0) {
  console.error(`index-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('index-mock: 全部通过');
await official.close();
process.exit(0);
