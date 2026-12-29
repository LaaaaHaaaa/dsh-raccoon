/**
 * 模型目录：直连 `GET /api/web/llm/v2/model_catalog`，投影成 DSH 的模型视图并缓存。
 *
 * 目录按账号下发（企业号可能不同），因此缓存键带账号 id；换号会命中不同缓存。
 * 思考档位来自模型 `params.raccoon_thinking`（managed / supported / can_disable / display_levels）。
 */

import { PROVIDER_ID } from './config.js';
import { ENDPOINTS, desktopHeaders } from './upstream.js';
import { UPSTREAM_CODE, UpstreamError } from './http.js';

/** 官方 level 档位 ↔ DSH 档位（与 config.reasoning.effortMap 互为逆映射）。 */
const LEVEL_TO_EFFORT = Object.freeze({
  level_1: 'minimal',
  level_2: 'low',
  level_3: 'medium',
  level_4: 'high',
  level_5: 'xhigh',
});

const EFFORT_LABELS = Object.freeze({
  none: '不思考',
  minimal: '极轻',
  low: '轻',
  medium: '中',
  high: '高',
  xhigh: '超高',
  max: '最高',
});

function numberOr(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : fallback;
}

/** 把目标档位夹取到模型支持的档位列表里最接近的一档。 */
export function nearestSupportedEffort(efforts, wanted) {
  if (!Array.isArray(efforts) || efforts.length === 0 || !wanted) return '';
  if (efforts.includes(wanted)) return wanted;
  const order = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh'];
  const wi = order.indexOf(wanted);
  if (wi === -1) return '';
  let best = '';
  let bestDist = Infinity;
  for (const e of efforts) {
    const ei = order.indexOf(e);
    if (ei === -1) continue;
    const d = Math.abs(ei - wi);
    if (d < bestDist) { bestDist = d; best = e; }
  }
  return best;
}

/** 从 params.raccoon_thinking 解析可用档位（按官方规则：managed && supported 才生效）。 */
export function resolveEfforts(params, cfg, modelId = '') {
  const thinking = params?.raccoon_thinking;
  if (thinking !== null && typeof thinking === 'object' && thinking.managed === true && thinking.supported === true) {
    const canDisable = thinking.can_disable === true;
    const levels = [];
    for (const item of Array.isArray(thinking.display_levels) ? thinking.display_levels : []) {
      const value = String(item?.value ?? '').toLowerCase();
      const effort = LEVEL_TO_EFFORT[value];
      if (effort !== undefined && !levels.includes(effort)) levels.push(effort);
    }
    const order = ['minimal', 'low', 'medium', 'high', 'xhigh'];
    levels.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const efforts = canDisable ? ['none', ...levels] : levels;
    if (efforts.length === 0) return { efforts: [], defaultEffort: '' };
    const wanted = String(cfg.catalog?.modelEfforts?.[modelId] || cfg.generation.defaultEffort || '').toLowerCase();
    return {
      efforts,
      defaultEffort: nearestSupportedEffort(efforts, wanted),
    };
  }
  // 目录没写思考能力：按 DSH 档位直传（上游会剥离不支持的），仅在显式配置默认档时暴露。
  const wanted = String(cfg.catalog?.modelEfforts?.[modelId] || cfg.generation.defaultEffort || '').toLowerCase();
  if (wanted !== '' && cfg.reasoning.enabled) {
    return { efforts: [wanted], defaultEffort: wanted };
  }
  return { efforts: [], defaultEffort: '' };
}

/** 把一个官方模型条目归一。 */
export function normalizeModel(raw, cfg) {
  const id = String(raw?.model_name || raw?.name || '').trim();
  if (id === '') return null;
  const params = raw?.params !== null && typeof raw.params === 'object' ? raw.params : {};
  const { efforts, defaultEffort } = resolveEfforts(params, cfg, id);
  const tags = Array.isArray(raw?.tags) ? raw.tags.filter((t) => typeof t === 'string') : [];
  const supportsImages = raw?.supports_images === true
    || raw?.modalities?.input?.includes?.('image') === true
    || params?.supports_images === true
    || params?.vision === true
    || tags.includes('vision');
  const upstreamContext = numberOr(params.context_window ?? params.max_allowed_size, cfg.generation.contextWindow);
  const perModelCtx = Number(cfg.catalog?.modelContextWindows?.[id]);
  const globalCtx = Number(cfg.catalog?.contextWindowOverride);
  const contextWindow = Number.isFinite(perModelCtx) && perModelCtx > 0
    ? Math.round(perModelCtx)
    : (Number.isFinite(globalCtx) && globalCtx > 0
      ? Math.round(globalCtx)
      : upstreamContext);
  const maxOutputTokens = numberOr(params.max_output_tokens ?? params.max_tokens, 0);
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
    upstreamContextWindow: upstreamContext,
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
    cfg.generation.defaultEffort,
    cfg.reasoning.enabled ? 1 : 0,
    (cfg.catalog.disabledModels ?? []).join(','),
    Number(cfg.catalog.contextWindowOverride || 0),
    JSON.stringify(cfg.catalog.modelContextWindows ?? {}),
    cfg.generation.defaultEffort,
    JSON.stringify(cfg.catalog.modelEfforts ?? {}),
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
      if (cfg.generation.sendMaxTokens && cfg.generation.maxOutputTokens > 0) {
        resolved.defaultMaxTokens = cfg.generation.maxOutputTokens;
      }
      if (cfg.reasoning.enabled && entry.efforts.length > 0) {
        resolved.reasoning = {
          efforts: entry.efforts.map((id) => ({ id, name: EFFORT_LABELS[id] ?? id })),
        };
        if (entry.defaultEffort !== '') resolved.reasoning.defaultEffort = entry.defaultEffort;
      }
      return resolved;
    },
  };
}
