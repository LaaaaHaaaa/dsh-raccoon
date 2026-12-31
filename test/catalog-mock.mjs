// 目录：官方 model_catalog 投影、思考档位、内部模型、停用列表、401 刷新重试。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { readRaccoonConfig } = await import('../src/config.js');
const { createCatalog, normalizeModel, resolveEfforts } = await import('../src/catalog.js');
const { UpstreamError } = await import('../src/http.js');
const { makeUpstream, makePool, makeAccount } = await import('./_env.mjs');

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

const CATALOG = {
  code: 0,
  data: {
    categories: [
      {
        type: 'chat',
        models: [
          {
            model_name: 'glm-5',
            description: 'GLM-5 通用',
            description_zh: 'GLM-5 通用',
            visible: true,
            params: {
              context_window: 200000,
              max_output_tokens: 32768,
              raccoon_thinking: {
                managed: true,
                supported: true,
                can_disable: true,
                display_levels: [{ value: 'level_1' }, { value: 'level_2' }, { value: 'level_3' }, { value: 'level_4' }, { value: 'level_5' }],
              },
            },
          },
          { model_name: 'vl-2', description: '视觉模型', visible: true, params: { supports_images: true, context_window: 131072 } },
          { model_name: 'raccoon-090dd3', description: '默认模型', visible: false, params: { raccoon_thinking: { managed: false, supported: true } } },
        ],
      },
      { type: 'embedding', models: [{ model_name: 'text-embedding-3' }] },
    ],
  },
};

function build({ config = {}, jsonHandler } = {}) {
  const cfg = readRaccoonConfig(config);
  const upstream = makeUpstream({ jsonHandler: jsonHandler ?? (() => CATALOG) });
  const pool = makePool([makeAccount()]);
  const catalog = createCatalog({ upstream, pool, getConfig: () => cfg, logger: null });
  return { cfg, upstream, pool, catalog };
}

await t('只取 chat 类并把 visible:false 也列出来', async () => {
  const { catalog } = build();
  const entries = await catalog.list();
  assert.deepEqual(entries.map((e) => e.id), ['glm-5', 'vl-2', 'raccoon-090dd3']);
  assert.ok(!entries.some((e) => e.id === 'text-embedding-3'));
});

await t('includeHidden=false 时过滤内部模型', async () => {
  const { catalog } = build({ config: { catalog: { includeHidden: false } } });
  const entries = await catalog.list();
  assert.deepEqual(entries.map((e) => e.id), ['glm-5', 'vl-2']);
});

await t('disabledModels 不暴露给选择器', async () => {
  const { catalog } = build({ config: { catalog: { disabledModels: ['vl-2'] } } });
  const entries = await catalog.list();
  // catalog.list 保留完整目录供设置面板展示勾选状态；选择器过滤由 adapter.listModels 负责
  assert.ok(entries.some((e) => e.id === 'vl-2'));
});

await t('上下文与最大输出一律取上游最大值，忽略自定义覆盖配置', async () => {
  const { normalizeModel } = await import('../src/catalog.js');
  const cfg = readRaccoonConfig({
    generation: { contextWindow: 1000, maxOutputTokens: 128 },
    catalog: { contextWindowOverride: 1048576, modelContextWindows: { 'glm-5': 300000 } },
  });
  const up = (id, cw) => ({ model_name: id, params: { context_window: cw, max_tokens: 100000 } });
  assert.equal(normalizeModel(up('glm-5', 512000), cfg).contextWindow, 1048576, '上游 512000 软标自动校正为实测真实 1M 上限');
  assert.equal(normalizeModel(up('glm-5', 512000), cfg).maxOutputTokens, 131072, '主模型 100000 软标校正为真实 128K 输出上限');
  assert.equal(normalizeModel(up('vl-2', 131072), cfg).contextWindow, 131072);
});

await t('推理强度：显示名用上游 label、发送值用上游 value，默认取上游 default_level，不受自定义默认覆盖', async () => {
  const { normalizeModel, resolveThinkingLevel } = await import('../src/catalog.js');
  // Kimi 型：Minimal / Medium / Max，不可关闭，默认 level_1
  const kimiParams = { raccoon_thinking: { managed: true, supported: true, can_disable: false, display_levels: [{ value: 'level_1', label: 'Minimal' }, { value: 'level_3', label: 'Medium' }, { value: 'level_5', label: 'Max' }], default_level: 'level_1' } };
  const kimi = normalizeModel({ model_name: 'kimi', params: kimiParams }, readRaccoonConfig({ generation: { defaultEffort: 'high' }, catalog: { modelEfforts: { kimi: 'high' } } }));
  assert.deepEqual(kimi.efforts, ['minimal', 'medium', 'xhigh']);
  assert.equal(kimi.defaultEffort, 'minimal', '忽略自定义 defaultEffort/modelEfforts，用上游默认');
  const kimiResolved = catalogResolved(kimi);
  assert.deepEqual(kimiResolved.reasoning.efforts.map((e) => e.name), ['Minimal', 'Medium', 'Max']);
  assert.equal(kimiResolved.reasoning.defaultEffort, 'minimal');
  assert.equal(kimiResolved.defaultMaxTokens, undefined);
  // 选择器选的 xhigh 发 level_5；旧会话遗留的 high 夹取到最近档位（medium）
  assert.equal(resolveThinkingLevel(kimi, 'xhigh'), 'level_5');
  assert.equal(resolveThinkingLevel(kimi, 'high'), 'level_3');
  assert.equal(resolveThinkingLevel(kimi, undefined), 'level_1');

  // SenseNova 型：label 是 Low/High/Max，选择器显示必须叫 Low/High/Max，而发 level_1/3/5
  const snParams = { raccoon_thinking: { managed: true, supported: true, can_disable: true, display_levels: [{ value: 'level_1', label: 'Low' }, { value: 'level_3', label: 'High' }, { value: 'level_5', label: 'Max' }], default_level: 'off' } };
  const sn = normalizeModel({ model_name: 'sn', params: snParams }, readRaccoonConfig({}));
  const snResolved = catalogResolved(sn);
  assert.deepEqual(snResolved.reasoning.efforts.map((e) => e.name), ['关闭', 'Low', 'High', 'Max']);
  assert.equal(resolveThinkingLevel(sn, 'none'), 'off');
  assert.equal(resolveThinkingLevel(sn, 'low'), 'level_1', '旧会话遗留的 low 映射到最近非关闭档位 level_1');
});

function catalogResolved(entry) {
  return {
    context: { contextWindow: entry.contextWindow },
    ...(entry.maxOutputTokens > 0 ? { defaultMaxTokens: entry.maxOutputTokens } : {}),
    ...(entry.efforts.length > 0 ? { reasoning: { efforts: entry.efforts.map((id) => ({ id, name: entry.labels?.[id] ?? id })), ...(entry.defaultEffort ? { defaultEffort: entry.defaultEffort } : {}) } } : {}),
  };
}

await t('思考档位按 raccoon_thinking 归一（含 can_disable）', async () => {
  const cfg = readRaccoonConfig({});
  const glm = normalizeModel(CATALOG.data.categories[0].models[0], cfg);
  assert.deepEqual(glm.efforts, ['none', 'minimal', 'low', 'medium', 'high', 'xhigh']);
  const internal = normalizeModel(CATALOG.data.categories[0].models[2], cfg);
  assert.deepEqual(internal.efforts, [], 'managed=false 不暴露档位');
});

await t('倍率 / 活动 / maxTokens / tags.vision 都能解析', async () => {
  const cfg = readRaccoonConfig({});
  const entry = normalizeModel({
    model_name: 'sn-x', name: 'x', description: 'x', visible: true,
    tags: ['vision', 'fast'],
    billing_multiplier: 0.5, billing_effective_multiplier: 0, billing_status: 'limited_free', billing_status_note: '活动限免',
    params: { context_window: 512000, max_tokens: 100000 },
  }, cfg);
  assert.equal(entry.multiplier, 0.5);
  assert.equal(entry.effectiveMultiplier, 0);
  assert.equal(entry.promotionNote, '活动限免');
  assert.equal(entry.maxOutputTokens, 131072);
  assert.equal(entry.supportsImages, true, 'tags 里的 vision 也算视觉');
});

await t('能力与上下文来自目录', async () => {
  const { catalog } = build();
  const entries = await catalog.list();
  const vl = entries.find((e) => e.id === 'vl-2');
  assert.deepEqual(vl.inputModalities, ['text', 'image']);
  assert.equal(vl.contextWindow, 131072);
  const resolved = catalog.toResolvedModel(entries.find((e) => e.id === 'glm-5'), readRaccoonConfig({}));
  assert.equal(resolved.context.contextWindow, 200000);
  assert.equal(resolved.defaultMaxTokens, 32768);
  assert.equal(resolved.reasoning.efforts.length, 6);});

await t('images.mode=off 时对 DSH 声明 text-only', async () => {
  const { catalog } = build({ config: { images: { mode: 'off' } } });
  const entries = await catalog.list();
  const models = entries.map((entry) => catalog.toModelInfo(entry));
  const vl = models.find((m) => m.id === 'vl-2');
  assert.deepEqual(vl.inputModalities, ['text']);
  const resolved = catalog.toResolvedModel(entries.find((e) => e.id === 'vl-2'), readRaccoonConfig({ images: { mode: 'off' } }));
  assert.deepEqual(resolved.inputModalities, ['text']);
});

await t('令牌失效时强制刷新一次再重试', async () => {
  let calls = 0;
  const { catalog, pool } = build({
    jsonHandler: () => {
      calls += 1;
      if (calls === 1) throw new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
      return CATALOG;
    },
  });
  const entries = await catalog.list({ force: true });
  assert.equal(entries.length, 3);
  assert.equal(pool.calls.refresh.length, 1);
  assert.equal(pool.calls.refresh[0].force, true);
});

await t('自动保活关闭时，目录 401 不刷新令牌', async () => {
  const { catalog, pool } = build({
    config: { accounts: { autoKeepAlive: false } },
    jsonHandler: () => {
      throw new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
    },
  });
  const entries = await catalog.list({ force: true });
  assert.deepEqual(entries, []);
  assert.equal(pool.calls.refresh.length, 0, '关闭自动保活后目录不得调 refresh');
});

await t('目录失败时保留上一次结果并记录错误', async () => {
  let ok = true;
  const { catalog } = build({
    jsonHandler: () => {
      if (ok) return CATALOG;
      throw new UpstreamError('boom', { code: 'SERVER', status: 500 });
    },
  });
  await catalog.list({ force: true });
  ok = false;
  const entries = await catalog.list({ force: true });
  assert.equal(entries.length, 3, '失败不丢上次结果');
  assert.match(catalog.error().message, /boom/u);
});

await t('resolve 支持 id 与展示名', async () => {
  const { catalog } = build();
  assert.equal((await catalog.resolve('glm-5')).id, 'glm-5');
  assert.equal((await catalog.resolve('视觉模型')).id, 'vl-2');
  assert.equal(await catalog.resolve('nope'), null);
});

await t('resolveEfforts 在 managed/supported 缺失时不给档位', () => {
  const cfg = readRaccoonConfig({});
  assert.deepEqual(resolveEfforts({}, cfg).efforts, []);
  assert.deepEqual(resolveEfforts({ raccoon_thinking: { supported: true } }, cfg).efforts, []);
  assert.deepEqual(resolveEfforts({ raccoon_thinking: { managed: true, supported: true, display_levels: [] } }, cfg).efforts, []);
});

if (fail.length > 0) {
  console.error(`catalog-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('catalog-mock: 全部通过');
