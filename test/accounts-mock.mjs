// 账号池：文件回落存储、增删改、选号、令牌刷新单飞、到期判定。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const { readRaccoonConfig } = await import('../src/config.js');
const accountsMod = await import('../src/accounts.js');
const { makeUpstream, makeAccount, UpstreamError } = await import('./_env.mjs');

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

let seq = 0;
function paths() {
  seq += 1;
  return {
    statePath: `${os.tmpdir()}/raccoon-state-${process.pid}-${seq}.json`,
    filePath: `${os.tmpdir()}/raccoon-accounts-${process.pid}-${seq}.json`,
    desktopBackupPath: `${os.tmpdir()}/raccoon-desktop-backup-${process.pid}-${seq}.json`,
  };
}

function makePool({ config = cfg, jsonHandler, credentials } = {}) {
  const upstream = makeUpstream({ jsonHandler });
  const pool = accountsMod.createAccountPool({
    getDshCredentials: () => credentials,
    upstream,
    getConfig: () => config,
    logger: null,
    ...paths(),
  });
  return { pool, upstream };
}

await t('没有 credentials 服务时落到本机文件（0600），且不进配置', async () => {
  const { pool } = makePool();
  assert.match(pool._filePath, /raccoon-accounts.*\.json$/u);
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
  const pool = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({ accounts: { autoSelect: 'first' } }),
    logger: null,
    ...paths(),
  });
  await pool.upsert(makeAccount({ id: 's1', lastUsedAt: 100 }));
  await pool.upsert(makeAccount({ id: 's2', uid: 's2', lastUsedAt: 50 }));
  await pool.upsert(makeAccount({ id: 's3', uid: 's3', disabled: true }));
  assert.equal(pool.select().id, 's1', 'first 策略取第一个可用');
  const least = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({ accounts: { autoSelect: 'least-used' } }),
    logger: null,
    ...paths(),
  });
  await least.upsert(makeAccount({ id: 'l1', uid: 'l1', lastUsedAt: 100 }));
  await least.upsert(makeAccount({ id: 'l2', uid: 'l2', lastUsedAt: 50 }));
  assert.equal(least.select().id, 'l2', 'least-used 取最久未用');
  // 默认 rule：固定取规则排序第一名
  const rule = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({}),
    logger: null,
    ...paths(),
  });
  await rule.upsert(makeAccount({ id: 'k1', uid: 'k1', expiresAt: Math.floor(Date.now() / 1000) + 100 }));
  await rule.upsert(makeAccount({ id: 'k2', uid: 'k2', expiresAt: Math.floor(Date.now() / 1000) + 99999 }));
  assert.equal(rule.select()?.id, 'k2', '默认规则优先取凭据更晚到期者');
  assert.equal(rule.select()?.id, 'k2', '规则模式连续选同一最优账号');
  // 显式 round-robin：连续两次不同
  const rr = accountsMod.createAccountPool({
    getDshCredentials: () => undefined,
    upstream: makeUpstream(),
    getConfig: () => readRaccoonConfig({ accounts: { autoSelect: 'round-robin' } }),
    logger: null,
    ...paths(),
  });
  await rr.upsert(makeAccount({ id: 'r1', uid: 'r1' }));
  await rr.upsert(makeAccount({ id: 'r2', uid: 'r2' }));
  const a = rr.select()?.id;
  const b = rr.select()?.id;
  assert.notEqual(a, b, '显式配置轮询时应切换账号');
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
    ...paths(),
  });
  await lazy.upsert(makeAccount({ id: 'z1', expiresAt: Math.floor(Date.now() / 1000) - 100 }));
  assert.equal(lazy.needsRefresh(lazy.get('z1')), false, '余量为 0 时不主动刷新');
  await pool.remove('r1');
});

await t('没有 refresh_token 的凭证永不自动刷新（iss 是不是 /iam 都不看）', async () => {
  const { pool } = makePool();
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 60, iss: 'https://x/iam' })).toString('base64url');
  await pool.upsert(makeAccount({ id: 'iam-1', uid: 'iam-1', accessToken: `h.${payload}.s`, refreshToken: '', expiresAt: Math.floor(Date.now() / 1000) + 60 }));
  assert.equal(pool.needsRefresh(pool.get('iam-1')), false);
  assert.equal(pool.views().find((v) => v.id === 'iam-1').iam, true, '没有 RT 才标记为不可续期');
  await pool.remove('iam-1');
});

await t('iss 含 /iam 但带 refresh_token 的凭证仍可刷新', async () => {
  const { pool } = makePool();
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 60, iss: 'https://x/iam' })).toString('base64url');
  await pool.upsert(makeAccount({ id: 'iam-2', uid: 'iam-2', accessToken: `h.${payload}.s`, refreshToken: 'rt-ok', expiresAt: Math.floor(Date.now() / 1000) + 60 }));
  assert.equal(pool.needsRefresh(pool.get('iam-2')), true, '有 RT 就按到期余量刷新');
  await pool.remove('iam-2');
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
    jsonHandler: async (path) => path.includes('/bills')
      ? { code: 0, data: { items: [] } }
      : { code: 0, data: { available_points: 4200, daily_points: 100, reward_points: 3000, topup_points: 0 } },
  });
  await pool.upsert(makeAccount({ id: 'bal-1' }));
  const quota = await pool.fetchBalance('bal-1');
  assert.equal(quota.balance, 4200);
  assert.deepEqual(quota.packages.map((p) => p.name), ['每日积分', '奖励积分']);
  assert.equal(pool.get('bal-1').quota.balance, 4200);
  await pool.remove('bal-1');
});


const freshQuota = (balance, expiringBatches = []) => ({
  balance,
  packages: [],
  expiringBatches,
  fetchedAtMs: Date.now(),
});

await t('池排序：3 天临期先花（先到期 > 同到期多者 > 积分高）且未勾选不进池', async () => {
  const cfg2 = readRaccoonConfig({});
  const upstream = makeUpstream();
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg2, logger: null, ...paths() });
  const now = Date.now();
  const d1 = now + 1 * 86400_000;
  const d2 = now + 2 * 86400_000;
  const d10 = now + 10 * 86400_000; // 超出 3 天窗口不算临期
  await pool.upsert(makeAccount({ id: 'p1', uid: 'p1', expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(9000, [{ name: 'd2', total: 500, expiresAt: d2 }]) }));
  await pool.upsert(makeAccount({ id: 'p2', uid: 'p2', expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(100, [{ name: 'd1', total: 50, expiresAt: d1 }]) }));
  await pool.upsert(makeAccount({ id: 'p3', uid: 'p3', inPool: false, expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(99999, [{ name: 'd0', total: 999, expiresAt: now + 3600_000 }]) }));
  pool.setPool({ poolEnabled: true });
  assert.equal(pool.select().id, 'p2', '更先到期的临期批次优先，即使临期积分少');

  await pool.upsert(makeAccount({ id: 'p4', uid: 'p4', expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(50, [{ name: 'd1-more', total: 300, expiresAt: d1 }]) }));
  assert.equal(pool.select().id, 'p4', '同一到期时间，临期积分多的优先');

  // 10 天到期不算临期：进入积分比较
  await pool.upsert(makeAccount({ id: 'p5', uid: 'p5', expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(20000, [{ name: 'd10', total: 20000, expiresAt: d10 }]) }));
  await pool.upsert(makeAccount({ id: 'p6', uid: 'p6', expiresAt: Math.floor(now / 1000) + 3600, quota: freshQuota(3000) }));
  const byRule = pool.select();
  assert.ok(['p2', 'p4'].includes(byRule.id), '有临期积分仍压过无临期的高分账号');
  pool.setPool({ poolEnabled: true });
  await pool.remove('p4'); await pool.remove('p5'); await pool.remove('p6');
  pool.setPool({ poolEnabled: false, selectedId: 'p2' });
  assert.equal(pool.select().id, 'p2', '池关掉时用当前选用');
  await pool.remove('p1'); await pool.remove('p2'); await pool.remove('p3');
});

await t('规则 1：限流未恢复 / 凭据被拒 / 连通性失败排最后且不参与选择，冷却到期自动恢复', async () => {
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: makeUpstream(), getConfig: () => readRaccoonConfig({}), logger: null, ...paths() });
  pool.setPool({ poolEnabled: true });
  const future = Math.floor(Date.now() / 1000) + 3600;
  await pool.upsert(makeAccount({ id: 'ok', uid: 'ok', expiresAt: future, quota: freshQuota(100) }));
  await pool.upsert(makeAccount({ id: 'cool', uid: 'cool', expiresAt: future, quota: freshQuota(99999) }));
  await pool.upsert(makeAccount({ id: 'rej', uid: 'rej', expiresAt: future, quota: freshQuota(99999), lastProbe: { outcome: 'rejected', message: '401', atMs: Date.now() } }));
  await pool.upsert(makeAccount({ id: 'net', uid: 'net', expiresAt: future, quota: freshQuota(99999), lastProbe: { outcome: 'failed', message: 'timeout', atMs: Date.now() } }));
  await pool.setCooldown('cool', 60_000, '限流');
  assert.equal(pool.select().id, 'ok', '其它三类不可用账号积分再高也不能选中');
  assert.equal(pool.views().find((v) => v.id === 'cool').usable, false);
  assert.equal(pool.views().find((v) => v.id === 'rej').usable, false);

  // 冷却过期后自动恢复（不需要手动清除 coolUntil 字段）
  await pool.update('cool', { coolUntil: Date.now() - 1 });
  await pool.update('rej', { disabled: false, lastProbe: null });
  await pool.update('net', { lastProbe: null });
  await pool.update('ok', { expiresAt: Math.floor(Date.now() / 1000) + 60 });
  assert.equal(pool.select().id, 'cool', '冷却到期后凭据更晚过期的账号优先');
  assert.equal(pool.usableOf(pool.get('cool')), true);

  // markHealthy 清除冷却与探测失败
  await pool.markHealthy('cool');
  assert.equal(pool.get('cool').coolUntil, 0);
  for (const id of ['ok', 'cool', 'rej', 'net']) await pool.remove(id);
});

await t('连通性失败（failed）只做软降级排最后，不会把全池账号禁死导致模型列表清空', async () => {
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: makeUpstream(), getConfig: () => readRaccoonConfig({}), logger: null, ...paths() });
  pool.setPool({ poolEnabled: true });
  const future = Math.floor(Date.now() / 1000) + 3600;
  const probeFail = { outcome: 'failed', message: '上游不可达：fetch failed', atMs: Date.now() };
  await pool.upsert(makeAccount({ id: 'f1', uid: 'f1', expiresAt: future, lastProbe: probeFail, quota: freshQuota(100) }));
  await pool.upsert(makeAccount({ id: 'f2', uid: 'f2', expiresAt: future, lastProbe: probeFail, quota: freshQuota(200) }));
  assert.ok(pool.select()?.id, '全部账号近期网络超时时仍能选出兜底账号');
  assert.equal(pool.views().every((v) => v.usable), true, '网络超时类失败不应把面板可用状态全部打成不可用');
  // 有一个未探测失败的账号时，优先挑那个健康的
  await pool.upsert(makeAccount({ id: 'healthy', uid: 'healthy', expiresAt: future, quota: freshQuota(10) }));
  assert.equal(pool.select().id, 'healthy', '有健康账号时优先于近期网络失败的账号');
  for (const id of ['f1', 'f2', 'healthy']) await pool.remove(id);
});

await t('规则 3：积分只在 10 分钟新鲜读数参与；普通选号纯读缓存不发网络请求', async () => {
  let upstreamCalls = 0;
  const upstream = makeUpstream({ jsonHandler: () => { upstreamCalls += 1; return { code: 0, data: {} }; } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => readRaccoonConfig({}), logger: null, ...paths() });
  pool.setPool({ poolEnabled: true });
  const now = Date.now();
  await pool.upsert(makeAccount({ id: 'stale-rich', uid: 'stale-rich', expiresAt: Math.floor(now / 1000) + 1000, quota: { balance: 99999, packages: [], fetchedAtMs: now - 11 * 60_000 } }));
  await pool.upsert(makeAccount({ id: 'fresh-poor', uid: 'fresh-poor', expiresAt: Math.floor(now / 1000) + 1000, quota: freshQuota(500) }));
  assert.equal(pool.select().id, 'fresh-poor', '11 分钟前的积分不参与比较，新鲜读数胜');
  assert.equal(upstreamCalls, 0, '普通 select 绝不能发上游请求');

  // 无临期 + 都无新鲜积分时，比较凭据更晚过期
  await pool.update('stale-rich', { quota: { balance: 99999, packages: [], fetchedAtMs: now - 11 * 60_000 }, expiresAt: Math.floor(now / 1000) + 5000 });
  await pool.update('fresh-poor', { quota: { balance: 500, packages: [], fetchedAtMs: now - 11 * 60_000 } });
  assert.equal(pool.select().id, 'stale-rich', '积分都过期时凭据更晚过期的优先');
  assert.equal(upstreamCalls, 0);
  await pool.remove('stale-rich'); await pool.remove('fresh-poor');
});

await t('导入：兼容 platform-accounts（IAM）与本插件导出格式', async () => {
  const upstream = makeUpstream();
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  const platform = JSON.stringify([{ target: 'raccoon:cn', name: 'IAM 号', priority: 2, credential: { token_kind: 'iam', access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJleHAiOjE4MDEwMjM4NTYsImlzcyI6InhpYW9odWFueGlvbmcuY29tL2lhbSJ9.sig', uid: '8894652', device_id: '11111111-1111-4111-8111-111111111111', machine_os: 'linux', machine_type: 'x64', trusted_device_id: 'td-1' } }]);
  const out = await pool.importAccounts(platform);
  assert.equal(out.imported.length, 1);
  assert.equal(out.failed.length, 0);
  const account = pool.get('8894652');
  assert.equal(account.name, 'IAM 号');
  assert.equal(account.source, 'import-iam');
  assert.equal(account.device.trustedDeviceId, 'td-1');
  assert.equal(account.priority, 2);
  const own = await pool.importAccounts(JSON.stringify({ accounts: [{ id: 'own-1', name: '自带导出', access_token: 'tok-own-1', expires_at: 1900000000 }] }));
  assert.equal(own.imported.length, 1);
  await assert.rejects(() => pool.importAccounts('not json'), /JSON/u);
  await pool.remove('8894652'); await pool.remove('own-1');
});

await t('桌面端凭据探测：没有文件时给出可读原因', () => {
  const upstream = makeUpstream();
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  const probe = pool.probeDesktop();
  assert.equal(typeof probe.ok, 'boolean');
  if (probe.ok === false) assert.match(probe.reason, /桌面端|auth\.json/u);
});

await t('签到状态与活动读取走 setting_info / tasks', async () => {
  const upstream = makeUpstream({
    jsonHandler: (path) => {
      if (path.includes('setting_info')) return { code: 0, data: { daily_point_claim: { enabled: true, status: 'claimable', points: 300, business_date_timestamp: 1798387200000 } } };
      if (path.includes('points/v1/tasks')) return { code: 0, data: { invite: { invite_code: 'abc', register_reward_points: 3000, registered_invitee_count: 2, remaining_reward_invitees: 18 }, new_user_task_states: [{ key: 'desktop_login', status: 'completed' }] } };
      return { code: 0, data: {} };
    },
  });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'c1' }));
  const status = await pool.checkinStatus('c1');
  assert.equal(status.claimable, true);
  assert.equal(status.points, 300);
  const tasks = await pool.fetchTasks('c1');
  assert.equal(tasks.invite.code, 'abc');
  assert.equal(tasks.invite.invitedCount, 2);
  assert.equal(tasks.newUserTasks[0].status, 'completed');
  await pool.remove('c1');
});

await t('本机文件 → 凭据库一次性迁移', async () => {
  const p = paths();
  // 先往文件里放一个账号（模拟 CLI 注入）
  const seed = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: makeUpstream(), getConfig: () => cfg, logger: null, ...p });
  await seed.upsert(makeAccount({ id: 'mig-1', name: '待迁移' }));
  // 同样的路径换成「有凭据服务」的空库
  const store = new Map();
  const credentials = {
    async readRecord(key) { return store.get(key); },
    async modifyRecord(key, mutate) { const next = await mutate(store.get(key)); if (next === undefined) store.delete(key); else store.set(key, next); return next; },
    async deleteRecord(key) { store.delete(key); },
  };
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => credentials, upstream: makeUpstream(), getConfig: () => cfg, logger: null, ...p });
  await pool.load({ force: true });
  assert.equal(pool.list().length, 1);
  assert.equal(pool.get('mig-1').name, '待迁移');
  assert.ok(store.has('dsh-raccoon/pool'), '应写进凭据库');
});


await t('保活：心跳 + 验活，成功后写入 lastAlive', async () => {
  const upstream = makeUpstream({ jsonHandler: (path) => {
    if (path.includes('user_info')) return { code: 0, data: { id: 'ka-1', name: '保活号' } };
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'ka-1', uid: 'ka-1' }));
  const out = await pool.keepAliveOne('ka-1');
  assert.equal(out.ok, true);
  assert.match(out.message, /heartbeat/u);
  assert.match(out.message, /verify/u);
  assert.equal(pool.get('ka-1').lastAliveOk, true);
  assert.ok(pool.get('ka-1').lastAliveAt > 0);
});

await t('保活：令牌失效且无 refresh 时记为失败并给出原因', async () => {
  const upstream = makeUpstream({ jsonHandler: (path) => {
    if (path.includes('user_info')) throw new UpstreamError('authorization_verify_error', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'ka-2', uid: 'ka-2', refreshToken: '' }));
  const out = await pool.keepAliveOne('ka-2');
  assert.equal(out.ok, false);
  assert.match(out.message, /登录|令牌/u);
  assert.equal(pool.get('ka-2').lastAliveOk, false);
  assert.match(pool.get('ka-2').lastError, /登录|令牌/u);
});

await t('保活：401 且有 refresh 时自动刷新后重试', async () => {
  let userInfoCalls = 0;
  const upstream = makeUpstream({ jsonHandler: (path) => {
    if (path.includes('user_info')) {
      userInfoCalls += 1;
      if (userInfoCalls === 1) throw new UpstreamError('verify failed', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
      return { code: 0, data: { id: 'ka-3', name: '刷新后可用' } };
    }
    if (path.includes('/auth/v1/refresh')) {
      const exp = Math.floor(Date.now() / 1000) + 86400;
      const token = `h.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.s`;
      return { code: 0, data: { access_token: token, refresh_token: 'rt-3' } };
    }
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'ka-3', uid: 'ka-3' }));
  const out = await pool.keepAliveOne('ka-3');
  assert.equal(out.ok, true);
  assert.match(out.message, /refresh-after-401/u);
});

await t('保活全量：汇总成功与失败，状态可读', async () => {
  const upstream = makeUpstream({ jsonHandler: (path) => {
    if (path.includes('user_info')) return { code: 0, data: { id: 'all-1', name: 'A' } };
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'all-1', uid: 'all-1' }));
  await pool.upsert(makeAccount({ id: 'all-2', uid: 'all-2', disabled: true }));
  const out = await pool.keepAliveAll({ force: true });
  assert.equal(out.total, 1, '停用账号不参与');
  assert.equal(out.ok, 1);
  const status = pool.keepAliveStatus();
  assert.equal(status.lastRunAt, out.at);
  assert.equal(status.lastOk, 1);
  assert.equal(status.enabled, true);
});

await t('自动保活关闭：到期不刷、强制不刷、心跳与保活全跳过', async () => {
  const hitPaths = [];
  const mutable = readRaccoonConfig({ accounts: { autoKeepAlive: false } });
  const { pool } = makePool({
    config: mutable,
    jsonHandler: async (p) => {
      hitPaths.push(p);
      if (p.includes('user_info')) throw new UpstreamError('expired', { code: 'ACCOUNT_TOKEN_INVALID', status: 401 });
      return { code: 0, data: {} };
    },
  });
  const soon = Math.floor(Date.now() / 1000) + 60;
  await pool.upsert(makeAccount({ id: 'off-1', expiresAt: soon, refreshToken: 'rt-off-1' }));
  assert.equal(pool.needsRefresh(pool.get('off-1')), false, '到期前也不刷新');
  const acq = await pool.acquire();
  assert.equal(acq.id, 'off-1');
  await assert.rejects(() => pool.refresh('off-1', { force: true }), /自动保活已关闭/u);
  assert.equal(await pool.heartbeat('off-1'), false);
  const one = await pool.keepAliveOne('off-1');
  assert.equal(one.skipped, true);
  const all = await pool.keepAliveAll({ force: true });
  assert.equal(all.skipped, true);
  assert.equal(pool.keepAliveStatus().enabled, false);
  assert.equal(pool.keepAliveStatus().autoKeepAlive, false);
  assert.equal(hitPaths.length, 0, `关闭期间不得发出任何上游保活/刷新请求，实际：${hitPaths.join(',')}`);

  // 重新打开后恢复自动刷新
  mutable.accounts.autoKeepAlive = true;
  assert.equal(pool.needsRefresh(pool.get('off-1')), true);
});

await t('冷却中的账号不参与选号', async () => {
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: makeUpstream(), getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'c1', uid: 'c1', quota: { balance: 999 } }));
  await pool.upsert(makeAccount({ id: 'c2', uid: 'c2', quota: { balance: 1 } }));
  await pool.setCooldown('c1', 60_000, '限流');
  assert.equal(pool.select().id, 'c2', '冷却中的高分账号要跳过');
  assert.ok(pool.get('c1').coolUntil > Date.now());
  await pool.remove('c1'); await pool.remove('c2');
});

await t('effective 预测与换号记录可读', async () => {
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: makeUpstream(), getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'e1', uid: 'e1', quota: freshQuota(10) }));
  await pool.upsert(makeAccount({ id: 'e2', uid: 'e2', quota: freshQuota(99) }));
  pool.setPool({ poolEnabled: true });
  const eff = pool.effective();
  assert.equal(eff.id, 'e2', '积分高的优先');
  assert.match(eff.reason, /池已启用/u);
  pool.recordFailover({ fromId: 'e2', toId: 'e1', reason: '429' });
  assert.equal(pool.readState().lastFailover.toId, 'e1');
  await pool.remove('e1'); await pool.remove('e2');
});

await t('桌面端账号刷新后写回 auth.json（保键序、保未知字段、留备份）', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'raccoon-desktop-'));
  const authPath = path.join(dir, 'auth.json');
  fs.writeFileSync(authPath, JSON.stringify({ version: 1, data: { access_token: 'old-token', refresh_token: 'old-rt', expires_at: 1, keep_me: 'yes' } }), 'utf8');
  process.env.RACCOON_AUTH_FILE = authPath;
  const upstream = makeUpstream({ jsonHandler: (p) => {
    if (p.includes('/auth/v1/refresh')) {
      const exp = Math.floor(Date.now() / 1000) + 86400;
      return { code: 0, data: { access_token: `h.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.s`, refresh_token: 'new-rt' } };
    }
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths(), desktopBackupPath: path.join(dir, 'backup.json') });
  await pool.upsert(makeAccount({ id: 'd1', uid: 'd1', source: 'desktop', expiresAt: Math.floor(Date.now() / 1000) + 60 }));
  await pool.refresh('d1', { force: true });
  const saved = JSON.parse(fs.readFileSync(authPath, 'utf8'));
  if (saved.data.refresh_token !== 'new-rt') console.error('saved:', JSON.stringify(saved).slice(0,300));
  assert.equal(saved.data.refresh_token, 'new-rt');
  assert.equal(saved.data.keep_me, 'yes', '未知字段必须保留');
  assert.ok(saved.data.access_token !== 'old-token');
  const backupFile = path.join(dir, 'backup.json');
  assert.ok(fs.existsSync(backupFile), '首次写回要在隔离的 desktopBackupPath 留备份');
  const bk = JSON.parse(fs.readFileSync(backupFile, 'utf8'));
  assert.equal(bk.data.refresh_token, 'old-rt', '备份内容应是覆盖前的原始内容');
  delete process.env.RACCOON_AUTH_FILE;
  fs.rmSync(dir, { recursive: true, force: true });
});

await t('每日签到：prepare+claim 成功 / 需验证码 / 无可领', async () => {
  const mk = (claimResult) => makeUpstream({ jsonHandler: (path) => {
    if (path.includes('daily-claim/prepare')) return { code: 0, data: { claim_token: 'tok-1', points: 300, business_date: '2026-12-28' } };
    if (path.includes('daily-claim')) {
      if (claimResult === 'ok') return { code: 0, data: { status: 'claimed', granted_points: 300, available_points: 900 } };
      if (claimResult === 'captcha') return { code: 1000201, message: 'captcha_invalid' };
      if (claimResult === 'already') return { code: 1000204, message: 'already claimed' };
    }
    if (path.includes('points/v1/balance')) return { code: 0, data: { available_points: 900 } };
    return { code: 0, data: {} };
  } });
  for (const [mode, expect] of [['ok', 'claimed'], ['captcha', 'need-captcha'], ['already', 'already']]) {
    const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream: mk(mode), getConfig: () => cfg, logger: null, ...paths() });
    await pool.upsert(makeAccount({ id: `cd-${mode}`, uid: `cd-${mode}` }));
    const out = await pool.claimDaily(`cd-${mode}`, mode === 'captcha' ? '' : 'captcha-ok-token');
    assert.equal(out.status, expect, `${mode} → ${JSON.stringify(out)}`);
    if (mode === 'ok') assert.equal(out.points, 300);
    if (mode === 'captcha') assert.match(out.message, /验证码/u);
    if (mode === 'ok') assert.equal(out.points, 300);
  }
});

await t('一键任务：桌面/移动奖励 + 签到状态都进报告', async () => {
  const upstream = makeUpstream({ jsonHandler: (path) => {
    if (path.includes('setting_info')) return { code: 0, data: { daily_point_claim: { enabled: true, status: 'claimable', points: 300 } } };
    if (path.includes('daily-claim/prepare')) return { code: 0, data: { claim_token: 't', points: 300 } };
    if (path.includes('daily-claim')) return { code: 1000201, message: 'captcha_invalid' };
    if (path.includes('desktop/v1/login/points/grant')) return { code: 0, data: { points: 3000 } };
    if (path.includes('mobile/v1/login/points/grant')) return { code: 0, data: { points: 3000 } };
    return { code: 0, data: {} };
  } });
  const pool = accountsMod.createAccountPool({ getDshCredentials: () => undefined, upstream, getConfig: () => cfg, logger: null, ...paths() });
  await pool.upsert(makeAccount({ id: 'rt-1', uid: 'rt-1' }));
  const out = await pool.runAutoTasks('rt-1');
  assert.equal(out.ok, true);
  const text = out.steps.join('|');
  assert.match(text, /桌面登录奖励/u);
  assert.match(text, /移动端登录奖励:\+3000/u);
  assert.match(text, /每日签到:need-captcha/u);
});

if (fail.length > 0) {
  console.error(`accounts-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('accounts-mock: 全部通过');
