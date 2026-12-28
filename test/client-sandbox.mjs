// 客户端 bundle 冒烟：在最小 DOM 假设下加载 client.js，验证模块契约与槽位注册。
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, 'package.json'));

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

// 宿主注入：只给到 bundle 真正会用到的最小集合。
const loaded = [];
const registrations = [];
globalThis.window = {
  __ModuleLoader__: {
    load: (entry) => loaded.push(entry),
  },
  document: { baseURI: 'http://127.0.0.1:3080/', documentElement: { lang: 'zh-CN' }, addEventListener() {}, removeEventListener() {} },
  location: { pathname: '/', href: 'http://127.0.0.1:3080/' },
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
  requestAnimationFrame: (cb) => setTimeout(cb, 0),
  cancelAnimationFrame: (id) => clearTimeout(id),
  ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
  MutationObserver: class { observe() {} disconnect() {} },
  addEventListener() {},
  removeEventListener() {},
};
globalThis.document = globalThis.window.document;
// Node 26 已自带 navigator，不再覆盖（只读属性）。

await import(pathToFileURL(path.join(root, 'client.js')).href);

const stubs = {
  react: require('react'),
  'react/jsx-runtime': require('react/jsx-runtime'),
  'react-dom': (() => {
    try {
      return require('react-dom');
    } catch {
      return { createRoot: () => ({ render() {}, unmount() {} }) };
    }
  })(),
};

t('bundle 注册了模块加载器条目', () => {
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, 'dsh-raccoon');
  assert.equal(typeof loaded[0].factory, 'function');
});

const mod = loaded[0].factory((id) => {
  if (stubs[id]) return stubs[id];
  throw new Error(`客户端 bundle 请求了未提供的依赖：${id}`);
});

t('模块契约：name / inject / apply', () => {
  assert.equal(mod.name, 'dsh-raccoon');
  assert.ok(Array.isArray(mod.inject) && mod.inject.includes('slots'));
  assert.equal(typeof mod.apply, 'function');
});

t('apply 注册设置分区与积分胶囊，并在 dispose 时释放', () => {
  const ctx = {
    inject: (deps, callback) => {
      // DSH slots 语义：inject(name, factory) 立即调用 factory，factory 返回释放函数。
      const slots = {
        inject: (name, factory) => {
          const release = factory?.();
          registrations.push({ name: `inject:${name}`, options: {}, hasComponent: false, released: typeof release === 'function' });
          return typeof release === 'function' ? release : () => {};
        },
        register: (options, component) => {
          registrations.push({ name: options.name ?? options.key, options, hasComponent: typeof component === 'function' });
          return () => {};
        },
      };
      const cleanup = callback({ slots, theme: { get: () => ({ mode: 'dark' }) }, uiResponsive: { get: () => ({ isMobile: false }) } });
      return { dispose: () => cleanup?.() };
    },
  };
  const dispose = mod.apply(ctx);
  assert.equal(typeof dispose, 'function');
  const names = registrations.map((row) => String(row.name));
  assert.ok(names.some((n) => /settings\.section/i.test(n)), `应有设置分区注册：${names.join(',')}`);
  assert.ok(names.some((n) => /conversation\.input\.right/i.test(n)), `应有积分胶囊注册：${names.join(',')}`);
  const settingsSeat = registrations.find((row) => row.name === 'settings.section');
  assert.equal(typeof settingsSeat.options.label, 'function');
  assert.equal(settingsSeat.options.label(), '商汤小浣熊');
  assert.ok(registrations.some((row) => row.options?.key === 'dsh-raccoon'), '插件详情页配置位');
  assert.ok(registrations.some((row) => row.options?.key === 'dsh-raccoon#main'), '插件行配置位');
  assert.ok(registrations.every((row) => !String(row.name).startsWith('inject:') || row.released), 'inject 回调必须返回释放函数');
  dispose();
});

if (fail.length > 0) {
  console.error(`client-sandbox: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('client-sandbox: 全部通过');
