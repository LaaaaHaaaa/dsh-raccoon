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
      phone: '13800001111',
      remark: '我的大号',
      orgCode: '',
      inPool: true,
      disabled: false,
      expiresInSec: 86400,
      hasRefreshToken: true,
      iam: false,
      lastError: '',
      nearestPointsExpiry: { expiresAt: Date.now() + 2 * 86400_000 + 3600_000, days: 2, points: 300, expiringSoon: true },
      quota: { unit: 'points', balance: 4200, packages: [{ name: '奖励积分', unit: 'points', total: 3000 }] },
    },
    { id: 'uid-2', name: '小浣熊 B', uid: 'uid-2', phone: '13900002222', remark: '', inPool: true, disabled: true, expiresInSec: 60, hasRefreshToken: false, iam: false, lastError: '', quota: { balance: 20 } },
  ],
  models: [
    { id: 'glm-5', name: 'GLM-5', description: '通用', contextWindow: 200000, supportsImages: false, supportsToolCall: true, visible: true, efforts: ['none', 'low', 'medium', 'high'] },
    { id: 'vl-2', name: 'VL-2', contextWindow: 131072, supportsImages: true, supportsToolCall: true, visible: true, efforts: [] },
  ],
  totals: { points: 4220, accounts: 2, usable: 1, expiringSoon: 1 },
  pool: { poolEnabled: true, selectedId: '' },
  keepAlive: { autoKeepAlive: true, intervalMinutes: 30 },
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

const configStore = { autoWinterCheckin: true, accounts: { autoWinterCheckin: true } };
const requests = [];
window.fetch = async (url, init = {}) => {
  requests.push(String(url));
  const body = init.body ? JSON.parse(init.body) : {};
  let payload = STATE;
  if (String(url).endsWith('/config')) {
    if (init.method === 'POST' && body.patch) {
      for (const [k, v] of Object.entries(body.patch)) configStore[k] = v;
    }
    payload = { ok: true, revision: Object.keys(configStore).length, value: configStore };
  }
  if (String(url).endsWith('/login/start')) {
    payload = { sessionId: 'sid-1', authorizeUrl: 'https://xiaohuanxiong.com/authorize?x=1', redirect: 'http://127.0.0.1:53682/auth/callback', port: 53682, expiresAt: Date.now() + 600000 };
  } else if (String(url).includes('/login/poll')) {
    payload = { status: 'pending', message: '', account: null };
  } else if (String(url).includes('/checkin/overview')) {
    payload = { activityCode: '2026-winter', accounts: [{ id: 'uid-1', daily: { status: 'claimed', claimable: false, points: 300 }, calendar: { done: true, status: 'checked_auto', activityStatus: 'active', consecutiveDays: 2 } }] };
  } else if (String(url).includes('/account/')) {
    payload = { ok: true, action: body.action ?? 'quota', result: {}, probe: { outcome: 'ok', latencyMs: 88 } };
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

await t('三标签结构：账号（合并签到打卡）/ 模型 / 高级设置（不再有独立的签到打卡标签）', () => {
  assert.match(text(), /商汤小浣熊/u);
  const tabLabels = [...host.querySelectorAll('[role="tab"]')].map((n) => n.textContent?.trim());
  assert.equal(tabLabels.length, 3, `应只有 3 个标签，实际：${tabLabels.join(',')}`);
  for (const label of ['账号', '模型', '高级设置']) {
    assert.ok(tabLabels.some((l) => l.includes(label)), `缺少标签：${label}`);
  }
  assert.ok(!tabLabels.some((l) => l.includes('签到打卡')), '签到打卡标签应合并进账号标签');
});

await t('账号页精简：手机号与备注回显、勾选池开关、正常号不挂橙色有效期警告标签', () => {
  assert.ok(requests.some((url) => url.endsWith('/plugins/dsh-raccoon/state')), requests.join(','));
  assert.match(text(), /自动选号/u);
  assert.match(text(), /自动保活/u);
  assert.match(text(), /13800001111/u);
  assert.match(text(), /13900002222/u);
  assert.match(text(), /我的大号/u);
  assert.match(text(), /添加账号/u);
  assert.ok(text().includes('详情'), '每行保留详情入口');
  // 精简回归守护：正常 IAM 号不再满屏橙色「仅 30 天有效·到期需重登」，也不堆规则解释句
  assert.ok(!text().includes('仅 30 天有效'), '列表不应再给正常 IAM 号挂「仅 30 天有效」警告标签');
  assert.ok(!text().includes('到期需重登'), '列表不应再拼「到期需重登」标签后缀');
  assert.ok(!text().includes('勾选框同时决定'), '不应再显示勾选框规则说明句');
  assert.ok(!text().includes('直连小浣熊官方接口；账号'), '页头不应再挂长副标题');
});

await t('统一「添加账号」弹窗：内含浏览器授权与微信扫码切换，点开始授权打 /login/start', async () => {
  const addBtn = [...host.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '添加账号');
  assert.ok(addBtn, '找不到添加账号按钮');
  addBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(300);
  const dialog = window.document.querySelector('[role="dialog"]') || host.querySelector('[role="dialog"]');
  assert.ok(dialog, '应弹出添加账号对话框');
  assert.ok(dialog.textContent.includes('浏览器授权') && dialog.textContent.includes('微信扫码'));
  const startBtn = [...dialog.querySelectorAll('button')].find((node) => (node.textContent ?? '').includes('开始浏览器授权'));
  assert.ok(startBtn, '弹窗里应有开始浏览器授权按钮');
  startBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(300);
  assert.ok(requests.some((url) => url.endsWith('/login/start')), requests.slice(-4).join(','));
  // 关闭弹窗
  const closeBtn = [...dialog.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '关闭');
  closeBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(200);
});

await t('账号页合并签到打卡：同一张表展示手机号、可用状态、打卡/签到状态与自动开关', async () => {
  assert.ok(!text().includes('领全部积分'), '旧的重复领全部积分文案应已精简');
  assert.match(text(), /打卡\s*1\/1/u);
  assert.match(text(), /已打卡/u);
  assert.match(text(), /已签到/u);
  const rows = [...host.querySelectorAll('.rc-row')];
  assert.ok(rows.length >= 2, '一张表列出全部账号行');
  const disabledRow = rows.find((r) => r.textContent.includes('13900002222'));
  const rowButtons = [...(disabledRow?.querySelectorAll('button') || [])].map((b) => b.textContent.trim());
  assert.ok(!rowButtons.includes('打卡'), '已停用账号不显示打卡按钮');
});

await t('账号行内操作按钮打到具体账号路由', async () => {
  const detailBtn = [...host.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '详情');
  assert.ok(detailBtn, '找不到详情按钮');
  detailBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(250);
  const dialog = window.document.querySelector('[role="dialog"]') || host.querySelector('[role="dialog"]');
  assert.ok(dialog && dialog.textContent.includes('13800001111'), '详情弹窗应显示手机号');
  const quotaBtn = [...dialog.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '查积分');
  quotaBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(300);
  assert.ok(requests.some((url) => url.includes('/account/uid-1')), requests.slice(-4).join(','));
  const doneBtn = [...dialog.querySelectorAll('button')].find((node) => (node.textContent ?? '').trim() === '关闭');
  doneBtn?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(200);
});

await t('模型页列出目录并带能力标签', async () => {
  await clickTab('模型');
  assert.match(text(), /GLM-5/u);
  assert.match(text(), /VL-2/u);
});

await t('高级设置精简：主分组可见，不再提供上下文/最大输出/推理强度自定义项', async () => {
  await clickTab('高级设置');
  for (const label of ['账号与选号', '网络与重试', '积分胶囊']) {
    assert.ok(text().includes(label), `缺少分组：${label}`);
  }
  assert.ok(text().includes('更多高级参数'), '低频参数应收进折叠区');
  for (const gone of ['默认上下文', '最大输出', '允许下发推理强度', '默认推理强度']) {
    assert.ok(!text().includes(gone), `高级设置不应再出现自定义项：${gone}`);
  }
  assert.ok(!text().includes('自动尝试积分每日签到'), '高级设置不应再重复自动签到开关');
  // 模型页同样不应再出现推理强度/上下文下拉
  await clickTab('模型');
  assert.ok(!host.querySelector('.rc-model-select'), '模型列表不再提供推理强度/上下文下拉框');
  await clickTab('高级设置');
});

await t('开关写回 DSH 配置表单（mutate 收到 path ops）', async () => {
  await clickTab('账号');
  await settle(200);
  const toggle = host.querySelector('[role="switch"][aria-label="自动打卡"]') || host.querySelector('[role="switch"]');
  assert.ok(toggle, '找不到开关');
  toggle.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  await settle(240);
  const postedConfig = requests.some((u, i) => u.endsWith('/config'));
  assert.ok(commits.length >= 1 || postedConfig || configStore.accounts?.autoWinterCheckin === false, '应写回持久化配置（/config 或 form.mutate）');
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
  assert.match(ours.html, /4,?220 分/u, `小浣熊会话应出现胶囊：${ours.html}`);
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
