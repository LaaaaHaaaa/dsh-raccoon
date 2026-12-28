// 配置层：默认值、夹取、地址规范化与模型 id 口径。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

// 必须在 hook 注册之后再动态 import，否则静态图会在 hook 生效前完成解析。
const {
  DEFAULT_TARGETS,
  CONFIG_DEFAULTS,
  Config,
  bareOfModelId,
  listHit,
  matchesTarget,
  normalizeBaseUrl,
  readRaccoonConfig,
  targetOfModelId,
} = await import('../src/config.js');

const fail = [];
const t = (name, fn) => {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (error) {
    fail.push(`${name}: ${error.message}`);
    console.error(`  ✗ ${name}: ${error.message}`);
  }
};

t('空配置全部落默认值', () => {
  const cfg = readRaccoonConfig({});
  assert.equal(cfg.enabled, true);
  assert.equal(cfg.baseUrl, 'http://127.0.0.1:7863');
  assert.deepEqual(cfg.targets, [...DEFAULT_TARGETS]);
  assert.equal(cfg.generation.maxOutputTokens, CONFIG_DEFAULTS.generation.maxOutputTokens);
  assert.equal(cfg.images.mode, 'auto');
  assert.equal(cfg.retry.maxAttempts, 3);
});

t('volatile 包装（{ get() }）能解包', () => {
  const cfg = readRaccoonConfig({ get: () => ({ baseUrl: 'https://wb.example.com', apiKey: 'sk-test' }) });
  assert.equal(cfg.baseUrl, 'https://wb.example.com');
  assert.equal(cfg.apiKey, 'sk-test');
  const nested = readRaccoonConfig({ timeouts: { get: () => ({ idleMs: 1234 }) } });
  assert.equal(nested.timeouts.idleMs, 1234); // 嵌套层的 volatile 包装同样被解开
});

t('非法值一律夹回而不是抛错', () => {
  const cfg = readRaccoonConfig({
    enabled: 'yes',
    baseUrl: 'ftp://x',
    targets: ['raccoon:cn', 'bad target', 'x'.repeat(200), 123],
    modelAllowlist: ['', null, 'glm-5', 'glm-5'],
    images: { mode: 'weird', maxImages: -3, maxPerImageBytes: 'big' },
    timeouts: { idleMs: Number.NaN },
    retry: { maxAttempts: 999 },
    pacing: { minIntervalMs: 1e9 },
    panel: { quotaRefreshMinutes: -5 },
  });
  assert.equal(cfg.enabled, true);
  assert.equal(cfg.baseUrl, 'http://127.0.0.1:7863');
  assert.deepEqual(cfg.targets, ['raccoon:cn']);
  assert.deepEqual(cfg.modelAllowlist, ['glm-5']);
  assert.equal(cfg.images.mode, 'auto');
  assert.equal(cfg.images.maxImages, 0);
  assert.equal(cfg.images.maxPerImageBytes, CONFIG_DEFAULTS.images.maxPerImageBytes);
  assert.equal(cfg.timeouts.idleMs, CONFIG_DEFAULTS.timeouts.idleMs);
  assert.equal(cfg.retry.maxAttempts, 8);
  assert.equal(cfg.pacing.minIntervalMs, 600000);
  assert.equal(cfg.panel.quotaRefreshMinutes, 0);
});

t('normalizeBaseUrl 容忍尾部斜杠与 /v1、/panel', () => {
  assert.equal(normalizeBaseUrl('http://127.0.0.1:7863/').url, 'http://127.0.0.1:7863');
  assert.equal(normalizeBaseUrl('http://127.0.0.1:7863/v1').url, 'http://127.0.0.1:7863');
  assert.equal(normalizeBaseUrl('https://a.example.com/panel/').url, 'https://a.example.com');
  assert.equal(normalizeBaseUrl('https://a.example.com/wb2/panel').url, 'https://a.example.com/wb2');
  const bad = normalizeBaseUrl('not a url');
  assert.equal(bad.error, 'invalid-url');
  assert.equal(normalizeBaseUrl('file:///etc/passwd').error, 'unsupported-protocol');
});

t('模型 id 口径', () => {
  assert.equal(targetOfModelId('raccoon:cn:glm-5'), 'raccoon:cn');
  assert.equal(bareOfModelId('raccoon:cn:glm-5'), 'glm-5');
  assert.equal(bareOfModelId('glm-5'), 'glm-5');
  assert.equal(matchesTarget('raccoon:cn:glm-5', ['raccoon:cn']), true);
  assert.equal(matchesTarget('workbuddy:cn:hy3', ['raccoon:cn']), false);
  assert.equal(matchesTarget('raccoon:us:glm-5', ['raccoon:cn']), false);
  assert.equal(matchesTarget('glm-5', ['raccoon:cn']), false);
  assert.equal(listHit('raccoon:cn:glm-5', ['glm-5']), true);
  assert.equal(listHit('raccoon:cn:glm-5', ['raccoon:cn:glm-5']), true);
  assert.equal(listHit('raccoon:cn:glm-5', []), false);
});

t('思考档位映射被规范化', () => {
  const cfg = readRaccoonConfig({ reasoning: { effortMap: { HIGH: ' LEVEL_4 ', bad: '' } } });
  assert.equal(cfg.reasoning.effortMap.high, 'level_4');
  assert.equal(cfg.reasoning.effortMap.bad, undefined);
  // 默认表里的键仍然在
  assert.equal(cfg.reasoning.effortMap.medium, 'level_3');
});

t('Config schema 字段齐备（DSH 设置表单按它渲染）', () => {
  assert.equal(Config.type, 'object');
  const fields = Object.keys(Config.dict ?? {});
  for (const key of [
    'enabled', 'baseUrl', 'apiKey', 'targets', 'modelAllowlist', 'modelBlocklist',
    'generation', 'images', 'reasoning', 'timeouts', 'retry', 'pacing', 'proxy', 'panel', 'catalog', 'debug',
  ]) {
    assert.ok(fields.includes(key), `缺少字段 ${key}`);
  }
  assert.deepEqual(Object.keys(Config.dict.generation.dict).sort(), [
    'contextWindow', 'defaultEffort', 'maxOutputTokens', 'sendMaxTokens', 'temperature',
  ]);
  assert.deepEqual(Object.keys(Config.dict.images.dict).sort(), [
    'maxImages', 'maxPerImageBytes', 'maxTotalBytes', 'mode', 'pixelBudget',
  ]);
});

if (fail.length > 0) {
  console.error(`config-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('config-mock: 全部通过');
