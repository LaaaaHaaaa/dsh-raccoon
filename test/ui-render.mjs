// 界面渲染自检：加载真实 client.js bundle，在 happy-dom 里渲染设置分区，
// 验证四标签、网关表单与「账号与额度」的账号卡片能按 /state 数据出来。
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Window } from 'happy-dom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = (await import('node:module')).createRequire(path.join(root, 'package.json'));

const fail = [];
const t = async (name, fn) => {
  try {
    await fn();
    console.log(`  ✓ ${name}`);
  } catch (error) {
    fail.push(`${name}: ${error.message}`);
    console.error(`  ✗ ${name}: ${error.message}`);
    if (process.env.UI_DEBUG) console.error(error.stack);
  }
};

const STATE = {
  provider: 'raccoon',
  enabled: true,
  baseUrl: 'http://127.0.0.1:7863',
  hasApiKey: true,
  targets: ['raccoon:cn'],
  imageMode: 'auto',
  models: [
    { id: 'raccoon:cn:glm-5', bare: 'glm-5', target: 'raccoon:cn', name: 'GLM-5', supportsReasoning: true, supportsToolCall: true, efforts: ['low', 'high'], contextWindow: 200000 },
    { id: 'raccoon:cn:vl-2', bare: 'vl-2', target: 'raccoon:cn', name: 'VL-2', supportsImages: true, contextWindow: 131072 },
  ],
  accounts: [
    {
      id: 'rac-1',
      name: '小浣熊 A',
      targets: ['raccoon:cn'],
      validated: true,
      priority: 5,
      groups: ['主号'],
      quota: { unit: 'points', balance: 1200, used: 300, total: 1500, packages: [{ name: '每日积分', unit: 'points', total: 200 }] },
    },
    { id: 'rac-2', name: '小浣熊 B', disabled: true, quota: { unit: 'points', balance: 20 } },
  ],
  usage: [{ account: 'rac-1', model: 'glm-5', requests: 9, failed: 0, promptTokens: 500, completionTokens: 120, charge: 0.2, unit: '积分' }],
  totals: { points: 1220, accounts: 2, usable: 1, lowestExpiry: '' },
  allowlist: [],
  blocklist: [],
  catalogError: '',
  panelError: '',
  lastSyncAt: Date.now() - 30_000,
};

const window = new Window({ url: 'http://127.0.0.1:3080/' });
window.document.documentElement.lang = 'zh-CN';
globalThis.window = window;
globalThis.document = window.document;
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.HTMLElement = window.HTMLElement;
globalThis.Element = window.Element;
globalThis.Node = window.Node;
globalThis.getComputedStyle = window.getComputedStyle.bind(window);
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0);
globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
globalThis.MutationObserver = window.MutationObserver ?? class { observe() {} disconnect() {} };
globalThis.ResizeObserver = window.ResizeObserver ?? class { observe() {} unobserve() {} disconnect() {} };
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const requests = [];
window.fetch = async (url, init = {}) => {
  requests.push(String(url));
  const body = init.body ? JSON.parse(init.body) : {};
  let payload = STATE;
  let status = 200;
  if (String(url).endsWith('/test')) {
    payload = { ok: true, model: 'raccoon:cn:glm-5', latencyMs: 421, reply: '收到' };
  } else if (String(url).includes('/account/')) {
    payload = { ok: true, action: body.action ?? 'quota', result: {} };
  }
  return {
    ok: status === 200,
    status,
    async text() { return JSON.stringify(payload); },
    async json() { return payload; },
  };
};
globalThis.fetch = window.fetch;

// 装载 bundle
const loads = [];
window.__ModuleLoader__ = { load: (entry) => loads.push(entry) };
await import(pathToFileURL(path.join(root, 'client.js')).href);
assert.equal(loads.length, 1, 'client.js 应注册一个模块');
const mod = loads[0].factory((id) => {
  if (id === 'react') return require('react');
  if (id === 'react/jsx-runtime') return require('react/jsx-runtime');
  if (id === 'react-dom') return require('react-dom');
  throw new Error(`缺少依赖：${id}`);
});

const seats = [];
const ctx = {
  inject: (deps, callback) => {
    const slots = {
      inject: (name, factory) => {
        const release = factory?.();
        return typeof release === 'function' ? release : () => {};
      },
      register: (options, component) => {
        seats.push({ seat: options.name ?? options.key, options, component });
        return () => {};
      },
    };
    const cleanup = callback({ slots, theme: { get: () => ({ mode: 'dark' }) }, uiResponsive: { get: () => ({ isMobile: false }) } });
    return { dispose: () => cleanup?.() };
  },
};

const dispose = mod.apply(ctx);
const settingsSeat = seats.find((row) => row.seat === 'settings.section');
assert.ok(settingsSeat, '应注册 settings.section');
const bundleSeat = seats.find((row) => row.options?.key === 'dsh-raccoon');
assert.ok(bundleSeat, '应注册插件配置位');

const React = require('react');
const { createRoot } = require('react-dom/client');
/** DSH 渲染器在真实宿主里注入的这些 hook，测试里给最小替身。 */
const hostProps = {
  useDocumentPortal: () => function PortalStub({ children }) { return React.createElement(React.Fragment, null, children); },
  useDocumentViewport: () => window.document.documentElement,
  useTheme: (selector) => selector({ active: { colorScheme: 'dark' } }),
  useMobile: () => false,
};
const host = window.document.createElement('div');
window.document.body.appendChild(host);
const reactRoot = createRoot(host);

const formValue = {
  enabled: true,
  baseUrl: 'http://127.0.0.1:7863',
  apiKey: '',
  targets: ['raccoon:cn'],
  modelAllowlist: [],
  modelBlocklist: [],
  images: { mode: 'auto', maxImages: 4 },
};
const commits = [];
const Page = bundleSeat.component;
reactRoot.render(
  require('react').createElement(Page, {
    ...hostProps,
    view: 'page',
    form: {
      state: { status: 'ready', value: formValue, base: formValue, user: formValue, revision: 3, writable: true },
      mutate: async (ops) => {
        commits.push(ops);
        return true;
      },
    },
  }),
);

const settle = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));
await settle();

const html = () => host.innerHTML;
const text = () => host.textContent ?? '';

await t('渲染出四标签设置页（借用 qwenwork 结构）', () => {
  assert.match(text(), /商汤小浣熊/u);
  for (const label of ['连接', '账号与额度', '模型', '高级设置']) {
    assert.ok(text().includes(label), `缺少标签：${label}`);
  }
  assert.ok(html().includes('role="tablist"'), '标签组应为 tablist');
});

await t('连接标签展示网关表单与连通状态，并请求了 /state', () => {
  assert.ok(requests.some((url) => url.endsWith('/plugins/dsh-raccoon/state')), `应拉取状态：${requests.join(',')}`);
  assert.match(text(), /workbuddy2api 网关/u);
  assert.match(text(), /网关地址/u);
  assert.match(text(), /网关密钥/u);
  assert.match(text(), /模型 2 个 · 小浣熊账号 2 个/u);
});

await t('账号与额度标签按数据渲染卡片', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('账号与额度'));
  assert.ok(tab, '找不到账号标签');
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  assert.match(text(), /小浣熊 A/u);
  assert.match(text(), /可用积分[\s\S]{0,80}1200/u, '积分余额应渲染出来');
  assert.match(text(), /可用/u);
  assert.match(text(), /查积分|测活|签到/u, '应有账号操作按钮');
  assert.match(text(), /账号池总览/u);
});

await t('模型标签列出目录并带能力标签', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('模型'));
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  assert.match(text(), /GLM-5/u);
  assert.match(text(), /VL-2/u);
  assert.match(text(), /图片|思考/u);
});

await t('高级设置渲染分组与数值项', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('高级设置'));
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  for (const label of ['生成参数', '思考档位下发', '图片预算', '重试与节流', '超时与目录', '模型过滤', '面板与调试']) {
    assert.ok(text().includes(label), `缺少分组：${label}`);
  }
});

await t('切回连接标签点测试请求会打 /test', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('连接'));
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  const button = [...host.querySelectorAll('button')].find((node) => node.textContent?.includes('发送测试请求'));
  assert.ok(button, '找不到测试按钮');
  button.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(220);
  assert.ok(requests.some((url) => url.endsWith('/plugins/dsh-raccoon/test')), `应请求 /test：${requests.join(',')}`);
  assert.match(text(), /测试通过 · raccoon:cn:glm-5 · 421ms/u);
  assert.match(text(), /收到/u);
});

await t('开关写回 DSH 配置表单（mutate 收到 path ops）', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('连接'));
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  const toggle = host.querySelector('[role="switch"]');
  assert.ok(toggle, '找不到启用开关');
  toggle.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(240);
  assert.ok(commits.length >= 1, '应调用 form.mutate 落盘配置');
  assert.ok(JSON.stringify(commits).includes('enabled'), `path ops 应含 enabled：${JSON.stringify(commits).slice(0, 200)}`);
});

await t('账号操作按钮会打对应路由', async () => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes('账号与额度'));
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
  const button = [...host.querySelectorAll('button')].find((node) => node.textContent?.trim() === '查积分');
  assert.ok(button, '找不到查积分按钮');
  button.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(240);
  assert.ok(requests.some((url) => url.includes('/account/rac-1')), `应打账号路由：${requests.slice(-3).join(',')}`);
  assert.match(text(), /查积分完成/u);
});

await t('积分胶囊只在选中 小浣熊 模型时出现（门控）', async () => {
  const quotaSeat = seats.find((row) => row.seat === 'conversation.input.right');
  assert.ok(quotaSeat, '应注册输入框积分位');
  const Gate = quotaSeat.component;

  const renderGate = async (projection) => {
    const box = window.document.createElement('div');
    window.document.body.appendChild(box);
    const before = requests.length;
    const root2 = createRoot(box);
    root2.render(React.createElement(Gate, {
      ...hostProps,
      useProjection: (name) => (name === 'modelSelection' ? projection : null),
    }));
    await settle(220);
    return { html: box.textContent ?? '', newRequests: requests.slice(before), unmount: () => root2.unmount() };
  };

  const deepseek = await renderGate({ next: { provider: 'deepseek', model: 'deepseek-v4-pro' }, lastUsed: null });
  assert.equal(deepseek.html.trim(), '', `DeepSeek 会话不该出现胶囊：${deepseek.html}`);
  assert.equal(deepseek.newRequests.length, 0, `不该发状态请求：${deepseek.newRequests.join(',')}`);
  deepseek.unmount();

  const raccoon = await renderGate({ next: { provider: 'raccoon', model: 'raccoon:cn:glm-5' }, lastUsed: null });
  assert.match(raccoon.html, /1220 分/u, `小浣熊会话应出现积分胶囊：${raccoon.html}`);
  assert.ok(raccoon.newRequests.some((url) => url.endsWith('/plugins/dsh-raccoon/state')), '应拉取状态');
  raccoon.unmount();

  const stale = await renderGate({ next: { provider: 'qwenwork', model: 'qwen-max' }, lastUsed: { provider: 'raccoon', model: 'raccoon:cn:glm-5' } });
  assert.equal(stale.html.trim(), '', 'next 应压过 lastUsed');
  stale.unmount();

  const bare = await renderGate(null);
  assert.equal(bare.html.trim(), '', '没有投影时不应渲染');
  bare.unmount();
});

await t('quotaPill 关掉后小浣熊会话也不显示胶囊', async () => {
  const quotaSeat = seats.find((row) => row.seat === 'conversation.input.right');
  const box = window.document.createElement('div');
  window.document.body.appendChild(box);
  const root3 = createRoot(box);
  STATE.quotaPill = false;
  root3.render(require('react').createElement(quotaSeat.component, {
    ...hostProps,
    useProjection: (name) => (name === 'modelSelection' ? { next: { provider: 'raccoon', model: 'raccoon:cn:glm-5' }, lastUsed: null } : null),
  }));
  await settle(260);
  assert.equal((box.textContent ?? '').trim(), '', `关掉开关后不该渲染：${box.textContent}`);
  STATE.quotaPill = true;
  root3.unmount();
});

reactRoot.unmount();
dispose();

if (fail.length > 0) {
  console.error(`ui-render: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('ui-render: 全部通过');
