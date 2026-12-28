// 校验 dsh-raccoon 的打包清单与资源完整性。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fail = [];
const ok = [];
const check = (name, cond, extra = '') => {
  if (cond) ok.push(`${name}${extra ? ` (${extra})` : ''}`);
  else fail.push(`${name}${extra ? ` — ${extra}` : ''}`);
};

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
check('package name', pkg.name === 'dsh-raccoon');
check('type module', pkg.type === 'module');
check('main exists', fs.existsSync(path.join(root, pkg.main)), pkg.main);
check('exports .', pkg.exports['.'] === './src/index.js');
check('exports ./client', pkg.exports['./client'] === './client.js');
check('exports ./locale', Boolean(pkg.exports['./locale/*.json']));
check('exports ./icon', pkg.exports['./icon'] === './icon.svg');
check('dsh.bundle.patch', pkg.dsh?.bundle?.patch === './cordis.patch.yml');
check('dsh.client.platform', pkg.dsh?.client?.platform === 'web');
check('dsh.client.immediately', pkg.dsh?.client?.immediately === true);
check('engines.dsh', pkg.engines?.dsh === '>=0.2.5 <0.4.0', pkg.engines?.dsh);
check('peer dsh-llm', Boolean(pkg.peerDependencies?.['@deepseek-ai/dsh-llm']));
check('peer schemastery', Boolean(pkg.peerDependencies?.['@deepseek-ai/schemastery']));
check('undici 随包（出站代理用）', Boolean(pkg.dependencies?.undici) && pkg.files.includes('node_modules/undici'));
check('无 optionalDependencies 歧义', pkg.optionalDependencies === undefined);

if (process.env.DSH_PEER_ROOT) {
  const { createRequire } = await import('node:module');
  const fromDsh = createRequire(path.join(process.env.DSH_PEER_ROOT, 'package.json'));
  const semver = fromDsh('semver');
  const flags = { includePrerelease: true };
  check('engines.dsh accepts 0.3.0-rc.2', semver.satisfies('0.3.0-rc.2', pkg.engines.dsh, flags));
  check('engines.dsh rejects 0.4.0', !semver.satisfies('0.4.0', pkg.engines.dsh, flags));
}

for (const f of ['src', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'INSTALL.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'docs']) {
  check(`files includes ${f}`, pkg.files.includes(f));
  check(`${f} 存在`, fs.existsSync(path.join(root, f)), f);
}
for (const src of [
  'src/index.js', 'src/config.js', 'src/http.js', 'src/upstream.js', 'src/auth.js',
  'src/accounts.js', 'src/catalog.js', 'src/adapter.js', 'src/translate.js',
  'src/routes.js', 'src/client/index.jsx', 'tools/build-client.mjs',
]) {
  check(`${src} 存在`, fs.existsSync(path.join(root, src)));
}
// 直连模式：不应再有网关时代的 apiKey / targets 配置。
const configSource = fs.readFileSync(path.join(root, 'src/config.js'), 'utf8');
check('配置无 apiKey 字段', !/\bapiKey\b/u.test(configSource));
check('配置无 targets 字段', !/\btargets\b/u.test(configSource));
check('直连官方站点', configSource.includes('https://xiaohuanxiong.com'));
// 登录在插件内完成：有本地回调服务与授权地址构造。
const authSource = fs.readFileSync(path.join(root, 'src/auth.js'), 'utf8');
check('内置登录回调服务', authSource.includes('http.createServer'));
check('构造授权地址', authSource.includes('buildAuthorizeUrl'));
const upstreamSource = fs.readFileSync(path.join(root, 'src/upstream.js'), 'utf8');
check('直连登录换令牌接口', upstreamSource.includes('login_with_authorization_code'));
check('直连对话接口', upstreamSource.includes('/api/web/llm/v2/chat/completions'));
check('多账号池用 DSH 凭据服务', fs.readFileSync(path.join(root, 'src/accounts.js'), 'utf8').includes("dsh-raccoon/pool"));
// 不得残留网关字样（README 致谢里提到 workbuddy2api 仅作协议参考，允许）。
const gatewayish = [];
for (const file of ['src/config.js', 'src/http.js', 'src/adapter.js', 'src/routes.js', 'src/index.js']) {
  if (/workbuddy2api|apiKey|panel\/api/u.test(fs.readFileSync(path.join(root, file), 'utf8'))) gatewayish.push(file);
}
check('源码里没有网关耦合', gatewayish.length === 0, gatewayish.join(', '));

// cordis.patch.yml 里的模块名必须与 src/index.js 导出的 name 一致。
const patch = fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8');
const indexSource = fs.readFileSync(path.join(root, 'src/index.js'), 'utf8');
check('patch id llm-raccoon', patch.includes('id: llm-raccoon'));
check('host name 与 patch 对齐', /export const name = 'llm-raccoon';/u.test(indexSource));

// 客户端 bundle 形态：DSH 用 __ModuleLoader__.load({ id, factory }) 加载。
const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
check('client 是 ModuleLoader 壳', client.includes('window.__ModuleLoader__.load({'));
check('client 模块 id', client.includes('id: "dsh-raccoon"'));
check('client 只外链 react', !client.includes('require("dsh-provider-ui")'));
check('client 无 sourcemap 注释', !client.includes('//# sourceMappingURL'));

// 路由前缀在 Host / Client 两侧一致。
const clientSource = fs.readFileSync(path.join(root, 'src/client/index.jsx'), 'utf8');
const prefix = /ROUTE_PREFIX = '([^']+)'/u.exec(configSource)?.[1];
check('路由前缀存在', prefix === '/plugins/dsh-raccoon', prefix ?? '');
check('client 前缀一致', clientSource.includes(`'${prefix}'`));

// 不引入 wb2 的 AGPL 源码：源文件里不得出现其版权头（标记拼出来，避免本文件自匹配）。
const AGPL_MARKER = ['SPDX-License-Identifier', ': AG', 'PL-3.0'].join('');
const offenders = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(js|mjs|jsx|ts|tsx|css|sh|go)$/u.test(entry.name)) continue;
    if (fs.readFileSync(full, 'utf8').includes(AGPL_MARKER)) offenders.push(full);
  }
};
walk(root);
check('无 AGPL 派生代码', offenders.length === 0, offenders.join(', '));

// README 必须按 NOTICE 要求注明上游出处。
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
check('README 注明 dsh-qwenwork 界面来源', readme.includes('dsh-qwenwork'));
check('README 说明直连官方', readme.includes('xiaohuanxiong.com'));
check('README 说明插件内登录', /插件内登录|在插件里登录|登录在插件里/u.test(readme));

// 不能把真实密钥写进仓库。
const secretish = /(?:Authorization:\s*Bearer\s+[A-Za-z0-9._\-]{16,}|"access_token"\s*:\s*"[^"]{16,}")/u;
const leaks = [];
for (const file of ['README.md', 'INSTALL.md', 'src/gateway.js', 'src/config.js', 'src/routes.js']) {
  if (secretish.test(fs.readFileSync(path.join(root, file), 'utf8'))) leaks.push(file);
}
check('无真实凭据', leaks.length === 0, leaks.join(', '));

console.log(ok.map((line) => `  ✓ ${line}`).join('\n'));
if (fail.length > 0) {
  console.error(fail.map((line) => `  ✗ ${line}`).join('\n'));
  console.error(`validate: ${fail.length} 项失败`);
  process.exit(1);
}
console.log(`validate: ${ok.length} 项全部通过`);
