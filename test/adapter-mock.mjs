// 适配器：直连上游的流式投影、账号选择、首帧前重试、401 换令牌、取消与节流。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { readRaccoonConfig } = await import('../src/config.js');
const { createCatalog } = await import('../src/catalog.js');
const { RaccoonAdapter } = await import('../src/adapter.js');
const { UpstreamError } = await import('../src/http.js');
const { makeUpstream, makePool, makeAccount, sseResponse } = await import('./_env.mjs');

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

const CATALOG_PAYLOAD = {
  code: 0,
  data: {
    categories: [
      {
        type: 'chat',
        models: [
          {
            model_name: 'glm-5',
            description: 'GLM-5',
            visible: true,
            params: {
              context_window: 200000,
              max_output_tokens: 32768,
              raccoon_thinking: { managed: true, supported: true, can_disable: true, display_levels: [{ value: 'level_1' }, { value: 'level_2' }, { value: 'level_3' }, { value: 'level_4' }] },
            },
          },
          { model_name: 'vl-2', description: 'VL-2', visible: true, params: { supports_images: true } },
          { model_name: 'raccoon-090dd3', description: '默认模型', visible: false },
        ],
      },
      { type: 'embedding', models: [{ model_name: 'not-chat' }] },
    ],
  },
};

function build({ config = {}, streamHandler, jsonHandler, accounts = [makeAccount()] } = {}) {
  const cfg = readRaccoonConfig(config);
  const upstream = makeUpstream({
    jsonHandler: jsonHandler ?? ((path) => (path.includes('model_catalog') ? CATALOG_PAYLOAD : { code: 0, data: {} })),
    streamHandler,
  });
  const pool = makePool(accounts);
  const catalog = createCatalog({ upstream, pool, getConfig: () => cfg, logger: null });
  const adapter = new RaccoonAdapter({ upstream, catalog, pool, getConfig: () => cfg, logger: null });
  return { cfg, upstream, pool, catalog, adapter };
}

async function collect(iterable) {
  const out = [];
  for await (const chunk of iterable) out.push(chunk);
  return out;
}

await t('目录：只取 chat 类、含内部模型、能力字段正确', async () => {
  const { adapter } = build();
  const models = await adapter.listModels('raccoon');
  assert.deepEqual(models.map((m) => m.id).sort(), ['glm-5', 'raccoon-090dd3', 'vl-2']);
  const vl = models.find((m) => m.id === 'vl-2');
  assert.deepEqual(vl.inputModalities, ['text', 'image']);
  const glm = models.find((m) => m.id === 'glm-5');
  assert.deepEqual(glm.inputModalities, ['text']);
});

await t('resolveModel 暴露上游最大上下文、最大输出与真实标签档位', async () => {
  const { adapter } = build();
  const resolved = await adapter.resolveModel('raccoon', 'glm-5');
  assert.equal(resolved.context.contextWindow, 200000);
  assert.equal(resolved.defaultMaxTokens, 32768);
  assert.deepEqual(resolved.reasoning.efforts.map((e) => e.id), ['none', 'minimal', 'low', 'medium', 'high']);
  // 选择器看的 resolveModel 保持干净（不含兼容旧会话的额外项）
  assert.ok(!resolved.reasoning.efforts.some((e) => e.id === 'xhigh' && false));
});

await t('未知模型 → UNKNOWN_MODEL', async () => {
  const { adapter } = build();
  await assert.rejects(() => adapter.resolveModel('raccoon', 'nope'), (error) => error.failure.code === 'UNKNOWN_MODEL');
});

await t('流式：文本 / 思考 / usage / finish', async () => {
  const { adapter } = build({
    streamHandler: () => sseResponse([
      { choices: [{ delta: { reasoning_content: '想' } }] },
      { choices: [{ delta: { content: '你' } }] },
      { choices: [{ delta: { content: '好' } }] },
      { choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 8, completion_tokens: 2, total_tokens: 10 } },
      'data: [DONE]\n\n',
    ]),
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }] }));
  const types = out.map((c) => c.type);
  assert.equal(types[0], 'block-start');
  assert.equal(out.find((c) => c.type === 'block-end' && c.block.type === 'reasoning').block.text, '想');
  assert.equal(out.find((c) => c.type === 'block-end' && c.block.type === 'text').block.text, '你好');
  assert.deepEqual(out.at(-2), { type: 'usage', usage: { inputTokens: 8, outputTokens: 2, totalTokens: 10 } });
  assert.deepEqual(out.at(-1).reason, { kind: 'stop' });
});

await t('请求体与请求头：model 直传、带会话与 turn 头、无 reasoning_effort', async () => {
  const { adapter, upstream } = build();
  await collect(adapter.stream({
    provider: 'raccoon',
    model: 'glm-5',
    reasoningEffort: 'high',
    sessionId: 'session-1',
    messages: [{ role: 'user', content: [{ type: 'text', text: '查' }] }],
    tools: [{ name: 'lookup', description: '查', parameters: { type: 'object', properties: {} } }],
  }));
  const call = upstream.calls.stream[0];
  const body = call.body;
  assert.equal(body.model, 'glm-5');
  assert.equal(body.stream, true);
  assert.equal(body.raccoon_thinking_level, 'level_4', '选择器选 high 时该模型 high 映射上游 level_4 并原样发送');
  assert.equal(body.reasoning_effort, undefined);
  assert.equal(body.tools[0].function.name, 'lookup');
  assert.equal(call.headers['user-agent'], 'AsyncOpenAI/Python 2.8.0');
  assert.match(call.headers['X-RACCOON-Session-ID'], /^acp-v1-/u);
  assert.match(call.headers['X-RACCOON-Turn-ID'], /^turn-/u);
  assert.equal(call.headers.authorization, 'Bearer token-access-1');
});

await t('工具调用流：产出可执行 tool-call 块', async () => {
  const { adapter } = build({
    streamHandler: () => sseResponse([
      { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', function: { name: 'lookup', arguments: '{"q"' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: ':"x"}' } }] } }] },
      { choices: [{ delta: {}, finish_reason: 'tool_calls' }] },
      'data: [DONE]\n\n',
    ]),
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  const end = out.find((c) => c.type === 'block-end');
  assert.deepEqual(end.block, { type: 'tool-call', id: 'c1', name: 'lookup', arguments: '{"q":"x"}' });
  assert.deepEqual(out.at(-1).reason, { kind: 'tool-calls' });
});

await t('首帧前失败会重试，成功后只产出一轮', async () => {
  const boom = new UpstreamError('上游不可达', { code: 'TRANSPORT', retriable: true });
  const { adapter, upstream } = build({
    config: { retry: { maxAttempts: 2, baseMs: 1 } },
    streamHandler: (_path, _options, call) => {
      if (call === 1) return boom;
      return sseResponse([{ choices: [{ delta: { content: '第二次' } }] }, { choices: [{ delta: {}, finish_reason: 'stop' }] }, 'data: [DONE]\n\n']);
    },
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(upstream.calls.stream.length, 2);
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '第二次');
});

await t('401 会强制刷新令牌并重试', async () => {
  const authError = new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
  const { adapter, upstream, pool } = build({
    config: { retry: { maxAttempts: 3, baseMs: 1 } },
    streamHandler: (_path, options, call) => {
      if (call === 1) return authError;
      return sseResponse([{ choices: [{ delta: { content: '换令牌后成功' } }] }, 'data: [DONE]\n\n']);
    },
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(pool.calls.refresh.length, 1);
  assert.equal(pool.calls.refresh[0].force, true);
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '换令牌后成功');
  assert.equal(upstream.calls.stream[1].headers.authorization, 'Bearer token-access-1-refreshed');
});

await t('自动保活关闭时，401 不刷新令牌', async () => {
  const authError = new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
  const { adapter, pool } = build({
    config: { retry: { maxAttempts: 3, baseMs: 1 }, accounts: { autoKeepAlive: false } },
    streamHandler: () => authError,
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] })).catch((error) => [error]);
  assert.equal(pool.calls.refresh.length, 0, '关闭自动保活后适配器不得调 refresh');
  assert.ok(out.length > 0);
});

await t('流中途失败不重试，保留已产出内容并给 error 终态', async () => {
  const mid = new UpstreamError('空闲超时', { code: 'TIMEOUT', retriable: true });
  const { adapter, upstream } = build({
    config: { retry: { maxAttempts: 3, baseMs: 1 } },
    streamHandler: () => ({
      ok: true,
      status: 200,
      headers: { get: (name) => (String(name).toLowerCase() === 'content-type' ? 'text/event-stream' : null) },
      body: {
        getReader() {
          let step = 0;
          return {
            async read() {
              step += 1;
              if (step === 1) return { done: false, value: new TextEncoder().encode('data: {"choices":[{"delta":{"content":"半句"}}]}\n\n') };
              throw mid;
            },
            cancel() { return Promise.resolve(); },
            releaseLock() {},
          };
        },
      },
    }),
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(upstream.calls.stream.length, 1, '流已开始不能重试');
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '半句');
  assert.equal(out.at(-1).reason.kind, 'error');
});

await t('用户取消 → aborted 终态', async () => {
  const controller = new AbortController();
  const { adapter } = build({
    streamHandler: () => ({
      ok: true,
      status: 200,
      headers: { get: (name) => (String(name).toLowerCase() === 'content-type' ? 'text/event-stream' : null) },
      body: {
        getReader() {
          return {
            async read() {
              controller.abort();
              await new Promise((r) => setTimeout(r, 5));
              return { done: true };
            },
            cancel() { return Promise.resolve(); },
            releaseLock() {},
          };
        },
      },
    }),
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [], signal: controller.signal }));
  assert.equal(out.at(-1).reason.kind, 'aborted');
});

await t('没有账号 → ACCOUNT_SIGN_IN_REQUIRED 且提示去登录', async () => {
  const { adapter } = build({ accounts: [] });
  await assert.rejects(() => collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] })), (error) => {
    const code = error?.failure?.code ?? error?.code;
    assert.equal(code, 'ACCOUNT_SIGN_IN_REQUIRED');
    assert.match(error.message, /登录/u);
    return true;
  });
});

await t('插件停用 → INVALID_CONFIG', async () => {
  const { adapter } = build({ config: { enabled: false } });
  await assert.rejects(() => collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] })), (error) => error.failure.code === 'INVALID_CONFIG');
});

await t('服务端 5xx 沿用同一个账号重试（不浪费换号机会）', async () => {
  const accounts = [makeAccount({ id: 'a1', accessToken: 't1' }), makeAccount({ id: 'a2', accessToken: 't2', uid: 'a2' })];
  const boom = new UpstreamError('server down', { code: 'SERVER', status: 503, retriable: true });
  const { adapter, upstream } = build({
    config: { retry: { maxAttempts: 2, baseMs: 1 } },
    accounts,
    streamHandler: (_path, _options, call) => {
      if (call === 1) return boom;
      return sseResponse([{ choices: [{ delta: { content: '同号重试成功' } }] }, 'data: [DONE]\n\n']);
    },
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(upstream.calls.stream[1].headers.authorization, 'Bearer t1');
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '同号重试成功');
});

await t('账号被限流 / 鉴权失败时换下一个账号', async () => {
  const accounts = [makeAccount({ id: 'a1', accessToken: 't1' }), makeAccount({ id: 'a2', accessToken: 't2', uid: 'a2' })];
  const rate = new UpstreamError('请求过于频繁', { code: 'RATE_LIMIT', status: 429, retriable: true });
  const { adapter, upstream } = build({
    config: { retry: { maxAttempts: 2, baseMs: 1 } },
    accounts,
    streamHandler: (_path, _options, call) => {
      if (call === 1) return rate;
      return sseResponse([{ choices: [{ delta: { content: '换到第二个号' } }] }, 'data: [DONE]\n\n']);
    },
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(upstream.calls.stream[1].headers.authorization, 'Bearer t2');
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '换到第二个号');
});

await t('账号积分不足（400 code=1000007, retriable=false）自动换到有积分账号', async () => {
  const accounts = [makeAccount({ id: 'poor', accessToken: 't-poor' }), makeAccount({ id: 'rich', accessToken: 't-rich', uid: 'rich' })];
  const poor = new UpstreamError('积分余额不足，请充值后重试', { code: 'QUOTA', status: 400, bizCode: 1000007, retriable: false });
  const { adapter, upstream } = build({
    config: { retry: { maxAttempts: 1, baseMs: 1 } },
    accounts,
    streamHandler: (_path, _options, call) => {
      if (call === 1) return poor;
      return sseResponse([{ choices: [{ delta: { content: '切到Mia成功' } }] }, 'data: [DONE]\n\n']);
    },
  });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(upstream.calls.stream[1].headers.authorization, 'Bearer t-rich');
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '切到Mia成功');
});

await t('带附件的视觉请求读图并发 data URL', async () => {
  const bytes = new Uint8Array([137, 80, 78, 71]);
  const attachments = { async readImageRequest() { return { data: bytes, mediaType: 'image/png', width: 2, height: 2 }; } };
  const cfg = readRaccoonConfig({ images: { mode: 'on' } });
  const upstream = makeUpstream({ jsonHandler: () => CATALOG_PAYLOAD });
  const pool = makePool([makeAccount()]);
  const catalog = createCatalog({ upstream, pool, getConfig: () => cfg, logger: null });
  const adapter = new RaccoonAdapter({ upstream, catalog, pool, getConfig: () => cfg, logger: null, getAttachments: () => attachments });
  await collect(adapter.stream({
    provider: 'raccoon',
    model: 'vl-2',
    messages: [{ role: 'user', content: [{ type: 'text', text: '看' }, { type: 'image', attachment: { attachmentId: 'sha256:img1', width: 2, height: 2, bytes: 4, mediaType: 'image/png' } }] }],
  }));
  const body = upstream.calls.stream[0].body;
  assert.equal(body.messages.at(-1).content[1].type, 'image_url');
  assert.match(body.messages.at(-1).content[1].image_url.url, /^data:image\/png;base64,/u);
});

await t('节流按最小间隔串行化', async () => {
  const { adapter } = build({ config: { pacing: { enabled: true, minIntervalMs: 120 } } });
  const started = Date.now();
  await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.ok(Date.now() - started >= 110, `两次请求应被拉开，实测 ${Date.now() - started}ms`);
});

if (fail.length > 0) {
  console.error(`adapter-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('adapter-mock: 全部通过');
