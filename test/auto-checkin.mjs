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
assert.equal(mpForbidden.message, '已跳过，请重新登录');
assert.equal(mpForbidden.kind, 'forbidden');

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

// 5. 未触发桌面写回时不产生备份文件
assert.equal(fs.existsSync(path.join(tmp, 'mf-backup.json')), false, '未触发桌面写回时不创建备份文件');


// 6. 无头后台打卡引擎：UUIDv5 turn_id 格式正确、临时目录隔离、缺运行时时不碰桌面 auth.json
const { computeActivityTurnId, isBoxAgentAvailable, createHeadlessBatchRunner } = await import('../src/headless-checkin.js');
const tid1 = computeActivityTurnId('01a2bf10-e1e3-73e1-9239-781db7fecd9b', '2026-winter');
assert.equal(tid1, 'f00ae30c-4e3b-55d2-96b8-1113357e328b', '与官方桌面真实活动 turn_id 完全一致（UUIDv5 确定性复现）');
const tid2 = computeActivityTurnId('01a2bf10-e1e3-73e1-9239-781db7fecd9b', 'other-activity');
assert.notEqual(tid1, tid2, '不同活动生成不同 turn_id');

// 用假二进制脚本模拟 box-agent ACP 流程，验证 runHeadlessCommunityForAccount 的预登记 → prompt → complete 顺序
process.env.RACCOON_BOX_AGENT_BIN = path.join(tmp, 'fake-box-agent.cjs');
fs.writeFileSync(process.env.RACCOON_BOX_AGENT_BIN, "#!/usr/bin/env node\nconst fs = require('node:fs');\nconst logFile = process.env.RC_TEST_ORDER_FILE;\nconst writeOrder = (m) => fs.appendFileSync(logFile, m + String.fromCharCode(10));\nlet buf = '';\nprocess.stdin.setEncoding('utf8');\nprocess.stdin.on('data', (chunk) => {\n  buf += chunk;\n  const lines = buf.split('\\n');\n  buf = lines.pop() || '';\n  for (const l of lines) {\n    if (!l.trim()) continue;\n    const m = JSON.parse(l);\n    if (m.method === 'initialize') {\n      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, result: { protocolVersion: 1 } }) + String.fromCharCode(10));\n    } else if (m.method === 'session/new') {\n      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, result: { sessionId: 'sess-fake-1' } }) + String.fromCharCode(10));\n    } else if (m.method === 'session/prompt') {\n      writeOrder('prompt:' + m.params._meta.turnId);\n      setTimeout(() => {\n        process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, result: { stopReason: 'end_turn', _meta: { ok: true, turnId: m.params._meta.turnId } } }) + String.fromCharCode(10));\n      }, 60);\n    }\n  }\n});\n", { mode: 0o755 });

// Mock global fetch for precheck/probe/activity/local_turns to avoid real network in unit tests
const origFetch = globalThis.fetch;
const orderFile = path.join(tmp, 'order.log');
process.env.RC_TEST_ORDER_FILE = orderFile;
let preRegistered = false;
const expectedTurn = computeActivityTurnId('sess-fake-1', '2026-winter');
globalThis.fetch = async (url, opts = {}) => {
  const u = String(url);
  const jsonRes = (data, status = 200) => ({ ok: status < 400, status, json: async () => ({ code: 0, biz_code: 'success', data }), text: async () => JSON.stringify({ code: 0, data }) });
  if (u.includes('chat/completions')) {
    return { status: 200, text: async () => JSON.stringify({ id: 'ok', choices: [] }) };
  }
  if (u.includes('local_turns/complete')) {
    fs.appendFileSync(orderFile, 'complete\n');
    return jsonRes({ checkin: { status: 'first_success', receipt_id: 'R-999' } });
  }
  if (u.includes('local_turns/status')) {
    return jsonRes({ checkin: { status: 'first_success', receipt_id: 'R-999' } });
  }
  if (u.includes('local_turns')) {
    const b = JSON.parse(opts.body || '{}');
    if (b.turn_id === expectedTurn) { preRegistered = true; fs.appendFileSync(orderFile, 'preregister\n'); }
    return jsonRes({ ...b });
  }
  if (u.includes('activity_cases?')) {
    return jsonRes({ cases: [{ example_id: 'ex-1', name: '物流异常处理流程图', prompt: '做一个流程图', available: true }] });
  }
  if (u.includes('consent')) return jsonRes({ accepted: true });
  if (u.includes('checkin/calendar')) {
    const status = preRegistered ? 'checked_auto' : 'today';
    return jsonRes({ activity_status: 'active', cycles: [{ cycle_start: today, cycle_end: today, consecutive_days: preRegistered ? 1 : 0, days: [{ date: today, status }] }] });
  }
  if (u.includes('/activities/2026-winter')) return jsonRes({ activity_code: '2026-winter', title: '21天打卡挑战', stage: 'in_progress' });
  return jsonRes({});
};

try {
  const origAuthRaw = fs.readFileSync(process.env.RACCOON_AUTH_FILE, 'utf8');
  const { runHeadlessCommunityForAccount } = await import('../src/headless-checkin.js');
  const out = await runHeadlessCommunityForAccount({ id: 'hc-test', name: 'Test', accessToken: 'tok-hc', device: {} }, '2026-winter', {
    baseUrl: 'https://xiaohuanxiong.com', logger: null, timeoutMs: 20_000,
  });
  assert.equal(out.ok, true, `无头打卡应成功：${JSON.stringify(out)}`);
  assert.equal(out.receiptId, 'R-999');
  const orderLines = fs.readFileSync(orderFile, 'utf8').trim().split('\n');
  assert.equal(orderLines[0], 'preregister', '必须先预登记再跑 prompt');
  assert.equal(orderLines[1], 'prompt:' + expectedTurn, 'prompt 的 turnId 必须与预登记一致');
  assert.ok(orderLines.includes('complete'), '最后必须调用 complete 结算');
  assert.equal(fs.readFileSync(process.env.RACCOON_AUTH_FILE, 'utf8'), origAuthRaw, '无头打卡绝不修改桌面 auth.json');
} finally {
  globalThis.fetch = origFetch;
  delete process.env.RACCOON_BOX_AGENT_BIN;
  delete process.env.RC_TEST_ORDER_FILE;
}

// 7. startBatch 批量启动器：非阻塞返回 taskId、进度快照可读、完成后 done=true
{
  preRegistered = false;
  mode = 'active-today';
  globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    const jsonRes = (data, status = 200) => ({ ok: status < 400, status, json: async () => ({ code: 0, biz_code: 'success', data }), text: async () => JSON.stringify({ code: 0, data }) });
    if (u.includes('chat/completions')) return { status: 200, text: async () => JSON.stringify({ id: 'ok', choices: [] }) };
    if (u.includes('local_turns/complete') || u.includes('local_turns/status')) return jsonRes({ checkin: { status: 'first_success', receipt_id: 'R-B1' } });
    if (u.includes('local_turns')) { preRegistered = true; return jsonRes(JSON.parse(opts.body || '{}')); }
    if (u.includes('activity_cases?')) return jsonRes({ cases: [{ example_id: 'ex-1', name: '案例', prompt: '做一个流程图', available: true }] });
    if (u.includes('consent')) return jsonRes({ accepted: true });
    if (u.includes('checkin/calendar')) return jsonRes({ activity_status: 'active', cycles: [{ cycle_start: today, cycle_end: today, consecutive_days: preRegistered ? 1 : 0, days: [{ date: today, status: preRegistered ? 'checked_auto' : 'today' }] }] });
    if (u.includes('/activities/2026-winter')) return jsonRes({ activity_code: '2026-winter', title: '21天打卡挑战', stage: 'in_progress' });
    return jsonRes({});
  };
  fs.writeFileSync(orderFile, '');
  const runner = createHeadlessBatchRunner({
    getConfig: () => ({ enabled: true, baseUrl: 'https://xiaohuanxiong.com', accounts: { headlessConcurrency: 2 } }),
    logger: null,
    pool: null,
  });
  const batchRes = runner.startBatch({ accounts: [{ id: 'b-1', name: 'B1', accessToken: 'tok-b1', device: {} }], activityCode: '2026-winter' });
  assert.ok(batchRes.taskId, 'startBatch 应立即返回 taskId');
  const immediate = runner.getSnapshot(batchRes.taskId);
  assert.ok(immediate && (immediate.status === 'running' || immediate.status === 'done'), '快照可立即读取');
  const rawTask = runner.tasks.get(batchRes.taskId);
  await rawTask.promise;
  const finalSnap = runner.getSnapshot(batchRes.taskId);
  assert.equal(finalSnap.status, 'done');
  assert.equal(finalSnap.completedCount, 1);
  assert.equal(finalSnap.items[0].accountId, 'b-1');
  assert.equal(finalSnap.items[0].ok, true, '批量启动的真实子进程流程应执行成功：' + finalSnap.items[0].message);
}

// 8. 跳过与忽略/关闭接口：skipAccount 终止运行项，dismissBatch 彻底移除任务记录
{
  const runner = createHeadlessBatchRunner({
    getConfig: () => ({ enabled: true, baseUrl: 'https://xiaohuanxiong.com', accounts: { headlessConcurrency: 1 } }),
    logger: null,
  });
  // 造一个运行中的任务：预登记后 mock 一个挂起的 local_turns status 让它停在 running
  const origFetch2 = globalThis.fetch;
  let statusCalls = 0;
  globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    const jsonRes = (data) => ({ ok: true, status: 200, json: async () => ({ code: 0, data }), text: async () => JSON.stringify({ code: 0, data }) });
    if (u.includes('chat/completions')) return { status: 200, text: async () => JSON.stringify({ id: 'ok', choices: [] }) };
    if (u.includes('local_turns')) { statusCalls++; await new Promise(r => setTimeout(r, 120)); return jsonRes({ checkin: { status: 'pending' } }); }
    if (u.includes('activity_cases?')) return jsonRes({ cases: [{ example_id: 'ex-1', name: '案例', prompt: '案例内容', available: true }] });
    if (u.includes('consent')) return jsonRes({ accepted: true });
    if (u.includes('checkin/calendar')) return jsonRes({ activity_status: 'active', cycles: [{ cycle_start: today, cycle_end: today, consecutive_days: 0, days: [{ date: today, status: 'today' }] }] });
    if (u.includes('/activities/2026-winter')) return jsonRes({ activity_code: '2026-winter', title: '21天打卡挑战', stage: 'in_progress' });
    return jsonRes({});
  };
  try {
    const br = runner.startBatch({ accounts: [{ id: 'sk-1', name: 'SkipMe', accessToken: 'tok-sk', device: {} }, { id: 'sk-2', name: 'SkipMe2', accessToken: 'tok-sk2', device: {} }], timeoutMs: 3000 });
    await new Promise(r => setTimeout(r, 120));
    const skipOut = runner.skipAccount(br.taskId, 'sk-2'); // sk-2 还在排队
    assert.equal(skipOut.ok, true, '运行中跳过接口返回 ok:true（不是 400）');
    const cancelOut = runner.cancelBatch(br.taskId);
    assert.equal(cancelOut.ok, true);
    await runner.tasks.get(br.taskId).promise;
    const afterCancel = runner.getSnapshot(br.taskId);
    assert.equal(afterCancel.status, 'done');
    assert.equal(afterCancel.failCount, 0, '取消/跳过不应计入 failCount（不再出现“未成功 1”与“跳过”标签矛盾）');
    assert.equal(afterCancel.skippedCount, afterCancel.completedCount, '全部被跳过的项均归入 skippedCount');

    // dismiss 单条失败/跳过项
    const dmOne = runner.dismissBatch(br.taskId, 'sk-2');
    assert.equal(dmOne.ok, true);
    // 关闭整张卡片
    const dmAll = runner.dismissBatch(br.taskId);
    assert.equal(dmAll.ok, true);
    assert.equal(runner.getSnapshot(br.taskId), null, '关闭后后端不再保留任务记录（刷新页面不会重新冒出来）');
    assert.equal(runner.getSnapshot(''), null, '无进行中任务时默认快照也不返回已关闭的旧任务');
  } finally {
    globalThis.fetch = origFetch2;
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log('auto-checkin tests passed');

// ── 防宿主崩溃回归测试 ──
// 1) 源码中引用的函数必须存在：直接对空 accessToken 调 runDailyClaimForAccount（应走 claimable=false 或 fetch 失败被捕获，绝不应抛 ReferenceError）
const { runBatchForAccounts } = await import('../src/auto-checkin.js');
const rSingle = await runDailyClaimForAccount({ id: 'u1', accessToken: 'invalid-token-for-test' }, { logger: null, getConfig: () => ({ baseUrl: 'https://xiaohuanxiong.com', accounts: {} }) });
assert.equal(typeof rSingle, 'object', 'runDailyClaimForAccount 不应抛未定义函数 ReferenceError');
assert.notEqual(rSingle.status, undefined);

// 2) 用假时钟触发 start() 的所有定时器回调，并注入内部抛错，验证无 unhandledRejection
let unhandled = [];
const onUnhandled = (e) => { unhandled.push(e); };
process.on('unhandledRejection', onUnhandled);

const timers = [];
const origSetInterval = globalThis.setInterval;
const origSetTimeout = globalThis.setTimeout;
globalThis.setInterval = (fn, ms) => { timers.push({ type: 'interval', fn, ms }); return { unref() {}, id: timers.length }; };
globalThis.setTimeout = (fn, ms) => { timers.push({ type: 'timeout', fn, ms }); return { unref() {}, id: timers.length }; };

const acCrash = createAutoCheckin({
  getConfig: () => ({ enabled: true, baseUrl: 'http://127.0.0.1:1', accounts: { autoDailyCheckin: true, autoWinterCheckin: true } }),
  logger: null,
  pool: {
    load: async () => { throw new Error('injected pool load crash'); },
    list: () => { throw new Error('injected list crash'); },
  },
});
const stopTimers = acCrash.start();
for (const t of timers) {
  try { t.fn(); } catch (e) { throw new Error('定时器同步抛错逃逸到宿主: ' + e.message); }
}
// 同时强制走批量入口（内部 use runDailyOnCurrentDesktopInner 的代码路径），确认已定义的函数名能被执行到而不抛 ReferenceError
const batchOut = await runBatchForAccounts([{ id: 'b1', accessToken: 'tok' }], {
  getConfig: () => ({ baseUrl: 'http://127.0.0.1:1', accounts: { autoDesktopSwitchCheckin: false } }),
  logger: null,
  runCommunity: false,
  runDaily: true,
});
assert.ok(Array.isArray(batchOut.results));

await new Promise((r) => origSetTimeout(r, 200));
stopTimers();
process.off('unhandledRejection', onUnhandled);
globalThis.setInterval = origSetInterval;
globalThis.setTimeout = origSetTimeout;
assert.deepEqual(unhandled, [], '定时器触发后不得产生任何 unhandledRejection');

console.log('anti-crash tests passed');

// 直接验证 runDailyNow / runCommunityNow 能正常 resolve（防 IIFE 链式书写错误回归）
const acDirect = createAutoCheckin({ getConfig: () => ({ enabled: true, baseUrl: 'http://127.0.0.1:1', accounts: {} }), logger: null, pool: { list: () => [] } });
const drDirect = await acDirect.runDailyNow({ force: false });
assert.ok(drDirect && typeof drDirect.ok === 'boolean');
const crDirect = await acDirect.runCommunityNow({ force: false });
assert.ok(crDirect && typeof crDirect.ok === 'boolean');
console.log('direct runDailyNow/runCommunityNow tests passed');
