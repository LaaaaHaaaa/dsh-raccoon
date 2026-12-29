import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'raccoon-auto-checkin-'));
process.env.RACCOON_AUTH_FILE = path.join(tmp, 'auth.json');
fs.writeFileSync(process.env.RACCOON_AUTH_FILE, JSON.stringify({ access_token: 'tok-desktop' }));

const { probeActivity, readDesktopCredential, createAutoCheckin, todayShanghai, sliderTrajectory, runDailyClaimForAccount } = await import('../src/auto-checkin.js');

const traj = sliderTrajectory(280, () => 0.5);
assert.ok(traj.length >= 20, '轨迹点数充足');
assert.equal(traj.at(-1).p, 1, '轨迹最终到达 100%');
assert.ok(traj.some((p) => p.hold), '轨迹含末端静止帧');

assert.equal(readDesktopCredential()?.accessToken, 'tok-desktop');
const today = todayShanghai();

let mode = 'active-today';
globalThis.fetch = async (url) => {
  const u = String(url);
  const ok = (data) => ({ ok: true, status: 200, text: async () => JSON.stringify({ code: 0, biz_code: 'success', data }), json: async () => ({ code: 0, biz_code: 'success', data }) });
  if (u.includes('/activities/2026-winter/checkin/calendar')) {
    if (mode === 'ended') return ok({ activity_status: 'ended', cycles: [] });
    const status = mode === 'done' ? 'checked_auto' : mode === 'future' ? 'future' : 'today';
    return ok({
      activity_status: mode === 'future' ? 'not_started' : 'active',
      cycles: [{ cycle_start: today, cycle_end: today, consecutive_days: 1, makeup_used: 0, makeup_limit: 2, days: [{ date: today, status }] }],
    });
  }
  if (u.includes('/activities/2026-winter')) {
    return ok({ activity_code: '2026-winter', title: '21天打卡挑战', stage: mode === 'ended' ? 'ended' : 'in_progress', end_time: mode === 'ended' ? '2026-01-01T23:59:59+08:00' : '2027-02-28T23:59:59+08:00' });
  }
  if (u.includes('setting_info')) return ok({ daily_point_claim: { status: 'claimed', points: 300 } });
  if (u.includes('points/grant')) return ok({});
  return ok({});
};

let p = await probeActivity('tok-desktop', 'https://xiaohuanxiong.com', '2026-winter');
assert.equal(p.eligible, true);
assert.equal(p.done, false);

mode = 'done';
p = await probeActivity('tok-desktop', 'https://xiaohuanxiong.com', '2026-winter');
assert.equal(p.done, true);
assert.equal(p.eligible, false, '今天已打过卡时无需再执行');

mode = 'ended';
p = await probeActivity('tok-desktop', 'https://xiaohuanxiong.com', '2026-winter');
assert.equal(p.eligible, false, '活动结束必须判定为不可执行');
assert.equal(p.done, false);

mode = 'future';
p = await probeActivity('tok-desktop', 'https://xiaohuanxiong.com', '2026-winter');
assert.equal(p.eligible, false, '未开始活动必须判定为不可执行');

// 集成验证：活动已结束时，runOnce 直接跳过且不启动客户端
mode = 'ended';
const ac = createAutoCheckin({ getConfig: () => ({ enabled: true, baseUrl: 'https://xiaohuanxiong.com', accounts: { autoWinterCheckin: true, checkinActivityCodes: [] } }), logger: null });
// 指定不存在的 accountId 时不应触发任何本地客户端任务
const out = await ac.runOnce({ accountIds: ['missing-account'] });
assert.equal(out.results.length, 0, '未命中目标账号时不得触发本地客户端任务');
assert.ok(ac.status().enabled === true && Array.isArray(ac.status().monitoredActivities));

// 验证 runCommunityCheckinForAccount 对「活动已结束/已打卡/今日状态非 today」账号不启动桌面切换
const { runCommunityCheckinForAccount } = await import('../src/auto-checkin.js');
const rDone = await runCommunityCheckinForAccount({ id: 'a1', uid: 'a1', accessToken: 'tok-1', device: {} }, '2026-winter', {
  baseUrl: 'https://xiaohuanxiong.com', getConfig: () => ({ enabled: true, baseUrl: 'https://xiaohuanxiong.com', accounts: { autoDesktopSwitchCheckin: true } }), logger: null,
});
// mode === 'ended' 时 activityStatus 非 active，直接 skipped 而不触碰桌面客户端
assert.equal(rDone.skipped, true);

// 积分每日签到：今日已领时不启动桌面客户端，直接返回已领取
const rClaimed = await runDailyClaimForAccount({ id: 'a1', uid: 'a1', accessToken: 'tok-1', orgCode: '' }, {
  getConfig: () => ({ baseUrl: 'https://xiaohuanxiong.com', accounts: { autoDesktopSwitchCheckin: true } }),
});
assert.equal(rClaimed.status, 'claimed');
assert.equal(rClaimed.ok, true);

// 1. 默认社区自动打卡是关闭的，积分自动签到默认开启，两套定时器互不影响
const defaultCfg = (await import('../src/config.js')).readRaccoonConfig({});
assert.equal(defaultCfg.accounts.autoWinterCheckin, false, '社区自动打卡默认关闭，不默认定时弹窗');
assert.equal(defaultCfg.accounts.autoDailyCheckin, true, '积分自动签到默认开启');
assert.equal(defaultCfg.accounts.autoDailyCheckinIntervalMinutes, 180, '积分签到与保活 30 分钟间隔相互独立');

// 2. 积分自动签到关闭时，即使社区打卡开启，runOnce 手动社区打卡也不去碰积分
const fakePool = {
  load: async () => {},
  list: () => [{ id: 'u1', uid: 'u1', name: 'Test', accessToken: 'tok-1', disabled: false }],
};
const sched = createAutoCheckin({
  getConfig: () => ({ enabled: true, baseUrl: 'https://xiaohuanxiong.com', accounts: { autoWinterCheckin: false, autoDailyCheckin: true, autoCheckinIntervalMinutes: 360 } }),
  logger: null,
  pool: fakePool,
});
const st = sched.status();
assert.equal(st.communityEnabled, false);
assert.equal(st.dailyEnabled, true);
const commSkipped = await sched.runCommunityNow({ force: false });
assert.equal(commSkipped.skipped, true, '未开启社区自动打卡时定时轮直接跳过，不弹窗');

// 3. 切号前模型权限预检：403 code=200114 识别为 forbidden，不切桌面、不误判为登录失效
const { probeModelPermission } = await import('../src/auto-checkin.js');
const mpForbidden = await probeModelPermission(
  { id: 's1', name: 'Sophia', accessToken: 'tok-sophia', device: { os: 'linux', arch: 'x64' } },
  'https://xiaohuanxiong.com',
  {
    fetchImpl: async () => ({
      status: 403,
      text: async () => JSON.stringify({ error: { code: 200114, message: '当前请求无权访问模型服务' } }),
    }),
  },
);
assert.equal(mpForbidden.ok, false);
assert.equal(mpForbidden.kind, 'forbidden');
assert.match(mpForbidden.message, /200114/);

const mpOk = await probeModelPermission(
  { id: 'j1', name: 'Jayden', accessToken: 'tok-jayden', device: { os: 'linux', arch: 'x64' } },
  'https://xiaohuanxiong.com',
  { fetchImpl: async () => ({ status: 200, text: async () => JSON.stringify({ id: 'ok', choices: [] }) }) },
);
assert.equal(mpOk.ok, true);

const defaultCfgWithKa = (await import('../src/config.js')).readRaccoonConfig({ accounts: { autoKeepAlive: true } });
// 4. 账号视图暴露 modelForbidden 标记，且保活只过 user_info 不会把模型 403 抹成假健康
const accMod = await import('../src/accounts.js');
const acctPool = accMod.createAccountPool({
  getDshCredentials: () => undefined,
  upstream: { json: async () => ({ code: 0, data: { id: 'm1', name: 'MF', phone: '13216696805', trusted_device: {} } }) },
  getConfig: () => defaultCfgWithKa,
  logger: null,
  statePath: path.join(tmp, 'mf-state.json'),
  filePath: path.join(tmp, 'mf-acc.json'),
  desktopBackupPath: path.join(tmp, 'mf-backup.json'),
});
await acctPool.upsert({ id: 'm1', uid: 'm1', name: 'MF', accessToken: 'tok-mf', expiresAt: Math.floor(Date.now()/1000) + 86400 });
await acctPool.update('m1', { lastError: '模型调用被拒（200114），需重新登录后打卡', lastProbe: { outcome: 'model-forbidden', message: '模型调用被拒（200114）', atMs: Date.now() } });
assert.equal(accMod.modelForbiddenMessageOf(acctPool.get('m1')).length > 0, true);
assert.equal(acctPool.views().find(a => a.id === 'm1').modelForbidden, true);
assert.equal(accMod.modelForbiddenMessageOf({ lastProbe: { outcome: 'model-forbidden', atMs: Date.now() - 31 * 60_000 } }), '', '超过 TTL 的旧 200114 记录自动过期');

// 5. 手机号参数加密：密文非明文且每次 IV 随机不同（长度 base64 字节数匹配 16 IV + 原文长度）
const { encryptAuthField } = await import('../src/upstream.js');
const enc1 = encryptAuthField('13216696805');
const enc2 = encryptAuthField('13216696805');
assert.notEqual(enc1, '13216696805');
assert.notEqual(enc1, enc2, '随机 IV 使每次密文不同');
assert.equal(Buffer.from(enc1, 'base64').length, 16 + Buffer.byteLength('13216696805'), 'IV(16B) + 密文长度');
assert.equal(fs.existsSync(path.join(tmp, 'mf-backup.json')), false, '未触发桌面写回时不创建备份文件');


fs.rmSync(tmp, { recursive: true, force: true });
console.log('auto-checkin tests passed');
