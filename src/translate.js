/**
 * DSH 请求词汇 ⇄ workbuddy2api OpenAI 兼容体的双向翻译。
 *
 * 方向一（buildChatBody）：GenerateOptions → POST /v1/chat/completions 请求体。
 * 方向二（ChunkProjector）：chat.completion.chunk 流 → DSH StreamChunk。
 *
 * 这里刻意不认识任何网关私有协议：私有字段只有 raccoon_thinking_level
 * （由网关按官方档位规范化），其余全部走标准 OpenAI 字段。
 */

/** 把 DSH 的 ReasoningEffortId 规范成小写字符串。 */
function normEffort(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

/** 该 DSH 档位是否表示「不思考」。 */
function isOffEffort(effort) {
  return effort === 'none' || effort === 'off' || effort === 'minimal-off';
}

/** 取块数组的纯文本（跳过非文本块）。 */
export function blocksText(blocks) {
  if (!Array.isArray(blocks)) return '';
  const parts = [];
  for (const block of blocks) {
    if (block?.type === 'text' && typeof block.text === 'string') parts.push(block.text);
  }
  return parts.join('');
}

/** 收集 image 块（按出现顺序）。 */
function imageRefs(blocks) {
  const out = [];
  for (const block of blocks ?? []) {
    if (block?.type === 'image' && block.attachment?.attachmentId) out.push(block);
  }
  return out;
}

function contentParts(block, { imageUrls, imagesOff }) {
  const parts = [];
  for (const item of block.content ?? []) {
    if (item?.type === 'text') {
      if (typeof item.text === 'string' && item.text !== '') parts.push({ type: 'text', text: item.text });
      continue;
    }
    if (item?.type === 'image') {
      const id = item.attachment?.attachmentId;
      if (imagesOff) {
        parts.push({ type: 'text', text: `[图片已按插件配置省略：${String(id ?? '').slice(0, 22)}]` });
        continue;
      }
      const url = id === undefined ? undefined : imageUrls.get(id);
      if (typeof url === 'string' && url !== '') parts.push({ type: 'image_url', image_url: { url } });
      else parts.push({ type: 'text', text: '[图片未能读取，请重新附加]' });
      continue;
    }
    if (item?.type === 'reasoning') continue;
    if (item?.type === 'tool-addition' || item?.type === 'tool-removal') continue;
  }
  return parts;
}

/**
 * 组装网关请求体。
 * @param deps.model 已解析出的网关模型 id（可能带 `raccoon:cn:` 前缀）
 * @param deps.options DSH GenerateOptions
 * @param deps.cfg readRaccoonConfig() 结果
 * @param deps.entry 目录条目（含 supports_images / efforts）
 * @param deps.imageUrls attachmentId → data: URL
 * @param deps.systemText 已合并的系统提示词
 */
export function buildChatBody({ model, options, cfg, entry, imageUrls, systemText }) {
  const messages = [];
  const system = typeof systemText === 'string' && systemText.trim() !== '' ? systemText.trim() : '';
  if (system !== '') messages.push({ role: 'system', content: system });

  const imagesOff = cfg.images.mode === 'off';
  const imagesForced = cfg.images.mode === 'on';
  const supportsImages = imagesForced || entry?.supportsImages === true;

  for (const message of options.messages ?? []) {
    const role = message?.role;
    if (role === 'system') continue;
    if (role === 'developer') {
      // 官方把 developer 当 system；但工具增删块不是给模型看的正文，丢掉。
      const text = blocksText(message.content);
      if (text.trim() !== '') messages.push({ role: 'system', content: text.trim() });
      continue;
    }
    if (role === 'tool') {
      const callId = message.toolCallId ?? message.source?.callId ?? '';
      const text = blocksText(message.content);
      const isError = message.isError === true;
      messages.push({
        role: 'tool',
        tool_call_id: callId,
        content: isError && text === '' ? '工具执行失败' : text,
      });
      continue;
    }
    if (role === 'assistant') {
      const text = [];
      const toolCalls = [];
      for (const block of message.content ?? []) {
        if (block?.type === 'text' && typeof block.text === 'string') text.push(block.text);
        else if (block?.type === 'tool-call') {
          toolCalls.push({
            id: block.id,
            type: 'function',
            function: { name: block.name, arguments: typeof block.arguments === 'string' ? block.arguments : '{}' },
          });
        }
      }
      const entryMessage = { role: 'assistant', content: text.join('') };
      if (toolCalls.length > 0) entryMessage.tool_calls = toolCalls;
      if (entryMessage.content === '' && toolCalls.length === 0) continue;
      messages.push(entryMessage);
      continue;
    }
    // user（含无 id 的一次性输入）
    const hasImage = imageRefs(message.content).length > 0;
    if (!hasImage) {
      messages.push({ role: 'user', content: blocksText(message.content) });
      continue;
    }
    if (!supportsImages || imagesOff) {
      // 网关会在收到 image_url 时干净拒绝（unsupported_content），这里提前降级为文本，
      // 让对话不中断；DSH 自己在模型声明 text-only 时也会先做投影。
      const parts = contentParts(message, { imageUrls: new Map(), imagesOff: true });
      messages.push({ role: 'user', content: parts.length > 0 ? parts : blocksText(message.content) });
      continue;
    }
    const parts = contentParts(message, { imageUrls, imagesOff: false });
    if (parts.length === 0) continue;
    messages.push({ role: 'user', content: parts });
  }

  const body = { model, stream: true, messages };
  body.stream_options = { include_usage: true };

  if (Array.isArray(options.tools) && options.tools.length > 0) {
    body.tools = options.tools.map((tool) => ({
      type: 'function',
      function: {
        name: tool.name,
        description: tool.description ?? '',
        parameters: tool.parameters ?? { type: 'object', properties: {} },
      },
    }));
  }

  const maxTokens = typeof options.maxTokens === 'number' && options.maxTokens > 0 ? Math.round(options.maxTokens) : undefined;
  if (cfg.generation.sendMaxTokens) {
    const fallback = cfg.generation.maxOutputTokens > 0 ? cfg.generation.maxOutputTokens : undefined;
    const cap = entry?.maxOutputTokens && entry.maxOutputTokens > 0 ? entry.maxOutputTokens : undefined;
    let value = maxTokens ?? fallback;
    if (value !== undefined && cap !== undefined) value = Math.min(value, cap);
    if (value !== undefined) body.max_tokens = value;
  } else if (maxTokens !== undefined) {
    body.max_tokens = maxTokens;
  }

  const temperature = typeof options.temperature === 'number' ? options.temperature : cfg.generation.temperature;
  if (typeof temperature === 'number' && Number.isFinite(temperature)) body.temperature = temperature;

  if (Array.isArray(options.stop) && options.stop.length > 0) body.stop = options.stop.slice(0, 8);

  if (cfg.reasoning.enabled) {
    const requested = normEffort(options.reasoningEffort);
    let effort = requested || normEffort(entry?.defaultEffort) || cfg.generation.defaultEffort;
    if (effort !== '') {
      const supported = Array.isArray(entry?.efforts) && entry.efforts.length > 0 ? entry.efforts : null;
      if (supported !== null && !supported.includes(effort) && entry?.defaultEffort && supported.includes(entry.defaultEffort)) {
        effort = entry.defaultEffort;
      }
      const usableNow = supported === null || supported.includes(effort);
      const mapped = usableNow ? cfg.reasoning.effortMap[effort] : undefined;
      // 官方只认私有字段 raccoon_thinking_level；标准 reasoning_effort 会被上游剥离。
      if (usableNow && typeof mapped === 'string' && mapped !== '') body.raccoon_thinking_level = mapped;
    }
  }

  return body;
}

/** 上游 finish_reason → DSH FinishReason。 */
export function mapFinishReason(raw) {
  switch (raw) {
    case 'tool_calls':
    case 'function_call':
      return { kind: 'tool-calls' };
    case 'length':
    case 'max_tokens':
      return { kind: 'max-tokens' };
    case 'content_filter':
      return { kind: 'stop' };
    case 'aborted':
      return { kind: 'aborted', failure: { code: 'ABORTED', message: '上游返回中止' } };
    default:
      return { kind: 'stop' };
  }
}

/** OpenAI usage → DSH TokenUsage（inputTokens 为未命中缓存的输入）。 */
export function mapUsage(usage) {
  if (usage === null || typeof usage !== 'object') return undefined;
  const prompt = Number(usage.prompt_tokens ?? usage.input_tokens ?? 0);
  const completion = Number(usage.completion_tokens ?? usage.output_tokens ?? 0);
  const cached = Number(usage.prompt_tokens_details?.cached_tokens ?? usage.cache_read_input_tokens ?? 0);
  const reasoning = Number(usage.completion_tokens_details?.reasoning_tokens ?? 0);
  const total = Number(usage.total_tokens ?? 0);
  if (![prompt, completion, cached, reasoning, total].every((n) => Number.isFinite(n))) return undefined;
  const inputTokens = Math.max(0, prompt - cached);
  const out = { inputTokens, outputTokens: Math.max(0, completion) };
  const derivedTotal = Number.isFinite(total) && total > 0 ? total : inputTokens + Math.max(0, completion);
  out.totalTokens = derivedTotal;
  if (cached > 0) out.cacheReadTokens = cached;
  if (reasoning > 0) out.reasoningTokens = reasoning;
  return out;
}

/**
 * 流式投影器：把 chat.completion.chunk 变成 StreamChunk 序列。
 *
 * 块索引规则：reasoning / text 各占一块（按首次出现顺序），每个 tool_call 独占一块。
 * 上游把 content 与 reasoning_content 交错下发时，本投影器按「同类合并」处理：
 * 同类型连续增量落到同一块，切换类型时先闭合上一块。
 */
export class ChunkProjector {
  constructor() {
    this.next = 0;
    this.open = new Map(); // key → { index, kind, text, id, name, args }
    this.order = [];
    this.toolByKey = new Map();
    this.finishReason = null;
    this.usage = undefined;
    this.emittedAny = false;
    this.errors = [];
    /** 最近一次 #open 产生的块记录（生成器无法直接 return 给 yield*，用成员传递）。 */
    this.lastOpened = undefined;
  }

  *#close(key) {
    const block = this.open.get(key);
    if (block === undefined) return;
    this.open.delete(key);
    if (block.kind === 'tool-call') {
      const args = block.args.join('');
      yield {
        type: 'block-end',
        index: block.index,
        block: {
          type: 'tool-call',
          id: block.id ?? `call_${block.index}`,
          name: block.name ?? '',
          arguments: args === '' ? '{}' : args,
        },
      };
      return;
    }
    const text = block.text.join('');
    if (text === '') return; // 空块直接丢掉，避免产生无内容的 block-end
    yield { type: 'block-end', index: block.index, block: { type: block.kind, text } };
  }

  /** 关闭所有仍打开的块。 */
  *closeAll() {
    for (const key of [...this.order]) yield* this.#close(key);
    this.order = [];
  }

  *#open(kind, key, extra = {}) {
    const existing = this.open.get(key);
    if (existing !== undefined) {
      this.lastOpened = existing;
      return;
    }
    const index = this.next++;
    const record = kind === 'tool-call'
      ? { index, kind, text: [], args: [], id: undefined, name: '', ...extra }
      : { index, kind, text: [], ...extra };
    if (record.name === undefined || record.name === null) record.name = '';
    this.open.set(key, record);
    this.order.push(key);
    this.lastOpened = record;
    yield { type: 'block-start', index, blockType: kind };
  }

  *push(chunk) {
    if (chunk === null || typeof chunk !== 'object') return;
    if (chunk.error) {
      const message = typeof chunk.error?.message === 'string' ? chunk.error.message : '上游流内返回错误';
      this.errors.push({ message, code: chunk.error?.code });
      return;
    }
    if (chunk.usage) {
      const usage = mapUsage(chunk.usage);
      if (usage !== undefined) this.usage = usage;
    }
    const choice = Array.isArray(chunk.choices) ? chunk.choices[0] : undefined;
    if (choice === undefined) return;

    const delta = choice.delta ?? {};
    const reasoning = typeof delta.reasoning_content === 'string'
      ? delta.reasoning_content
      : typeof delta.reasoning === 'string'
        ? delta.reasoning
        : '';
    const text = typeof delta.content === 'string' ? delta.content : '';

    // 工具增量优先：一旦某轮出现 tool_calls，文本块就该闭合。
    if (Array.isArray(delta.tool_calls)) {
      for (const tc of delta.tool_calls) {
        const key = `tool:${tc?.index ?? tc?.id ?? this.toolByKey.size}`;
        let record = this.open.get(key);
        if (record === undefined) {
          for (const other of [...this.order]) {
            const openBlock = this.open.get(other);
            if (openBlock !== undefined && openBlock.kind !== 'tool-call') yield* this.#close(other);
          }
          yield* this.#open('tool-call', key, { id: tc?.id, name: tc?.function?.name });
          record = this.lastOpened;
          if (tc?.id) this.toolByKey.set(tc.id, key);
        }
        if (typeof tc?.function?.name === 'string' && tc.function.name !== '' && !record.name) record.name = tc.function.name;
        const argsDelta = typeof tc?.function?.arguments === 'string' ? tc.function.arguments : '';
        if (argsDelta !== '') record.args.push(argsDelta);
        yield {
          type: 'tool-call-delta',
          index: record.index,
          id: record.id ?? `call_${record.index}`,
          ...(record.name ? { name: record.name } : {}),
          argumentsDelta: argsDelta,
        };
        this.emittedAny = true;
      }
    }

    if (reasoning !== '') {
      const current = this.openTextLike();
      if (current !== undefined && current.kind !== 'reasoning') {
        for (const other of [...this.order]) {
          const openBlock = this.open.get(other);
          if (openBlock !== undefined && openBlock.kind === 'text') yield* this.#close(other);
        }
      }
      yield* this.#open('reasoning', 'reasoning');
      const record = this.lastOpened;
      record.text.push(reasoning);
      yield { type: 'reasoning-delta', index: record.index, text: reasoning };
      this.emittedAny = true;
    }

    if (text !== '') {
      const current = this.openTextLike();
      if (current !== undefined && current.kind !== 'text') {
        for (const other of [...this.order]) {
          const openBlock = this.open.get(other);
          if (openBlock !== undefined && openBlock.kind === 'reasoning') yield* this.#close(other);
        }
      }
      yield* this.#open('text', 'text');
      const record = this.lastOpened;
      record.text.push(text);
      yield { type: 'text-delta', index: record.index, text };
      this.emittedAny = true;
    }

    if (choice.finish_reason !== undefined && choice.finish_reason !== null && choice.finish_reason !== '') {
      this.finishReason = choice.finish_reason;
    }
  }

  /** 当前唯一打开的 text / reasoning 块（工具块除外）。 */
  openTextLike() {
    for (const key of this.order) {
      const record = this.open.get(key);
      if (record !== undefined && (record.kind === 'text' || record.kind === 'reasoning')) return record;
    }
    return undefined;
  }

  /** 收尾：闭合块 + usage + finish。 */
  *finalize({ aborted = false, failure } = {}) {
    yield* this.closeAll();
    if (this.usage !== undefined) yield { type: 'usage', usage: this.usage };
    if (aborted) {
      yield {
        type: 'finish',
        reason: { kind: 'aborted', failure: failure ?? { code: 'ABORTED', message: '请求被取消' } },
      };
      return;
    }
    if (failure !== undefined) {
      // 流已经开始产出后出错：保留已产出的块，终态记为 error。
      yield {
        type: 'finish',
        reason: { kind: 'error', failure: { code: failure.code ?? 'TRANSPORT', message: failure.message ?? '流中断' } },
      };
      return;
    }
    if (this.errors.length > 0) {
      const first = this.errors[0];
      yield {
        type: 'finish',
        reason: { kind: 'error', failure: { code: first.code ?? 'INVALID_RESPONSE', message: first.message } },
      };
      return;
    }
    if (!this.emittedAny) {
      yield {
        type: 'finish',
        reason: { kind: 'error', failure: { code: 'EMPTY_RESPONSE', message: '小浣熊返回了空响应' } },
      };
      return;
    }
    yield { type: 'finish', reason: mapFinishReason(this.finishReason ?? 'stop') };
  }
}

/**
 * 合并系统提示词：options.system 优先，其次历史里的 system 角色消息。
 */
export function collectSystemText(options) {
  const parts = [];
  if (typeof options.system === 'string' && options.system.trim() !== '') parts.push(options.system.trim());
  for (const message of options.messages ?? []) {
    if (message?.role === 'system') {
      const text = blocksText(message.content);
      if (text.trim() !== '') parts.push(text.trim());
    }
  }
  return parts.join('\n\n');
}
