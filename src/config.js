/**
 * dsh-raccoon 配置层：schema、默认值、边界清洗与模型 id 口径。
 *
 * 插件直连商汤小浣熊官方接口（不经网关），因此这里只有「怎么连 + 怎么生成 + 面板偏好」，
 * 账号凭据不在配置里——它们存在 DSH 的 credentials 服务（或本机回落文件）中。
 */

import z from '@deepseek-ai/schemastery';

/** DSH provider 路由名。 */
export const PROVIDER_ID = 'raccoon';
/** 面板 / 选择器里展示的名字。 */
export const PROVIDER_LABEL = '商汤小浣熊';
/** 插件路由前缀（客户端共用）。 */
export const ROUTE_PREFIX = '/plugins/dsh-raccoon';

export const BOUNDS = Object.freeze({
  maxUrlLength: 512,
  maxTextLength: 128,
  maxModelEntries: 400,
  minTimeoutMs: 1_000,
  maxTimeoutMs: 30 * 60_000,
  minPort: 1024,
  maxPort: 65_535,
  maxImages: 32,
  maxImageBytes: 64 * 1024 * 1024,
});

export const CONFIG_DEFAULTS = Object.freeze({
  enabled: true,
  baseUrl: 'https://xiaohuanxiong.com',
  login: {
    callbackPort: 53682,
    sessionTtlMinutes: 10,
    appName: '商汤小浣熊',
  },
  accounts: {
    autoSelect: 'rule',
    autoKeepAlive: true,
    keepAliveMinutes: 30,
    refreshBeforeExpiryMinutes: 30,
    grantDesktopPoints: true,
    writeBackDesktop: true,
    // 社区打卡与积分签到分离：社区打卡需真实客户端会话，默认关自动弹窗、保留手动打卡；用户可自行开启定时
    autoWinterCheckin: false,
    autoCheckinIntervalMinutes: 360,
    checkinActivityCodes: [],
    autoDailyCheckin: true,
    autoDailyCheckinIntervalMinutes: 180,
    autoDesktopSwitchCheckin: true,
    headlessConcurrency: 2,
  },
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
    idleMs: 180_000,
    totalMs: 20 * 60_000,
    catalogMs: 20_000,
  },
  retry: {
    maxAttempts: 3,
    baseMs: 800,
    maxMs: 20_000,
  },
  pacing: {
    enabled: false,
    minIntervalMs: 0,
  },
  proxy: { url: '' },
  panel: {
    showQuotaPill: true,
    quotaRefreshMinutes: 10,
    lowPointsThreshold: 100,
    showModelLocks: false,
  },
  catalog: {
    ttlMs: 5 * 60_000,
    includeHidden: true,
    disabledModels: [],
    contextWindowOverride: 0,
    modelContextWindows: {},
    modelEfforts: {},
  },
  debug: {
    logRequests: false,
    logStreamErrors: true,
  },
});

const effortMapShape = z
  .dict(z.string())
  .default({ ...CONFIG_DEFAULTS.reasoning.effortMap })
  .description('DSH 思考档位 → 小浣熊 raccoon_thinking_level（off / level_1 … level_5）');

export const Config = z.object({
  enabled: z
    .boolean()
    .default(CONFIG_DEFAULTS.enabled)
    .volatile()
    .description('启用商汤小浣熊模型提供方（关闭后不再注册 provider，也不会请求上游）'),
  baseUrl: z
    .string()
    .default(CONFIG_DEFAULTS.baseUrl)
    .volatile()
    .description('小浣熊官方站点，默认 https://xiaohuanxiong.com（一般不用改）'),
  login: z
    .object({
      callbackPort: z
        .number()
        .default(CONFIG_DEFAULTS.login.callbackPort)
        
        .description('浏览器授权回调的本地端口（127.0.0.1），被占用时自动换一个'),
      sessionTtlMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.login.sessionTtlMinutes)
        
        .description('登录会话有效期（分钟）'),
      appName: z
        .string()
        .default(CONFIG_DEFAULTS.login.appName)
        
        .description('授权页显示的应用名'),
    })
    .default({ ...CONFIG_DEFAULTS.login })
    .volatile()
    .description('登录'),
  accounts: z
    .object({
      autoSelect: z
        .union([z.const('rule'), z.const('round-robin'), z.const('first'), z.const('least-used')])
        .default(CONFIG_DEFAULTS.accounts.autoSelect)
        
        .description('多账号自动选号策略'),
      keepAliveMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.accounts.keepAliveMinutes)
        
        .description('可信设备心跳与令牌保活间隔（分钟，0 = 关闭周期保活；是否刷新令牌由「自动保活」总开关控制）'),
      autoKeepAlive: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.autoKeepAlive)
        
        .description('自动保活与自动刷新令牌总开关：关闭后不做任何周期/手动保活，也不在任何情况下刷新令牌（适合多电脑共用一号，只让一台保活）'),
      refreshBeforeExpiryMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.accounts.refreshBeforeExpiryMinutes)
        
        .description('令牌到期前多少分钟自动刷新（0 = 只在 401 时刷新；「自动保活」关闭时不刷新）'),
      grantDesktopPoints: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.grantDesktopPoints)
        
        .description('登录成功后自动领一次桌面端登录积分（官方幂等：首登 +3000）'),
      writeBackDesktop: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.writeBackDesktop)
        
        .description('从桌面端导入的账号在刷新令牌后写回 ~/.box-agent/config/auth.json（避免客户端掉登录）'),
      autoWinterCheckin: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.autoWinterCheckin)
        .description('DSH 常驻期间自动执行桌面客户端社区打卡（仅在进行中活动未打卡时运行，活动结束自动跳过）'),
      autoCheckinIntervalMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.accounts.autoCheckinIntervalMinutes)
        .description('自动打卡检查间隔（分钟，最小 5）'),
      checkinActivityCodes: z
        .array(z.string())
        .default([])
        .description('额外监测的活动 code 列表（未来新活动上线时可在此追加）'),
      autoDailyCheckin: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.autoDailyCheckin)
        .description('每日积分签到自动领取总开关（按账号逐个查询/领取；官方要求滑块验证码的账号会如实标为需官网领取）'),
      autoDailyCheckinIntervalMinutes: z
        .number()
        .default(CONFIG_DEFAULTS.accounts.autoDailyCheckinIntervalMinutes)
        .description('积分签到自动检查间隔（分钟，默认 180；独立于社区打卡定时器）'),
      autoDesktopSwitchCheckin: z
        .boolean()
        .default(CONFIG_DEFAULTS.accounts.autoDesktopSwitchCheckin)
        .description('社区活动打卡自动逐个切换本机桌面客户端到对应账号完成打卡（完成后自动恢复原桌面账号）'),
      headlessConcurrency: z
        .number()
        .min(1)
        .max(4)
        .default(CONFIG_DEFAULTS.accounts.headlessConcurrency)
        .description('后台无头打卡同时执行的账号数（1~4，默认 2）'),
    })
    .default({ ...CONFIG_DEFAULTS.accounts })
    .volatile()
    .description('账号池'),
  generation: z
    .object({
      contextWindow: z.number().default(CONFIG_DEFAULTS.generation.contextWindow).description('上游未下发 context_window 时的默认上下文长度（token）'),
      maxOutputTokens: z.number().default(CONFIG_DEFAULTS.generation.maxOutputTokens).description('调用方未指定 maxTokens 时下发的输出上限；0 表示不带'),
      defaultEffort: z.string().default(CONFIG_DEFAULTS.generation.defaultEffort).description('默认思考档位（low / medium / high…）；留空沿用上游默认'),
      temperature: z.number().default(CONFIG_DEFAULTS.generation.temperature).description('默认温度；null 表示不下发'),
      sendMaxTokens: z.boolean().default(CONFIG_DEFAULTS.generation.sendMaxTokens).description('是否下发 max_tokens'),
    })
    .default({ ...CONFIG_DEFAULTS.generation })
    .volatile()
    .description('生成参数'),
  images: z
    .object({
      mode: z
        .union([z.const('auto'), z.const('on'), z.const('off')])
        .default(CONFIG_DEFAULTS.images.mode)
        
        .description('图片输入：auto 跟随目录能力；on 强制按视觉通道发图；off 一律转文字占位'),
      maxImages: z.number().default(CONFIG_DEFAULTS.images.maxImages).description('单次请求最多图片张数'),
      maxPerImageBytes: z.number().default(CONFIG_DEFAULTS.images.maxPerImageBytes).description('单张图片字节上限'),
      maxTotalBytes: z.number().default(CONFIG_DEFAULTS.images.maxTotalBytes).description('单次请求图片总字节上限'),
      pixelBudget: z.number().default(CONFIG_DEFAULTS.images.pixelBudget).description('单张图片像素预算'),
    })
    .default({ ...CONFIG_DEFAULTS.images })
    .volatile()
    .description('图片输入策略'),
  reasoning: z
    .object({
      enabled: z.boolean().default(CONFIG_DEFAULTS.reasoning.enabled).description('允许下发思考档位'),
      effortMap: effortMapShape,
    })
    .default({ ...CONFIG_DEFAULTS.reasoning, effortMap: { ...CONFIG_DEFAULTS.reasoning.effortMap } })
    .volatile()
    .description('思考档位映射'),
  timeouts: z
    .object({
      headerMs: z.number().default(CONFIG_DEFAULTS.timeouts.headerMs).description('等待响应头超时（毫秒）'),
      idleMs: z.number().default(CONFIG_DEFAULTS.timeouts.idleMs).description('流空闲超时（毫秒）'),
      totalMs: z.number().default(CONFIG_DEFAULTS.timeouts.totalMs).description('单次请求总时长上限（毫秒）'),
      catalogMs: z.number().default(CONFIG_DEFAULTS.timeouts.catalogMs).description('目录 / 面板接口超时（毫秒）'),
    })
    .default({ ...CONFIG_DEFAULTS.timeouts })
    .volatile()
    .description('超时策略'),
  retry: z
    .object({
      maxAttempts: z.number().default(CONFIG_DEFAULTS.retry.maxAttempts).description('额外重试次数（0 = 不重试）'),
      baseMs: z.number().default(CONFIG_DEFAULTS.retry.baseMs).description('退避基数（毫秒）'),
      maxMs: z.number().default(CONFIG_DEFAULTS.retry.maxMs).description('单次退避上限（毫秒）'),
    })
    .default({ ...CONFIG_DEFAULTS.retry })
    .volatile()
    .description('重试策略'),
  pacing: z
    .object({
      enabled: z.boolean().default(CONFIG_DEFAULTS.pacing.enabled).description('启用发送节流'),
      minIntervalMs: z.number().default(CONFIG_DEFAULTS.pacing.minIntervalMs).description('两次请求最小间隔（毫秒，0 = 关闭）'),
    })
    .default({ ...CONFIG_DEFAULTS.pacing })
    .volatile()
    .description('节流'),
  proxy: z
    .object({
      url: z.string().default(CONFIG_DEFAULTS.proxy.url).description('访问上游所用代理（http:// / socks5://），留空直连；需要 undici'),
    })
    .default({ ...CONFIG_DEFAULTS.proxy })
    .volatile()
    .description('出站代理'),
  panel: z
    .object({
      showQuotaPill: z.boolean().default(CONFIG_DEFAULTS.panel.showQuotaPill).description('输入框旁显示积分胶囊（仅小浣熊模型会话）'),
      quotaRefreshMinutes: z.number().default(CONFIG_DEFAULTS.panel.quotaRefreshMinutes).description('积分与账号状态后台刷新间隔（分钟，0 = 不自动刷新）'),
      lowPointsThreshold: z.number().default(CONFIG_DEFAULTS.panel.lowPointsThreshold).description('可用积分低于该值时胶囊变警示色'),
      showModelLocks: z.boolean().default(CONFIG_DEFAULTS.panel.showModelLocks).description('展示模型级限流状态'),
    })
    .default({ ...CONFIG_DEFAULTS.panel })
    .volatile()
    .description('面板与额度'),
  catalog: z
    .object({
      ttlMs: z.number().default(CONFIG_DEFAULTS.catalog.ttlMs).description('模型目录缓存时长（毫秒）'),
      includeHidden: z.boolean().default(CONFIG_DEFAULTS.catalog.includeHidden).description('把上游 visible:false 的默认 / 内部模型也列出来'),
      disabledModels: z
        .array(z.string())
        .default([])
        
        .description('在 DSH 里停用的模型（仍保留在目录里，只是不暴露给选择器）'),
      contextWindowOverride: z
        .number()
        .default(CONFIG_DEFAULTS.catalog.contextWindowOverride)
        .description('统一上下文覆盖（token）：0 = 跟随上游目录；1048576 = 1M'),
      modelContextWindows: z
        .dict(z.number())
        .default({})
        .description('按模型单独覆盖上下文窗口（token）'),
      modelEfforts: z
        .dict(z.string())
        .default({})
        .description('按模型单独指定默认推理强度（DSH 档位：none/minimal/low/medium/high/xhigh）'),
    })
    .default({ ...CONFIG_DEFAULTS.catalog })
    .volatile()
    .description('模型目录'),
  debug: z
    .object({
      logRequests: z.boolean().default(CONFIG_DEFAULTS.debug.logRequests).description('在 DSH 日志里打印每次请求'),
      logStreamErrors: z.boolean().default(CONFIG_DEFAULTS.debug.logStreamErrors).description('打印流中断细节'),
    })
    .default({ ...CONFIG_DEFAULTS.debug })
    .volatile()
    .description('调试'),
});

/** 递归解包 Schemastery 的 `{ get() }` volatile 包装。 */
export function unwrapVolatileConfig(raw) {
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

function asObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

/** 规范化站点地址（不带结尾斜杠）。 */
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
  const path = url.pathname.replace(/\/+$/, '');
  url.pathname = path;
  return { url: url.toString().replace(/\/$/, ''), error: '' };
}

/** 读取并夹取配置；任何字段非法都回落默认值，绝不抛错。 */
export function readRaccoonConfig(raw) {
  const plain = unwrapVolatileConfig(raw);
  const login = asObject(plain.login);
  const accounts = asObject(plain.accounts);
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
  const autoSelect = ['rule', 'round-robin', 'first', 'least-used'].includes(accounts.autoSelect)
    ? accounts.autoSelect
    : CONFIG_DEFAULTS.accounts.autoSelect;
  const effortMap = {};
  for (const [key, value] of Object.entries({ ...CONFIG_DEFAULTS.reasoning.effortMap, ...asObject(reasoning.effortMap) })) {
    const normalized = cleanString(value, '', 24).toLowerCase();
    if (normalized !== '') effortMap[cleanString(key, '', 24).toLowerCase()] = normalized;
  }

  return {
    enabled: cleanBool(plain.enabled, CONFIG_DEFAULTS.enabled),
    baseUrl: base.url,
    baseUrlError: base.error,
    login: {
      callbackPort: cleanNumber(login.callbackPort, CONFIG_DEFAULTS.login.callbackPort, 0, BOUNDS.maxPort),
      sessionTtlMinutes: cleanNumber(login.sessionTtlMinutes, CONFIG_DEFAULTS.login.sessionTtlMinutes, 1, 120),
      appName: cleanString(login.appName, CONFIG_DEFAULTS.login.appName, 32),
    },
    accounts: {
      autoSelect,
      autoKeepAlive: cleanBool(accounts.autoKeepAlive, CONFIG_DEFAULTS.accounts.autoKeepAlive),
      keepAliveMinutes: cleanNumber(accounts.keepAliveMinutes, CONFIG_DEFAULTS.accounts.keepAliveMinutes, 0, 1_440),
      refreshBeforeExpiryMinutes: cleanNumber(accounts.refreshBeforeExpiryMinutes, CONFIG_DEFAULTS.accounts.refreshBeforeExpiryMinutes, 0, 10_080),
      grantDesktopPoints: cleanBool(accounts.grantDesktopPoints, CONFIG_DEFAULTS.accounts.grantDesktopPoints),
      writeBackDesktop: cleanBool(accounts.writeBackDesktop, CONFIG_DEFAULTS.accounts.writeBackDesktop),
      autoWinterCheckin: cleanBool(accounts.autoWinterCheckin, CONFIG_DEFAULTS.accounts.autoWinterCheckin),
      autoCheckinIntervalMinutes: cleanNumber(accounts.autoCheckinIntervalMinutes, CONFIG_DEFAULTS.accounts.autoCheckinIntervalMinutes, 5, 1_440),
      autoDailyCheckinIntervalMinutes: cleanNumber(accounts.autoDailyCheckinIntervalMinutes, CONFIG_DEFAULTS.accounts.autoDailyCheckinIntervalMinutes, 15, 1_440),
      checkinActivityCodes: Array.isArray(accounts.checkinActivityCodes)
        ? accounts.checkinActivityCodes.map((v) => String(v).trim()).filter(Boolean).slice(0, 20)
        : [],
      autoDailyCheckin: cleanBool(accounts.autoDailyCheckin, CONFIG_DEFAULTS.accounts.autoDailyCheckin),
      autoDesktopSwitchCheckin: cleanBool(accounts.autoDesktopSwitchCheckin, CONFIG_DEFAULTS.accounts.autoDesktopSwitchCheckin),
      headlessConcurrency: Math.min(4, Math.max(1, Math.round(cleanNumber(accounts.headlessConcurrency, CONFIG_DEFAULTS.accounts.headlessConcurrency, 1, 4)))),
    },
    generation: {
      contextWindow: cleanNumber(generation.contextWindow, CONFIG_DEFAULTS.generation.contextWindow, 1_000, 4_000_000),
      maxOutputTokens: cleanNumber(generation.maxOutputTokens, CONFIG_DEFAULTS.generation.maxOutputTokens, 0, 1_000_000),
      defaultEffort: cleanString(generation.defaultEffort, '', 24).toLowerCase(),
      temperature: typeof generation.temperature === 'number' && Number.isFinite(generation.temperature)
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
      effortMap,
    },
    timeouts: {
      headerMs: cleanNumber(timeouts.headerMs, CONFIG_DEFAULTS.timeouts.headerMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      idleMs: cleanNumber(timeouts.idleMs, CONFIG_DEFAULTS.timeouts.idleMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      totalMs: cleanNumber(timeouts.totalMs, CONFIG_DEFAULTS.timeouts.totalMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
      catalogMs: cleanNumber(timeouts.catalogMs, CONFIG_DEFAULTS.timeouts.catalogMs, BOUNDS.minTimeoutMs, BOUNDS.maxTimeoutMs),
    },
    retry: {
      maxAttempts: cleanNumber(retry.maxAttempts, CONFIG_DEFAULTS.retry.maxAttempts, 0, 8),
      baseMs: cleanNumber(retry.baseMs, CONFIG_DEFAULTS.retry.baseMs, 0, 60_000),
      maxMs: cleanNumber(retry.maxMs, CONFIG_DEFAULTS.retry.maxMs, 0, 10 * 60_000),
    },
    pacing: {
      enabled: cleanBool(pacing.enabled, CONFIG_DEFAULTS.pacing.enabled),
      minIntervalMs: cleanNumber(pacing.minIntervalMs, CONFIG_DEFAULTS.pacing.minIntervalMs, 0, 600_000),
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
      includeHidden: cleanBool(catalog.includeHidden, CONFIG_DEFAULTS.catalog.includeHidden),
      disabledModels: Array.isArray(catalog.disabledModels)
        ? [...new Set(catalog.disabledModels.map((item) => cleanString(item, '', BOUNDS.maxTextLength)).filter(Boolean))].slice(0, 400)
        : [],
      contextWindowOverride: cleanNumber(catalog.contextWindowOverride, 0, 0, 4_000_000),
      modelContextWindows: (() => {
        const out = {};
        for (const [k, v] of Object.entries(asObject(catalog.modelContextWindows))) {
          const n = Number(v);
          if (k && Number.isFinite(n) && n > 0) out[k] = Math.min(4_000_000, Math.max(1_000, Math.round(n)));
        }
        return out;
      })(),
      modelEfforts: (() => {
        const out = {};
        const valid = new Set(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']);
        for (const [k, v] of Object.entries(asObject(catalog.modelEfforts))) {
          const s = String(v ?? '').trim().toLowerCase();
          if (k && valid.has(s)) out[k] = s === 'max' ? 'xhigh' : s;
        }
        return out;
      })(),
    },
    debug: {
      logRequests: cleanBool(debug.logRequests, CONFIG_DEFAULTS.debug.logRequests),
      logStreamErrors: cleanBool(debug.logStreamErrors, CONFIG_DEFAULTS.debug.logStreamErrors),
    },
  };
}

/** 名单命中判断（按模型 id 精确比对）。 */
export function listHit(modelId, list) {
  if (!Array.isArray(list) || list.length === 0) return false;
  return list.some((entry) => entry === modelId);
}
