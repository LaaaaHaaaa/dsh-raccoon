/**
 * 模型目录：把网关 GET /v1/models 的结果投影成 DSH 的模型视图，并做缓存。
 *
 * 口径：
 *  - 只认 `raccoon` 开头的通道（默认 raccoon:cn）；网关也会输出裸名别名，
 *    这里统一折叠成带通道前缀的完整 id，避免同一模型在 DSH 里出现两次。
 *  - 能力旗标全部来自网关字段（supports_images / supports_reasoning /
 *    reasoning_supported_efforts / max_allowed_size …），上游没给的一律不臆造。
 *  - 图片能力默认跟随上游；官方首期拒绝图片时（unsupported_content）由
 *    config.images.mode=off 显式关掉，避免每次发图都撞墙。
 */

import { PROVIDER_ID, bareOfModelId, listHit, matchesTarget } from './config.js';

/** 展示用的档位中文名（DSH 只取 name，不猜语义）。 */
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

function stringList(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const item of value) {
    if (typeof item === 'string' && item.trim() !== '' && !out.includes(item.trim())) out.push(item.trim());
  }
  return out;
}

/** 归一化一个 /v1/models 条目。 */
export function normalizeModelEntry(raw, cfg) {
  const id = String(raw.id ?? '').trim();
  if (id === '') return null;
  const target = id.includes(':') ? id.split(':').slice(0, 2).join(':') : '';
  const bare = bareOfModelId(id);
  const name = typeof raw.name === 'string' && raw.name.trim() !== '' ? raw.name.trim() : bare;
  const credits = typeof raw.credits === 'string' ? raw.credits.trim() : '';
  const descriptionParts = [];
  if (typeof raw.description === 'string' && raw.description.trim() !== '') descriptionParts.push(raw.description.trim());
  const description = descriptionParts.join(' ');

  const supportsImages = raw.supports_images === true
    || raw.modalities?.input?.includes?.('image') === true
    || stringList(raw.modalities?.input).includes('image');
  const supportsReasoning = raw.supports_reasoning === true || raw.only_reasoning === true;
  const efforts = stringList(raw.reasoning_supported_efforts);
  const defaultEffort = typeof raw.reasoning_default_effort === 'string' ? raw.reasoning_default_effort.trim() : '';

  return {
    provider: PROVIDER_ID,
    id,
    bare,
    target,
    name,
    description,
    credits,
    vendor: typeof raw.vendor === 'string' ? raw.vendor : '',
    tags: stringList(raw.tags),
    isDefault: raw.is_default === true,
    supportsImages,
    supportsReasoning,
    canDisableThinking: raw.can_disable_thinking === true,
    supportsToolCall: raw.supports_tool_call !== false,
    onlyReasoning: raw.only_reasoning === true,
    efforts,
    defaultEffort,
    contextWindow: numberOr(raw.max_allowed_size, numberOr(raw.context_window, cfg.generation.contextWindow)),
    maxOutputTokens: numberOr(raw.max_output_tokens, 0),
    inputModalities: supportsImages ? ['text', 'image'] : ['text'],
    raw,
  };
}

/**
 * 创建目录缓存。
 * @param deps.gateway 网关客户端
 * @param deps.getConfig 读取夹取后的配置
 */
/** 影响目录内容的配置指纹：变了就作废缓存。 */
export function catalogKey(cfg) {
  return [cfg.baseUrl, cfg.targets.join(','), cfg.modelAllowlist.join(','), cfg.modelBlocklist.join(','), cfg.images.mode].join('|');
}

export function createCatalog({ gateway, getConfig, logger }) {
  let entries = [];
  let loadedAt = 0;
  let loading = null;
  let lastError = null;
  let lastKey = '';

  const isStale = (cfg) => cfg.catalog.ttlMs <= 0 || Date.now() - loadedAt > cfg.catalog.ttlMs || catalogKey(cfg) !== lastKey;

  function applyFilters(list, cfg) {
    const out = [];
    const seen = new Set();
    for (const entry of list) {
      if (!matchesTarget(entry.id, cfg.targets)) continue;
      if (listHit(entry.id, cfg.modelBlocklist) || listHit(entry.bare, cfg.modelBlocklist)) continue;
      const allow = cfg.modelAllowlist.length > 0;
      if (allow && !(listHit(entry.id, cfg.modelAllowlist) || listHit(entry.bare, cfg.modelAllowlist))) continue;
      const dedupeKey = entry.id;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      out.push(entry);
    }
    // 默认模型排前面，其余按通道 + 名称稳定排序。
    out.sort((a, b) => {
      if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
      if (a.target !== b.target) return a.target < b.target ? -1 : 1;
      return a.bare.localeCompare(b.bare);
    });
    return out;
  }

  async function load({ force = false, signal } = {}) {
    const cfgNow = getConfig();
    if (!force && !isStale(cfgNow) && lastError === null) return entries;
    if (loading !== null) return loading;
    loading = (async () => {
      // 配置可能在请求途中被改动：最多重跑 3 次，宁可多打一次网关，
      // 也不能把旧地址 / 旧过滤条件下的目录当成新配置的结果。
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const cfg = getConfig();
        const keyAtStart = catalogKey(cfg);
        try {
          const rows = await gateway.listModels(signal);
          if (catalogKey(getConfig()) !== keyAtStart) continue;
          const normalized = rows
            .map((row) => normalizeModelEntry(row, cfg))
            .filter((entry) => entry !== null);
          entries = applyFilters(normalized, cfg);
          loadedAt = Date.now();
          lastKey = keyAtStart;
          lastError = null;
          return entries;
        } catch (error) {
          lastError = error;
          const currentKey = catalogKey(getConfig());
          // 换配置后拉取失败：旧目录不能继续冒充新配置的结果。
          if (currentKey !== lastKey) {
            entries = [];
            loadedAt = 0;
            lastKey = currentKey;
          }
          logger?.warn?.(`dsh-raccoon: 模型目录刷新失败：${error?.message ?? error}`);
          return entries;
        }
      }
      return entries;
    })().finally(() => {
      loading = null;
    });
    return loading;
  }

  return {
    /** 当前缓存（可能过期）。 */
    peek: () => entries,
    /** 最近一次刷新错误。 */
    error: () => lastError,
    /** 作废缓存（baseUrl / 通道 / 过滤条件变了时调用）。 */
    reset() {
      entries = [];
      loadedAt = 0;
      lastError = null;
      lastKey = '';
    },
    /** 拿到可用目录（必要时刷新）。 */
    async list({ force = false, signal } = {}) {
      const cfg = getConfig();
      if (cfg.catalog.ttlMs > 0 && !force && !isStale(cfg) && entries.length > 0) return entries;
      const loaded = await load({ force, signal });
      if (loaded.length === 0 && entries.length > 0 && lastError !== null) return entries;
      return loaded;
    },
    /** 强制刷新（面板按钮 / 网关侧改配置后）。 */
    refresh: (signal) => load({ force: true, signal }),
    /** 解析模型：完整 id → 裸名 → 带默认通道前缀，都试一遍。 */
    async resolve(modelId, { signal } = {}) {
      const cfg = getConfig();
      const wanted = String(modelId ?? '').trim();
      if (wanted === '') return null;
      const list = await this.list({ signal });
      const direct = list.find((entry) => entry.id === wanted);
      if (direct !== undefined) return direct;
      const bareMatches = list.filter((entry) => entry.bare === wanted);
      if (bareMatches.length > 0) {
        const preferredTarget = cfg.targets[0] ?? 'raccoon:cn';
        return bareMatches.find((entry) => entry.target === preferredTarget) ?? bareMatches[0];
      }
      // 用户填了带通道的 id 但目录里没有：仍允许直发（网关会给出权威错误）。
      if (matchesTarget(wanted, cfg.targets) || cfg.catalog.includeUnavailable) {
        const synthesized = normalizeModelEntry({ id: wanted }, cfg);
        if (synthesized !== null) return synthesized;
      }
      return null;
    },
    /** DSH 目录条目。 */
    toModelInfo(entry) {
      const info = {
        provider: PROVIDER_ID,
        id: entry.id,
        name: entry.name === entry.bare ? entry.bare : `${entry.name}（小浣熊）`,
      };
      const descriptionParts = [];
      if (entry.description !== '') descriptionParts.push(entry.description);
      if (entry.credits !== '') descriptionParts.push(entry.credits);
      if (descriptionParts.length > 0) info.description = descriptionParts.join(' · ');
      // images.mode=off 时显式声明 text-only，DSH 会自己把图片投影成占位文本。
      info.inputModalities = getConfig().images.mode === 'off' ? ['text'] : entry.inputModalities;
      return info;
    },
    /** DSH 精确路由元数据。 */
    toResolvedModel(entry, cfg) {
      const resolved = {
        provider: PROVIDER_ID,
        id: entry.id,
        name: entry.name === entry.bare ? entry.bare : `${entry.name}（小浣熊）`,
        context: { contextWindow: entry.contextWindow },
      };
      if (cfg.images.mode === 'off') resolved.inputModalities = ['text'];
      else if (cfg.images.mode === 'on' && !entry.supportsImages) resolved.inputModalities = ['text', 'image'];
      else resolved.inputModalities = entry.inputModalities;
      if (cfg.generation.sendMaxTokens && cfg.generation.maxOutputTokens > 0) {
        resolved.defaultMaxTokens = cfg.generation.maxOutputTokens;
      }
      const efforts = entry.efforts.length > 0
        ? entry.efforts
        : entry.supportsReasoning
          ? ['low', 'medium', 'high', 'xhigh']
          : [];
      if (cfg.reasoning.enabled && efforts.length > 0) {
        resolved.reasoning = {
          efforts: efforts.map((id) => ({ id, name: EFFORT_LABELS[id] ?? id })),
        };
        const fallbackDefault = entry.defaultEffort !== ''
          ? entry.defaultEffort
          : cfg.generation.defaultEffort;
        if (fallbackDefault !== '' && efforts.includes(fallbackDefault)) {
          resolved.reasoning.defaultEffort = fallbackDefault;
        }
      }
      return resolved;
    },
  };
}
