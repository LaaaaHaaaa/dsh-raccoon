/**
 * 无头后台社区打卡执行器（不打开桌面客户端窗口、不切换桌面登录态、不写桌面 auth.json）。
 *
 * 原理（2026-12-29 单号实测返回 first_success + receipt_id 并变 checked_auto）：
 *  1. 为当前账号在系统临时目录创建隔离的 `HOME` / `~/.box-agent/config`，写入该账号自己的 token；
 *  2. 拉起官方客户端自带的 `box-agent-acp` 子进程（stdio ACP 模式）；
 *  3. 算官方确定性 turn_id = uuidv5(JSON.stringify(['desktop-activity-first-turn', sessionId, activityCode]), NAMESPACE_URL)；
 *  4. 【关键顺序】先 POST /api/web/office/v3/activity_cases/local_turns 预登记该 turn，再发 ACP `session/prompt` 跑官方案例首轮；
 *  5. 首轮结束后轮询 `local_turns/complete` + `local_turns/status`，直到拿到 `first_success` / `already_done` / `ineligible`；
 *  6. 杀掉子进程进程组并删除临时目录（绝不触碰正在运行的桌面客户端或它的会话库）。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { ENDPOINTS, isIamToken } from './upstream.js';
import { communityOriginOf, todayShanghai, probeActivity, probeModelPermission } from './checkin-utils.js';

export const DEFAULT_BOX_AGENT_BIN = '/Applications/商汤小浣熊.app/Contents/Resources/box-agent-runtime/bin/box-agent-acp';

function uuidv5(name, nsHex = '6ba7b8119dad11d180b400c04fd430c8') {
  const ns = Buffer.from(nsHex, 'hex');
  const hash = crypto.createHash('sha1').update(Buffer.concat([ns, Buffer.from(name, 'utf8')])).digest();
  const b = Buffer.from(hash.subarray(0, 16));
  b[6] = (b[6] & 0x0f) | 0x50;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = b.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

export function computeActivityTurnId(sessionId, activityCode = '2026-winter') {
  return uuidv5(JSON.stringify(['desktop-activity-first-turn', sessionId, activityCode]));
}

export function boxAgentBinaryPath() {
  const explicit = process.env.RACCOON_BOX_AGENT_BIN?.trim();
  if (explicit) return explicit;
  return DEFAULT_BOX_AGENT_BIN;
}

export function isBoxAgentAvailable() {
  const bin = boxAgentBinaryPath();
  try { return fs.existsSync(bin) && fs.statSync(bin).isFile(); } catch { return false; }
}

/** 复制官方 model-profiles.json 并把其中的 authFile/apiKey 替换为当前账号自己的，避免子进程去读桌面账号的 token。 */
function writeIsolatedModelProfiles(targetDir, authFilePath, token) {
  const candidates = [
    path.join(os.homedir(), 'Library/Application Support/office-raccoon/agent/config/model-profiles.json'),
  ];
  for (const p of candidates) {
    try {
      if (!fs.existsSync(p)) continue;
      const mp = JSON.parse(fs.readFileSync(p, 'utf8'));
      for (const pr of Object.values(mp.profiles || {})) {
        pr.authFile = authFilePath;
        pr.apiKey = token;
      }
      fs.writeFileSync(path.join(targetDir, 'model-profiles.json'), JSON.stringify(mp), { mode: 0o600 });
      return true;
    } catch {}
  }
  return false;
}

function buildIsolatedConfig(token, device) {
  const osType = device?.os || 'macos';
  const arch = device?.arch || 'arm64';
  const plat = osType === 'macos' ? `desktop-${osType}-${arch}` : `desktop-${osType}`;
  return [
    'desktop_memory_legacy_explicit: false',
    'desktop_memory_legacy_enabled: false',
    'enable_memory: false',
    'auto_skip_plan_approval: true',
    'client_language: "zh"',
    `api_key: "${token}"`,
    'api_base: "https://xiaohuanxiong.com/api/web/llm/v2"',
    'model: "raccoon-090dd3"',
    'provider: "openai"',
    'context_window: 512000',
    'max_output_tokens: 100000',
    'officev3:',
    '  llm:',
    '    type: "remote_server"',
    '    user_configured: false',
    '    use_default_remote_preset: true',
    '    remote_provider: "openai"',
    '    remote_base_url: "https://xiaohuanxiong.com/api/web/llm/v2"',
    '    remote_api_key: ""',
    '    remote_model_id: "raccoon-090dd3"',
    `    context_window: 512000`,
    '    max_output_tokens: 100000',
    '  permissions:',
    '    filesystem:',
    '      scope: "session_workspace"',
    '',
  ].join('\n');
}

/** 轻量 ACP stdio 客户端。 */
function createAcpClient(child, { onUpdate, timeoutMs = 30_000, getStderrTail } = {}) {
  let nextId = 1;
  const pending = new Map();
  let buf = '';
  let exited = false;

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    buf += chunk;
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      const t = line.trim();
      if (!t) continue;
      try {
        const msg = JSON.parse(t);
        if (msg.id !== undefined && pending.has(msg.id)) {
          const { resolve, timer } = pending.get(msg.id);
          clearTimeout(timer);
          pending.delete(msg.id);
          resolve(msg);
        } else if (msg.method === 'session/update' && typeof onUpdate === 'function') {
          try { onUpdate(msg.params); } catch {}
        }
      } catch {}
    }
  });

  const rejectAll = (reason) => {
    if (exited) return;
    exited = true;
    for (const { reject, timer } of pending.values()) {
      clearTimeout(timer);
      reject(new Error(reason));
    }
    pending.clear();
  };
  child.on('exit', (code, signal) => {
    const rawErr = typeof getStderrTail === 'function' ? String(getStderrTail() || '').trim() : ''; const tail = rawErr.length > 320 ? `${rawErr.slice(0, 150)} ... ${rawErr.slice(-150)}` : rawErr;
    rejectAll(`box-agent 进程提前退出（code=${code}, signal=${signal || '无'}）${tail ? '：' + tail : ''}`);
  });
  child.on('error', (err) => rejectAll(`box-agent 启动失败：${err?.message || err}`));

  return {
    rpc(method, params, ms = timeoutMs) {
      if (exited) return Promise.reject(new Error('box-agent 已退出'));
      return new Promise((resolve, reject) => {
        const id = nextId++;
        const timer = setTimeout(() => {
          if (pending.has(id)) {
            pending.delete(id);
            reject(new Error(`box-agent 请求超时：${method}`));
          }
        }, ms);
        pending.set(id, { resolve, reject, timer });
        try {
          child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
        } catch (e) {
          clearTimeout(timer);
          pending.delete(id);
          reject(e);
        }
      });
    },
    close() {
      for (const { timer } of pending.values()) clearTimeout(timer);
      pending.clear();
    },
  };
}

async function postLocalTurn(origin, token, pathSuffix, body, timeoutMs = 20_000) {
  const url = `${origin}/api/web/office/v3/activity_cases/local_turns${pathSuffix}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Client-Name': '@raccoon/office-desktop',
      'X-Client-Platform': 'desktop-macos-arm64',
      'X-Client-Version': 'v1.3.7',
      'X-Client-Page': 'local-agent',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || (j?.code !== undefined && Number(j.code) !== 0)) {
    throw new Error(`local_turns${pathSuffix} 失败（HTTP ${r.status}）：${j?.message || ''}`);
  }
  return j?.data || {};
}

function isCheckedStatus(st) {
  return st === 'first_success' || st === 'already_done';
}

/**
 * 对单个账号在后台无头跑冬日打卡（不碰桌面 App）。
 */
export async function runHeadlessCommunityForAccount(account, activityCode = '2026-winter', {
  baseUrl = 'https://xiaohuanxiong.com',
  logger,
  timeoutMs = 180_000,
  precheckModel = true,
  onStage,
} = {}) {
  const code = String(activityCode || '2026-winter');
  const report = (stage, message, extra = {}) => {
    try { onStage?.({ stage, message, at: Date.now(), ...extra }); } catch {}
  };

  report('precheck', '正在检查今日打卡状态与活动案例…');
  const info = await probeActivity(account.accessToken, baseUrl, code, account.device?.deviceId || '').catch((e) => ({
    activityCode: code, title: code, activityStatus: 'error', status: 'error', done: false, eligible: false, consecutiveDays: 0, message: String(e?.message || e),
  }));
  if (info.done) {
    return { ok: true, already: true, engine: 'headless', activityCode: code, status: info.status, consecutiveDays: info.consecutiveDays, message: `今天已打卡（连续 ${info.consecutiveDays} 天）` };
  }
  if (!info.eligible) {
    const reason = info.activityStatus !== 'active' ? '活动未在进行中' : `今日状态为 ${info.status}`;
    return { ok: false, skipped: true, engine: 'headless', activityCode: code, status: info.status, message: `无需打卡：${reason}` };
  }

  if (!isBoxAgentAvailable()) {
    return { ok: false, engine: 'headless', message: `未找到官方 box-agent 运行时（${boxAgentBinaryPath()}），请先安装官方商汤小浣熊客户端` };
  }

  // 模型权限预检（max_tokens=1，不重登时避免无意义跑整个 Agent）
  if (precheckModel) {
    const mp = await probeModelPermission(account, baseUrl, { logger });
    if (!mp.ok && (mp.kind === 'forbidden' || mp.kind === 'auth' || mp.kind === 'quota')) {
      return { ok: false, skipped: mp.kind === 'forbidden', precheckFailed: true, reason: mp.kind, engine: 'headless', message: mp.message };
    }
  }

  const origin = baseUrl.replace(/\/+$/, '');
  const communityOrigin = communityOriginOf(origin);
  const today = todayShanghai();

  const casesRes = await fetch(`${origin}${ENDPOINTS.activityCases}?activity_code=${encodeURIComponent(code)}&date=${today}`, {
    headers: { Authorization: `Bearer ${account.accessToken}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(20_000),
  }).then((r) => r.json()).catch(() => null);
  const cases = casesRes?.data?.cases || [];
  const task = cases.find((c) => c.available && String(c.prompt || '').trim()) || cases.find((c) => String(c.prompt || '').trim());
  if (!task?.prompt) {
    return { ok: false, engine: 'headless', message: '今日无可用活动案例' };
  }

  report('launching', '正在启动后台隔离会话引擎…');
  const fakeHome = fs.mkdtempSync(path.join(os.tmpdir(), `rc-hc-${account.id}-`));
  const cfgDir = path.join(fakeHome, '.box-agent', 'config');
  const wsDir = path.join(fakeHome, 'workspace');
  const authFilePath = path.join(cfgDir, 'auth.json');
  fs.mkdirSync(cfgDir, { recursive: true });
  fs.mkdirSync(wsDir, { recursive: true });

  let child = null;
  let client = null;
  try {
    fs.writeFileSync(authFilePath, JSON.stringify({ access_token: account.accessToken, office_identity: account.orgCode || 'personal' }), { mode: 0o600 });
    const tokenForCfg = isIamToken(account.accessToken) ? account.accessToken : account.accessToken;
    fs.writeFileSync(path.join(cfgDir, 'config.yaml'), buildIsolatedConfig(tokenForCfg, account.device), { mode: 0o600 });
    // 空 MCP 配置：打卡首轮不需要联网搜索/外部工具，避免启动时连 4 个 MCP 服务拖慢几十秒
    fs.writeFileSync(path.join(cfgDir, 'mcp.json'), JSON.stringify({ mcpServers: {} }), { mode: 0o600 });
    fs.writeFileSync(path.join(cfgDir, 'mcp.system.json'), JSON.stringify({ mcpServers: {} }), { mode: 0o600 });
    writeIsolatedModelProfiles(cfgDir, authFilePath, tokenForCfg);

    const bin = boxAgentBinaryPath();
    const env = {
      ...process.env,
      HOME: fakeHome,
      BOX_AGENT_CONFIG_DIR: cfgDir,
      BOX_AGENT_MCP_CONFIG_PATH: path.join(cfgDir, 'mcp.json'),
      BOX_AGENT_SYSTEM_MCP_CONFIG_PATH: path.join(cfgDir, 'mcp.system.json'),
      PYTHONUNBUFFERED: '1',
      BOX_AGENT_LOG_LEVEL: 'warn',
    };
    delete env.PYTHONHOME;
    delete env.PYTHONPATH;
    delete env.PYTHONEXECUTABLE;
    delete env.VIRTUAL_ENV;

    child = spawn(bin, [], {
      cwd: wsDir,
      env,
      stdio: ['pipe', 'pipe', 'pipe'],
      detached: true,
    });
    // stderr 读取摘要但不让它涨爆内存
    let stderrTail = '';
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (c) => { stderrTail = (stderrTail + c).slice(-4000); });

    client = createAcpClient(child, { getStderrTail: () => stderrTail });

    // 领协议（幂等）
    await fetch(`${communityOrigin}${ENDPOINTS.activityConsentPath(code)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${account.accessToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ accepted: true }),
      signal: AbortSignal.timeout(10_000),
    }).catch(() => {});

    await client.rpc('initialize', {
      protocolVersion: 1,
      clientCapabilities: { fs: { readTextFile: false, writeTextFile: false }, terminal: false },
      clientInfo: { name: '@raccoon/office-desktop', version: '1.3.7' },
      _meta: {
        host_client_info: {
          name: '@raccoon/office-desktop',
          platform: `desktop-${account.device?.os || 'macos'}-${account.device?.arch || 'arm64'}`,
          version: 'v1.3.7',
          os_version: String(account.device?.osVersion || '14.5.0'),
          channel: 'official',
          device_id: String(account.device?.deviceId || ''),
        },
      },
    }, 30_000);

    const sNew = await client.rpc('session/new', { cwd: wsDir, mcpServers: [], _meta: {} }, 30_000);
    const sessionId = sNew?.result?.sessionId;
    if (!sessionId) throw new Error(`session/new 未返回 sessionId：${JSON.stringify(sNew?.error || {})}`);

    const turnId = computeActivityTurnId(sessionId, code);
    const turnBody = { activity_code: code, session_id: sessionId, turn_id: turnId };

    // 【关键顺序】先预登记 turn，再开始模型推理
    report('registering', '正在预登记活动首轮任务…');
    await postLocalTurn(origin, account.accessToken, '', turnBody);

    report('running', `后台正在执行「${task.name || '今日打卡案例'}」…`, { sessionId, turnId });
    let promptResult = null;
    let settledEarly = null;
    // 并行：session/prompt 与状态轮询
    const promptPromise = client.rpc('session/prompt', {
      sessionId,
      prompt: [{ type: 'text', text: String(task.prompt).trim() }],
      _meta: {
        taskId: sessionId,
        turnId,
        title: String(task.name || task.prompt || '').replace(/\s+/g, '').slice(0, 14) || 'Box-Agent',
        forcePlanStart: false,
      },
    }, timeoutMs).then((r) => ({ ok: true, r }), (e) => ({ ok: false, err: e }));

    const startPoll = Date.now();
    while (Date.now() - startPoll < timeoutMs + 20_000) {
      const doneOrTimeout = await Promise.race([
        promptPromise.then((r) => ({ finished: true, result: r })),
        new Promise((res) => setTimeout(() => res({ finished: false }), 2500)),
      ]);
      if (doneOrTimeout.finished) {
        promptResult = doneOrTimeout.result;
        break;
      }
      // 运行途中也轮询一次（若中途已判定 first_success 即可提前结算）
      try {
        const st = await postLocalTurn(origin, account.accessToken, '/status', turnBody, 10_000);
        if (isCheckedStatus(st?.checkin?.status)) {
          settledEarly = st.checkin;
          report('settling', '已确认打卡回执，正在收尾…', { receiptId: settledEarly.receipt_id });
          break;
        }
      } catch {}
    }

    // 若提前拿到成功回执，取消剩余模型生成，直接收尾
    if (settledEarly) {
      try { client.rpc('session/cancel', { sessionId }); } catch {}
      report('done', `打卡成功（回执 ${settledEarly.receipt_id || ''}）`, { receiptId: settledEarly.receipt_id });
      const after = await probeActivity(account.accessToken, baseUrl, code, account.device?.deviceId || '').catch(() => null);
      return {
        ok: true,
        already: settledEarly.status === 'already_done',
        engine: 'headless',
        receiptId: settledEarly.receipt_id,
        activityCode: code,
        title: task.name,
        status: after?.status || 'checked_auto',
        consecutiveDays: after?.consecutiveDays ?? info.consecutiveDays,
        message: settledEarly.status === 'already_done' ? '今天已打卡' : `社区打卡成功（回执号 ${settledEarly.receipt_id || '-'}）`,
      };
    }

    if (!promptResult || !promptResult.ok) {
      const errMsg = promptResult?.err?.message || '会话执行超时或中断';
      report('failed', `后台会话未完成：${errMsg}`);
      return { ok: false, engine: 'headless', message: `后台会话未完成：${errMsg}（可稍后重试）` };
    }

    report('settling', '首轮已跑完，正在结算打卡资格…');
    const deadline = Date.now() + 25_000;
    let lastCheckin = null;
    while (Date.now() < deadline) {
      try {
        await postLocalTurn(origin, account.accessToken, '/complete', turnBody);
        const st = await postLocalTurn(origin, account.accessToken, '/status', turnBody);
        lastCheckin = st?.checkin || null;
        if (lastCheckin && lastCheckin.status !== 'pending') break;
      } catch (e) {
        logger?.warn?.(`dsh-raccoon: 打卡结算轮询异常（${account.name}）：${e?.message || e}`);
      }
      await new Promise((r) => setTimeout(r, 3000));
    }

    const finalStatus = lastCheckin?.status || 'ineligible';
    const after = await probeActivity(account.accessToken, baseUrl, code, account.device?.deviceId || '').catch(() => null);
    if (isCheckedStatus(finalStatus) || after?.done) {
      report('done', `打卡成功（${after?.status === 'checked_makeup' ? '已补卡' : '已打卡'}）`);
      return {
        ok: true,
        already: finalStatus === 'already_done',
        engine: 'headless',
        receiptId: lastCheckin?.receipt_id,
        activityCode: code,
        title: task.name,
        status: after?.status || 'checked_auto',
        consecutiveDays: after?.consecutiveDays ?? info.consecutiveDays,
        message: finalStatus === 'already_done' ? '今天已打卡' : `社区打卡成功（回执号 ${lastCheckin?.receipt_id || '-'}）`,
      };
    }

    const errHint = promptResult?.r?.error?.message || promptResult?.r?._meta?.error || '';
    const finalMsg = finalStatus === 'ineligible'
      ? `后台首轮已完成，但服务端判定不计入打卡（ineligible）${errHint ? `：${String(errHint).slice(0, 100)}` : ''}`
      : `打卡未完成（当前状态 ${finalStatus}）`;
    report('failed', finalMsg);
    return { ok: false, engine: 'headless', activityCode: code, status: after?.status || info.status, consecutiveDays: info.consecutiveDays, message: finalMsg };
  } catch (error) {
    const msg = String(error?.message || error);
    logger?.warn?.(`dsh-raccoon: 无头打卡异常（${account.name || account.id}）：${msg}`);
    report('failed', `后台打卡异常：${msg.slice(0, 160)}`);
    return { ok: false, engine: 'headless', message: `后台打卡异常：${msg.slice(0, 180)}` };
  } finally {
    try { client?.close(); } catch {}
    if (child && child.exitCode === null && !child.killed) {
      try { process.kill(-child.pid, 'SIGKILL'); } catch { try { child.kill('SIGKILL'); } catch {} }
      try { execFileSync('pkill', ['-9', '-P', String(child.pid)], { stdio: 'ignore' }); } catch {}
    }
    try { fs.rmSync(fakeHome, { recursive: true, force: true }); } catch {}
  }
}

/**
 * 批量后台并发执行器：维护全局进度表供面板轮询，支持多账号有限并发（默认并发 2）。
 */
export function createHeadlessBatchRunner({ getConfig, logger, pool } = {}) {
  // taskKey -> { taskId, status: 'running'|'done', startedAt, finishedAt, items: { [accountId]: { label, stage, message, result, done, startedAt, finishedAt } } }
  const tasks = new Map();
  const accountTaskMap = new Map(); // accountId -> { taskId, promise }

  function getSnapshot(taskId = '') {
    if (taskId) {
      const t = tasks.get(taskId);
      return t ? { ...t, items: Object.values(t.items) } : null;
    }
    // 返回最近一个任务 + 所有仍标记为进行中的任务
    const all = [...tasks.values()].sort((a, b) => b.startedAt - a.startedAt);
    const active = all.filter((t) => t.status === 'running');
    return active[0] || all[0] || null;
  }

  function toPublicTask(t) {
    if (!t) return null;
    return {
      taskId: t.taskId,
      status: t.status,
      startedAt: t.startedAt,
      finishedAt: t.finishedAt,
      total: Object.keys(t.items).length,
      completedCount: Object.values(t.items).filter((x) => x.done).length,
      items: Object.values(t.items).map((it) => ({
        accountId: it.accountId,
        label: it.label,
        phone: it.phone,
        stage: it.stage,
        message: it.message,
        done: it.done,
        ok: it.ok,
        startedAt: it.startedAt,
        finishedAt: it.finishedAt,
        durationMs: (it.finishedAt || Date.now()) - it.startedAt,
      })),
    };
  }

  async function executeOne(account, activityCode, taskItem, timeoutMs) {
    const t0 = Date.now();
    taskItem.done = false;
    taskItem.ok = undefined;
    taskItem.startedAt = taskItem.startedAt || t0;
    const out = await runHeadlessCommunityForAccount(account, activityCode, {
      baseUrl: getConfig().baseUrl || 'https://xiaohuanxiong.com',
      logger,
      timeoutMs,
      onStage: ({ stage, message }) => {
        taskItem.stage = stage;
        taskItem.message = message;
      },
    }).catch((e) => ({ ok: false, message: String(e?.message || e) }));
    taskItem.finishedAt = Date.now();
    taskItem.durationMs = taskItem.finishedAt - taskItem.startedAt;
    taskItem.done = true;
    taskItem.ok = out.ok === true;
    taskItem.stage = out.ok ? 'done' : (out.skipped || out.precheckFailed ? 'skipped' : 'failed');
    taskItem.message = out.message || (out.ok ? '打卡成功' : '打卡未完成');
    taskItem.result = out;
    return out;
  }

  /** 启动一批（异步后台跑），立即返回 taskId；已经在跑的账号自动复用当前任务不重复启动。 */
  function startBatch({ accounts = [], activityCode = '2026-winter', includeDaily = false, concurrency = 2, timeoutMs = 180_000 } = {}) {
    const taskId = `hc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const items = {};
    const fresh = [];
    const attached = [];
    for (const a of accounts) {
      const label = a.remark || a.phone || a.name || a.id;
      const runningInfo = accountTaskMap.get(a.id);
      if (runningInfo && runningInfo.running) {
        items[a.id] = {
          accountId: a.id, label, phone: a.phone || '',
          stage: 'running', message: '该账号已在后台打卡队列中，复用当前任务进度…',
          done: false, startedAt: runningInfo.startedAt,
        };
        attached.push({ accountId: a.id, info: runningInfo.info });
        continue;
      }
      const item = {
        accountId: a.id, label, phone: a.phone || '',
        stage: 'queued', message: '排队等待后台执行…', done: false, startedAt: Date.now(),
      };
      items[a.id] = item;
      fresh.push({ account: a, item });
    }

    const task = { taskId, status: 'running', startedAt: Date.now(), finishedAt: null, items, results: [] };
    tasks.set(taskId, task);
    // 只保留最近 20 个任务
    if (tasks.size > 20) {
      const sorted = [...tasks.values()].sort((a, b) => b.startedAt - a.startedAt);
      for (const old of sorted.slice(20)) if (old.status !== 'running') tasks.delete(old.taskId);
    }

    // 把复用中的其他任务的 item 同步挂钩：为 attached 账号建立轻量轮询（不另起模型会话）
    const attachedWaits = attached.map(({ accountId, info }) => new Promise((resolve) => {
      let ticks = 0;
      const poll = setInterval(() => {
        ticks++;
        const cur = accountTaskMap.get(accountId);
        if ((!cur || !cur.running) || ticks > 150) {
          clearInterval(poll);
          const it = items[accountId];
          if (it) {
            const latest = info.resultByAccount?.[accountId];
            it.done = true;
            it.ok = latest?.ok ?? true;
            it.stage = it.ok ? 'done' : 'failed';
            it.message = latest?.message || '已完成';
            it.finishedAt = Date.now();
          }
          resolve(latest || null);
        }
      }, 1500);
    }));

    const execution = (async () => {
      const resultByAccount = {};
      // 先启动本批 fresh 任务（受并发数限制）
      const queue = [...fresh];
      const workers = Array.from({ length: Math.max(1, Math.min(concurrency, queue.length || 1)) }, async () => {
        while (queue.length > 0) {
          const { account, item } = queue.shift();
          const entry = { running: true, startedAt: Date.now(), info: { resultByAccount: {} }, promise: null };
          accountTaskMap.set(account.id, entry);
          entry.promise = executeOne(account, activityCode, item, timeoutMs).then((out) => {
            resultByAccount[account.id] = out;
            entry.info.resultByAccount[account.id] = out;
            return out;
          }).finally(() => {
            entry.running = false;
          });
          await entry.promise;
        }
      });
      await Promise.all(workers);
      await Promise.all(attachedWaits);
      task.status = 'done';
      task.finishedAt = Date.now();
      task.resultByAccount = resultByAccount;
      logger?.info?.(`dsh-raccoon: 后台打卡批次 ${taskId} 完成（${Object.keys(task.items).length} 个账号）`);
      return { results: resultByAccount };
    })().catch((e) => {
      task.status = 'done';
      task.finishedAt = Date.now();
      logger?.warn?.(`dsh-raccoon: 后台打卡批次异常：${e?.message || e}`);
      return { error: String(e?.message || e), results: {} };
    });

    task.promise = execution;
    return { taskId, accepted: true, attachedCount: attached.length, startedCount: fresh.length };
  }

  return { startBatch, getSnapshot: (id = '') => toPublicTask(getSnapshot(id)), tasks };
}
