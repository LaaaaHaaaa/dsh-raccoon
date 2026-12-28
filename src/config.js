/**
 * dsh-raccoon 配置层：schema、默认值、边界清洗与模型 id 口径。
 *
 * 上游是 workbuddy2api 网关（OpenAI 兼容 /v1 + 管理面板 /panel/api 同源），
 * 因此这里只描述「怎么连网关 + 怎么把网关模型投影成 DSH 模型」，
 * 不保存商汤小浣熊的账号凭据——凭据始终留在网关侧。
 */

import z from '@deepseek-ai/schemastery';

/** DSH provider 路由名。 */
export const PROVIDER_ID = 'raccoon';
/** 面板 / 选择器里展示的名字。 */
export const PROVIDER_LABEL = '商汤小浣熊';
/** 插件路由与客户端共用的前缀。 */
export const ROUTE_PREFIX = '/plugins/dsh-raccoon';

/** 默认接入的网关通道（商汤小浣熊国内版）。 */
export const DEFAULT_TARGETS = Object.freeze(['raccoon:cn']);

/** 数值边界：越界一律夹回，避免用户误填把网关打挂。 */
export const BOUNDS = Object.freeze({
  maxUrlLength: 512,
  maxKeyLength: 256,
  maxTargetLength: 64,
  maxTargets: 16,
  maxModelNameLength: 128,
  maxModelEntries: 400,
  minTimeoutMs: 1_000,
  maxTimeoutMs: 30 * 60_000,
  minIntervalMs: 0,
  maxIntervalMs: 10 * 60_000,
  minRetryAttempts: 0,
  maxRetryAttempts: 8,
  maxImages: 32,
  maxImageBytes: 64 * 1024 * 1024,
  maxExtraHeaders: 16,
});

export const CONFIG_DEFAULTS = Object.freeze({
  enabled: true,
  baseUrl: 'http://127.0.0.1:7863',
  apiKey: '',
  targets: [...DEFAULT_TARGETS],
  modelAllowlist: [],
  modelBlocklist: [],
  generation: {
    contextWindow: 200_000,
    maxOutputTokens: 32_768,
    defaultEffort: '',
    temperature: null,
    sendMaxTokens: true,
  },
  images: {
    mode: 'auto',
    maxImages: 4,
    maxPerImageBytes: 4 * 1024 * 1024,
    maxTotalBytes: 12 * 1024 * 1024,
    pixelBudget: 4 * 1920 * 1080,
  },
  reasoning: {
    enabled: true,
    emitEffort: true,
    emitThinkingLevel: true,
    effortMap: {
      none: 'off',
      minimal: 'level_1',
      low: 'level_2',
      medium: 'level_3',
      high: 'level_4',
      xhigh: 'level_5',
      max: 'level_5',
    },
  },
  timeouts: {
    headerMs: 30_000,
    firstByteMs: 120_000,
    idleMs: 180_000,
    totalMs: 20 * 60_000,
    catalogMs: 20_000,
  },
  retry: {
    maxAttempts: 3,
    baseMs: 800,
    maxMs: 20_000,
    retryQuota: false,
  },
  pacing: {
    enabled: false,
    minIntervalMs: 0,
  },
  proxy: {
    url: '',
  },
  panel: {
    showQuotaPill: true,
    quotaRefreshMinutes: 10,
    lowPointsThreshold: 100,
    showModelLocks: true,
  },
  catalog: {
    ttlMs: 5 * 60_000,
    includeUnavailable: false,
  },
  debug: {
    logRequests: false,
    logStreamErrors: true,
  },
});

const effortMapShape = z
  .dict(z.string())
  .default({ ...CONFIG_DEFAULTS.reasoning.effortMap })
  .volatile()
  .description('DSH 思考档位 → 小浣熊 raccoon_thinking_level（off / level_1 … level_5）');

export const Config = z.object({
  enabled: z
    .boolean()
    .default(CONFIG_DEFAULTS.enabled)
    .volatile()
    .description('启用商汤小浣熊模型提供方（关闭后不再注册 provider，也不会请求网关）'),
  baseUrl: z
    .string()
    .default(CONFIG_DEFAULTS.baseUrl)
    .volatile()
    .description('workbuddy2api 网关地址（OpenAI 兼容 /v1 与面板 /panel/api 同源），如 http://127.0.0.1:7863'),
  apiKey: z
    .string()
    .default(CONFIG_DEFAULTS.apiKey)
    .volatile()
    .description('网关 api_key；同时用于 /v1 与 /panel/api 鉴权。网关未设密钥时留空'),
  targets: z
    .array(z.string())
    .default([...DEFAULT_TARGETS])
    .volatile()
    .description('接入的网关通道前缀，如 raccoon:cn；支持 raccoon:cn:模型名 形式的完整 id'),
  modelAllowlist: z
    .array(z.string())
    .default([])
    .volatile()
    .description('模型白名单（裸模型名或完整 id）；为空表示网关目录里的全部小浣熊模型'),
  modelBlocklist: z
    .array(z.string())
    .default([])
    .volatile()
    .description('模型黑名单（裸模型名或完整 id），优先级高于白名单'),
  generation: z
    .object({
      contextWindow: z
        .number()
        .default(CONFIG_DEFAULTS.generation.contextWindow)
        .volatile()
        .description('上游未下发 context_window 时使用的默认上下文长度（token）'),
      maxOutputTokens: z
        .number()
        .default(CONFIG_DEFAULTS.generation.maxOutputTokens)
        .volatile()
        .description('调用方未指定 maxTokens 时下发的输出上限（token）；0 表示不带该字段'),
      defaultEffort: z
        .string()
        .default(CONFIG_DEFAULTS.generation.defaultEffort)
        .volatile()
        .description('默认思考档位（DSH 档位 id，如 low / medium / high）；留空表示沿用上游默认'),
      temperature: z
        .number()
        .default(CONFIG_DEFAULTS.generation.temperature)
        .volatile()
        .description('默认温度；null 表示不下发，交给上游'),
      sendMaxTokens: z
        .boolean()
        .default(CONFIG_DEFAULTS.generation.sendMaxTokens)
        .volatile()
        .description('是否下发 max_tokens（部分通道会按此截断，可关闭）'),
    })
    .default({ ...CONFIG_DEFAULTS.generation })
    .volatile()
    .description('生成参数'),
  images: z
    .object({
      mode: z
        .union([z.const('auto'), z.const('on'), z.const('off')])
        .default(CONFIG_DEFAULTS.images.mode)
        .volatile()
        .description('图片输入：auto 跟随网关 supports_images；on 强制按视觉通道发图；off 一律转文字占位'),
      maxImages: z
        .number()
        .default(CONFIG_DEFAULTS.images.maxImages)
        .volatile()
        .description('单次请求最多携带的图片张数（默认 4）'),
      maxPerImageBytes: z
        .number()
        .default(CONFIG_DEFAULTS.images.maxPerImageBytes)
        .volatile()
        .description('单张图片请求版本字节上限（默认 4 MiB）'),
      maxTotalBytes: z
        .number()
        .default(CONFIG_DEFAULTS.images.maxTotalBytes)
        .volatile()
        .description('单次请求图片 base64 总字节上限（默认 12 MiB）'),
      pixelBudget: z
        .number()
        .default(CONFIG_DEFAULTS.images.pixelBudget)
        .volatile()
        .description('单张图片像素预算（默认 4K 级别）'),
    })
    .default({ ...CONFIG_DEFAULTS.images })
    .volatile()
    .description('图片输入策略（官方首期对图片返回 unsupported_content，需要网关侧打补丁后才可用）'),
  reasoning: z
    .object({
      enabled: z
        .boolean()
        .default(CONFIG_DEFAULTS.reasoning.enabled)
        .volatile()
        .description('允许下发思考档位；关闭后一律不带 reasoning_effort'),
      emitEffort: z
        .boolean()
        .default(CONFIG_DEFAULTS.reasoning.emitEffort)
        .volatile()
        .description('下发标准 reasoning_effort 字段'),
      emitThinkingLevel: z
        .boolean()
        .default(CONFIG_DEFAULTS.reasoning.emitThinkingLevel)
        .volatile()
        .description('同时下发网关私有的 raccoon_thinking_level 字段（更精确对齐官方档位）'),
      effortMap: effortMapShape,
    })
    .default({ ...CONFIG_DEFAULTS.reasoning, effortMap: { ...CONFIG_DEFAULTS.reasoning.effortMap } })
    .volatile()
    .description('思考档位映射'),
  timeouts: z
    .object({
      headerMs: z.number().default(CONFIG_DEFAULTS.timeouts.headerMs).volatile().description('等待响应头超时（毫秒）'),
      firstByteMs: z.number().default(CONFIG_DEFAULTS.timeouts.firstByteMs).volatile().description('等待流首帧超时（毫秒）'),
      idleMs: z.number().default(CONFIG_DEFAULTS.timeouts.idleMs).volatile().description('流空闲超时（毫秒）'),
      totalMs: z.number().default(CONFIG_DEFAULTS.timeouts.totalMs).volatile().description('单次请求总时长上限（毫秒）'),
      catalogMs: z.number().default(CONFIG_DEFAULTS.timeouts.catalogMs).volatile().description('模型目录 / 面板接口超时（毫秒）'),
    })
    .default({ ...CONFIG_DEFAULTS.timeouts })
    .volatile()
    .description('超时策略'),
  retry: z
    .object({
      maxAttempts: z.number().default(CONFIG_DEFAULTS.retry.maxAttempts).volatile().description('额外重试次数（0 = 不重试）'),
      baseMs: z.number().default(CONFIG_DEFAULTS.retry.baseMs).volatile().description('退避基数（毫秒）'),
      maxMs: z.number().default(CONFIG_DEFAULTS.retry.maxMs).volatile().description('单次退避上限（毫秒）'),
      retryQuota: z
        .boolean()
        .default(CONFIG_DEFAULTS.retry.retryQuota)
        .volatile()
        .description('命中积分耗尽（402 / QUOTA）时是否也重试（默认否，直接让错误上抛换号或提示）'),
    })
    .default({ ...CONFIG_DEFAULTS.retry })
    .volatile()
    .description('重试策略'),
  pacing: z
    .object({
      enabled: z.boolean().default(CONFIG_DEFAULTS.pacing.enabled).volatile().description('启用发送节流'),
      minIntervalMs: z
        .number()
        .default(CONFIG_DEFAULTS.pacing.minIntervalMs)
        .volatile()
        .description('两次请求的最小间隔（毫秒，0 = 关闭）。网关账号池会自动分摊并发，一般无需节流'),
    })
    .default({ ...CONFIG_DEFAULTS.pacing })
    .volatile()
    .description('节流（仅在网关上游按模型限流时开启）'),
  proxy: z
    .object({
      url: z
        .string()
        .default(CONFIG_DEFAULTS.proxy.url)
        .volatile()
        .description('访问网关所用的代理（http:// 或 socks5://）；留空表示直连。需要 undici'),
    })
    .default({ ...CONFIG_DEFAULTS.proxy })
    .volatile()
    .description('出站代理'),
  panel: z
    .object({
      showQuotaPill: z.boolean().default(CONFIG_DEFAULTS.panel.showQuotaPill).volatile().description('输入框旁显示小浣熊积分胶囊'),
      quotaRefreshMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.panel.quotaRefreshMinutes)
        .volatile()
        .description('积分与账号状态后台刷新间隔（分钟，0 = 不自动刷新）'),
      lowPointsThreshold: z
        .number()
        .default(CONFIG_DEFAULTS.panel.lowPointsThreshold)
        .volatile()
        .description('可用积分低于该值时胶囊变警示色'),
      showModelLocks: z
        .boolean()
        .default(CONFIG_DEFAULTS.panel.showModelLocks)
        .volatile()
        .description('面板展示网关的模型级限流锁（model_locks）'),
    })
    .default({ ...CONFIG_DEFAULTS.panel })
    .volatile()
    .description('面板与额度'),
  catalog: z
    .object({
      ttlMs: z
        .number()
        .default(CONFIG_DEFAULTS.catalog.ttlMs)
        .volatile()
        .description('模型目录缓存时长（毫秒）'),
      includeUnavailable: z
        .boolean()
        .default(CONFIG_DEFAULTS.catalog.includeUnavailable)
        .volatile()
        .description('把网关标记为不可用（渠道封锁 / 无可用账号）的模型也列进目录'),
    })
    .default({ ...CONFIG_DEFAULTS.catalog })
    .volatile()
    .description('模型目录'),
  debug: z
    .object({
      logRequests: z.boolean().default(CONFIG_DEFAULTS.debug.logRequests).volatile().description('在 DSH 日志里打印每次请求的模型 / 耗时 / 用量'),
      logStreamErrors: z.boolean().default(CONFIG_DEFAULTS.debug.logStreamErrors).volatile().description('打印流中断 / 协议异常细节'),
    })
    .default({ ...CONFIG_DEFAULTS.debug })
    .volatile()
    .description('调试'),
});

/** 与 Schemastery `.volatile()` 的 `{ get() }` 包装解包一致。 */
export function unwrapVolatileConfig(raw) {
  // DSH 的 volatile 配置可能把任意一层包成 `{ get() }`，因此递归解包；
  // 真实配置对象里不会出现「只有 get 方法」这种形状，误判风险可忽略。
  const unwrap = (value, depth = 0) => {
    if (depth > 6) return value;
    if (value !== null && typeof value === 'object' && !Array.isArray(value) && typeof value.get === 'function') {
      try {
        return unwrap(value.get(), depth + 1);
      } catch {
        return value;
      }
    }
    if (Array.isArray(value)) return value.map((item) => unwrap(item, depth + 1));
    if (value !== null && typeof value === 'object') {
      const out = {};
      for (const [key, item] of Object.entries(value)) out[key] = unwrap(item, depth + 1);
      return out;
    }
    return value;
  };
  const root = unwrap(raw);
  if (typeof root !== 'object' || root === null || Array.isArray(root)) return {};
  return root;
}

function cleanString(value, fallback, maxLen) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (trimmed === '' || /[\0\r\n]/.test(trimmed)) return fallback;
  return trimmed.slice(0, maxLen);
}

function cleanNumber(value, fallback, min, max) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function cleanBool(value, fallback) {
  return typeof value === 'boolean' ? value : fallback;
}

function cleanStringList(value, { maxItems, maxLen, pattern }) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const item of value) {
    const text = cleanString(item, '', maxLen);
    if (text === '' || (pattern !== undefined && !pattern.test(text))) continue;
    if (!out.includes(text)) out.push(text);
    if (out.length >= maxItems) break;
  }
  return out;
}

/** 把用户填的网关地址规范成不带结尾斜杠的 http(s) origin+path。 */
export function normalizeBaseUrl(raw) {
  const text = cleanString(raw, CONFIG_DEFAULTS.baseUrl, BOUNDS.maxUrlLength);
  let url;
  try {
    url = new URL(text);
  } catch {
    return { url: CONFIG_DEFAULTS.baseUrl, error: 'invalid-url' };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return { url: CONFIG_DEFAULTS.baseUrl, error: 'unsupported-protocol' };
  }
  url.hash = '';
  url.search = '';
  let path = url.pathname.replace(/\/+$/, '');
  // 容忍用户直接把 /v1 或 /panel 路径贴进来。
  if (path.endsWith('/v1') || path.endsWith('/panel')) path = path.slice(0, path.lastIndexOf('/'));
  url.pathname = path === '/' ? '' : path;
  return { url: url.toString().replace(/\/$/, ''), error: '' };
}

/** 通道前缀合法形状：raccoon / raccoon:cn / workbuddy:cn 之类。 */
const TARGET_PATTERN = /^[a-z][a-z0-9_-]{0,31}(?::[a-z0-9_-]{1,31}){0,2}$/i;

/**
 * 读取并夹取配置。任何字段非法都回落到默认值，绝不抛错——
 * apply() 会在设置热更新里反复调用。
 */
export function readRaccoonConfig(raw) {
  const plain = unwrapVolatileConfig(raw);
  const generation = asObject(plain.generation);
  const images = asObject(plain.images);
  const reasoning = asObject(plain.reasoning);
  const timeouts = asObject(plain.timeouts);
  const retry = asObject(plain.retry);
  const pacing = asObject(plain.pacing);
  const proxy = asObject(plain.proxy);
  const panel = asObject(plain.panel);
  const catalog = asObject(plain.catalog);
  const debug = asObject(plain.debug);
  const base = normalizeBaseUrl(plain.baseUrl);
  const imageMode = images.mode === 'on' || images.mode === 'off' ? images.mode : 'auto';
  const effortMapSource = { ...CONFIG_DEFAULTS.reasoning.effortMap, ...asObject(reasoning.effortMap) };
  const effortMap = {};
  for (const [key, value] of Object.entries(effortMapSource)) {
    const normalized = cleanString(value, '', 24).toLowerCase();
    if (normalized === '') continue;
    effortMap[cleanString(key, '', 24).toLowerCase()] = normalized;
  }

  return {
    enabled: cleanBool(plain.enabled, CONFIG_DEFAULTS.enabled),
    baseUrl: base.url,
    baseUrlError: base.error,
    apiKey: cleanString(plain.apiKey, '', BOUNDS.maxKeyLength),
    targets: cleanStringList(Array.isArray(plain.targets) && plain.targets.length > 0 ? plain.targets : DEFAULT_TARGETS, {
      maxItems: BOUNDS.maxTargets,
      maxLen: BOUNDS.maxTargetLength,
      pattern: TARGET_PATTERN,
    }),
    modelAllowlist: cleanStringList(plain.modelAllowlist, {
      maxItems: BOUNDS.maxModelEntries,
      maxLen: BOUNDS.maxModelNameLength,
    }),
    modelBlocklist: cleanStringList(plain.modelBlocklist, {
      maxItems: BOUNDS.maxModelEntries,
      maxLen: BOUNDS.maxModelNameLength,
    }),
    generation: {
      contextWindow: cleanNumber(generation.contextWindow, CONFIG_DEFAULTS.generation.contextWindow, 1_000, 4_000_000),
      maxOutputTokens: cleanNumber(generation.maxOutputTokens, CONFIG_DEFAULTS.generation.maxOutputTokens, 0, 1_000_000),
      defaultEffort: cleanString(generation.defaultEffort, '', 24).toLowerCase(),
      temperature:
        typeof generation.temperature === 'number' && Number.isFinite(generation.temperature)
          ? Math.min(2, Math.max(0, generation.temperature))
          : null,
      sendMaxTokens: cleanBool(generation.sendMaxTokens, CONFIG_DEFAULTS.generation.sendMaxTokens),
    },
    images: {
      mode: imageMode,
      maxImages: cleanNumber(images.maxImages, CONFIG_DEFAULTS.images.maxImages, 0, BOUNDS.maxImages),
      maxPerImageBytes: cleanNumber(images.maxPerImageBytes, CONFIG_DEFAULTS.images.maxPerImageBytes, 1024, BOUNDS.maxImageBytes),
      maxTotalBytes: cleanNumber(images.maxTotalBytes, CONFIG_DEFAULTS.images.maxTotalBytes, 1024, BOUNDS.maxImageBytes * 4),
      pixelBudget: cleanNumber(images.pixelBudget, CONFIG_DEFAULTS.images.pixelBudget, 65_536, 64_000_000),
    },
    reasoning: {
      enabled: cleanBool(reasoning.enabled, CONFIG_DEFAULTS.reasoning.enabled),
      emitEffort: cleanBool(reasoning.emitEffort, CONFIG_DEFAULTS.reasoning.emitEffort),
      emitThinkingLevel: cleanBool(reasoning.emitThinkingLevel, CONFIG_DEFAULTS.reasoning.emitThinkingLevel),
      effortMap,
    },
    timeouts: {
      headerMs: cleanNumber(timeouts.headerMs, CONFIG_DEFAULTS.timeouts.headerMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      firstByteMs: cleanNumber(timeouts.firstByteMs, CONFIG_DEFAULTS.timeouts.firstByteMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      idleMs: cleanNumber(timeouts.idleMs, CONFIG_DEFAULTS.timeouts.idleMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      totalMs: cleanNumber(timeouts.totalMs, CONFIG_DEFAULTS.timeouts.totalMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      catalogMs: cleanNumber(timeouts.catalogMs, CONFIG_DEFAULTS.timeouts.catalogMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
    },
    retry: {
      maxAttempts: cleanNumber(retry.maxAttempts, CONFIG_DEFAULTS.retry.maxAttempts, BOUNDS.minRetryAttempts, BOUNDS.maxRetryAttempts),
      baseMs: cleanNumber(retry.baseMs, CONFIG_DEFAULTS.retry.baseMs, 0, 60_000),
      maxMs: cleanNumber(retry.maxMs, CONFIG_DEFAULTS.retry.maxMs, 0, 10 * 60_000),
      retryQuota: cleanBool(retry.retryQuota, CONFIG_DEFAULTS.retry.retryQuota),
    },
    pacing: {
      enabled: cleanBool(pacing.enabled, CONFIG_DEFAULTS.pacing.enabled),
      minIntervalMs: cleanNumber(pacing.minIntervalMs, CONFIG_DEFAULTS.pacing.minIntervalMs, BOUNDS.minIntervalMs, BOUNDS.maxIntervalMs),
    },
    proxy: { url: cleanString(proxy.url, '', BOUNDS.maxUrlLength) },
    panel: {
      showQuotaPill: cleanBool(panel.showQuotaPill, CONFIG_DEFAULTS.panel.showQuotaPill),
      quotaRefreshMinutes: cleanNumber(panel.quotaRefreshMinutes, CONFIG_DEFAULTS.panel.quotaRefreshMinutes, 0, 1_440),
      lowPointsThreshold: cleanNumber(panel.lowPointsThreshold, CONFIG_DEFAULTS.panel.lowPointsThreshold, 0, 10_000_000),
      showModelLocks: cleanBool(panel.showModelLocks, CONFIG_DEFAULTS.panel.showModelLocks),
    },
    catalog: {
      ttlMs: cleanNumber(catalog.ttlMs, CONFIG_DEFAULTS.catalog.ttlMs, 0, 24 * 60 * 60_000),
      includeUnavailable: cleanBool(catalog.includeUnavailable, CONFIG_DEFAULTS.catalog.includeUnavailable),
    },
    debug: {
      logRequests: cleanBool(debug.logRequests, CONFIG_DEFAULTS.debug.logRequests),
      logStreamErrors: cleanBool(debug.logStreamErrors, CONFIG_DEFAULTS.debug.logStreamErrors),
    },
  };
}

function asObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

/** 网关模型 id（`raccoon:cn:glm-5`）→ 通道前缀（`raccoon:cn`）。 */
export function targetOfModelId(modelId) {
  const parts = String(modelId || '').split(':');
  return parts.length >= 3 ? parts.slice(0, 2).join(':') : '';
}

/** 网关模型 id → 裸模型名。 */
export function bareOfModelId(modelId) {
  const text = String(modelId || '');
  const idx = text.lastIndexOf(':');
  return idx === -1 ? text : text.slice(idx + 1);
}

/** 该模型 id 是否落在配置的通道集合里（裸名一律放行，由调用方决定归属）。 */
export function matchesTarget(modelId, targets) {
  const target = targetOfModelId(modelId);
  if (target === '') return false;
  if (!target.startsWith('raccoon')) return false;
  return targets.length === 0 ? true : targets.includes(target);
}

/** 白 / 黑名单命中判断（裸名与完整 id 都算）。 */
export function listHit(modelId, list) {
  if (!Array.isArray(list) || list.length === 0) return false;
  const bare = bareOfModelId(modelId);
  return list.some((entry) => entry === modelId || entry === bare);
}
