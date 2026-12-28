// 翻译层：DSH GenerateOptions → OpenAI 体，以及 SSE 分片 → StreamChunk。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

// hook 注册之后才能动态 import 依赖 @deepseek-ai/* 的源文件。
const { readRaccoonConfig } = await import('../src/config.js');
const { ChunkProjector, blocksText, buildChatBody, collectSystemText, mapFinishReason, mapUsage } = await import('../src/translate.js');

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

const cfg = readRaccoonConfig({});
const entry = {
  id: 'raccoon:cn:glm-5',
  bare: 'glm-5',
  supportsImages: false,
  supportsReasoning: true,
  efforts: ['low', 'medium', 'high', 'xhigh'],
  maxOutputTokens: 8192,
};

const base = (over = {}) => ({ model: entry.id, options: { messages: [], ...over }, cfg, entry, imageUrls: new Map(), systemText: '', ...{} });

async function drain(generator) {
  const out = [];
  for (const value of generator) out.push(value);
  return out;
}

await t('系统提示词合并进首条 system', () => {
  const options = {
    system: 'A',
    messages: [
      { role: 'system', content: [{ type: 'text', text: 'B' }] },
      { role: 'user', content: [{ type: 'text', text: 'hi' }] },
    ],
  };
  const body = buildChatBody({ ...base(), options, systemText: collectSystemText(options) });
  assert.equal(body.messages[0].role, 'system');
  assert.equal(body.messages[0].content, 'A\n\nB');
  assert.equal(body.messages[1].content, 'hi');
});

await t('developer / 工具变更消息不进气泡', () => {
  const options = {
    messages: [
      { role: 'developer', content: [{ type: 'tool-addition', toolName: 'x' }] },
      { role: 'user', content: [{ type: 'text', text: 'q' }] },
    ],
  };
  const body = buildChatBody({ ...base(), options });
  assert.deepEqual(body.messages.map((m) => m.role), ['user']);
});

await t('assistant 文本与 tool_calls 一起回传；tool 角色带 tool_call_id', () => {
  const options = {
    messages: [
      { role: 'assistant', content: [{ type: 'text', text: '我看下' }, { type: 'tool-call', id: 'c1', name: 'lookup', arguments: '{"q":"x"}' }] },
      { role: 'tool', toolCallId: 'c1', content: [{ type: 'text', text: 'result' }] },
      { role: 'tool', toolCallId: 'c2', content: [], isError: true },
    ],
  };
  const body = buildChatBody({ ...base(), options });
  assert.equal(body.messages[0].content, '我看下');
  assert.deepEqual(body.messages[0].tool_calls, [{ id: 'c1', type: 'function', function: { name: 'lookup', arguments: '{"q":"x"}' } }]);
  assert.deepEqual(body.messages[1], { role: 'tool', tool_call_id: 'c1', content: 'result' });
  assert.equal(body.messages[2].content, '工具执行失败');
});

await t('模型不支持图片时降级为文本占位，不发 image_url', () => {
  const options = {
    messages: [{ role: 'user', content: [{ type: 'image', attachment: { attachmentId: 'sha256:aaa' } }] }],
  };
  const body = buildChatBody({
    ...base(),
    options,
    imageUrls: new Map([['sha256:aaa', 'data:image/png;base64,AAA']]),
  });
  const content = JSON.stringify(body.messages[0].content);
  assert.ok(!content.includes('image_url'), `不该出现 image_url：${content}`);
  assert.ok(content.includes('图片已按插件配置省略'), `应保留占位说明：${content}`);
});

await t('images.mode=on 会强制带 image_url', () => {
  const forced = readRaccoonConfig({ images: { mode: 'on' } });
  const options = {
    messages: [{ role: 'user', content: [{ type: 'text', text: '看图' }, { type: 'image', attachment: { attachmentId: 'sha256:bbb' } }] }],
  };
  const body = buildChatBody({
    ...base(),
    cfg: forced,
    options,
    imageUrls: new Map([['sha256:bbb', 'data:image/webp;base64,BBB']]),
  });
  const parts = body.messages[0].content;
  assert.deepEqual(parts, [
    { type: 'text', text: '看图' },
    { type: 'image_url', image_url: { url: 'data:image/webp;base64,BBB' } },
  ]);
});

await t('images.mode=off 即使有附件也不发图', () => {
  const off = readRaccoonConfig({ images: { mode: 'off' } });
  const body = buildChatBody({
    ...base(),
    cfg: off,
    entry: { ...entry, supportsImages: true },
    options: { messages: [{ role: 'user', content: [{ type: 'image', attachment: { attachmentId: 'sha256:ccc' } }] }] },
    imageUrls: new Map([['sha256:ccc', 'data:image/png;base64,CCC']]),
  });
  const content = body.messages[0].content;
  assert.ok(Array.isArray(content) ? content.every((p) => p.type === 'text') : typeof content === 'string');
});

await t('工具声明映射为 OpenAI function 格式', () => {
  const body = buildChatBody({
    ...base(),
    options: { messages: [], tools: [{ name: 'lookup', description: '查', parameters: { type: 'object', properties: { q: { type: 'string' } } } }] },
  });
  assert.deepEqual(body.tools[0], {
    type: 'function',
    function: { name: 'lookup', description: '查', parameters: { type: 'object', properties: { q: { type: 'string' } } } },
  });
});

await t('max_tokens 取 min(调用方, 模型上限)，可整体关闭', () => {
  assert.equal(buildChatBody({ ...base(), options: { messages: [], maxTokens: 9999 } }).max_tokens, 8192);
  assert.equal(buildChatBody({ ...base(), options: { messages: [], maxTokens: 100 } }).max_tokens, 100);
  const noSend = readRaccoonConfig({ generation: { sendMaxTokens: false, maxOutputTokens: 8192 } });
  assert.equal(buildChatBody({ ...base(), cfg: noSend, options: { messages: [] } }).max_tokens, undefined);
  assert.equal(buildChatBody({ ...base(), cfg: noSend, options: { messages: [], maxTokens: 256 } }).max_tokens, 256);
});

await t('思考档位：受支持才下发，且同时给 raccoon_thinking_level', () => {
  const on = buildChatBody({ ...base(), options: { messages: [], reasoningEffort: 'high' } });
  assert.equal(on.reasoning_effort, 'high');
  assert.equal(on.raccoon_thinking_level, 'level_4');

  const unsupported = buildChatBody({ ...base(), options: { messages: [], reasoningEffort: 'max' } });
  assert.equal(unsupported.reasoning_effort, undefined);

  const disabled = buildChatBody({ ...base(), cfg: readRaccoonConfig({ reasoning: { enabled: false } }), options: { messages: [], reasoningEffort: 'high' } });
  assert.equal(disabled.reasoning_effort, undefined);
  assert.equal(disabled.raccoon_thinking_level, undefined);

  const onlyLevel = buildChatBody({
    ...base(),
    cfg: readRaccoonConfig({ reasoning: { emitEffort: false } }),
    options: { messages: [], reasoningEffort: 'medium' },
  });
  assert.equal(onlyLevel.raccoon_thinking_level, 'level_3');
  assert.equal(onlyLevel.reasoning_effort, undefined);
});

t('只发 reasoning_effort 时不带私有字段', () => {
  const body = buildChatBody({
    ...base(),
    cfg: readRaccoonConfig({ reasoning: { emitThinkingLevel: false } }),
    options: { messages: [], reasoningEffort: 'low' },
  });
  assert.equal(body.reasoning_effort, 'low');
  assert.equal(body.raccoon_thinking_level, undefined);
});

await t('temperature / stop / stream_options', () => {
  const body = buildChatBody({ ...base(), options: { messages: [], temperature: 0.2, stop: ['END'] } });
  assert.equal(body.temperature, 0.2);
  assert.deepEqual(body.stop, ['END']);
  assert.deepEqual(body.stream_options, { include_usage: true });
  assert.equal(body.stream, true);
});

await t('blocksText 只取文本块', () => {
  assert.equal(blocksText([{ type: 'text', text: 'a' }, { type: 'reasoning', text: 'r' }, { type: 'text', text: 'b' }]), 'ab');
  assert.equal(blocksText(undefined), '');
});

await t('mapUsage 按不相交口径拆缓存与推理', () => {
  assert.deepEqual(mapUsage({ prompt_tokens: 100, completion_tokens: 30, total_tokens: 130, prompt_tokens_details: { cached_tokens: 40 }, completion_tokens_details: { reasoning_tokens: 12 } }), {
    inputTokens: 60,
    outputTokens: 30,
    totalTokens: 130,
    cacheReadTokens: 40,
    reasoningTokens: 12,
  });
  assert.equal(mapUsage(null), undefined);
});

await t('mapFinishReason 覆盖四种终态', () => {
  assert.deepEqual(mapFinishReason('tool_calls'), { kind: 'tool-calls' });
  assert.deepEqual(mapFinishReason('length'), { kind: 'max-tokens' });
  assert.deepEqual(mapFinishReason('stop'), { kind: 'stop' });
  assert.deepEqual(mapFinishReason(undefined), { kind: 'stop' });
});

await t('投影器：先思考再作答，块序与内容正确', async () => {
  const projector = new ChunkProjector();
  const events = [
    { choices: [{ delta: { reasoning_content: '因为' } }] },
    { choices: [{ delta: { reasoning_content: '如此' } }] },
    { choices: [{ delta: { content: '回答' } }] },
    { choices: [{ delta: { content: '完毕' }, finish_reason: 'stop' }] },
    { choices: [], usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 } },
  ];
  let out = [];
  for (const event of events) out = out.concat(await drain(projector.push(event)));
  out = out.concat(await drain(projector.finalize()));
  const types = out.map((chunk) => chunk.type).join(',');
  assert.equal(types, 'block-start,reasoning-delta,reasoning-delta,block-end,block-start,text-delta,text-delta,block-end,usage,finish');
  const reasoningEnd = out.find((c) => c.type === 'block-end' && c.block.type === 'reasoning');
  assert.equal(reasoningEnd.block.text, '因为如此');
  const textEnd = out.find((c) => c.type === 'block-end' && c.block.type === 'text');
  assert.equal(textEnd.block.text, '回答完毕');
  assert.deepEqual(out.at(-2), { type: 'usage', usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 } });
  assert.deepEqual(out.at(-1).reason, { kind: 'stop' });
});

await t('投影器：工具调用分片会被完整拼装', async () => {
  const projector = new ChunkProjector();
  const events = [
    { choices: [{ delta: { content: '我查一下' } }] },
    { choices: [{ delta: { tool_calls: [{ index: 0, id: 'call_1', function: { name: 'lookup', arguments: '{"q":' } }] } }] },
    { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '"x"}' } }] } }] },
    { choices: [{ delta: { tool_calls: [{ index: 1, id: 'call_2', function: { name: 'ping', arguments: '{}' } }] } }] },
    { choices: [{ delta: {}, finish_reason: 'tool_calls' }] },
  ];
  let out = [];
  for (const event of events) out = out.concat(await drain(projector.push(event)));
  out = out.concat(await drain(projector.finalize()));
  const ends = out.filter((c) => c.type === 'block-end');
  assert.equal(ends.length, 3);
  assert.deepEqual(ends[0].block, { type: 'text', text: '我查一下' });
  assert.deepEqual(ends[1].block, { type: 'tool-call', id: 'call_1', name: 'lookup', arguments: '{"q":"x"}' });
  assert.deepEqual(ends[2].block, { type: 'tool-call', id: 'call_2', name: 'ping', arguments: '{}' });
  assert.deepEqual(out.at(-1).reason, { kind: 'tool-calls' });
});

await t('投影器：空响应记为 EMPTY_RESPONSE', async () => {
  const projector = new ChunkProjector();
  const out = await drain(projector.push({ choices: [{ delta: {}, finish_reason: 'stop' }] }));
  const final = await drain(projector.finalize());
  assert.equal(out.length, 0);
  assert.equal(final.at(-1).reason.kind, 'error');
  assert.equal(final.at(-1).reason.failure.code, 'EMPTY_RESPONSE');
});

await t('投影器：流内 error 帧优先于 finish', async () => {
  const projector = new ChunkProjector();
  await drain(projector.push({ choices: [{ delta: { content: '半句' } }] }));
  await drain(projector.push({ error: { message: '上游炸了', code: 'server_error' } }));
  const out = await drain(projector.finalize());
  const finish = out.at(-1);
  assert.equal(finish.reason.kind, 'error');
  assert.equal(finish.reason.failure.message, '上游炸了');
});

await t('投影器：流中断时保留已产出块并带上失败码', async () => {
  const projector = new ChunkProjector();
  await drain(projector.push({ choices: [{ delta: { content: '部分输出' } }] }));
  const out = await drain(projector.finalize({ failure: { code: 'TIMEOUT', message: '空闲超时' } }));
  assert.equal(out[0].type, 'block-end');
  assert.equal(out[0].block.text, '部分输出');
  assert.equal(out.at(-1).reason.kind, 'error');
  assert.equal(out.at(-1).reason.failure.code, 'TIMEOUT');
});

if (fail.length > 0) {
  console.error(`translate-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('translate-mock: 全部通过');
