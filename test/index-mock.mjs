// Host 装配：假 ctx + 真 HTTP 假网关，验证 provider 注册、目录预热、面板路由与停用行为。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import http from 'node:http';

const plugin = await import('../src/index.js');
const { readRaccoonConfig } = await import('../src/config.js');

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

const MODEL_ROWS = [
  { id: 'raccoon:cn:glm-5', name: 'GLM-5', supports_reasoning: true, reasoning_supported_efforts: ['low', 'high'], max_allowed_size: 200000 },
  { id: 'raccoon:cn:vl-2', name: 'VL-2', supports_images: true },
  { id: 'workbuddy:cn:hy3', name: 'HY3' },
];
const PROVIDER_ROWS = [
  { account_id: 'rac-1', targets: ['raccoon:cn'], name: '小浣熊 A', validated: true, quota: { snapshot: { balance: 500, unit: 'points' } } },
];

function startGateway() {
  const seen = [];
  const server = http.createServer((req, res) => {
    let raw = '';
    req.on('data', (piece) => { raw += piece; });
    req.on('end', () => {
      seen.push({ url: req.url, auth: req.headers.authorization, body: raw });
      if (req.url === '/v1/models') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ object: 'list', data: MODEL_ROWS }));
        return;
      }
      if (req.url === '/panel/api/providers') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ targets: ['raccoon:cn'], accounts: PROVIDER_ROWS, usage: [] }));
        return;
      }
      if (req.url === '/panel/api/overview') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ version: '1.16.1', total: 1, healthy: 1, accounts: [], model_locks: null, proxies: null }));
        return;
      }
      if (req.url === '/v1/chat/completions') {
        const stream = (() => { try { return JSON.parse(raw).stream; } catch { return false; } })();
        if (stream) {
          res.writeHead(200, { 'content-type': 'text/event-stream' });
          res.write('data: {"choices":[{"delta":{"content":"你好"}}]}\n\n');
          res.end('data: {"choices":[{"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":5,"completion_tokens":2,"total_tokens":7}}\n\ndata: [DONE]\n\n');
          return;
        }
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ choices: [{ message: { content: 'OK' } }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } }));
        return;
      }
      res.writeHead(404, { 'content-type': 'application/json' });
      res.end('{}');
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({
      baseUrl: `http://127.0.0.1:${server.address().port}`,
      seen,
      close: () => new Promise((r) => server.close(r)),
    }));
  });
}

/** 造一个最小可用的 cordis ctx。 */
function fakeCtx() {
  const captured = {
    adapters: [],
    directory: [],
    emits: [],
    effects: [],
    routes: [],
    disposed: 0,
  };
  const ctx = {
    logger: { info: () => {}, warn: () => {}, error: () => {} },
    emit: (event, payload) => captured.emits.push({ event, payload }),
    effect: (fn, label) => { captured.effects.push({ fn, label }); },
    inject: (deps, callback) => {
      if (deps.includes('webServer')) {
        const webCtx = {
          get: (name) => (name === 'webServer' ? webServer : undefined),
          effect: (fn, label) => { captured.effects.push({ fn: () => fn, label }); },
        };
        const webServer = {
          register: (entry) => {
            captured.routes.push(entry);
            return () => { captured.disposed += 1; };
          },
        };
        callback(webCtx);
      }
      return { dispose: () => {} };
    },
    get: (name) => (name === 'attachments' ? undefined : undefined),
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

async function waitFor(predicate, timeoutMs = 4000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (predicate()) return true;
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
  return predicate();
}

const gateway = await startGateway();

await t('导出契约：name / inject / Config / apply', () => {
  assert.equal(plugin.name, 'llm-raccoon');
  assert.deepEqual(plugin.inject, ['llm']);
  assert.equal(typeof plugin.apply, 'function');
  assert.equal(plugin.Config.type, 'object');
});

await t('启用时注册 provider 与可配置目录', async () => {
  const config = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  ctx.config = config;
  plugin.apply(ctx, config);
  assert.equal(captured.adapters.length, 1);
  assert.deepEqual(captured.adapters[0].providers, ['raccoon']);
  assert.deepEqual(captured.directory[0], [
    { provider: 'raccoon', displayName: '商汤小浣熊', settingsNs: 'dsh-raccoon', settingsPath: [] },
  ]);
  assert.equal(captured.routes.length, 1);
  assert.equal(captured.routes[0].path, '/plugins/dsh-raccoon');
  const warmed = await waitFor(() => (captured.adapters[0].adapter ? true : false));
  assert.ok(warmed);
});

await t('目录预热后通知 GUI，且只列 raccoon 模型', async () => {
  const config = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, config);
  const notified = await waitFor(() => captured.emits.some((e) => e.event === 'llm/models-updated'));
  assert.ok(notified, '应发出 llm/models-updated');
  const adapter = captured.adapters[0].adapter;
  const models = await adapter.listModels('raccoon');
  assert.deepEqual(models.map((m) => m.id), ['raccoon:cn:glm-5', 'raccoon:cn:vl-2']);
});

await t('端到端：apply 出来的 adapter 能流式拿到内容', async () => {
  const config = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 }, retry: { maxAttempts: 0 } };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, config);
  const adapter = captured.adapters[0].adapter;
  const out = [];
  for await (const chunk of adapter.stream({
    provider: 'raccoon',
    model: 'raccoon:cn:glm-5',
    messages: [{ role: 'user', content: [{ type: 'text', text: '在吗' }] }],
  })) out.push(chunk);
  const text = out.filter((c) => c.type === 'text-delta').map((c) => c.text).join('');
  assert.equal(text, '你好');
  assert.deepEqual(out.at(-1).reason, { kind: 'stop' });
  const call = gateway.seen.filter((row) => row.url === '/v1/chat/completions').at(-1);
  assert.equal(call.auth, 'Bearer sk-abc');
  assert.match(JSON.parse(call.body).model, /^raccoon:cn:/u);
});

await t('面板路由经 apply 挂载后可访问并带账号', async () => {
  const config = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, config);
  const route = captured.routes[0];
  const fakeRes = makeRes();
  await route.handler({ url: '/plugins/dsh-raccoon/state', method: 'GET' }, fakeRes.res, { principal: { kind: 'owner' } });
  const payload = JSON.parse(fakeRes.body());
  assert.equal(payload.baseUrl, gateway.baseUrl);
  assert.deepEqual(payload.accounts.map((a) => a.id), ['rac-1']);
  assert.equal(payload.totals.points, 500);
  assert.ok(!JSON.stringify(payload).includes('sk-abc'), '路由响应不得含密钥');
});

await t('停用配置不注册任何东西', () => {
  const config = { enabled: false, baseUrl: gateway.baseUrl, apiKey: 'x' };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, config);
  assert.equal(captured.adapters.length, 0);
  assert.equal(captured.directory.length, 0);
});

await t('网关不可达时 apply 不抛错，目录为空并留有错误', async () => {
  const config = { enabled: true, baseUrl: 'http://127.0.0.1:1', apiKey: '', catalog: { ttlMs: 0 }, timeouts: { catalogMs: 1500 }, panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  assert.doesNotThrow(() => plugin.apply(ctx, config));
  const adapter = captured.adapters[0].adapter;
  const models = await adapter.listModels('raccoon');
  assert.deepEqual(models, []);
});

await t('baseUrl 变更后目录缓存失效', async () => {
  const mutable = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, mutable);
  const adapter = captured.adapters[0].adapter;
  await waitFor(() => (adapter.listModels('raccoon'), true));
  const first = gateway.seen.filter((row) => row.url === '/v1/models').length;
  mutable.baseUrl = 'http://127.0.0.1:1';
  const after = await adapter.listModels('raccoon');
  assert.deepEqual(after, [], '换了地址不该沿用旧目录');
  assert.ok(gateway.seen.filter((row) => row.url === '/v1/models').length > first);
});

await t('配置读取层被 apply 复用（同一份 config 对象热更新）', async () => {
  const mutable = { enabled: true, baseUrl: gateway.baseUrl, apiKey: 'sk-abc', panel: { quotaRefreshMinutes: 0 } };
  const { ctx, captured } = fakeCtx();
  plugin.apply(ctx, mutable);
  const adapter = captured.adapters[0].adapter;
  await waitFor(() => readRaccoonConfig(mutable).enabled === true);
  mutable.images = { mode: 'off' };
  const models = await adapter.listModels('raccoon');
  const vl = models.find((m) => m.id === 'raccoon:cn:vl-2');
  assert.deepEqual(vl.inputModalities, ['text'], '关掉图片后视觉模型也应声明 text-only');
});

gateway.close().catch(() => {});

function makeRes() {
  const chunks = [];
  return {
    res: {
      writableEnded: false,
      writeHead(status, headers) {
        this.statusCode = status;
        this.headers = headers;
      },
      end(payload) {
        if (payload !== undefined) chunks.push(Buffer.isBuffer(payload) ? payload.toString('utf8') : String(payload));
        this.writableEnded = true;
      },
      on() {},
      once() {},
      emit() {},
      destroy() {},
    },
    body: () => chunks.join(''),
  };
}

if (fail.length > 0) {
  console.error(`index-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('index-mock: 全部通过');
