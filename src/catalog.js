/**
 * 模型目录：直连 `GET /api/web/llm/v2/model_catalog`，投影成 DSH 的模型视图并缓存。
 *
 * 目录按账号下发（企业号可能不同），因此缓存键带账号 id；换号会命中不同缓存。
 * 思考档位来自模型 `params.raccoon_thinking`（managed / supported / can_disable / display_levels）。
 */

import { PROVIDER_ID } from './config.js';
import { ENDPOINTS, desktopHeaders } from './upstream.js';
import { UPSTREAM_CODE, UpstreamError } from './http.js';

const DSH_EFFORT_ORDER = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh'];

const OFF_EFFORT = 'none';
const DEFAULT_FALLBACK_CONTEXT = 1_048_576;
/** 官方 model_catalog 目前把绝大多数模型的 context_window 统一报成占位值 512_000（上游后端实为 1,048,576 = 1M，已实测）。 */
const UNDERREPORTED_CONTEXT_WINDOW = 512_000;
const TRUE_MAIN_CONTEXT_WINDOW = 1_048_576;
/** 主模型真实最大输出为 128K（131072）；上游目录的 max_tokens: 100000 同样是软标，128K 实测可完整生成，过高会导致解码异常。 */
const DEFAULT_MAX_OUTPUT_TOKENS = 131_072;

const LABEL_TO_EFFORT = Object.freeze({
  minimal: 'minimal',
  low: 'low',
  medium: 'medium',
  high: 'high',
  max: 'xhigh',
  off: OFF_EFFORT,
  none: OFF_EFFORT,
});

function numberOr(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : fallback;
}

/** 把单个上游档位归一成稳定 id：优先按上游 label（Minimal/Low/Medium/High/Max/Off），再按 level_n。 */
function effortIdForLevel(value, label, fallbackIndex) {
  const byLabel = LABEL_TO_EFFORT[String(label ?? '').trim().toLowerCase()];
  if (byLabel) return byLabel;
  const num = Number(String(value).match(/^level_(\d)$/u)?.[1] ?? (fallbackIndex + 1));
  const byIndex = ['minimal', 'low', 'medium', 'high', 'xhigh'][Math.min(4, Math.max(0, num - 1))];
  return byIndex ?? `level_${num}`;
}

/**
 * 从 params.raccoon_thinking 解析选择器档位（managed && supported 才暴露）：
 * - 选择器显示的 name 直接用上游 display_levels 的 label（例如 Kimi 的 Minimal/Medium/Max、SenseNova 的 Low/High/Max）；
 * - 发送给上游的 raccoon_thinking_level 直接是该档位的 value（level_1…level_5，或关闭时的 off），与官方客户端一致；
 * - effort 的 id 用对应的 DSH 标准档位名（none/minimal/low/medium/high/xhigh），保证已存在的会话/默认配置（如 xhigh）兼容；
 * - 不再读取任何 modelEfforts / defaultEffort 自定义配置。
 *
 * 返回 { efforts: string[], labels: Record<id,label>, effortToLevel: Record<id,upstreamValue>, defaultEffort: string }。
 */
export function resolveEfforts(params) {
  const thinking = params?.raccoon_thinking;
  const empty = { efforts: [], labels: {}, effortToLevel: {}, defaultEffort: '' };
  if (thinking === null || typeof thinking !== 'object' || thinking.managed !== true || thinking.supported !== true) {
    return empty;
  }
  const canDisable = thinking.can_disable === true;
  const rawLevels = (Array.isArray(thinking.display_levels) ? thinking.display_levels : [])
    .map((item, idx) => ({ value: String(item?.value ?? '').trim(), label: String(item?.label ?? '').trim(), idx }))
    .filter((item) => item.value !== '' && item.value !== 'off');
  const order = ['level_1', 'level_2', 'level_3', 'level_4', 'level_5'];
  rawLevels.sort((a, b) => (order.indexOf(a.value) === -1 ? 99 : order.indexOf(a.value)) - (order.indexOf(b.value) === -1 ? 99 : order.indexOf(b.value)));
  if (rawLevels.length === 0) return empty;

  const efforts = [];
  const labels = {};
  const effortToLevel = {};
  const usedIds = new Set();
  const pushEffort = (id, label, upstreamValue) => {
    let finalId = id;
    if (usedIds.has(finalId)) {
      finalId = upstreamValue;
    }
    usedIds.add(finalId);
    efforts.push(finalId);
    labels[finalId] = label;
    effortToLevel[finalId] = upstreamValue;
  };

  if (canDisable) {
    const defaultRaw = String(thinking.default_level ?? '').trim();
    pushEffort(OFF_EFFORT, '关闭', 'off');
    for (const item of rawLevels) {
      pushEffort(effortIdForLevel(item.value, item.label, item.idx), item.label || item.value, item.value);
    }
    const defaultId = defaultRaw === 'off' || defaultRaw === '' ? OFF_EFFORT : (efforts.find((id) => effortToLevel[id] === defaultRaw) ?? efforts[0]);
    return { efforts, labels, effortToLevel, defaultEffort: defaultId };
  }

  for (const item of rawLevels) {
    pushEffort(effortIdForLevel(item.value, item.label, item.idx), item.label || item.value, item.value);
  }
  const defaultRaw = String(thinking.default_level ?? '').trim();
  const defaultId = efforts.find((id) => effortToLevel[id] === defaultRaw) ?? efforts[0];
  return { efforts, labels, effortToLevel, defaultEffort: defaultId };
}

/**
 * 把任意档位标识（选择器所选 id、上游原生 value、或旧会话遗留的 DSH 档位名）解析为
 * 实际发给上游的 raccoon_thinking_level（level_1…level_5 / off）。
 */
export function resolveThinkingLevel(entry, requested) {
  if (!entry || !Array.isArray(entry.efforts) || entry.efforts.length === 0) return '';
  const map = entry.effortToLevel ?? {};
  const wanted = String(requested ?? '').trim() || String(entry.defaultEffort || '').trim();
  if (wanted === '') return entry.defaultEffort ? map[entry.defaultEffort] : '';
  if (Object.prototype.hasOwnProperty.call(map, wanted)) return map[wanted];
  if (wanted === 'off' && entry.efforts.includes('none')) return map.none;
  // 原生 level_n：若在该模型的可发送 value 列表中，原样返回
  if (/^level_[1-5]$/u.test(wanted)) {
    const found = Object.values(map).find((v) => v === wanted);
    if (found) return found;
  }
  // 旧会话遗留的 DSH 档位（如 low/high）：在模型支持的档位里选距离最近的一档
  const wi = DSH_EFFORT_ORDER.indexOf(wanted === 'off' ? 'none' : wanted);
  if (wi === -1) return entry.defaultEffort ? map[entry.defaultEffort] : '';
  let bestId = entry.efforts[0];
  let bestDist = Infinity;
  for (const id of entry.efforts) {
    const ei = DSH_EFFORT_ORDER.indexOf(id);
    if (ei === -1) continue;
    const d = Math.abs(ei - wi);
    if (d < bestDist) { bestDist = d; bestId = id; }
  }
  return map[bestId] ?? '';
}

/** 把一个官方模型条目归一：上下文与最大输出一律取上游目录下发的最大值，思考档位跟随上游 label/value。 */
export function normalizeModel(raw, _cfg = {}) {
  const id = String(raw?.model_name || raw?.name || '').trim();
  if (id === '') return null;
  const params = raw?.params !== null && typeof raw.params === 'object' ? raw.params : {};
  const { efforts, labels, effortToLevel, defaultEffort } = resolveEfforts(params);
  const tags = Array.isArray(raw?.tags) ? raw.tags.filter((t) => typeof t === 'string') : [];
  const supportsImages = raw?.supports_images === true
    || raw?.modalities?.input?.includes?.('image') === true
    || params?.supports_images === true
    || params?.vision === true
    || tags.includes('vision');
  const reportedContext = numberOr(params.context_window ?? params.max_allowed_size, DEFAULT_FALLBACK_CONTEXT);
  // 512000 是上游目录的统一软标占位，后端真实上限为 1M（报错实测 "maximum context length is 1048576 tokens"）；
  // 目录明确给出非 512K 的独立小窗口（如 256K 的 Lite 模型 262144）保持原值。
  const contextWindow = reportedContext === UNDERREPORTED_CONTEXT_WINDOW ? TRUE_MAIN_CONTEXT_WINDOW : reportedContext;
  const reportedMaxOut = numberOr(params.max_output_tokens ?? params.max_tokens, 0);
  // 主模型目录统一软标 100000（Lite 为 65536）：主模型按真实 128K（131072）输出上限上报，Lite 保留目录原值。
  const maxOutputTokens = reportedMaxOut >= 100_000 ? DEFAULT_MAX_OUTPUT_TOKENS : reportedMaxOut;
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : Number.isFinite(Number(v)) && v !== null && v !== '' ? Number(v) : null);
  const multiplier = num(raw?.billing_multiplier);
  const effectiveMultiplier = num(raw?.billing_effective_multiplier);
  const billingStatus = typeof raw?.billing_status === 'string' ? raw.billing_status : '';
  const promotionNote = typeof raw?.billing_status_note === 'string' ? raw.billing_status_note : '';
  return {
    provider: PROVIDER_ID,
    id,
    name: String(raw?.description || raw?.display_name || raw?.name || id),
    description: String(raw?.description_zh || raw?.description || ''),
    contextWindow,
    upstreamContextWindow: contextWindow,
    maxOutputTokens,
    supportsImages,
    supportsToolCall: params?.supports_tool_call !== false,
    visible: raw?.visible !== false,
    tags,
    multiplier,
    effectiveMultiplier,
    billingStatus,
    promotionNote,
    defaultLevel: typeof params?.raccoon_thinking?.default_level === 'string' ? params.raccoon_thinking.default_level : '',
    efforts,
    labels,
    effortToLevel,
    defaultEffort,
    inputModalities: supportsImages ? ['text', 'image'] : ['text'],
    raw,
  };
}

/**
 * 创建目录缓存。
 * @param deps.upstream
 * @param deps.pool 账号池（提供 acquire / refresh）
 * @param deps.getConfig
 * @param deps.logger
 */
export function createCatalog({ upstream, pool, getConfig, logger }) {
  /** accountId → { entries, loadedAt } */
  const cache = new Map();
  const loading = new Map();
  let lastError = null;

  const keyOf = (cfg) => [
    cfg.baseUrl,
    cfg.catalog.includeHidden ? 1 : 0,
  ].join('|');

  async function fetchCatalog(account, cfg, signal) {
    const payload = await upstream.json(ENDPOINTS.modelCatalog, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      signal,
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken, account.refreshToken],
    });
    const data = payload?.data !== null && typeof payload.data === 'object' ? payload.data : {};
    const categories = Array.isArray(data.categories) ? data.categories : [];
    const out = [];
    const seen = new Set();
    for (const category of categories) {
      if (String(category?.type || '') !== 'chat') continue;
      for (const raw of Array.isArray(category.models) ? category.models : []) {
        const entry = normalizeModel(raw, cfg);
        if (entry === null || seen.has(entry.id)) continue;
        if (!cfg.catalog.includeHidden && entry.visible === false) continue;
        seen.add(entry.id);
        out.push(entry);
      }
    }
    out.sort((a, b) => (a.visible === b.visible ? a.id.localeCompare(b.id) : a.visible ? -1 : 1));
    return out;
  }

  /** 拉目录：令牌失效就强制刷新一次再重试。 */
  async function load(account, { force = false, signal } = {}) {
    const cfg = getConfig();
    const cached = cache.get(account.id);
    if (!force && cached !== undefined && cfg.catalog.ttlMs > 0 && Date.now() - cached.loadedAt < cfg.catalog.ttlMs && cached.key === keyOf(cfg)) {
      return cached.entries;
    }
    const inflightKey = `${account.id}|${keyOf(cfg)}`;
    if (loading.has(inflightKey)) return loading.get(inflightKey);
    const task = (async () => {
      try {
        let entries;
        try {
          entries = await fetchCatalog(account, cfg, signal);
        } catch (error) {
          if (cfg.accounts.autoKeepAlive === false) throw error;
          if (error?.code !== UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED && error?.code !== UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID) throw error;
          const refreshed = await pool.refresh(account.id, { force: true });
          entries = await fetchCatalog(refreshed, cfg, signal);
        }
        cache.set(account.id, { entries, loadedAt: Date.now(), key: keyOf(cfg) });
        lastError = null;
        return entries;
      } catch (error) {
        lastError = error;
        logger?.warn?.(`dsh-raccoon: 模型目录读取失败：${error?.message ?? error}`);
        return cache.get(account.id)?.entries ?? [];
      } finally {
        loading.delete(inflightKey);
      }
    })();
    loading.set(inflightKey, task);
    return task;
  }

  return {
    /** 最近一次失败。 */
    error: () => lastError,
    /** 作废全部缓存（改了地址 / 配置）。 */
    reset() {
      cache.clear();
      lastError = null;
    },
    /** 取目录（自动选号；冷却/限流导致无号可选时，用未停用的未过期令牌兜底拉目录，模型列表绝不因此变空）。 */
    async list({ force = false, signal } = {}) {
      const cfg = getConfig();
      if (!cfg.enabled) return [];
      const nowSec = Math.floor(Date.now() / 1000);
      const fallback = (pool.list?.() || []).find((a) => !a.disabled && Number(a.expiresAt ?? 0) > nowSec && a.accessToken);
      let account;
      try {
        account = await pool.acquire();
      } catch (error) {
        if (!fallback) throw error; // 真的没有任何账号：保留原始「请先登录」错误
        account = fallback;
      }
      return load(account, { force, signal });
    },
    /** 指定账号的目录。 */
    forAccount: (account, options) => load(account, options),
    /** 按 id / 名称找模型。 */
    async resolve(modelId, { signal } = {}) {
      const wanted = String(modelId ?? '').trim();
      if (wanted === '') return null;
      const entries = await this.list({ signal });
      return entries.find((entry) => entry.id === wanted)
        ?? entries.find((entry) => entry.name === wanted)
        ?? null;
    },
    /** DSH 选择器条目。 */
    toModelInfo(entry) {
      const info = { provider: PROVIDER_ID, id: entry.id, name: entry.name };
      if (entry.description !== '') info.description = entry.description;
      info.inputModalities = getConfig().images.mode === 'off' ? ['text'] : entry.inputModalities;
      return info;
    },
    /** DSH 精确路由元数据。 */
    toResolvedModel(entry, cfg) {
      const resolved = {
        provider: PROVIDER_ID,
        id: entry.id,
        name: entry.name,
        context: { contextWindow: entry.contextWindow },
        inputModalities: cfg.images.mode === 'off' ? ['text'] : entry.inputModalities,
      };
      if (entry.maxOutputTokens > 0) {
        resolved.defaultMaxTokens = entry.maxOutputTokens;
      }
      if (entry.efforts.length > 0) {
        resolved.reasoning = {
          efforts: entry.efforts.map((id) => ({ id, name: entry.labels?.[id] ?? id })),
        };
        if (entry.defaultEffort !== '') resolved.reasoning.defaultEffort = entry.defaultEffort;
      }
      return resolved;
    },
  };
}
