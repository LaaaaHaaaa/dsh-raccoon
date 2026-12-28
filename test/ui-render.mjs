// 界面渲染自检：加载真实 client.js bundle，在 happy-dom 里渲染设置分区，
// 覆盖三标签、登录区块、账号卡片、模型列表、配置写回与胶囊门控。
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
  baseUrl: 'https://xiaohuanxiong.com',
  hasAccounts: true,
  accounts: [
    {
      id: 'uid-1',
      name: '小浣熊 A',
      uid: 'uid-1',
      orgCode: '',
      disabled: false,
      expiresInSec: 86400,
      hasRefreshToken: true,
      iam: false,
      lastError: '',
      quota: { unit: 'points', balance: 4200, packages: [{ name: '奖励积分', unit: 'points', total: 3000 }] },
    },
    { id: 'uid-2', name: '小浣熊 B', uid: 'uid-2', disabled: true, expiresInSec: 60, hasRefreshToken: false, iam: false, lastError: '', quota: { balance: 20 } },
  ],
  models: [
    { id: 'glm-5', name: 'GLM-5', description: '通用', contextWindow: 200000, supportsImages: false, supportsToolCall: true, visible: true, efforts: ['none', 'low', 'medium', 'high'] },
    { id: 'vl-2', name: 'VL-2', contextWindow: 131072, supportsImages: true, supportsToolCall: true, visible: true, efforts: [] },
  ],
  totals: { points: 4220, accounts: 2, usable: 1, expiringSoon: 1 },
  quotaPill: true,
  lowPointsThreshold: 100,
  autoSelect: 'round-robin',
  catalogError: '',
  lastSyncAt: Date.now() - 30_000,
  login: { callbackPort: 53682, sessionTtlMinutes: 10 },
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
  if (String(url).endsWith('/login/start')) {
    payload = { sessionId: 'sid-1', authorizeUrl: 'https://xiaohuanxiong.com/authorize?x=1', redirect: 'http://127.0.0.1:53682/auth/callback', port: 53682, expiresAt: Date.now() + 600000 };
  } else if (String(url).includes('/login/poll')) {
    payload = { status: 'pending', message: '', account: null };
  } else if (String(url).includes('/account/')) {
    payload = { ok: true, action: body.action ?? 'quota', result: {} };
  }
  return {
    ok: true,
    status: 200,
    async text() { return JSON.stringify(payload); },
    async json() { return payload; },
  };
};
globalThis.fetch = window.fetch;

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
const bundleSeat = seats.find((row) => row.options?.key === 'dsh-raccoon');
assert.ok(bundleSeat, '应注册插件配置位');

const React = require('react');
const { createRoot } = require('react-dom/client');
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
  baseUrl: 'https://xiaohuanxiong.com',
  login: { callbackPort: 53682 },
  accounts: { autoSelect: 'round-robin', keepAliveMinutes: 30, refreshBeforeExpiryMinutes: 30, grantDesktopPoints: true },
  images: { mode: 'auto', maxImages: 4 },
  panel: { showQuotaPill: true },
  catalog: { disabledModels: [], includeHidden: true },
};
const commits = [];
reactRoot.render(React.createElement(bundleSeat.component, {
  ...hostProps,
  view: 'page',
  form: {
    state: { status: 'ready', value: formValue, base: formValue, user: formValue, revision: 3, writable: true },
    mutate: async (ops) => { commits.push(ops); return true; },
  },
}));

const settle = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
await settle();

const text = () => host.textContent ?? '';
const clickTab = async (label) => {
  const tab = [...host.querySelectorAll('[role="tab"]')].find((node) => node.textContent?.includes(label));
  assert.ok(tab, `找不到标签：${label}`);
  tab.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle();
};

await t('渲染三标签设置页（账号与额度 / 模型 / 高级设置）', () => {
  assert.match(text(), /商汤小浣熊/u);
  for (const label of ['账号与额度', '登录', '模型', '活动与诊断', '高级设置']) {
    assert.ok(text().includes(label), `缺少标签：${label}`);
  }
  assert.ok(host.innerHTML.includes('role="tablist"'));
});

await t('账号页有池开关、账号卡片与导入导出，并请求过 /state', () => {
  assert.ok(requests.some((url) => url.endsWith('/plugins/dsh-raccoon/state')), requests.join(','));
  assert.match(text(), /账号池/u);
  assert.match(text(), /启用账号池自动选号/u);
  assert.match(text(), /从桌面端导入/u);
  assert.match(text(), /令牌保活/u);
  assert.match(text(), /批量签到/u);
  assert.match(text(), /立即保活/u);
  assert.match(text(), /小浣熊 A/u);
  assert.match(text(), /可用积分[\s\S]{0,80}4200/u);
});

await t('登录页有网页授权与扫码两条路，点开始登录会打 /login/start', async () => {
  await clickTab('登录');
  assert.match(text(), /登录小浣熊账号/u);
  assert.match(text(), /微信扫码登录/u);
  const button = [...host.querySelectorAll('button')].find((node) => /开始登录|添加另一个账号/u.test(node.textContent ?? ''));
  assert.ok(button, '找不到登录按钮');
  button.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(280);
  assert.ok(requests.some((url) => url.endsWith('/login/start')), requests.slice(-4).join(','));
  assert.match(text(), /等待浏览器授权|授权地址/u);
  await clickTab('账号与额度');
});

await t('账号操作按钮会打对应路由', async () => {
  const button = [...host.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '查积分');
  assert.ok(button, '找不到查积分按钮');
  button.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(240);
  assert.ok(requests.some((url) => url.includes('/account/uid-1')), requests.slice(-3).join(','));
});

await t('模型页列出目录并带能力标签', async () => {
  await clickTab('模型');
  assert.match(text(), /GLM-5/u);
  assert.match(text(), /VL-2/u);
  assert.match(text(), /图片|思考/u);
});

await t('高级设置渲染全部分组', async () => {
  await clickTab('高级设置');
  for (const label of ['账号与登录', '连接', '生成参数', '图片预算', '重试与节流', '超时与目录', '面板与调试']) {
    assert.ok(text().includes(label), `缺少分组：${label}`);
  }
});

await t('开关写回 DSH 配置表单（mutate 收到 path ops）', async () => {
  const toggle = host.querySelector('[role="switch"]');
  assert.ok(toggle, '找不到开关');
  toggle.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(240);
  assert.ok(commits.length >= 1, '应调用 form.mutate');
  assert.ok(JSON.stringify(commits).length > 2);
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
    await settle(240);
    return { html: box.textContent ?? '', newRequests: requests.slice(before), unmount: () => root2.unmount() };
  };

  const other = await renderGate({ next: { provider: 'deepseek', model: 'deepseek-v4-pro' }, lastUsed: null });
  assert.equal(other.html.trim(), '', `非小浣熊会话不该出现胶囊：${other.html}`);
  assert.equal(other.newRequests.length, 0, `不该发请求：${other.newRequests.join(',')}`);
  other.unmount();

  const ours = await renderGate({ next: { provider: 'raccoon', model: 'glm-5' }, lastUsed: null });
  assert.match(ours.html, /4220 分/u, `小浣熊会话应出现胶囊：${ours.html}`);
  assert.ok(ours.newRequests.some((url) => url.endsWith('/state')), '应拉状态');
  ours.unmount();

  const stale = await renderGate({ next: { provider: 'qwenwork', model: 'qwen-max' }, lastUsed: { provider: 'raccoon', model: 'glm-5' } });
  assert.equal(stale.html.trim(), '', 'next 应压过 lastUsed');
  stale.unmount();

  const bare = await renderGate(null);
  assert.equal(bare.html.trim(), '', '没有投影时不渲染');
  bare.unmount();
});

await t('quotaPill 关掉后小浣熊会话也不显示', async () => {
  const quotaSeat = seats.find((row) => row.seat === 'conversation.input.right');
  const box = window.document.createElement('div');
  window.document.body.appendChild(box);
  const root3 = createRoot(box);
  STATE.quotaPill = false;
  root3.render(React.createElement(quotaSeat.component, {
    ...hostProps,
    useProjection: (name) => (name === 'modelSelection' ? { next: { provider: 'raccoon', model: 'glm-5' }, lastUsed: null } : null),
  }));
  await settle(280);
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
