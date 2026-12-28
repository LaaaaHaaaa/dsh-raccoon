/**
 * workbuddy2api 网关客户端：OpenAI 兼容 /v1 与管理面板 /panel/api 的唯一出口。
 *
 * 设计要点：
 *  - 网关地址 / 密钥 / 超时 / 代理每次调用都从配置读，设置热更新立刻生效；
 *  - apiKey 只在这里注入，日志与错误信息一律脱敏；
 *  - 流式解析自己实现（不依赖 SDK），并区分「首帧前失败（可安全重试）」与
 *    「流中途失败（不能重试，只能上抛）」；
 *  - 上游错误码尽量映射到 DSH 的 LLM 失败码，让换号 / 重试 / 面板提示各得其所。
 */

/** 网关错误的机器码，尽量对齐 @deepseek-ai/dsh-llm 的失败码。 */
export const GATEWAY_CODE = Object.freeze({
  AUTH: 'AUTH',
  INVALID_CREDENTIAL: 'INVALID_CREDENTIAL',
  MISSING_CREDENTIAL: 'MISSING_CREDENTIAL',
  QUOTA: 'QUOTA',
  NO_AVAILABLE_ACCOUNT: 'NO_AVAILABLE_ACCOUNT',
  RATE_LIMIT: 'RATE_LIMIT',
  SERVER: 'SERVER',
  TRANSPORT: 'TRANSPORT',
  TIMEOUT: 'TIMEOUT',
  INVALID_REQUEST: 'INVALID_REQUEST',
  UNSUPPORTED_CONTENT: 'UNSUPPORTED_CONTENT',
  UNKNOWN_MODEL: 'UNKNOWN_MODEL',
  INVALID_RESPONSE: 'INVALID_RESPONSE',
  STREAM_CLOSED: 'STREAM_CLOSED',
  UNKNOWN: 'UNKNOWN',
});

export class GatewayError extends Error {
  constructor(message, { code = GATEWAY_CODE.UNKNOWN, status = 0, retryAfterMs, requestId, retriable = false, cause } = {}) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = 'GatewayError';
    this.code = code;
    this.status = status;
    this.retryAfterMs = typeof retryAfterMs === 'number' && Number.isFinite(retryAfterMs) ? retryAfterMs : undefined;
    this.requestId = typeof requestId === 'string' ? requestId : undefined;
    this.retriable = retriable;
  }
}

/** 把密钥藏起来：只保留长度与前 3 位，供日志使用。 */
export function redact(text, secrets = []) {
  let out = String(text ?? '');
  for (const secret of secrets) {
    if (typeof secret === 'string' && secret.length >= 6) out = out.split(secret).join('***');
  }
  return out.replace(/(Bearer\s+)[A-Za-z0-9._\-]{6,}/gi, '$1***');
}

function parseRetryAfter(headerValue) {
  if (typeof headerValue !== 'string' || headerValue.trim() === '') return undefined;
  const seconds = Number(headerValue.trim());
  if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);
  const date = Date.parse(headerValue);
  if (!Number.isNaN(date)) return Math.max(0, date - Date.now());
  return undefined;
}

/** 按 HTTP 状态 + 响应体归类失败。 */
export function classifyHttpError(status, payload, retryAfterMs) {
  const code = typeof payload?.error?.code === 'string'
    ? payload.error.code
    : typeof payload?.code === 'string'
      ? payload.code
      : '';
  const message = typeof payload?.error?.message === 'string'
    ? payload.error.message
    : typeof payload?.message === 'string'
      ? payload.message
      : `网关返回 HTTP ${status}`;
  if (code === 'unsupported_content') return { code: GATEWAY_CODE.UNSUPPORTED_CONTENT, message, retriable: false };
  if (code === 'model_not_found' || code === 'unknown_model') return { code: GATEWAY_CODE.UNKNOWN_MODEL, message, retriable: false };
  // 网关的通用上游错误会把业务码塞在 message 里（HTTP 503，代码 xxx），优先按真实语义归类。
  if (code === 'no_available_account' || /代码 no_available_account/u.test(message)) {
    return { code: GATEWAY_CODE.NO_AVAILABLE_ACCOUNT, message, retriable: false };
  }
  if (code === 'proxy_not_available') return { code: GATEWAY_CODE.TRANSPORT, message: `${message}（网关出口代理不可用）`, retriable: true };
  if (status === 401) return { code: GATEWAY_CODE.AUTH, message, retriable: false };
  if (status === 403) return { code: GATEWAY_CODE.AUTH, message, retriable: false };
  if (status === 402) return { code: GATEWAY_CODE.QUOTA, message, retriable: false };
  if (status === 408) return { code: GATEWAY_CODE.TIMEOUT, message, retriable: true };
  if (status === 429) {
    const limit = Number(payload?.error?.details?.limit ?? payload?.details?.limit);
    // 网关 429 常带 details.limit（每分钟 N 次）；没有 Retry-After 时按配额换算。
    const derived = !Number.isFinite(retryAfterMs) && Number.isFinite(limit) && limit > 0
      ? Math.round(60_000 / limit) + 1_000
      : undefined;
    return { code: GATEWAY_CODE.RATE_LIMIT, message, retriable: true, retryAfterMs: retryAfterMs ?? derived };
  }
  if (status === 400 || status === 404 || status === 422) return { code: GATEWAY_CODE.INVALID_REQUEST, message, retriable: false };
  if (status >= 500) return { code: GATEWAY_CODE.SERVER, message, retriable: true };
  return { code: GATEWAY_CODE.UNKNOWN, message, retriable: false, retryAfterMs };
}

async function readJsonSafe(response) {
  try {
    const text = await response.text();
    if (text === '') return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Node 24 的 AbortSignal.any 兜底（老版本手工合并）。 */
function anySignal(signals) {
  const usable = signals.filter(Boolean);
  if (usable.length === 0) return undefined;
  if (usable.length === 1) return usable[0];
  if (typeof AbortSignal.any === 'function') return AbortSignal.any(usable);
  const controller = new AbortController();
  for (const signal of usable) {
    if (signal.aborted) {
      controller.abort(signal.reason);
      break;
    }
    signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true });
  }
  return controller.signal;
}

/** 带超时的 fetch 包装：分别管「响应头」和「整体时长」。 */
function timed(signal, ms, label) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error(`${label} 超时（${ms}ms）`)), ms);
  timer.unref?.();
  const onAbort = () => controller.abort(signal?.reason);
  if (signal) {
    if (signal.aborted) onAbort();
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  return {
    signal: controller.signal,
    release: () => {
      clearTimeout(timer);
      signal?.removeEventListener?.('abort', onAbort);
    },
    timedOut: () => controller.signal.aborted && !(signal?.aborted ?? false),
    label,
  };
}

/** undici 代理 dispatcher 缓存（只在配了代理时才尝试加载 undici）。 */
const dispatcherCache = new Map();
async function resolveDispatcher(proxyUrl) {
  if (proxyUrl === '') return undefined;
  if (dispatcherCache.has(proxyUrl)) return dispatcherCache.get(proxyUrl);
  try {
    const undici = await import('undici');
    const agent = new undici.ProxyAgent(proxyUrl);
    dispatcherCache.set(proxyUrl, agent);
    return agent;
  } catch (error) {
    throw new GatewayError(`出站代理不可用（${proxyUrl}）：${error instanceof Error ? error.message : String(error)}`, {
      code: GATEWAY_CODE.TRANSPORT,
      cause: error,
    });
  }
}

/**
 * 创建网关客户端。
 * @param deps.getConfig 返回 readRaccoonConfig() 的结果（每次调用都重读，支持热更新）
 * @param deps.fetchImpl 覆盖全局 fetch（测试注入用）
 */
export function createGateway({ getConfig, logger, fetchImpl, attribution }) {
  const log = (level, ...args) => {
    try {
      logger?.[level]?.(...args);
    } catch {
      /* 日志器不可用不影响请求 */
    }
  };

  const currentBase = () => {
    const cfg = getConfig() || {};
    const base = typeof cfg.baseUrl === 'string' && cfg.baseUrl !== '' ? cfg.baseUrl : 'http://127.0.0.1:7863';
    return base.replace(/\/+$/, '');
  };

  const urlOf = (path) => `${currentBase()}${path.startsWith('/') ? path : `/${path}`}`;

  function authHeaders(extra = {}) {
    const cfg = getConfig() || {};
    const headers = { accept: 'application/json', ...extra };
    if (typeof cfg.apiKey === 'string' && cfg.apiKey !== '') {
      headers.authorization = `Bearer ${cfg.apiKey}`;
    }
    // DSH 归因头：每个 provider 请求都必须带（user-agent 深链到 harness 本体）。
    const attributionHeaders = typeof attribution === 'function' ? attribution() : attribution;
    if (attributionHeaders !== null && typeof attributionHeaders === 'object') {
      for (const [key, value] of Object.entries(attributionHeaders)) {
        if (typeof value === 'string' && value !== '') headers[key.toLowerCase()] = value;
      }
    }
    return headers;
  }

  async function doFetch(url, init) {
    const cfg = getConfig() || {};
    const dispatcher = await resolveDispatcher(typeof cfg.proxy?.url === 'string' ? cfg.proxy.url : '');
    if (typeof fetchImpl === 'function') return fetchImpl(url, init);
    if (dispatcher !== undefined) {
      const undici = await import('undici');
      return undici.fetch(url, { ...init, dispatcher });
    }
    if (typeof globalThis.fetch !== 'function') {
      throw new GatewayError('当前 Node 运行环境没有可用的 fetch', { code: GATEWAY_CODE.TRANSPORT });
    }
    return globalThis.fetch(url, init);
  }

  /** 一次性 JSON 请求（非流式）。 */
  async function json(path, { method = 'GET', body, signal, timeoutMs, headers } = {}) {
    const cfg = getConfig() || {};
    const budget = timeoutMs ?? cfg.timeouts?.catalogMs ?? 20_000;
    const gate = timed(signal, budget, `网关 ${method} ${path}`);
    const started = Date.now();
    try {
      const response = await doFetch(urlOf(path), {
        method,
        headers: authHeaders({
          ...(body === undefined ? {} : { 'content-type': 'application/json' }),
          ...headers,
        }),
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        signal: gate.signal,
      });
      const requestId = response.headers?.get?.('x-request-id') ?? undefined;
      if (!response.ok) {
        const payload = await readJsonSafe(response);
        const classified = classifyHttpError(response.status, payload, parseRetryAfter(response.headers?.get?.('retry-after')));
        throw new GatewayError(redact(classified.message, [cfg.apiKey]), {
          code: classified.code,
          status: response.status,
          retryAfterMs: classified.retryAfterMs,
          requestId,
          retriable: classified.retriable,
        });
      }
      const payload = await readJsonSafe(response);
      if (payload === null) {
        throw new GatewayError('网关返回了非 JSON 响应（检查 baseUrl 是否指向 workbuddy2api）', {
          code: GATEWAY_CODE.INVALID_RESPONSE,
          status: response.status,
          requestId,
        });
      }
      return payload;
    } catch (error) {
      if (error instanceof GatewayError) throw error;
      if (signal?.aborted) throw new GatewayError('请求已取消', { code: GATEWAY_CODE.TRANSPORT, cause: error });
      if (gate.timedOut()) {
        throw new GatewayError(redact(error?.message || `${method} ${path} 超时`, [cfg.apiKey]), {
          code: GATEWAY_CODE.TIMEOUT,
          cause: error,
          retriable: true,
        });
      }
      throw new GatewayError(`网关不可达：${redact(error instanceof Error ? error.message : String(error), [cfg.apiKey])}`, {
        code: GATEWAY_CODE.TRANSPORT,
        cause: error,
        retriable: true,
      });
    } finally {
      gate.release();
      if (cfg.debug?.logRequests) log('info', `dsh-raccoon: ${method} ${path} ${Date.now() - started}ms`);
    }
  }

  return {
    /** 当前生效的网关地址（已规范化）。 */
    baseUrl: currentBase,
    /** 底层 JSON 请求，供面板代理复用。 */
    json,

    /** GET /v1/models */
    async listModels(signal) {
      const payload = await json('/v1/models', { signal });
      const rows = Array.isArray(payload?.data) ? payload.data : [];
      return rows.filter((row) => typeof row?.id === 'string' && row.id !== '');
    },

    /** GET /panel/api/overview */
    async overview(signal) {
      return json('/panel/api/overview', { signal });
    },

    /** GET /panel/api/version */
    async version(signal) {
      return json('/panel/api/version', { signal });
    },

    /** 面板 GET 代理。 */
    panelGet(path, signal, timeoutMs) {
      return json(path.startsWith('/panel/') || path.startsWith('/v1/') ? path : `/panel/api${path}`, { signal, timeoutMs });
    },

    /** 面板 POST 代理。 */
    panelPost(path, body, signal, timeoutMs) {
      return json(path.startsWith('/panel/') || path.startsWith('/v1/') ? path : `/panel/api${path}`, {
        method: 'POST',
        body: body ?? {},
        signal,
        timeoutMs,
      });
    },

    /** 任意方法 / 任意根路径的网关代理（面板路由用，路径已含 /panel 或 /v1）。 */
    panelRequest(method, path, body, signal, timeoutMs) {
      const upper = String(method || 'GET').toUpperCase();
      return json(path, {
        method: upper,
        ...(upper === 'GET' || upper === 'HEAD' ? {} : { body: body ?? {} }),
        signal,
        timeoutMs,
      });
    },

    /**
     * POST /v1/chat/completions（stream:true），返回原始 Response。
     * 首帧前的失败在这里归类并抛出；首帧之后的失败交给 SSE 解析器。
     */
    async openChatStream(body, signal) {
      const cfg = getConfig() || {};
      const headerGate = timed(signal, cfg.timeouts?.headerMs ?? 30_000, '网关响应头');
      const started = Date.now();
      let response;
      try {
        response = await doFetch(urlOf('/v1/chat/completions'), {
          method: 'POST',
          headers: authHeaders({ 'content-type': 'application/json', accept: 'text/event-stream' }),
          body: JSON.stringify(body),
          signal: headerGate.signal,
        });
      } catch (error) {
        const totalGate = timedOut(signal);
        if (error instanceof GatewayError) throw error;
        if (signal?.aborted && !totalGate) throw new GatewayError('请求已取消', { code: GATEWAY_CODE.TRANSPORT, cause: error });
        throw new GatewayError(`网关不可达：${redact(error instanceof Error ? error.message : String(error), [cfg.apiKey])}`, {
          code: GATEWAY_CODE.TRANSPORT,
          cause: error,
          retriable: true,
        });
      } finally {
        headerGate.release();
      }

      if (!response.ok) {
        const payload = await readJsonSafe(response);
        const classified = classifyHttpError(response.status, payload, parseRetryAfter(response.headers?.get?.('retry-after')));
        throw new GatewayError(redact(classified.message, [cfg.apiKey]), {
          code: classified.code,
          status: response.status,
          retryAfterMs: classified.retryAfterMs,
          requestId: response.headers?.get?.('x-request-id') ?? undefined,
          retriable: classified.retriable,
        });
      }
      if (cfg.debug?.logRequests) log('info', `dsh-raccoon: chat 首包 ${Date.now() - started}ms model=${body.model}`);
      return response;
    },

    /** 非流式兜底：POST /v1/chat/completions（stream:false）。 */
    async chatOnce(body, signal) {
      const cfg = getConfig() || {};
      return json('/v1/chat/completions', {
        method: 'POST',
        body: { ...body, stream: false },
        signal,
        timeoutMs: cfg.timeouts?.totalMs ?? 300_000,
        headers: { 'content-type': 'application/json' },
      });
    },
  };
}

/** 判断取消是不是超时导致（区分用户中止）。 */
function timedOut(signal) {
  const reason = signal?.reason;
  if (!reason) return false;
  const text = reason instanceof Error ? reason.message : String(reason);
  return /超时|timeout/i.test(text);
}

/**
 * 把 SSE 响应体解析成 OpenAI chunk 对象的异步生成器。
 * @param response fetch 返回的 Response
 * @param opts.idleMs 空闲超时
 * @param opts.totalMs 整体超时
 */
export async function* sseChunks(response, { idleMs = 180_000, totalMs = 20 * 60_000, signal } = {}) {
  if (response.body === null || response.body === undefined) {
    throw new GatewayError('网关返回了空响应体', { code: GATEWAY_CODE.INVALID_RESPONSE });
  }
  const decoder = new TextDecoder('utf-8');
  const reader = response.body.getReader();
  const deadline = Date.now() + Math.max(1_000, totalMs);
  let buffer = '';
  let sawDone = false;
  try {
    for (;;) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) throw new GatewayError('网关流式响应超时', { code: GATEWAY_CODE.TIMEOUT, retriable: false });
      let idleHit = false;
      const idleTimer = setTimeout(() => {
        idleHit = true;
        reader.cancel().catch(() => {});
      }, Math.min(Math.max(remaining, 1), idleMs));
      idleTimer.unref?.();
      let read;
      try {
        read = await reader.read();
      } catch (error) {
        clearTimeout(idleTimer);
        if (idleHit) throw new GatewayError('网关流式响应空闲超时', { code: GATEWAY_CODE.TIMEOUT });
        throw new GatewayError(`流读取失败：${error instanceof Error ? error.message : String(error)}`, { code: GATEWAY_CODE.TRANSPORT });
      }
      clearTimeout(idleTimer);
      if (idleHit) throw new GatewayError('网关流式响应空闲超时', { code: GATEWAY_CODE.TIMEOUT });
      if (signal?.aborted) return;
      if (read.done === true) break;
      buffer += decoder.decode(read.value, { stream: true });
      let split;
      while ((split = indexOfEventBoundary(buffer)) !== -1) {
        const rawEvent = buffer.slice(0, split.start);
        buffer = buffer.slice(split.end);
        const dataLines = [];
        for (const line of rawEvent.split(/\r?\n/)) {
          if (line.startsWith(':')) continue;
          if (line === 'data' || line.startsWith('data:')) dataLines.push(line === 'data' ? '' : line.slice(5).replace(/^ /, ''));
        }
        if (dataLines.length === 0) continue;
        const payload = dataLines.join('\n');
        if (payload === '[DONE]') {
          sawDone = true;
          return;
        }
        let parsed;
        try {
          parsed = JSON.parse(payload);
        } catch {
          throw new GatewayError('网关返回了无法解析的流式分片', { code: GATEWAY_CODE.INVALID_RESPONSE });
        }
        yield parsed;
      }
    }
    if (buffer.trim() !== '') {
      // 尾部没有空行分隔的残帧，尽力解析一次
      const tail = buffer.split(/\r?\n/).find((line) => line.startsWith('data:'));
      if (tail !== undefined) {
        const payload = tail.slice(5).trim();
        if (payload !== '' && payload !== '[DONE]') {
          try {
            yield JSON.parse(payload);
          } catch {
            /* 残帧不可解析就丢掉 */
          }
        }
      }
    }
    if (!sawDone) {
      throw new GatewayError('网关在未发送 [DONE] 的情况下关闭了流', { code: GATEWAY_CODE.STREAM_CLOSED, retriable: false });
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      /* 已释放 */
    }
  }
}

/** 找到下一个事件边界（空行），返回 {start,end} 或 -1。 */
function indexOfEventBoundary(text) {
  const lf = text.indexOf('\n\n');
  const crlf = text.indexOf('\r\n\r\n');
  if (lf === -1 && crlf === -1) return -1;
  if (crlf !== -1 && (lf === -1 || crlf < lf)) return { start: crlf, end: crlf + 4 };
  return { start: lf, end: lf + 2 };
}

/** 组合「用户取消 + 总时长」两个信号。 */
export function requestSignal(userSignal, totalMs) {
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(new Error(`请求总时长超过 ${totalMs}ms`)), Math.max(1_000, totalMs));
  timer.unref?.();
  const signal = anySignal([userSignal, timeout.signal]);
  return {
    signal,
    release: () => {
      clearTimeout(timer);
      timeout.abort(new Error('done'));
    },
    isUserAbort: () => userSignal?.aborted === true,
    abortReason: () => (signal && signal.aborted ? signal.reason : undefined),
  };
}
