/**
 * 命令行导入账号（不走面板也能注入）。
 *
 * 用法：
 *   node tools/import-accounts.mjs <文件.json> [--pool]
 *
 * 支持三种形状：
 *   - workbuddy2api 的 platform-accounts（[].credential.access_token，IAM 令牌也行）
 *   - 本插件导出的 { accounts: [...] }
 *   - 单个 { access_token }
 *
 * 写入位置：DSH 凭据库（`ctx.credentials` 不可用时的本机文件 `~/.dsh/raccoon-accounts.json`）。
 * 若 DSH 正在运行且已有凭据库，插件下次加载时会把本机文件自动迁入凭据库。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { readRaccoonConfig } = await import('../src/config.js');
const { createUpstream } = await import('../src/http.js');
const { createAccountPool } = await import('../src/accounts.js');

const file = process.argv[2];
if (file === undefined) {
  console.error('用法：node tools/import-accounts.mjs <账号JSON文件>');
  process.exit(2);
}
const text = fs.readFileSync(file, 'utf8');
const cfg = readRaccoonConfig({});
const upstream = createUpstream({ getConfig: () => cfg });
const pool = createAccountPool({
  getDshCredentials: () => undefined,
  upstream,
  getConfig: () => cfg,
  logger: { info: (m) => console.log(m), warn: (m) => console.warn(m) },
  statePath: path.join(os.homedir(), '.dsh', 'dsh-raccoon-state.json'),
});

const out = await pool.importAccounts(text);
console.log(`导入成功 ${out.imported.length} 个，失败 ${out.failed.length} 个`);
for (const account of out.imported) {
  console.log(`  ✓ ${account.name}（uid ${account.uid || account.id}）令牌${account.iam ? ' IAM' : ''}，${account.expiresInSec ? `还有 ${Math.round(account.expiresInSec / 86400)} 天到期` : '无到期时间'}`);
}
for (const failure of out.failed) {
  console.log(`  ✗ ${failure.name || '(未命名)'}：${failure.message}`);
}

// 立刻用真上游核一遍：目录 + 余额，确保令牌可用。
for (const account of pool.list()) {
  try {
    const saved = pool.get(account.id);
    const catalog = await upstream.json('/api/web/llm/v2/model_catalog', {
      headers: { authorization: `Bearer ${saved.accessToken}`, accept: 'application/json', 'user-agent': 'node' },
      timeoutMs: 20000,
      secrets: [saved.accessToken],
    });
    const models = (catalog?.data?.categories ?? []).find((c) => c.type === 'chat')?.models?.length ?? 0;
    const balance = await pool.fetchBalance(account.id);
    console.log(`  验证 ${account.name}：目录 ${models} 个模型，可用积分 ${balance.balance}`);
  } catch (error) {
    console.log(`  验证 ${account.name} 失败：${error?.message ?? error}`);
  }
}

console.log(`\n账号文件：${pool._filePath}`);
console.log('如果 DSH 正在运行，插件加载时会自动把这个文件迁入 DSH 凭据库；也可以重启 DSH 后在面板里看到。');
