// 配置层：默认值、夹取、站点规范化、账号策略与思考档位映射。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const {
  CONFIG_DEFAULTS,
  Config,
  normalizeBaseUrl,
  readRaccoonConfig,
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
  assert.equal(cfg.baseUrl, 'https://xiaohuanxiong.com');
  assert.equal(cfg.login.callbackPort, 53682);
  assert.equal(cfg.accounts.autoSelect, 'rule');
  assert.equal(cfg.accounts.keepAliveMinutes, 30);
  assert.equal(cfg.accounts.autoKeepAlive, true);
  assert.equal(cfg.accounts.writeBackDesktop, true);
  assert.equal(cfg.images.mode, 'auto');
  assert.equal(cfg.catalog.includeHidden, true);
  assert.deepEqual(cfg.catalog.disabledModels, []);
});

t('volatile 包装递归解包', () => {
  const cfg = readRaccoonConfig({ get: () => ({ baseUrl: 'https://example.com', accounts: { get: () => ({ autoSelect: 'first' }) } }) });
  assert.equal(cfg.baseUrl, 'https://example.com');
  assert.equal(cfg.accounts.autoSelect, 'first');
});

t('非法值夹回而不是抛错', () => {
  const cfg = readRaccoonConfig({
    enabled: 'yes',
    baseUrl: 'ftp://x',
    login: { callbackPort: 99999, sessionTtlMinutes: -3 },
    accounts: { autoSelect: 'random', autoKeepAlive: 'no', keepAliveMinutes: -1, refreshBeforeExpiryMinutes: 1e9 },
    images: { mode: 'weird', maxImages: -5 },
    timeouts: { idleMs: Number.NaN },
    retry: { maxAttempts: 999 },
    pacing: { minIntervalMs: 1e9 },
    catalog: { disabledModels: ['glm-5', '', 123, 'glm-5'] },
  });
  assert.equal(cfg.enabled, true);
  assert.equal(cfg.baseUrl, 'https://xiaohuanxiong.com');
  assert.equal(cfg.login.callbackPort, 65535);
  assert.equal(cfg.login.sessionTtlMinutes, 1);
  assert.equal(cfg.accounts.autoSelect, 'rule');
  assert.equal(cfg.accounts.keepAliveMinutes, 0);
  assert.equal(cfg.accounts.autoKeepAlive, true, '非布尔值回落默认 true');
  assert.equal(cfg.accounts.refreshBeforeExpiryMinutes, 10080);
  assert.equal(cfg.images.mode, 'auto');
  assert.equal(cfg.images.maxImages, 0);
  assert.equal(cfg.timeouts.idleMs, CONFIG_DEFAULTS.timeouts.idleMs);
  assert.equal(cfg.retry.maxAttempts, 8);
  assert.equal(cfg.pacing.minIntervalMs, 600000);
  assert.deepEqual(cfg.catalog.disabledModels, ['glm-5']);
});

t('autoKeepAlive 可显式关闭', () => {
  assert.equal(readRaccoonConfig({ accounts: { autoKeepAlive: false } }).accounts.autoKeepAlive, false);
});

t('站点地址规范化', () => {
  assert.equal(normalizeBaseUrl('https://xiaohuanxiong.com/').url, 'https://xiaohuanxiong.com');
  assert.equal(normalizeBaseUrl('https://xiaohuanxiong.com/api/web').url, 'https://xiaohuanxiong.com/api/web');
  assert.equal(normalizeBaseUrl('nope').error, 'invalid-url');
  assert.equal(normalizeBaseUrl('file:///etc/passwd').error, 'unsupported-protocol');
});

t('思考档位/上下文/输出不支持自定义覆盖（旧配置透传也不再生效）', () => {
  const cfg = readRaccoonConfig({
    reasoning: { enabled: false, effortMap: { high: 'level_1' } },
    generation: { contextWindow: 1000, maxOutputTokens: 128, defaultEffort: 'xhigh', sendMaxTokens: false },
    catalog: { contextWindowOverride: 999, modelContextWindows: { m: 1 }, modelEfforts: { m: 'low' } },
  });
  assert.deepEqual(cfg.reasoning, {});
  assert.deepEqual(cfg.catalog.disabledModels, []);
  assert.equal(cfg.catalog.contextWindowOverride, undefined);
  assert.equal(cfg.catalog.modelContextWindows, undefined);
  assert.equal(cfg.catalog.modelEfforts, undefined);
  assert.equal(cfg.generation.maxOutputTokens, undefined);
  assert.equal(cfg.generation.defaultEffort, undefined);
  assert.equal(cfg.generation.contextWindow, undefined);
});

t('Config schema 字段齐备', () => {
  assert.equal(Config.type, 'object');
  const fields = Object.keys(Config.dict ?? {});
  for (const key of ['enabled', 'baseUrl', 'login', 'accounts', 'generation', 'images', 'reasoning', 'timeouts', 'retry', 'pacing', 'proxy', 'panel', 'catalog', 'debug']) {
    assert.ok(fields.includes(key), `缺少字段 ${key}`);
  }
  for (const legacy of ['apiKey', 'targets']) {
    assert.ok(!fields.includes(legacy), `不应再有网关字段 ${legacy}`);
  }
});

if (fail.length > 0) {
  console.error(`config-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('config-mock: 全部通过');
