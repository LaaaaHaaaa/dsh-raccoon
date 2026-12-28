/**
 * 打包 DSH 客户端 bundle：src/client/index.jsx → ./client.js
 *
 * DSH 的 web 客户端用 `window.__ModuleLoader__.load({ id, factory })` 加载插件客户端模块，
 * 模块内部是 CJS 形态、外部依赖只有宿主提供的 react / react-dom。这里用 esbuild 打成
 * 单文件 CJS，再套上这层壳；样式由 dsh-provider-ui 的 UiRoot 自动挂载，无需额外引入。
 *
 * 用法：node tools/build-client.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const entry = path.join(root, 'src', 'client', 'index.jsx');
const outFile = path.join(root, 'client.js');
const MODULE_ID = 'dsh-raccoon';

if (!fs.existsSync(entry)) {
  console.error(`未找到客户端入口：${entry}`);
  process.exit(1);
}

const result = await build({
  entryPoints: [entry],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'automatic',
  minify: true,
  legalComments: 'none',
  sourcemap: false,
  logLevel: 'warning',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  define: { 'process.env.NODE_ENV': '"production"' },
  write: false,
});

const code = result.outputFiles[0].text;
const wrapped = [
  `// dsh-raccoon 客户端 bundle —— 由 tools/build-client.mjs 生成，请勿手改。`,
  `// UI 组件来自 dsh-provider-ui（MIT），界面结构借用 dsh-qwenwork 的四标签布局。`,
  `window.__ModuleLoader__.load({`,
  `  id: "${MODULE_ID}",`,
  `  factory(require) {`,
  `    var module = { exports: {} };`,
  `    var exports = module.exports;`,
  code.replace(/^/gm, '    '),
  `    return module.exports;`,
  `  }`,
  `});`,
  '',
].join('\n');

fs.writeFileSync(outFile, wrapped, 'utf8');
console.log(`已生成 ${outFile}`);
console.log(`  体积: ${(wrapped.length / 1024).toFixed(1)} KiB`);
