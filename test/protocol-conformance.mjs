// 协议一致性：把适配器真实产出的 chunk 喂给宿主的 BlockAssembler，
// 校验块索引、成对关系、usage 次序与终态形状都符合 dsh-llm 契约。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { BlockAssembler } = await import('@deepseek-ai/dsh-llm');
const { readRaccoonConfig } = await import('../src/config.js');
const { createCatalog } = await import('../src/catalog.js');
const { RaccoonAdapter } = await import('../src/adapter.js');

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

const MODELS = [
  { id: 'raccoon:cn:glm-5', name: 'GLM-5', supports_reasoning: true, supports_tool_call: true, reasoning_supported_efforts: ['low', 'medium', 'high'] },
];

function gatewayFor(frames) {
  const encoder = new TextEncoder();
  const payload = frames.map((frame) => `data: ${JSON.stringify(frame)}\n\n`).concat('data: [DONE]\n\n');
  let i = 0;
  return {
    async listModels() { return MODELS; },
    async openChatStream() {
      return {
        ok: true,
        body: {
          getReader() {
            return {
              async read() {
                if (i >= payload.length) return { done: true };
                return { done: false, value: encoder.encode(payload[i++]) };
              },
              cancel() { i = payload.length; return Promise.resolve(); },
              releaseLock() {},
            };
          },
        },
      };
    },
    async panelGet() { return { accounts: [] }; },
    async chatOnce() { return { choices: [{ message: { content: '' } }] }; },
  };
}

async function run(frames, config = {}) {
  const cfg = readRaccoonConfig(config);
  const gateway = gatewayFor(frames);
  const catalog = createCatalog({ gateway, getConfig: () => cfg, logger: null });
  const adapter = new RaccoonAdapter({ gateway, catalog, getConfig: () => cfg, logger: null });
  const out = [];
  for await (const chunk of adapter.stream({
    provider: 'raccoon',
    model: 'raccoon:cn:glm-5',
    messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
  })) out.push(chunk);
  return out;
}

/** 校验流本身的形状契约。 */
function assertShape(chunks) {
  const open = new Set();
  const seen = new Set();
  let usageIndex = -1;
  chunks.forEach((chunk, position) => {
    if (chunk.type === 'block-start') {
      assert.ok(!open.has(chunk.index) && !seen.has(chunk.index), `块索引重复开启：${chunk.index}`);
      open.add(chunk.index);
      seen.add(chunk.index);
    } else if (chunk.type === 'block-end') {
      assert.ok(open.has(chunk.index), `block-end 没有对应的 block-start：${chunk.index}`);
      open.delete(chunk.index);
    } else if (chunk.type === 'usage') {
      usageIndex = position;
    } else if (chunk.type === 'finish') {
      assert.equal(open.size, 0, 'finish 之前必须闭合所有块');
      if (usageIndex !== -1) assert.ok(usageIndex < position, 'usage 必须在 finish 之前');
      const after = chunks.slice(position + 1);
      assert.equal(after.length, 0, 'finish 之后不得再有分片');
    }
  });
}

await t('思考 + 正文：BlockAssembler 还原出两个文本块', async () => {
  const chunks = await run([
    { choices: [{ delta: { reasoning_content: '想一下' } }] },
    { choices: [{ delta: { content: '答案是 42' } }] },
    { choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 20, completion_tokens: 6, total_tokens: 26 } },
  ]);
  assertShape(chunks);
  const assembler = new BlockAssembler();
  for (const chunk of chunks) assembler.push(chunk);
  assert.deepEqual(assembler.blocks(), [
    { type: 'reasoning', text: '想一下' },
    { type: 'text', text: '答案是 42' },
  ]);
  assert.deepEqual(assembler.usage, { inputTokens: 20, outputTokens: 6, totalTokens: 26 });
  assert.equal(assembler.finish.kind, 'stop');
});

await t('工具调用：assembler 得到可执行的 tool-call 块', async () => {
  const chunks = await run([
    { choices: [{ delta: { content: '我查' } }] },
    { choices: [{ delta: { tool_calls: [{ index: 0, id: 'call_9', function: { name: 'bash', arguments: '{"cm' } }] } }] },
    { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: 'd":"ls"}' } }] } }] },
    { choices: [{ delta: {}, finish_reason: 'tool_calls' }] },
  ]);
  assertShape(chunks);
  const assembler = new BlockAssembler();
  for (const chunk of chunks) assembler.push(chunk);
  const blocks = assembler.blocks();
  assert.deepEqual(blocks.map((b) => b.type), ['text', 'tool-call']);
  assert.deepEqual(blocks[1], { type: 'tool-call', id: 'call_9', name: 'bash', arguments: '{"cmd":"ls"}' });
  assert.equal(assembler.finish.kind, 'tool-calls');
});

await t('max-tokens 截断时宿主会丢掉工具块，我们的终态与用量都对', async () => {
  const chunks = await run([
    { choices: [{ delta: { content: '半截' } }] },
    { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c', function: { name: 'x', arguments: '{}' } }] } }] },
    { choices: [{ delta: {}, finish_reason: 'length' }], usage: { prompt_tokens: 5, completion_tokens: 5, total_tokens: 10 } },
  ]);
  assertShape(chunks);
  const assembler = new BlockAssembler();
  for (const chunk of chunks) assembler.push(chunk);
  assert.deepEqual(assembler.blocks(), [{ type: 'text', text: '半截' }]);
  assert.equal(assembler.finish.kind, 'max-tokens');
});

await t('空响应产出 error 终态而不是空气泡', async () => {
  const chunks = await run([
    { choices: [{ delta: {}, finish_reason: 'stop' }] },
  ]);
  const finish = chunks.at(-1);
  assert.equal(finish.type, 'finish');
  assert.equal(finish.reason.kind, 'error');
  assert.equal(finish.reason.failure.code, 'EMPTY_RESPONSE');
});

if (fail.length > 0) {
  console.error(`protocol-conformance: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('protocol-conformance: 全部通过');
