/**
 * 上游 HTTP 层：直连商汤小浣熊官方接口（不经过任何网关）。
 *
 * 只做四件事：按官方客户端形状发请求、按官方节奏超时、把失败归类成 DSH 的失败码、
 * 把 SSE 解析成 JSON 事件。业务语义（登录、目录、对话）在各自的模块里。
 */

/** 上游错误的机器码，尽量对齐 @deepseek-ai/dsh-llm 的失败码。 */
export const UPSTREAM_CODE = Object.freeze({
  AUTH: 'AUTH',
  ACCOUNT_SIGN_IN_REQUIRED: 'ACCOUNT_SIGN_IN_REQUIRED',
  ACCOUNT_TOKEN_INVALID: 'ACCOUNT_TOKEN_INVALID',
  MODEL_FORBIDDEN: 'MODEL_FORBIDDEN',
  QUOTA: 'QUOTA',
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

/** 上游业务码（biz_code / code）→ 语义。只收实测确认过的。 */
const BIZ_CODES = Object.freeze({
  200001: { code: UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED, message: '登录已失效，请重新登录' },
  200003: { code: UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID, message: '令牌无效或已过期，请重新登录' },
  200109: { code: UPSTREAM_CODE.RATE_LIMIT, message: '请求过于频繁，稍后再试', retriable: true },
  200114: { code: UPSTREAM_CODE.MODEL_FORBIDDEN, message: '小浣熊拒绝当前账号访问该模型', retriable: false },
  1000007: { code: UPSTREAM_CODE.QUOTA, message: '当前账号积分余额不足', retriable: false },
  200035: { code: UPSTREAM_CODE.INVALID_REQUEST, message: '授权码已失效或已被使用，请重新发起登录' },
});

export class UpstreamError extends Error {
  constructor(message, { code = UPSTREAM_CODE.UNKNOWN, status = 0, bizCode, retryAfterMs, requestId, retriable = false, cause } = {}) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = 'UpstreamError';
    this.code = code;
    this.status = status;
    this.bizCode = bizCode;
    this.retryAfterMs = typeof retryAfterMs === 'number' && Number.isFinite(retryAfterMs) ? retryAfterMs : undefined;
    this.requestId = requestId;
    this.retriable = retriable;
  }
}

/** 抹掉密钥（日志 / 面板响应用）。 */
export function redact(text, secrets = []) {
  let out = String(text ?? '');
  for (const secret of secrets) {
    if (typeof secret === 'string' && secret.length >= 8) out = out.split(secret).join('***');
  }
  return out.replace(/(Bearer\s+)[A-Za-z0-9._\-]{8,}/gi, '$1***');
}

function parseRetryAfter(value) {
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const seconds = Number(value.trim());
  if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);
  const at = Date.parse(value);
  return Number.isNaN(at) ? undefined : Math.max(0, at - Date.now());
}

/**
 * 把 HTTP 状态 + 响应体归成失败。
 * 上游 200 也会带业务错误包（例如 200109 限流），所以业务码优先于状态码。
 */
export function classifyFailure(status, payload, retryAfterMs) {
  // 上游错误包有两种形态：顶层 {code} 或嵌套 {error: {code: 1000007, message: '积分余额不足...'}}
  const bizCode = payload?.code ?? payload?.error?.code ?? payload?.biz_code;
  const numeric = Number(bizCode);
  const mapped = Number.isFinite(numeric) ? BIZ_CODES[numeric] : undefined;
  const message = String(payload?.message || payload?.error?.message || payload?.msg || `上游返回 HTTP ${status}`);
  const detail = String(payload?.details || payload?.error?.details || '');
  if (mapped !== undefined) {
    // 如果上游文案比内置通用文案更具体（例如 1000007 的「积分余额不足，请充值后重试」），保留原文
    const text = mapped.code === UPSTREAM_CODE.QUOTA ? message : mapped.message;
    return { code: mapped.code, message: `${text}${detail ? `（${detail}）` : ''}`, retriable: mapped.retriable === true, bizCode: numeric };
  }
  // 兜底文案识别：HTTP 400 但文案明确是积分/余额不足（上游用 400 而非 402 返回）
  if (numeric === 1000007 || /积分余额不足|积分不足|余额不足|请充值后重试|insufficient.*(?:points|credit|balance)/i.test(`${message} ${detail}`)) {
    return { code: UPSTREAM_CODE.QUOTA, message: `${message}${detail ? `（${detail}）` : ''}`, retriable: false, bizCode: numeric || 1000007 };
  }
  if (/unsupported_content|仅支持文本/u.test(`${message} ${detail}`)) {
    return { code: UPSTREAM_CODE.UNSUPPORTED_CONTENT, message: `${message}${detail ? `（${detail}）` : ''}`, retriable: false, bizCode: numeric || undefined };
  }
  // 403 的「当前请求无权访问模型服务」(200114) 是模型/设备权限拦截，不是令牌过期！
  // 若错归为 ACCOUNT_SIGN_IN_REQUIRED，DSH 聊天界面会把它统一显示成「请先登录 DeepSeek」。
  if (status === 403) {
    if (/无权访问|forbidden|permission/i.test(`${message} ${detail}`)) {
      return { code: UPSTREAM_CODE.MODEL_FORBIDDEN, message: `小浣熊模型访问被拒（403，code=${numeric || 200114}）：${message}${detail ? `（${detail}）` : ''}`, retriable: false, bizCode: numeric || 200114 };
    }
    return { code: UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED, message: `小浣熊拒绝请求（403）：${message}`, retriable: false, bizCode: numeric || undefined };
  }
  if (status === 401) return { code: UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED, message: `小浣熊令牌已失效（401）：${message}`, retriable: false, bizCode: numeric || undefined };
  if (status === 402) return { code: UPSTREAM_CODE.QUOTA, message, retriable: false };
  if (status === 408) return { code: UPSTREAM_CODE.TIMEOUT, message, retriable: true };
  if (status === 429) return { code: UPSTREAM_CODE.RATE_LIMIT, message, retriable: true, retryAfterMs };
  if (status >= 500) return { code: UPSTREAM_CODE.SERVER, message, retriable: true };
  if (status >= 400) return { code: UPSTREAM_CODE.INVALID_REQUEST, message, retriable: false };
  return { code: UPSTREAM_CODE.UNKNOWN, message, retriable: false, retryAfterMs };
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
  };
}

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
    throw new UpstreamError(`出站代理不可用（${proxyUrl}）：${error instanceof Error ? error.message : String(error)}`, {
      code: UPSTREAM_CODE.TRANSPORT,
      cause: error,
    });
  }
}

/**
 * 创建上游客户端。每次调用都重读配置，设置热更新立即生效。
 * @param deps.getConfig 返回 readRaccoonConfig()
 * @param deps.logger
 * @param deps.fetchImpl 测试注入
 */
export function createUpstream({ getConfig, logger, fetchImpl }) {
  const log = (level, ...args) => {
    try {
      logger?.[level]?.(...args);
    } catch {
      /* 日志器不可用不影响请求 */
    }
  };

  const baseUrl = () => {
    const cfg = getConfig() || {};
    return String(cfg.baseUrl || 'https://xiaohuanxiong.com').replace(/\/+$/, '');
  };

  async function doFetch(url, init) {
    const cfg = getConfig() || {};
    const dispatcher = await resolveDispatcher(typeof cfg.proxy?.url === 'string' ? cfg.proxy.url : '');
    if (typeof fetchImpl === 'function') return fetchImpl(url, init);
    if (dispatcher !== undefined) {
      const undici = await import('undici');
      return undici.fetch(url, { ...init, dispatcher });
    }
    if (typeof globalThis.fetch !== 'function') {
      throw new UpstreamError('当前 Node 运行环境没有可用的 fetch', { code: UPSTREAM_CODE.TRANSPORT });
    }
    return globalThis.fetch(url, init);
  }

  /** 一次性 JSON 请求。headers 由调用方按官方形状给全。 */
  async function json(path, { method = 'GET', body, headers = {}, signal, timeoutMs, secrets = [], baseUrl: baseOverride = '' } = {}) {
    const cfg = getConfig() || {};
    const budget = timeoutMs ?? cfg.timeouts?.catalogMs ?? 20_000;
    const gate = timed(signal, budget, `上游 ${method} ${path}`);
    const started = Date.now();
    try {
      const origin = typeof baseOverride === 'string' && baseOverride !== '' ? baseOverride.replace(/\/+$/, '') : baseUrl();
      const response = await doFetch(`${origin}${path}`, {
        method,
        headers: {
          ...headers,
          ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        signal: gate.signal,
      });
      const requestId = response.headers?.get?.('x-request-id') ?? undefined;
      const payload = await readJsonSafe(response);
      if (!response.ok) {
        const classified = classifyFailure(response.status, payload, parseRetryAfter(response.headers?.get?.('retry-after')));
        throw new UpstreamError(redact(classified.message, secrets), {
          code: classified.code,
          status: response.status,
          bizCode: classified.bizCode,
          retryAfterMs: classified.retryAfterMs,
          requestId,
          retriable: classified.retriable,
        });
      }
      if (payload === null) {
        throw new UpstreamError('上游返回了非 JSON 响应（可能被风控或代理拦截）', {
          code: UPSTREAM_CODE.INVALID_RESPONSE,
          status: response.status,
          requestId,
        });
      }
      // HTTP 200 也可能是业务错误包。
      const okish = payload?.code === 0 || payload?.code === '0' || payload?.code === undefined || payload?.code === null;
      if (!okish) {
        const classified = classifyFailure(200, payload);
        throw new UpstreamError(redact(classified.message, secrets), {
          code: classified.code,
          status: 200,
          bizCode: classified.bizCode,
          requestId,
          retriable: classified.retriable,
        });
      }
      if (cfg.debug?.logRequests) log('info', `dsh-raccoon: ${method} ${path} ${Date.now() - started}ms`);
      return payload;
    } catch (error) {
      if (error instanceof UpstreamError) throw error;
      if (signal?.aborted) throw new UpstreamError('请求已取消', { code: UPSTREAM_CODE.TRANSPORT, cause: error });
      if (gate.timedOut()) {
        throw new UpstreamError(redact(`${method} ${path} 超时（${budget}ms）`, secrets), {
          code: UPSTREAM_CODE.TIMEOUT,
          cause: error,
          retriable: true,
        });
      }
      throw new UpstreamError(`上游不可达：${redact(error instanceof Error ? error.message : String(error), secrets)}`, {
        code: UPSTREAM_CODE.TRANSPORT,
        cause: error,
        retriable: true,
      });
    } finally {
      gate.release();
    }
  }

  /** 打开 SSE 流（首包之前失败会按状态归类）。 */
  async function openStream(path, { body, headers = {}, signal, secrets = [] } = {}) {
    const cfg = getConfig() || {};
    const gate = timed(signal, cfg.timeouts?.headerMs ?? 30_000, '上游响应头');
    const started = Date.now();
    try {
      const origin = typeof baseOverride === 'string' && baseOverride !== '' ? baseOverride.replace(/\/+$/, '') : baseUrl();
      const response = await doFetch(`${origin}${path}`, {
        method: 'POST',
        headers: { ...headers, 'content-type': 'application/json', accept: 'text/event-stream' },
        body: JSON.stringify(body),
        signal: gate.signal,
      });
      if (!response.ok) {
        const payload = await readJsonSafe(response);
        const classified = classifyFailure(response.status, payload, parseRetryAfter(response.headers?.get?.('retry-after')));
        throw new UpstreamError(redact(classified.message, secrets), {
          code: classified.code,
          status: response.status,
          bizCode: classified.bizCode,
          retryAfterMs: classified.retryAfterMs,
          retriable: classified.retriable,
        });
      }
      // 上游偶尔用 200 + application/json 回业务错误（例如限流）。
      const contentType = String(response.headers?.get?.('content-type') || '').toLowerCase();
      if (contentType.includes('application/json')) {
        const payload = await readJsonSafe(response);
        const classified = classifyFailure(200, payload);
        throw new UpstreamError(redact(classified.message, secrets), {
          code: classified.code,
          status: 200,
          bizCode: classified.bizCode,
          retriable: classified.retriable,
        });
      }
      if (cfg.debug?.logRequests) log('info', `dsh-raccoon: chat 首包 ${Date.now() - started}ms model=${body?.model}`);
      return response;
    } catch (error) {
      if (error instanceof UpstreamError) throw error;
      if (signal?.aborted) throw new UpstreamError('请求已取消', { code: UPSTREAM_CODE.TRANSPORT, cause: error });
      throw new UpstreamError(`上游不可达：${redact(error instanceof Error ? error.message : String(error), secrets)}`, {
        code: UPSTREAM_CODE.TRANSPORT,
        cause: error,
        retriable: true,
      });
    } finally {
      gate.release();
    }
  }

  return { baseUrl, json, openStream };
}

/** 组合「用户取消 + 总时长」。 */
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
  };
}

/** 把 SSE 响应体解析成 JSON 事件（只认 data: 行，[DONE] 结束）。 */
export async function* sseEvents(response, { idleMs = 180_000, totalMs = 20 * 60_000, signal } = {}) {
  if (response.body === null || response.body === undefined) {
    throw new UpstreamError('上游返回了空响应体', { code: UPSTREAM_CODE.INVALID_RESPONSE });
  }
  const decoder = new TextDecoder('utf-8');
  const reader = response.body.getReader();
  const deadline = Date.now() + Math.max(1_000, totalMs);
  let buffer = '';
  let sawDone = false;
  try {
    for (;;) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) throw new UpstreamError('上游流式响应超时', { code: UPSTREAM_CODE.TIMEOUT });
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
        if (idleHit) throw new UpstreamError('上游流式响应空闲超时', { code: UPSTREAM_CODE.TIMEOUT });
        throw new UpstreamError(`流读取失败：${error instanceof Error ? error.message : String(error)}`, { code: UPSTREAM_CODE.TRANSPORT });
      }
      clearTimeout(idleTimer);
      if (idleHit) throw new UpstreamError('上游流式响应空闲超时', { code: UPSTREAM_CODE.TIMEOUT });
      if (signal?.aborted) return;
      if (read.done === true) break;
      buffer += decoder.decode(read.value, { stream: true });
      let boundary;
      while ((boundary = nextBoundary(buffer)) !== -1) {
        const rawEvent = buffer.slice(0, boundary.start);
        buffer = buffer.slice(boundary.end);
        const dataLines = [];
        let eventName = '';
        for (const line of rawEvent.split(/\r?\n/)) {
          if (line.startsWith(':')) continue;
          if (line.startsWith('event:')) eventName = line.slice(6).trim();
          else if (line === 'data' || line.startsWith('data:')) dataLines.push(line === 'data' ? '' : line.slice(5).replace(/^ /, ''));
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
          // 上游偶尔下发非 JSON 的注释帧，跳过而不是中断整条流。
          continue;
        }
        if (eventName === 'done') {
          sawDone = true;
          return;
        }
        yield parsed;
      }
    }
    if (buffer.trim() !== '') {
      const tail = buffer.split(/\r?\n/).find((line) => line.startsWith('data:'));
      if (tail !== undefined) {
        const payload = tail.slice(5).trim();
        if (payload !== '' && payload !== '[DONE]') {
          try {
            yield JSON.parse(payload);
          } catch {
            /* 残帧丢掉 */
          }
        }
      }
    }
    if (!sawDone) {
      throw new UpstreamError('上游在未发送 [DONE] 的情况下关闭了流', { code: UPSTREAM_CODE.STREAM_CLOSED });
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      /* 已释放 */
    }
  }
}

function nextBoundary(text) {
  const lf = text.indexOf('\n\n');
  const crlf = text.indexOf('\r\n\r\n');
  if (lf === -1 && crlf === -1) return -1;
  if (crlf !== -1 && (lf === -1 || crlf < lf)) return { start: crlf, end: crlf + 4 };
  return { start: lf, end: lf + 2 };
}
