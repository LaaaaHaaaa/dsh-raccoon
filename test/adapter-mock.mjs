// 适配器：用假网关验证目录投影、模型解析、流式投影、重试纪律与图片路径。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { readRaccoonConfig } = await import('../src/config.js');
const { createCatalog } = await import('../src/catalog.js');
const { RaccoonAdapter } = await import('../src/adapter.js');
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

/** 造一个 fetch Response 形状的对象，body 是 SSE 文本片段的异步流。 */
function sseResponse(frames, { error } = {}) {
  const encoder = new TextEncoder();
  const payload = frames.map((frame) => (typeof frame === 'string' ? frame : `data: ${JSON.stringify(frame)}\n\n`));
  if (error !== undefined) payload.push(`data: ${JSON.stringify(error)}\n\n`);
  let index = 0;
  return {
    ok: true,
    status: 200,
    body: {
      getReader() {
        return {
          async read() {
            if (index >= payload.length) return { done: true, value: undefined };
            const piece = payload[index];
            index += 1;
            return { done: false, value: encoder.encode(piece) };
          },
          cancel() {
            index = payload.length;
            return Promise.resolve();
          },
          releaseLock() {},
        };
      },
    },
  };
}

const GATEWAY_MODELS = {
  object: 'list',
  data: [
    { id: 'raccoon:cn:glm-5', name: 'GLM-5', description: '通用', supports_reasoning: true, supports_tool_call: true, reasoning_supported_efforts: ['low', 'medium', 'high'], reasoning_default_effort: 'medium', max_allowed_size: 200000 },
    { id: 'raccoon:cn:vl-2', name: 'VL-2', supports_images: true, supports_reasoning: false },
    { id: 'raccoon:cn:blocked', name: '被停用的' },
    { id: 'workbuddy:cn:hy3', name: 'WorkBuddy 模型（不该出现）' },
  ],
};

/** 可编程假网关。 */
function fakeGateway(overrides = {}) {
  const state = { chatCalls: [], openCalls: [], ...overrides };
  return {
    state,
    async listModels() {
      return GATEWAY_MODELS.data;
    },
    async openChatStream(body, signal) {
      state.openCalls.push(body);
      const handler = state.onOpen ?? (() => sseResponse([
        { choices: [{ delta: { content: '好' } }] },
        { choices: [{ delta: {}, finish_reason: 'stop' }] },
        'data: [DONE]\n\n',
      ]));
      const result = handler(body, state.openCalls.length, signal);
      if (result instanceof Error) throw result;
      return result;
    },
    async chatOnce(body) {
      state.chatCalls.push(body);
      return { choices: [{ message: { content: 'OK' } }], usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 } };
    },
    async panelGet() {
      return { accounts: [] };
    },
    async overview() {
      return { version: 'test', accounts: [] };
    },
  };
}

function buildAdapter({ config = {}, gateway = fakeGateway(), attachments } = {}) {
  const cfg = readRaccoonConfig(config);
  const getCfg = () => cfg;
  const cat = createCatalog({ gateway, getConfig: getCfg, logger: null });
  const adapter = new RaccoonAdapter({ gateway, catalog: cat, getConfig: getCfg, logger: null, getAttachments: () => attachments });
  return { adapter, catalog: cat, cfg, gateway };
}

async function collect(iterable) {
  const out = [];
  for await (const chunk of iterable) out.push(chunk);
  return out;
}

await t('listModels 只列 raccoon 通道并带 DSH 元数据', async () => {
  const { adapter } = buildAdapter();
  const models = await adapter.listModels('raccoon');
  assert.deepEqual(models.map((m) => m.id), ['raccoon:cn:blocked', 'raccoon:cn:glm-5', 'raccoon:cn:vl-2']);
  const glm = models.find((m) => m.id === 'raccoon:cn:glm-5');
  assert.equal(glm.provider, 'raccoon');
  assert.deepEqual(glm.inputModalities, ['text']);
  const vl = models.find((m) => m.id === 'raccoon:cn:vl-2');
  assert.deepEqual(vl.inputModalities, ['text', 'image']);
});

await t('黑名单与图片模式影响目录', async () => {
  const { adapter } = buildAdapter({ config: { modelBlocklist: ['blocked'], images: { mode: 'off' } } });
  const models = await adapter.listModels('raccoon');
  assert.ok(!models.some((m) => m.id.includes('blocked')));
  const vl = models.find((m) => m.id === 'raccoon:cn:vl-2');
  assert.deepEqual(vl.inputModalities, ['text']);
});

await t('resolveModel 暴露上下文、默认输出与思考档位', async () => {
  const { adapter } = buildAdapter();
  const resolved = await adapter.resolveModel('raccoon', 'raccoon:cn:glm-5');
  assert.equal(resolved.context.contextWindow, 200000);
  assert.equal(resolved.defaultMaxTokens, 32768);
  assert.deepEqual(resolved.reasoning.efforts.map((e) => e.id), ['low', 'medium', 'high']);
  assert.equal(resolved.reasoning.defaultEffort, 'medium');
});

await t('未知模型 → UNKNOWN_MODEL', async () => {
  const { adapter } = buildAdapter();
  await assert.rejects(() => adapter.resolveModel('raccoon', 'nope'), (error) => {
    assert.equal(error.failure.code, 'UNKNOWN_MODEL');
    return true;
  });
});

await t('裸模型名也能解析到默认通道', async () => {
  const { adapter } = buildAdapter();
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'glm-5', messages: [] }));
  assert.equal(out.at(-1).type, 'finish');
});

await t('流式：文本 → block-start/delta/end + usage + finish', async () => {
  const gateway = fakeGateway({
    onOpen: () => sseResponse([
      { choices: [{ delta: { content: '你' } }] },
      { choices: [{ delta: { content: '好' } }] },
      { choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 8, completion_tokens: 2, total_tokens: 10 } },
      'data: [DONE]\n\n',
    ]),
  });
  const { adapter } = buildAdapter({ gateway });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }] }));
  assert.equal(out[0].type, 'block-start');
  assert.equal(out[0].blockType, 'text');
  assert.equal(out.filter((c) => c.type === 'text-delta').length, 2);
  const end = out.find((c) => c.type === 'block-end');
  assert.equal(end.block.text, '你好');
  assert.deepEqual(out.at(-2), { type: 'usage', usage: { inputTokens: 8, outputTokens: 2, totalTokens: 10 } });
  assert.deepEqual(out.at(-1).reason, { kind: 'stop' });
});

await t('请求体：模型 id 带通道前缀，工具与思考档位一起下发', async () => {
  const gateway = fakeGateway();
  const { adapter } = buildAdapter({ gateway });
  await collect(adapter.stream({
    provider: 'raccoon',
    model: 'raccoon:cn:glm-5',
    reasoningEffort: 'high',
    messages: [{ role: 'user', content: [{ type: 'text', text: '查' }] }],
    tools: [{ name: 'lookup', description: '查', parameters: { type: 'object', properties: {} } }],
  }));
  const body = gateway.state.openCalls[0];
  assert.equal(body.model, 'raccoon:cn:glm-5');
  assert.equal(body.reasoning_effort, 'high');
  assert.equal(body.raccoon_thinking_level, 'level_4');
  assert.equal(body.tools[0].function.name, 'lookup');
  assert.equal(body.stream, true);
});

await t('工具调用流：产出 tool-call 块与 tool-calls 终态', async () => {
  const gateway = fakeGateway({
    onOpen: () => sseResponse([
      { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', function: { name: 'lookup', arguments: '{"q"' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: ':"x"}' } }] } }] },
      { choices: [{ delta: {}, finish_reason: 'tool_calls' }] },
      'data: [DONE]\n\n',
    ]),
  });
  const { adapter } = buildAdapter({ gateway });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  const end = out.find((c) => c.type === 'block-end');
  assert.deepEqual(end.block, { type: 'tool-call', id: 'c1', name: 'lookup', arguments: '{"q":"x"}' });
  assert.deepEqual(out.at(-1).reason, { kind: 'tool-calls' });
});

await t('首帧前失败会重试，成功后只产出一轮内容', async () => {
  const gatewayError = new GatewayError('网关不可达', { code: 'TRANSPORT', retriable: true });
  const gateway = fakeGateway({
    onOpen: (_body, call) => {
      if (call === 1) throw gatewayError;
      return sseResponse([
        { choices: [{ delta: { content: '第二次成功' } }] },
        { choices: [{ delta: {}, finish_reason: 'stop' }] },
        'data: [DONE]\n\n',
      ]);
    },
  });
  const { adapter } = buildAdapter({ gateway, config: { retry: { maxAttempts: 2, baseMs: 1 } } });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  assert.equal(gateway.state.openCalls.length, 2);
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '第二次成功');
});

await t('不可重试的错误直接上抛（不浪费重试次数）', async () => {
  const authError = new GatewayError('invalid api key', { code: 'AUTH', status: 401, retriable: false });
  const gateway = fakeGateway({ onOpen: () => { throw authError; } });
  const { adapter } = buildAdapter({ gateway, config: { retry: { maxAttempts: 3, baseMs: 1 } } });
  await assert.rejects(() => collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] })), (error) => {
    assert.equal(error.failure.code, 'AUTH');
    return true;
  });
  assert.equal(gateway.state.openCalls.length, 1);
});

await t('流中途失败不重试，终态记 error 并保留已产出内容', async () => {
  const midError = new GatewayError('空闲超时', { code: 'TIMEOUT', retriable: true });
  const gateway = fakeGateway({
    onOpen: (body, call) => {
      if (call === 1) {
        return {
          ok: true,
          body: {
            getReader() {
              let step = 0;
              return {
                async read() {
                  step += 1;
                  if (step === 1) return { done: false, value: new TextEncoder().encode('data: {"choices":[{"delta":{"content":"半句"}}]}\n\n') };
                  throw midError;
                },
                cancel() { return Promise.resolve(); },
                releaseLock() {},
              };
            },
          },
        };
      }
      return sseResponse([{ choices: [{ delta: { content: '不该被请求' } }] }, 'data: [DONE]\n\n']);
    },
  });
  const { adapter } = buildAdapter({ gateway, config: { retry: { maxAttempts: 3, baseMs: 1 } } });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  assert.equal(gateway.state.openCalls.length, 1, '流已开始就不能重试');
  assert.equal(out.find((c) => c.type === 'block-end').block.text, '半句');
  assert.equal(out.at(-1).reason.kind, 'error');
});

await t('用户取消 → aborted 终态', async () => {
  const controller = new AbortController();
  const gateway = fakeGateway({
    onOpen: () => ({
      ok: true,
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
  const { adapter } = buildAdapter({ gateway });
  const out = await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [], signal: controller.signal }));
  assert.equal(out.at(-1).reason.kind, 'aborted');
});

await t('插件被停用 → INVALID_CONFIG', async () => {
  const { adapter } = buildAdapter({ config: { enabled: false } });
  await assert.rejects(() => collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] })), (error) => {
    assert.equal(error.failure.code, 'INVALID_CONFIG');
    return true;
  });
});

await t('带附件的视觉请求会读取归一化图片并发 data URL', async () => {
  const gateway = fakeGateway();
  const bytes = new Uint8Array([137, 80, 78, 71]);
  const attachments = {
    async readImageRequest(ref) {
      return { data: bytes, mediaType: 'image/png', width: 2, height: 2 };
    },
  };
  const { adapter } = buildAdapter({ gateway, attachments, config: { images: { mode: 'on' } } });
  await collect(adapter.stream({
    provider: 'raccoon',
    model: 'raccoon:cn:vl-2',
    messages: [{ role: 'user', content: [{ type: 'text', text: '看' }, { type: 'image', attachment: { attachmentId: 'sha256:img1', width: 2, height: 2, bytes: 4, mediaType: 'image/png' } }] }],
  }));
  const content = gateway.state.openCalls[0].messages.at(-1).content;
  assert.equal(content[1].type, 'image_url');
  assert.match(content[1].image_url.url, /^data:image\/png;base64,/u);
});

await t('prepareCall 绑定同一代目录，避免热更新串代', async () => {
  const { adapter } = buildAdapter();
  const prepared = await adapter.prepareCall('raccoon', 'raccoon:cn:glm-5');
  assert.equal(prepared.model.id, 'raccoon:cn:glm-5');
  const out = await collect(prepared.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  assert.equal(out.at(-1).type, 'finish');
});

await t('节流开关按最小间隔串行化请求', async () => {
  const gateway = fakeGateway();
  const { adapter } = buildAdapter({ gateway, config: { pacing: { enabled: true, minIntervalMs: 120 } } });
  const started = Date.now();
  await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  await collect(adapter.stream({ provider: 'raccoon', model: 'raccoon:cn:glm-5', messages: [] }));
  assert.ok(Date.now() - started >= 110, `两次请求间隔应被拉长，实测 ${Date.now() - started}ms`);
});

await t('refresh 会真的重打网关，且并发刷新只发一次', async () => {
  let count = 0;
  const gateway = fakeGateway();
  gateway.listModels = async () => {
    count += 1;
    await new Promise((resolve) => setTimeout(resolve, 20));
    return GATEWAY_MODELS.data;
  };
  const { catalog } = buildAdapter({ gateway });
  await catalog.refresh();
  const afterFirst = count;
  await Promise.all([catalog.refresh(), catalog.refresh()]);
  assert.ok(count >= afterFirst + 1, 'loading 没释放，第二次刷新被吞掉了');
  assert.ok(count <= afterFirst + 1, `并发刷新应合并为一次，实测 ${count - afterFirst} 次`);
});

if (fail.length > 0) {
  console.error(`adapter-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('adapter-mock: 全部通过');
