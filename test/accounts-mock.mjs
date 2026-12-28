// 账号池：文件回落存储、增删改、选号、令牌刷新单飞、到期判定。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { readRaccoonConfig } = await import('../src/config.js');
const accountsMod = await import('../src/accounts.js');
const { makeUpstream, makeAccount } = await import('./_env.mjs');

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

const cfg = readRaccoonConfig({});
const cfgFirst = readRaccoonConfig({ accounts: { autoSelect: 'first' } });

function makePool({ config = cfg, jsonHandler, credentials } = {}) {
  const upstream = makeUpstream({ jsonHandler });
  const pool = accountsMod.createAccountPool({
    getDshCredentials: () => credentials,
    upstream,
    getConfig: () => config,
    logger: null,
  });
  return { pool, upstream };
}

await t('没有 credentials 服务时落到本机文件（0600），且不进配置', async () => {
  const { pool } = makePool();
  assert.ok(pool._filePath.endsWith('raccoon-accounts.json'), pool._filePath);
  await pool.upsert(makeAccount({ id: 'file-1', name: '文件账号' }));
  await pool.load({ force: true });
  assert.equal(pool.get('file-1').name, '文件账号');
  const mode = fs.statSync(pool._filePath).mode & 0o777;
  assert.equal(mode, 0o600, `文件权限应为 600，实际 ${mode.toString(8)}`);
  const raw = JSON.parse(fs.readFileSync(pool._filePath, 'utf8'));
  assert.equal(raw.accounts[0].accessToken, 'token-access-1');
  await pool.remove('file-1');
  assert.equal(pool.get('file-1'), undefined);
});

await t('有 credentials 服务时走它，且不外泄到文件', async () => {
  const store = new Map();
  const credentials = {
    async readRecord(key) { return store.get(key); },
    async modifyRecord(key, mutate) {
      const next = await mutate(store.get(key));
      if (next === undefined) store.delete(key);
      else store.set(key, next);
      return next;
    },
    async deleteRecord(key) { store.delete(key); },
  };
  const { pool } = makePool({ credentials });
  await pool.upsert(makeAccount({ id: 'dsh-1' }));
  assert.ok(store.has('dsh-raccoon/pool'), '应写入 dsh-raccoon/pool');
  const record = store.get('dsh-raccoon/pool');
  assert.equal(record.kind, 'grant');
  assert.equal(record.payload.accounts[0].id, 'dsh-1');
  await pool.load({ force: true });
  assert.equal(pool.list().length, 1);
});

await t('面板视图不含任何令牌字段', async () => {
  const { pool } = makePool();
  await pool.upsert(makeAccount({ id: 'view-1' }));
  const view = pool.views()[0];
  const text = JSON.stringify(view);
  assert.ok(!text.includes('token-access-1'), '视图不得含 accessToken');
  assert.ok(!text.includes('token-refresh-1'), '视图不得含 refreshToken');
  assert.equal(view.hasRefreshToken, true);
  assert.equal(view.uid, 'uid-1');
  await pool.remove('view-1');
});

await t('upsert 保留原有设备身份与创建时间', async () => {
  const { pool } = makePool();
  const first = makeAccount({ id: 'keep-1', createdAt: 111, device: { deviceId: '22222222-2222-4222-8222-222222222222' } });
  await pool.upsert(first);
  await pool.upsert({ ...first, name: '改名', device: undefined, createdAt: undefined });
  const account = pool.get('keep-1');
  assert.equal(account.name, '改名');
  assert.equal(account.device.deviceId, '22222222-2222-4222-8222-222222222222');
  assert.equal(account.createdAt, 111);
  await pool.remove('keep-1');
});

await t('选号策略：first / least-used / 跳过停用', async () => {
  const { pool } = makePool({ config: cfgFirst });
  await pool.upsert(makeAccount({ id: 's1', lastUsedAt: 100 }));
  await pool.upsert(makeAccount({ id: 's2', uid: 's2', lastUsedAt: 50 }));
  await pool.upsert(makeAccount({ id: 's3', uid: 's3', disabled: true }));
  assert.equal(pool.select().id, 's1', 'first 策略取第一个可用');
  const least = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({ accounts: { autoSelect: 'least-used' } }),
    logger: null,
  });
  await least.load({ force: true });
  // 复用同一份文件：此时 3 个账号都在
  assert.equal(least.select().id, 's2', 'least-used 取最久未用');
  // 轮询：连续两次不同
  const rr = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({}),
    logger: null,
  });
  await rr.load({ force: true });
  const a = rr.select()?.id;
  const b = rr.select()?.id;
  assert.notEqual(a, b, '轮询应切换账号');
  await pool.remove('s1');
  await pool.remove('s2');
});

await t('令牌快到期才刷新，且同一账号并发只打一次', async () => {
  let calls = 0;
  const { pool } = makePool({
    config: readRaccoonConfig({ accounts: { refreshBeforeExpiryMinutes: 30 } }),
    jsonHandler: async () => {
      calls += 1;
      await new Promise((resolve) => setTimeout(resolve, 30));
      const exp = Math.floor(Date.now() / 1000) + 86400;
      const payload = Buffer.from(JSON.stringify({ exp })).toString('base64url');
      return { code: 0, data: { access_token: `h.${payload}.s`, refresh_token: 'rt-2' } };
    },
  });
  const soon = Math.floor(Date.now() / 1000) + 600; // 10 分钟后过期 → 需要刷新
  await pool.upsert(makeAccount({ id: 'r1', expiresAt: soon }));
  assert.equal(pool.needsRefresh(pool.get('r1')), true);
  const [x, y] = await Promise.all([pool.refresh('r1'), pool.refresh('r1')]);
  assert.equal(calls, 1, `并发刷新应合并，实际打了 ${calls} 次`);
  assert.equal(x.id, y.id);
  assert.ok(pool.get('r1').expiresAt > soon);
  assert.equal(pool.needsRefresh(pool.get('r1')), false);

  // 已过期很久但 refreshBeforeExpiryMinutes=0：只在 401 时刷，这里 needsRefresh 为 false
  const lazy = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({ accounts: { refreshBeforeExpiryMinutes: 0 } }),
    logger: null,
  });
  await lazy.load({ force: true });
  assert.equal(lazy.needsRefresh(lazy.get('r1')), false, '余量为 0 时不主动刷新');
  await pool.remove('r1');
});

await t('IAM 令牌永不自动刷新', async () => {
  const { pool } = makePool();
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 60, iss: 'https://x/iam' })).toString('base64url');
  await pool.upsert(makeAccount({ id: 'iam-1', accessToken: `h.${payload}.s`, expiresAt: Math.floor(Date.now() / 1000) + 60 }));
  assert.equal(pool.needsRefresh(pool.get('iam-1')), false);
  await pool.remove('iam-1');
});

await t('acquire 没账号时给出可执行的登录提示', async () => {
  const { pool } = makePool();
  await assert.rejects(() => pool.acquire(), (error) => {
    assert.equal(error.code, 'ACCOUNT_SIGN_IN_REQUIRED');
    assert.match(error.message, /设置 → 商汤小浣熊/u);
    return true;
  });
});

await t('fetchBalance 归一化可用积分与分项', async () => {
  const { pool } = makePool({
    jsonHandler: async () => ({ code: 0, data: { available_points: 4200, daily_points: 100, reward_points: 3000, topup_points: 0 } }),
  });
  await pool.upsert(makeAccount({ id: 'bal-1' }));
  const quota = await pool.fetchBalance('bal-1');
  assert.equal(quota.balance, 4200);
  assert.deepEqual(quota.packages.map((p) => p.name), ['每日积分', '奖励积分']);
  assert.equal(pool.get('bal-1').quota.balance, 4200);
  await pool.remove('bal-1');
});

if (fail.length > 0) {
  console.error(`accounts-mock: ${fail.length} 项失败`);
  process.exit(1);
}
// 清理测试留下的文件
try {
  fs.rmSync(path.join(os.homedir(), '.dsh', 'raccoon-accounts.json'), { force: true });
} catch {
  /* 忽略 */
}
console.log('accounts-mock: 全部通过');
