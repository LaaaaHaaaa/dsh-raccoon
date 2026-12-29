/**
 * 按账号维度的签到 / 社区打卡执行器（跟随插件常驻，也可由面板手动触发）。
 *
 * 两条完全不同的「签到/打卡」业务在这里分开处理，全部以「账号」为最小单位：
 *  1. 社区活动打卡（当前为 2026-winter 冬日打卡）：服务端只认桌面客户端本地真实会话。
 *     本模块对「账号池里每一个需要打卡的账号」逐个把本机桌面客户端切到该账号令牌
 *     （临时写 auth.json + CDP getWebAuth({rejectedToken}) 确认切换），唤起官方场景案例并发送，
 *     完成后立刻恢复执行前的桌面客户端原账号与 auth.json 原文。
 *  2. 积分每日签到（300 分）：走该账号自己的 prepare 接口查询/尝试领取；官方要求阿里云滑块
 *     captcha_param 时如实返回 need-captcha，绝不伪造成功，也不去代点验证码。
 *
 * 多活动通用性：默认探测 2026-winter，并支持配置额外 activityCode；仅对 activity_status === 'active'
 * 且当日状态为 today 的活动执行，活动结束/未开始/已打卡自动跳过。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { ENDPOINTS, isIamToken } from './upstream.js';
import { modelForbiddenMessageOf } from './accounts.js';

export const DESKTOP_CDP_PORT = Number(process.env.RACCOON_CDP_PORT || 19222);
export const DEFAULT_ACTIVITY_CODES = ['2026-winter'];

export function todayShanghai(now = Date.now()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(now);
}

export function communityOriginOf(baseUrl) {
  const raw = String(baseUrl || 'https://xiaohuanxiong.com').replace(/\/+$/, '');
  if (raw.includes('code-test.xiaohuanxiong.com')) return 'https://community-test.xiaohuanxiong.com';
  if (raw.includes('pre.xiaohuanxiong.com')) return 'https://community-pre.xiaohuanxiong.com';
  return 'https://community.xiaohuanxiong.com';
}

export function desktopAuthCandidates() {
  const dir = process.env.BOX_AGENT_CONFIG_DIR?.trim();
  const explicit = process.env.RACCOON_AUTH_FILE?.trim();
  return [
    explicit,
    dir ? path.join(dir, 'auth.json') : undefined,
    path.join(os.homedir(), 'Library/Application Support/office-raccoon/agent/config/auth.json'),
    path.join(os.homedir(), '.box-agent/config/auth.json'),
  ].filter(Boolean);
}

function desktopIdentityFileFor(authFilePath) {
  try {
    // .../office-raccoon/agent/config/auth.json → .../office-raccoon/desktop-device-identity.json
    return path.resolve(path.dirname(authFilePath), '..', '..', 'desktop-device-identity.json');
  } catch {
    return '';
  }
}

export function readDesktopCredential() {
  for (const candidate of desktopAuthCandidates()) {
    try {
      const raw = fs.readFileSync(candidate, 'utf8');
      const doc = JSON.parse(raw);
      const data = doc?.data ?? doc;
      const accessToken = String(data?.access_token ?? data?.accessToken ?? data?.token ?? '').trim();
      if (!accessToken) continue;
      let deviceId = '';
      try {
        const idPath = desktopIdentityFileFor(candidate);
        if (idPath && fs.existsSync(idPath)) {
          deviceId = JSON.parse(fs.readFileSync(idPath, 'utf8')).clientDeviceId || '';
        }
      } catch {}
      return {
        accessToken,
        refreshToken: String(data?.refresh_token ?? data?.refreshToken ?? ''),
        deviceId,
        path: candidate,
      };
    } catch (error) {
      if (error?.code === 'ENOENT') continue;
    }
  }
  return null;
}

function reqHeaders(token, deviceId = '') {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Client-Name': 'raccoon-work',
    'X-Client-Platform': 'desktop-macos',
    'X-Client-Version': '1.3.7',
    'X-Client-Page': 'local-agent',
    ...(deviceId ? { 'X-Client-Device-ID': deviceId } : {}),
  };
}

async function fetchJson(url, token, { method = 'GET', body, deviceId, timeoutMs = 30_000 } = {}) {
  const res = await fetch(url, {
    method,
    headers: reqHeaders(token, deviceId),
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await res.text();
  let parsed = null;
  try { parsed = JSON.parse(text); } catch { parsed = { code: res.status, raw: text.slice(0, 300) }; }
  return { httpStatus: res.status, payload: parsed };
}

/** 查询单个账号在指定活动下的元信息与今日打卡状态。 */
export async function probeActivity(token, baseUrl, activityCode, deviceId = '') {
  const community = communityOriginOf(baseUrl);
  const today = todayShanghai();
  const [metaPair, calPair] = await Promise.all([
    fetchJson(`${community}${ENDPOINTS.activityMetaPath(activityCode)}`, token, { deviceId }).catch(() => null),
    fetchJson(`${community}${ENDPOINTS.activityCalendarPath(activityCode)}`, token, { deviceId }).catch(() => null),
  ]);
  const meta = metaPair?.payload?.data || {};
  const cal = calPair?.payload?.data || {};
  const activityStatus = cal.activity_status || (meta.stage === 'in_progress' ? 'active' : (meta.stage || ''));
  const cycle = (cal.cycles || []).find((c) => (c.days || []).some((d) => d.date === today));
  const day = (cycle?.days || []).find((d) => d.date === today);
  const status = day?.status || 'not_found';
  const done = status === 'checked_auto' || status === 'checked_makeup';
  const eligible = activityStatus === 'active' && status === 'today';
  return {
    activityCode,
    title: meta.title || meta.name || activityCode,
    activityStatus,
    stage: meta.stage || '',
    startTime: meta.start_time || '',
    endTime: meta.end_time || '',
    date: today,
    status,
    done,
    eligible,
    makeupUsed: cycle?.makeup_used || 0,
    makeupLimit: cycle?.makeup_limit || 0,
    consecutiveDays: cycle?.consecutive_days || 0,
  };
}

export async function readDailyPoints(token, baseUrl, deviceId = '') {
  const r = await fetchJson(`${String(baseUrl).replace(/\/+$/, '')}${ENDPOINTS.settingInfo}`, token, { deviceId }).catch(() => null);
  const claim = r?.payload?.data?.daily_point_claim || {};
  return { status: claim.status || 'unknown', points: Number(claim.points || 0) };
}

/** 查询该账号的积分每日签到状态（与 pool.checkinStatus 同口径）。 */
export async function readDailyClaimStatus(token, baseUrl, orgCode = '') {
  const headers = { ...reqHeaders(token), ...(orgCode && orgCode !== 'personal' ? { 'x-org-code': orgCode } : {}) };
  const res = await fetch(`${String(baseUrl).replace(/\/+$/, '')}${ENDPOINTS.settingInfo}`, {
    headers,
    signal: AbortSignal.timeout(20_000),
  });
  const json = await res.json().catch(() => ({}));
  const claim = json?.data?.daily_point_claim || null;
  return {
    status: claim?.status ?? 'unknown',
    points: Number(claim?.points ?? 0),
    enabled: claim?.enabled !== false,
    claimable: claim?.status === 'claimable',
    businessDate: claim?.business_date_timestamp
      ? new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(Number(claim.business_date_timestamp))
      : '',
  };
}

function appPaths() {
  return { name: '商汤小浣熊', bin: '/Applications/商汤小浣熊.app/Contents/MacOS/商汤小浣熊' };
}

function isDesktopRunning() {
  // 只匹配主进程可执行文件路径且排除 helper（旧写法匹配 'office-raccoon' 会命中 helper 的 --user-data-dir，
  // 导致主进程退出后 isDesktopRunning() 仍为 true，open -n 因单实例锁退到旧实例从而丢失调试端口）。
  try {
    const out = execFileSync('sh', ['-c', "ps -eo pid=,args= | awk '/Contents\\/MacOS\\// && $0 ~ /(商汤小浣熊|office-raccoon)/ && $0 !~ /awk/ { print $1 }'"], {
      stdio: ['ignore', 'pipe', 'ignore'],
    }).toString().trim();
    return out.length > 0;
  } catch { return false; }
}

async function cdpList(port = DESKTOP_CDP_PORT) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(3000) });
    return await r.json();
  } catch { return null; }
}

export async function ensureDesktopCdp({ logger, allowRestart = true } = {}) {
  let pages = await cdpList();
  if (pages?.some((p) => p.type === 'page' && p.url.startsWith('raccoon-desktop://shell'))) return pages;
  const { name, bin } = appPaths();
  if (!fs.existsSync(bin)) throw new Error('未安装 /Applications/商汤小浣熊.app（社区打卡必须借助官方桌面客户端）');
  if (isDesktopRunning()) {
    if (!allowRestart) throw new Error('桌面客户端未开启调试端口，重启一次客户端即可支持按账号自动打卡');
    logger?.info?.('dsh-raccoon: 重启桌面客户端以开启调试端口…');
    try { execFileSync('osascript', ['-e', `quit app "${name}"`], { timeout: 15_000 }); } catch {}
    for (let i = 0; i < 20 && isDesktopRunning(); i++) await new Promise((r) => setTimeout(r, 500));
    if (isDesktopRunning()) {
      try {
        execFileSync('pkill', ['-f', `${bin}`], { timeout: 5000 });
        for (let i = 0; i < 10 && isDesktopRunning(); i++) await new Promise((r) => setTimeout(r, 500));
      } catch {}
    }
  }
  // macOS 用 open 启动才能脱离当前进程组存活；非 mac 兜底 spawn。
  if (process.platform === 'darwin') {
    execFileSync('open', ['-n', '/Applications/商汤小浣熊.app', '--args', `--remote-debugging-port=${DESKTOP_CDP_PORT}`], { timeout: 15_000 });
  } else {
    const child = spawn(bin, [`--remote-debugging-port=${DESKTOP_CDP_PORT}`], { detached: true, stdio: 'ignore' });
    child.unref();
  }
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    pages = await cdpList();
    if (pages?.some((p) => p.type === 'page' && p.url.startsWith('raccoon-desktop://shell'))) return pages;
  }
  throw new Error('桌面客户端启动或调试通道就绪超时');
}

async function connectDesktopPage(port = DESKTOP_CDP_PORT, { onEvent } = {}) {
  const pages = await cdpList(port);
  const page = pages?.find((p) => p.type === 'page' && p.url.startsWith('raccoon-desktop://shell'));
  if (!page?.webSocketDebuggerUrl) throw new Error('未找到桌面客户端主页面');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('CDP 连接失败')); });
  let id = 1;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else if (m.method && onEvent) {
      try { onEvent(m.method, m.params, send); } catch {}
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const i = id++;
    pending.set(i, resolve);
    ws.send(JSON.stringify({ id: i, method, params }));
    setTimeout(() => { if (pending.has(i)) { pending.delete(i); reject(new Error('CDP 响应超时')); } }, 30_000).unref?.();
  });
  const evalJs = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text || '页面执行失败');
    return r.result?.result?.value;
  };
  return { ws, evalJs, send };
}

/** 串行化桌面客户端切换，避免手动按钮与后台定时器并发改 auth.json。 */
const desktopQueue = { tail: Promise.resolve() };
export function withDesktopLock(fn) {
  const next = desktopQueue.tail.then(fn, fn);
  desktopQueue.tail = next.catch(() => undefined);
  return next;
}

function writeAuthFileAtomic(authPath, rawText) {
  fs.mkdirSync(path.dirname(authPath), { recursive: true });
  const tmp = `${authPath}.tmp-${process.pid}-${Math.random().toString(36).slice(2, 7)}`;
  fs.writeFileSync(tmp, rawText, { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmp, authPath);
}

/**
 * 把桌面客户端切到指定账号的令牌（临时改 auth.json + CDP 轮询 getWebAuth() 确认切换）。
 * 注意：绝不向 getWebAuth 传 rejectedToken——官方主进程对无 refresh_token 的 IAM token
 * 收到 rejectedToken 相等时会直接 credentials.clear() 清空 auth.json 把桌面登出。
 * 返回原 auth.json 原文与恢复函数，供 finally 中恢复。
 */
export async function switchDesktopAccount(target, { logger, port = DESKTOP_CDP_PORT } = {}) {
  await ensureDesktopCdp({ logger });
  const authPath = desktopAuthCandidates().find((p) => {
    try { return fs.existsSync(p); } catch { return false; }
  }) || path.join(os.homedir(), 'Library/Application Support/office-raccoon/agent/config/auth.json');
  const originalRaw = fs.existsSync(authPath) ? fs.readFileSync(authPath, 'utf8') : null;
  let originalToken = '';
  try { originalToken = String(JSON.parse(originalRaw || '{}').access_token || ''); } catch {}

  const readDesktopAuth = async () => {
    const { ws, evalJs } = await connectDesktopPage(port);
    try {
      return await evalJs(`window.desktopClient.getWebAuth().then(v => v && ({ accessToken: v.accessToken, accountId: v.accountId, name: v.name })).catch(() => null)`);
    } finally {
      ws.close();
    }
  };

  const writeToken = (token) => {
    // 对齐官方 boxAgentAuthFile.js：IAM token 不写 refresh_token，非 IAM 且有 refresh_token 时写入。
    const rt = !isIamToken(token) ? String(target.refreshToken || '').trim() : '';
    const doc = { access_token: token, ...(rt ? { refresh_token: rt } : {}), office_identity: target.orgCode || 'personal' };
    const payload = `${JSON.stringify(doc, null, 2)}\n`;
    writeAuthFileAtomic(authPath, payload);
  };

  const current = await readDesktopAuth().catch(() => null);
  if (target.uid && current?.accountId && String(current.accountId) === String(target.uid)) {
    // 桌面本来就是这个号：也要确认渲染进程确实拿着这个 token（防止上次异常残留导致界面仍是旧号）
    const pageOk = await ensureRendererUsesToken(target.accessToken, port, logger);
    if (pageOk) {
      return {
        authPath,
        alreadyDesktop: true,
        restore: async () => {},
      };
    }
  }

  writeToken(target.accessToken);
  let switched = null;
  for (let attempt = 0; attempt < 24; attempt++) {
    switched = await readDesktopAuth().catch(() => null);
    if (switched?.accessToken && (!target.uid || String(switched.accountId) === String(target.uid))) break;
    await new Promise((r) => setTimeout(r, 1200));
  }
  if (!switched?.accessToken || (target.uid && String(switched.accountId) !== String(target.uid))) {
    // 切不过去必须立刻还原原文件
    if (originalRaw !== null) {
      writeAuthFileAtomic(authPath, originalRaw);
    }
    throw new Error(`桌面客户端未能切换到账号 ${target.name || target.uid || ''}（返回 ${switched?.accountId || '未知'}）`);
  }
  logger?.info?.(`dsh-raccoon: 桌面客户端已切换到 ${target.name || target.uid}（原桌面账号 ${current?.accountId || '无'}）`);

  // 等渲染进程重新加载并把新 token 同步进前端 store（官方 assertCredential 触发的重挂载在此完成）
  await ensureRendererUsesToken(switched.accessToken, port, logger);

  return {
    authPath,
    alreadyDesktop: false,
    previousDesktopId: current?.accountId || '',
    previousDesktopName: current?.name || '',
    restore: async () => {
      try {
        if (originalRaw !== null) {
          writeAuthFileAtomic(authPath, originalRaw);
        }
        for (let attempt = 0; attempt < 12; attempt++) {
          const back = await readDesktopAuth().catch(() => null);
          const matched = originalToken
            ? back?.accessToken === originalToken
            : back?.accessToken && back?.accountId === switched.accountId;
          if (matched) break;
          await new Promise((r) => setTimeout(r, 1800));
        }
        logger?.info?.(`dsh-raccoon: 桌面客户端已恢复原账号 ${current?.name || current?.accountId || ''}`);
      } catch (error) {
        logger?.warn?.(`dsh-raccoon: 恢复桌面原账号失败（请手动确认桌面登录态）：${error?.message ?? error}`);
      }
    },
};

/**
 * 确认渲染页面已稳定加载，并且页面发出的网络请求用的是当前目标 token（而不是旧账号缓存的 token）。
 * 同时校验页面上没有「重新登录 / 登录已失效」遮罩卡住。
 */
async function ensureRendererUsesToken(expectedToken, port, logger) {
  const deadline = Date.now() + 25_000;
  while (Date.now() < deadline) {
    let conn = null;
    try {
      conn = await connectDesktopPage(port);
      const state = await conn.evalJs(`(async () => {
        try {
          const auth = await window.desktopClient.getWebAuth();
          if (!auth?.accessToken || auth.accessToken !== ${JSON.stringify(expectedToken)}) return { match: false };
          if (document.readyState !== 'complete' && document.readyState !== 'interactive') return { match: false, loading: true };
          // 通过官方 IPC 读用户信息，确保主进程 userInfo 缓存与渲染层上下文都已切到新账号（避免旧号草稿串号）
          const ui = await window.desktopClient.getUserInfo().catch(() => null);
          const uiId = ui ? String(ui.id || ui.uid || ui.user_id || ui.userId || '') : '';
          if (uiId && String(auth.accountId || '') && uiId !== String(auth.accountId)) {
            // 缓存还没刷新，主动触发一次官方刷新
            await window.desktopClient.refreshAccount().catch(() => null);
            return { match: false, uiId, expect: auth.accountId };
          }
          return { match: true };
        } catch (e) {
          return { match: false, err: String(e?.message || e) };
        }
      })()`).catch(() => null);
      if (state?.match) return true;
    } catch {}
    finally {
      try { conn?.ws?.close(); } catch {}
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  logger?.warn?.('dsh-raccoon: 等待渲染页面同步新 token 超时（继续尝试，可能页面仍在加载）');
  return false;
}
}

/** 滑块轨迹：慢逼近 → 加速 → 犹豫 → 静止帧 → 末端甩鞭（避免平滑曲线被判机器指纹）。 */
export function sliderTrajectory(dist, rand = Math.random) {
  const pts = [];
  let p = 0;
  while (p < 0.92) {
    p += p < 0.22 ? 0.010 + rand() * 0.010 : p < 0.70 ? 0.030 + rand() * 0.025 : 0.012 + rand() * 0.016;
    pts.push({ p: Math.min(p, 0.92) });
  }
  pts.push({ p: 0.92, hold: true }, { p: 0.92, hold: true }, { p: 0.955 }, { p: 0.978 }, { p: 0.994 }, { p: 1 });
  return pts.map((o) => ({ ...o, x: dist * o.p }));
}

/**
 * 在当前桌面已登录该账号的前提下，通过客户端「今日积分待领取」弹窗领取积分：
 * 点「领取积分」按钮 → 自动过阿里云滑块（拖不到时留足窗口给用户手动滑）→ 确认入账。
 */
export async function runDailyClaimPopupOnDesktop(account, baseUrl, { logger, timeoutMs = 90_000, port = DESKTOP_CDP_PORT } = {}) {
  const token = account.accessToken;
  const before = await readDailyClaimStatus(token, baseUrl, account.orgCode);
  if (before.status === 'claimed') {
    return { ok: true, status: 'claimed', points: before.points, message: '今日积分已领取' };
  }
  if (!before.claimable || before.status !== 'claimable') {
    return { ok: false, status: before.status, points: before.points, message: before.message || '今日暂无可领签到积分' };
  }

  await ensureDesktopCdp({ logger });
  let lastClaimResult = null;
  const { ws, evalJs, send } = await connectDesktopPage(port, {
    onEvent: (method, params, sendFn) => {
      if (method !== 'Network.responseReceived') return;
      const url = String(params?.response?.url || '');
      if (!url.includes('/api/web/points/v2/daily-claim')) return;
      if (url.endsWith('/prepare')) return;
      sendFn('Network.getResponseBody', { requestId: params.requestId }).then((r) => {
        try { lastClaimResult = JSON.parse(r?.result?.body || 'null'); } catch {}
      }).catch(() => {});
    },
  });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const isClaimedResult = (j) => Number(j?.code) === 0 && j?.data?.status === 'claimed';
  const isAlreadyCode = (j) => Number(j?.code) === 1000204 || j?.biz_code === 'POINTS_DAILY_CLAIM_ALREADY_CLAIMED';

  const dragVisibleSlider = async () => {
    const geo = await evalJs(`(() => {
      const cap = document.getElementById('aliyunCaptcha-window-popup');
      const s = document.getElementById('aliyunCaptcha-sliding-slider');
      const w = document.getElementById('aliyunCaptcha-sliding-wrapper');
      if (!cap || !s || !w || !s.getClientRects().length) return null;
      if (getComputedStyle(cap).visibility === 'hidden') return null;
      const r = s.getBoundingClientRect(), wr = w.getBoundingClientRect();
      if (r.width < 10 || wr.width < 50) return null;
      return { sx: r.x + r.width / 2, sy: r.y + r.height / 2, wx: wr.x, ww: wr.width, sw: r.width };
    })()`).catch(() => null);
    if (!geo) return false;

    // 必须先激活页面：后台标签的 Input.dispatchMouseEvent 会被节流到 ~4s/笔导致轨迹失真。
    await send('Page.bringToFront').catch(() => {});
    await send('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => {});
    await send('Page.setWebLifecycleState', { state: 'active' }).catch(() => {});
    await sleep(250);

    const xend = geo.wx + geo.ww - geo.sw / 2;
    const dist = Math.max(50, xend - geo.sx);
    const mouse = (type, x, y, buttons) => send('Input.dispatchMouseEvent', {
      type, x: +x.toFixed(2), y: +y.toFixed(2),
      button: type === 'mouseMoved' && !buttons ? 'none' : 'left',
      buttons, clickCount: type === 'mouseMoved' ? 0 : 1,
    });
    await mouse('mouseMoved', geo.sx, geo.sy, 0);
    await sleep(90);
    await mouse('mousePressed', geo.sx, geo.sy, 1);
    await sleep(60);
    for (const pt of sliderTrajectory(dist)) {
      await sleep(pt.hold ? 30 + Math.random() * 25 : (pt.p < 0.7 ? 8 + Math.random() * 12 : 14 + Math.random() * 16));
      await mouse('mouseMoved', geo.sx + pt.x, geo.sy + pt.p * 3.4 + (Math.random() - 0.5) * 1.8, 1);
    }
    await sleep(50);
    await mouse('mouseReleased', xend, geo.sy + 3.4, 0);
    await sleep(2800);
    return true;
  };

  try {
    await send('Network.enable').catch(() => {});
    // 页面激活 + 清掉今日弹窗关闭记忆，让官方卡片自动弹出
    await send('Page.bringToFront').catch(() => {});
    await send('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => {});
    await send('Page.setWebLifecycleState', { state: 'active' }).catch(() => {});
    await evalJs(`(() => {
      try { Object.keys(localStorage).filter(k => k.startsWith('office:daily-claim:')).forEach(k => localStorage.removeItem(k)); } catch {}
      window.dispatchEvent(new Event('focus'));
      return true;
    })()`).catch(() => {});

    const deadline = Date.now() + timeoutMs;
    let lastStatus = before;
    let clickedCard = false;
    let pillTried = false;
    let sliderAttempts = 0;
    let lastPoll = 0;
    const maxAutoSliderAttempts = 4;
    let lastProgressLog = 0;

    while (Date.now() < deadline) {
      const now = Date.now();
      if (isClaimedResult(lastClaimResult) || isAlreadyCode(lastClaimResult)) {
        const pts = Number(lastClaimResult?.data?.granted_points ?? before.points);
        return { ok: true, status: 'claimed', points: pts, message: `已通过客户端弹窗领取 ${pts} 分` };
      }
      if (now - lastPoll >= 3000) {
        lastPoll = now;
        lastStatus = await readDailyClaimStatus(token, baseUrl, account.orgCode).catch(() => lastStatus);
        if (lastStatus.status === 'claimed') {
          return { ok: true, status: 'claimed', points: lastStatus.points, message: `已通过客户端弹窗领取 ${lastStatus.points || before.points} 分` };
        }
      }

      // 1) 有可见滑块且未超过自动尝试预算 → 自动拖一次
      if (sliderAttempts < maxAutoSliderAttempts) {
        const dragged = await dragVisibleSlider().catch(() => false);
        if (dragged) {
          sliderAttempts++;
          logger?.info?.(`dsh-raccoon: ${account.name || account.uid} 第 ${sliderAttempts} 次自动拖动积分验证码滑块`);
          if (now - lastProgressLog > 8000) { lastProgressLog = now; }
          continue;
        }
      }

      // 2) 没有滑块遮挡时：找「今日积分待领取」卡片点按钮；未弹出则先点侧边栏积分胶囊
      if (now - lastPoll >= 1800 || !clickedCard) {
        const r = await evalJs(`(() => {
          const cap = document.getElementById('aliyunCaptcha-window-popup');
          if (cap && cap.getClientRects().length && getComputedStyle(cap).visibility !== 'hidden') return { captchaOpen: true };
          const sec = Array.from(document.querySelectorAll('section[aria-label]')).find(s => (s.getAttribute('aria-label') || '').includes('积分待领取'));
          if (sec) {
            const btn = Array.from(sec.querySelectorAll('button')).find(b => !b.disabled && !b.hidden && /领取积分|重新领取/.test(b.innerText || ''));
            if (btn) {
              const isRetry = (sec.innerText || '').includes('验证失败') || (btn.innerText || '').includes('重新领取');
              // 已点击过且没在验证码里的卡片，只有处于「验证失败可重试」才重点
              return { found: true, needClick: true, isRetry, text: btn.innerText };
            }
          }
          return { found: false };
        })()`).catch(() => null);

        if (r?.captchaOpen) {
          // 滑块还在但预算用完时，给人工留窗口（直到 timeoutMs）
          if (now - lastProgressLog > 15_000) {
            lastProgressLog = now;
            logger?.info?.(`dsh-raccoon: ${account.name || account.uid} 滑块待人工处理（客户端弹窗保持打开）`);
          }
          await sleep(2000);
          continue;
        }

        if (r?.found && r.needClick) {
          // 首次或验证失败后自动重试（不超过 maxAutoSliderAttempts）
          const canAuto = !clickedCard || (r.isRetry && sliderAttempts < maxAutoSliderAttempts);
          if (canAuto) {
            await evalJs(`(() => {
              const sec = Array.from(document.querySelectorAll('section[aria-label]')).find(s => (s.getAttribute('aria-label') || '').includes('积分待领取'));
              const btn = sec && Array.from(sec.querySelectorAll('button')).find(b => !b.disabled && !b.hidden && /领取积分|重新领取/.test(b.innerText || ''));
              if (btn) { btn.click(); return true; }
              return false;
            })()`).catch(() => false);
            clickedCard = true;
            logger?.info?.(`dsh-raccoon: 已在客户端点击「${account.name || account.uid}」的领取积分按钮`);
            await sleep(2500);
            continue;
          }
        } else if (!clickedCard && !r?.found && !pillTried && now - lastProgressLog > 3000) {
          pillTried = true;
          lastProgressLog = now;
          await evalJs(`(() => {
            const pill = Array.from(document.querySelectorAll('button')).find(b => (b.getAttribute('aria-label') || '').startsWith('可用积分') && b.getClientRects().length);
            if (pill) { pill.click(); return true; }
            return false;
          })()`).catch(() => false);
          await sleep(1500);
        }
      }
      await sleep(1500);
    }

    return {
      ok: false,
      status: lastStatus.status === 'claimable' ? 'need-captcha' : (lastStatus.status || 'need-captcha'),
      points: before.points,
      message: `已在客户端弹出积分领取窗口并尝试自动滑块，仍未确认入账（若客户端留有滑块，手动划一下即可）`,
    };
  } finally {
    await send('Emulation.setFocusEmulationEnabled', { enabled: false }).catch(() => {});
    ws.close();
  }
}

/** 在桌面客户端当前已登录该账号的前提下，跑一次单个活动的官方案例打卡（不再切换账号）。 */
// ────────────────────────────────────────────────────────────────────────────
// 以下「社区活动打卡」与上方的「积分弹窗领取」完全解耦，共享且仅共享底层
// withDesktopLock 桌面互斥锁（防止并发写 auth.json 把会话杀掉）。
// ────────────────────────────────────────────────────────────────────────────

/** 检测当前桌面客户端页面是否出现模型权限 403 / 致命会话失败提示（用于快速止损，避免空等超时）。 */
async function probeDesktopTurnFailure(evalJs) {
  return evalJs(`(() => {
    // 只看当前可见的报错区块，避免后台/历史缓存 DOM 里的旧报错被误判成当前会话失败
    const sections = Array.from(document.querySelectorAll('section[aria-label], [role="alert"]')).filter(el => el.getClientRects().length > 0);
    for (const s of sections) {
      const label = s.getAttribute('aria-label') || '';
      const body = (s.innerText || '').slice(0, 300);
      if ((label === '本次回答出错' || /出错|失败/.test(label)) && /当前账号无权访问该模型|当前请求无权访问模型服务|403/.test(body)) {
        return { failed: true, kind: 'forbidden', reason: body.slice(0, 80) };
      }
      if (/登录态已过期|重新登录/.test(body)) {
        return { failed: true, kind: 'auth', reason: body.slice(0, 80) };
      }
    }
    return null;
  })()`).catch(() => null);
}

/** 关闭积分领取卡片或残留验证码弹窗，避免遮挡/拦截社区案例的发送按钮。 */
async function dismissBlockingPopups(evalJs) {
  await evalJs(`(() => {
    try {
      const sec = Array.from(document.querySelectorAll('section[aria-label]')).find(s => {
        const l = s.getAttribute('aria-label') || '';
        return (l.includes('积分待领取') || l.includes('积分已到账')) && s.getClientRects().length;
      });
      if (sec) {
        const closeBtn = sec.querySelector('button[aria-label*="关闭"], button[aria-label*="Close"]');
        if (closeBtn) closeBtn.click();
      }
      const cap = document.getElementById('aliyunCaptcha-window-popup');
      if (cap && cap.getClientRects().length && getComputedStyle(cap).visibility !== 'hidden') {
        const x = cap.querySelector('.aliyunCaptcha-btn-close, [class*="close"], button[aria-label*="关闭"]');
        if (x) x.click();
      }
      return true;
    } catch { return false; }
  })()`).catch(() => {});
}

/**
 * 切号前做一次极轻量模型权限探测（max_tokens=1）：
 * 识别该 token 是否被上游以 403 code=200114「当前请求无权访问模型服务」拒绝。
 */
export async function probeModelPermission(account, baseUrl, { logger, fetchImpl = fetch } = {}) {
  const token = account.accessToken;
  const dev = account.device || {};
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'X-Client-Name': '@raccoon/office-desktop',
    'X-Client-Platform': `desktop-${dev.os || 'macos'}-${dev.arch || 'arm64'}`,
    'X-Client-Version': 'v1.3.7',
  };
  try {
    const res = await fetchImpl(`${String(baseUrl || 'https://xiaohuanxiong.com').replace(/\/+$/, '')}${ENDPOINTS.chatCompletions}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ model: 'sn-sensenova-6-9-flash', stream: false, max_tokens: 1, messages: [{ role: 'user', content: '1' }] }),
      signal: AbortSignal.timeout(20_000),
    });
    const text = await res.text();
    let payload = null;
    try { payload = JSON.parse(text); } catch {}
    if (res.status === 200 && !payload?.error) return { ok: true };
    const code = Number(payload?.error?.code ?? payload?.code ?? 0);
    const msg = String(payload?.error?.message || payload?.message || text.slice(0, 120));
    if (res.status === 403 && (code === 200114 || /无权访问模型|模型服务|无权访问该模型/.test(msg))) {
      logger?.warn?.(`dsh-raccoon: 预检发现 ${account.name || account.phone || account.id} 模型调用被上游 403 拒绝（code=${code || 200114}）`);
      return {
        ok: false,
        kind: 'forbidden',
        code: code || 200114,
        message: `该账号模型调用被上游拒绝（403 code=${code || 200114}：${msg}）。它的积分/资料接口正常但模型会话权限异常（原因为导入的令牌会话与设备绑定不一致），需要重新登录一次该手机号恢复模型权限后再打卡`,
      };
    }
    if (code === 1000007 || /积分.*不足|请充值/.test(msg)) {
      return { ok: false, kind: 'quota', code: 1000007, message: `该账号可用积分不足，模型调用被拒（${msg}），社区案例需扣积分执行` };
    }
    if (res.status === 401 || code === 200001 || code === 200003) {
      return { ok: false, kind: 'auth', message: `该账号登录态已失效（HTTP ${res.status} ${msg}），请重新登录` };
    }
    return { ok: true, warning: `模型预检返回 HTTP ${res.status}，仍尝试客户端打卡` };
  } catch (error) {
    return { ok: true, warning: `预检网络异常（${error?.message || error}），继续尝试` };
  }
}

export function recordModelForbidden(account, pool) {
  const label = '模型调用被拒（200114），需重新登录后打卡';
  if (pool?.update) {
    void pool.update(account.id, {
      lastError: label,
      lastProbe: { outcome: 'model-forbidden', message: label, atMs: Date.now() },
    }).catch(() => {});
  } else {
    account.lastProbe = { outcome: 'model-forbidden', message: label, atMs: Date.now() };
    account.lastError = label;
  }
}

function clearModelForbidden(account, pool) {
  if (account?.lastProbe?.outcome !== 'model-forbidden') return;
  if (pool?.update) {
    void pool.update(account.id, { lastError: '', lastProbe: { outcome: 'ok', message: '模型调用正常', atMs: Date.now() } }).catch(() => {});
  } else {
    account.lastProbe = { outcome: 'ok', message: '模型调用正常', atMs: Date.now() };
    account.lastError = '';
  }
}

/** 不持锁的内部原语：在当前桌面已登录该账号的前提下跑一次单个活动的官方案例打卡。 */
async function runOneActivityOnCurrentDesktopInner(token, baseUrl, deviceId, info, { logger, timeoutMs = 150_000, port = DESKTOP_CDP_PORT } = {}) {
  const origin = String(baseUrl).replace(/\/+$/, '');
  const consentPath = ENDPOINTS.activityConsentPath(info.activityCode);
  await fetchJson(`${communityOriginOf(baseUrl)}${consentPath}`, token, { method: 'POST', body: { accepted: true }, deviceId }).catch(() => null);

  const casesPair = await fetchJson(
    `${origin}${ENDPOINTS.activityCases}?activity_code=${encodeURIComponent(info.activityCode)}&date=${todayShanghai()}`,
    token,
    { deviceId },
  );
  const cases = casesPair?.payload?.data?.cases || [];
  const task = cases.find((c) => c.available && String(c.prompt || '').trim()) || cases.find((c) => String(c.prompt || '').trim());
  if (!task?.example_id) return { ok: false, activityCode: info.activityCode, status: 'unavailable', message: '今日无可用活动案例' };

  await ensureDesktopCdp({ logger });
  {
    const pre = await connectDesktopPage(port).catch(() => null);
    if (pre) {
      await dismissBlockingPopups(pre.evalJs);
      pre.ws.close();
    }
  }
  const link = `office-raccoon://scenario/?exampleId=${encodeURIComponent(task.example_id)}&source=checkin`;
  // 关键修复：只唤起一次深链，绝不因草稿未就绪而重复 open 堆叠草稿会话。
  try { execFileSync('open', [link], { timeout: 15_000 }); } catch {}

  const { ws, evalJs } = await connectDesktopPage(port);
  try {
    let clicked = false;
    for (let i = 0; i < 45; i++) {
      await new Promise((r) => setTimeout(r, 1000));
      const res = await evalJs(`(() => {
        // 只判定当前可见的报错卡片（过滤历史/隐藏 DOM 的旧报错，防误杀）
        const err = Array.from(document.querySelectorAll('section[aria-label]')).find(s =>
          s.getClientRects().length > 0 &&
          ((s.getAttribute('aria-label') || '') === '本次回答出错' || /无权访问该模型/.test(s.innerText || '')) &&
          (s.innerText || '').length < 400
        );
        const visibleBtns = Array.from(document.querySelectorAll('button[aria-label="发送"]')).filter(b => b.getClientRects().length && !b.disabled);
        const btn = visibleBtns[visibleBtns.length - 1] || null;
        const editors = Array.from(document.querySelectorAll('.desktop-composer [contenteditable=true], [contenteditable=true]')).filter(e => e.getClientRects().length);
        const ed = editors[editors.length - 1] || null;
        const txt = ed ? ed.innerText : '';
        if (err && i >= 8) return { failedBeforeSend: true, errText: (err.innerText || '').slice(0, 120) };
        if (!btn) return { clicked: false };
        if (txt.trim().length >= 15) { btn.click(); return { clicked: true, len: txt.trim().length }; }
        return { clicked: false, len: txt.trim().length };
      })()`).catch(() => ({ clicked: false }));
      if (res?.failedBeforeSend) {
        return { ok: false, failedFast: true, reason: 'forbidden', activityCode: info.activityCode, status: info.status, consecutiveDays: info.consecutiveDays, message: `已切换到该账号并打开打卡案例，但客户端会话报模型权限错误（403）并中止；若该号积分已领但模型仍被拒，需重新登录该号（${res.errText || '当前回答出错'}）` };
      }
      if (res?.clicked) { clicked = true; break; }
    }
    if (!clicked) throw new Error('未能在客户端页面触发打卡案例发送（草稿未填充或输入框未就绪）');

    logger?.info?.(`dsh-raccoon: 客户端已开始执行「${info.title || info.activityCode}」打卡案例（${task.name || task.example_id}）`);
    const deadline = Date.now() + timeoutMs;
    let after = info;
    let polls = 0;
    let lastUiFailCheck = 0;
    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 5000));
      polls++;
      after = await probeActivity(token, baseUrl, info.activityCode, deviceId).catch(() => after);
      if (after.done) break;
      // 早停：每 2 次轮询（约 10 秒）查一次页面是否报 403 致命错误，发现即退出不再空等 2.5 分钟
      if (polls >= 2 && Date.now() - lastUiFailCheck > 9_000) {
        lastUiFailCheck = Date.now();
        const fail = await probeDesktopTurnFailure(evalJs);
        if (fail?.failed && fail.kind === 'forbidden') {
          return {
            ok: false,
            failedFast: true,
            reason: fail.kind,
            activityCode: info.activityCode,
            status: after.status,
            consecutiveDays: after.consecutiveDays,
            message: `已切换到该账号并发出打卡案例，但客户端模型调用被拒（${fail.reason}）——该账号模型会话权限异常，需重新登录该手机号后再打卡（积分领取不受影响）`,
          };
        }
      }
    }
    return {
      ok: Boolean(after.done),
      already: false,
      activityCode: info.activityCode,
      status: after.status,
      consecutiveDays: after.consecutiveDays,
      message: after.done
        ? `打卡成功（连续 ${after.consecutiveDays} 天）`
        : `客户端已执行案例，当前日历状态 ${after.status}${after.status === 'today' ? '（会话未完成或未计入，可在客户端手动跑完该案例）' : ''}`,
    };
  } finally {
    ws.close();
  }
}

/** 兼容旧签名（内部加锁版本在外层 runOneActivity 包装）。 */
export async function runOneActivity(token, baseUrl, deviceId, info, opts = {}) {
  return withDesktopLock(() => runOneActivityOnCurrentDesktopInner(token, baseUrl, deviceId, info, opts));
}

/** 不持锁的内部原语：在当前桌面已登录该账号的前提下执行单个账号的社区打卡（调用方需已确认切号到 account）。 */
async function runCommunityOnCurrentDesktopInner(account, activityCode, info, { baseUrl, getConfig, logger } = {}) {
  const token = account.accessToken;
  const deviceId = account.device?.deviceId || '';
  if (!info.eligible) {
    const reason = info.activityStatus !== 'active' ? `活动未在进行中（${info.activityStatus || '未知'}）` : `今日状态 ${info.status}`;
    return { ok: false, skipped: true, activityCode: info.activityCode, title: info.title, activityStatus: info.activityStatus, status: info.status, consecutiveDays: info.consecutiveDays, message: reason };
  }
  const cred = readDesktopCredential();
  const desktopToken = cred?.accessToken || '';
  if (desktopToken !== token) {
    // 调用方（批量/单号包装）负责切号并传入；若直接进来发现不在目标号上则报错，绝不在错误账号上发案例！
    return { ok: false, status: 'not-switched', activityCode: info.activityCode, message: `桌面客户端当前登录的不是该账号（${account.remark || account.phone || account.name || account.id}），已取消发送避免串号` };
  }
  return runOneActivityOnCurrentDesktopInner(token, baseUrl, deviceId, info, { logger });
}

/** 公开入口：对「指定的一个账号」执行社区打卡（全局桌面锁保护）。 */
export async function runCommunityCheckinForAccount(account, activityCode, { baseUrl, getConfig, logger, switchDesktop = true, skipPrecheck = false, skipModelPrecheck = false, pool } = {}) {
  return withDesktopLock(async () => {
    const token = account.accessToken;
    const deviceId = account.device?.deviceId || '';
    const code = String(activityCode || '2026-winter');
    const info = skipPrecheck
      ? { activityCode: code, title: code, activityStatus: 'active', status: 'today', consecutiveDays: 0, done: false, eligible: true }
      : await probeActivity(token, baseUrl, code, deviceId).catch((e) => ({
        activityCode: code, title: code, activityStatus: 'error', status: 'error', done: false, eligible: false, consecutiveDays: 0, message: String(e?.message || e),
      }));
    if (info.done) {
      return { ok: true, already: true, activityCode: code, title: info.title, activityStatus: info.activityStatus, status: info.status, consecutiveDays: info.consecutiveDays, message: `今天已打卡（连续 ${info.consecutiveDays} 天）` };
    }
    if (!info.eligible) {
      const reason = info.activityStatus !== 'active' ? `活动未在进行中（${info.activityStatus || '未知'}）` : `今日状态 ${info.status}`;
      return { ok: false, skipped: true, activityCode: code, title: info.title, activityStatus: info.activityStatus, status: info.status, consecutiveDays: info.consecutiveDays, message: reason };
    }
    if (!skipModelPrecheck) {
      const mp = await probeModelPermission(account, baseUrl, { logger });
      if (!mp.ok) {
        if (mp.kind === 'forbidden') recordModelForbidden(account, pool);
        return { ok: false, skipped: true, precheckFailed: true, reason: mp.kind, activityCode: code, title: info.title, activityStatus: info.activityStatus, status: info.status, consecutiveDays: info.consecutiveDays, message: mp.message };
      }
      clearModelForbidden(account, pool);
    }
    const allowSwitch = switchDesktop && (getConfig ? getConfig()?.accounts?.autoDesktopSwitchCheckin !== false : true);
    const cred = readDesktopCredential();
    const needSwitch = cred?.accessToken !== token;
    if (needSwitch && !allowSwitch) {
      return { ok: false, skipped: true, activityCode: info.activityCode, title: info.title, status: info.status, consecutiveDays: info.consecutiveDays, message: '该账号未登录桌面客户端（当前桌面为另一账号），自动切换桌面账号已关闭' };
    }
    const session = needSwitch ? await switchDesktopAccount({ ...account, uid: account.uid || account.id }, { logger }) : null;
    try {
      const out = await runOneActivityOnCurrentDesktopInner(token, baseUrl, deviceId, info, { logger });
      if (out.reason === 'forbidden') recordModelForbidden(account, pool);
      return out;
    } finally {
      if (session) await session.restore().catch(() => null);
    }
  });
}

/** 不持锁的内部原语：在当前桌面已登录该账号的前提下执行积分弹窗领取。 */
async function runDailyOnCurrentDesktopInner(account, baseUrl, { logger } = {}) {
  const status = await readDailyClaimStatus(account.accessToken, baseUrl, account.orgCode).catch((e) => ({ status: 'error', claimable: false, points: 0, message: String(e?.message || e) }));
  if (!status.claimable || status.status !== 'claimable') {
    return { ok: status.status === 'claimed', status: status.status, points: status.points, message: status.status === 'claimed' ? '今日积分已领取' : (status.message || '今日暂无可领签到积分') };
  }
  return runDailyClaimPopupOnDesktop(account, baseUrl, { logger });
}

/** 公开入口：对「指定的一个账号」执行积分每日签到（全局桌面锁保护）。 */
export async function runDailyClaimForAccount(account, { upstream, getConfig, logger, switchDesktop = true, onCurrentDesktop = false } = {}) {
  return withDesktopLock(async () => {
    const baseUrl = getConfig ? getConfig().baseUrl : 'https://xiaohuanxiong.com';
    const status = await readDailyClaimStatus(account.accessToken, baseUrl, account.orgCode).catch((e) => ({ status: 'error', claimable: false, points: 0, message: String(e?.message || e) }));
    if (!status.claimable || status.status !== 'claimable') {
      return { ok: status.status === 'claimed', status: status.status, points: status.points, message: status.status === 'claimed' ? '今日 300 分已领取' : (status.message || '今日暂无可领签到积分') };
    }
    const allowSwitch = switchDesktop && (getConfig ? getConfig()?.accounts?.autoDesktopSwitchCheckin !== false : true);
    if (allowSwitch || onCurrentDesktop) {
      const needSwitch = !onCurrentDesktop && readDesktopCredential()?.accessToken !== account.accessToken;
      const session = needSwitch ? await switchDesktopAccount({ ...account, uid: account.uid || account.id }, { logger }) : null;
      try {
        return await runDailyOnCurrentDesktopInner(account, baseUrl, { logger });
      } finally {
        if (session) await session.restore().catch(() => null);
      }
    }
    return { ok: false, status: 'need-captcha', points: status.points, message: `今日可领 ${status.points} 分（未启用桌面弹窗领取或自动切换已关闭）` };
  });
}

/**
 * 批量执行（手动「全部账号立即执行」）：整批只拿一次桌面锁。
 * 对每个账号：切一次桌面 → 在同一桌面登录态下完成积分领取 + 社区打卡 → 本号做完再切下一个号 → 最后统一恢复原账号。
 * includeCommunity / includeDaily 可独立开关，互不绑定。
 */
export async function runBatchForAccounts(accounts, { activityCode = '2026-winter', getConfig, logger, pool, runCommunity = true, runDaily = true, onProgress } = {}) {
  return withDesktopLock(async () => {
    const baseUrl = getConfig ? getConfig().baseUrl : 'https://xiaohuanxiong.com';
    const results = [];
    const initialAuthCandidates = desktopAuthCandidates().filter((p) => { try { return fs.existsSync(p); } catch { return false; } });
    const initialAuthPath = initialAuthCandidates[0] || path.join(os.homedir(), 'Library/Application Support/office-raccoon/agent/config/auth.json');
    const initialOriginalRaw = initialAuthCandidates.length ? fs.readFileSync(initialAuthPath, 'utf8') : null;
    let session = null; // 当前桌面临时切到的账号会话（用于最终统一恢复）

    // 切号优化：两个临时目标账号之间直接切换，不要先恢复回「批次原账号」再切过去（那样每个号之间会触发两次页面重载）。
    const allowSwitchCfg = getConfig()?.accounts?.autoDesktopSwitchCheckin !== false;
    let originalSaved = false;

    const ensureOnAccount = async (account) => {
      const cur = readDesktopCredential()?.accessToken || '';
      if (cur === account.accessToken && (!session || session.targetAccessToken === account.accessToken)) {
        // 桌面本来就是该号（无论原本就是还是刚切过来），直接复用
        return;
      }
      // 需要切到新目标号：如果之前只是临时切了别的号，直接把 session 释放但不 restore（避免来回横跳写盘）
      if (session) {
        session.abandonRestore = true;
        session = null;
      }
      const s = await switchDesktopAccount({ ...account, uid: account.uid || account.id }, { logger });
      originalSaved = true;
      session = {
        ...s,
        targetAccessToken: account.accessToken,
        // 若切号前桌面本来就是该目标号（例如原号 A -> 临时号 B 途中发现 B 就是原号，不太可能），按 s.restore 恢复
        restore: s.alreadyDesktop ? s.restore : () => restoreOriginalAuth(),
      };
    };

    async function restoreOriginalAuth() {
      if (initialOriginalRaw !== null && initialOriginalRaw !== undefined) {
        writeAuthFileAtomic(initialAuthPath, initialOriginalRaw);
        await new Promise((r) => setTimeout(r, 1200));
        logger?.info?.('dsh-raccoon: 批量任务完成，已恢复批次开始前的桌面登录态');
      }
    }

    try {
      for (const account of accounts) {
        const label = account.remark || account.phone || account.name || account.id;
        onProgress?.({ accountId: account.id, label, phase: 'start', total: accounts.length, done: results.length });
        const row = { id: account.id, uid: account.uid || account.id, label };

        // 先纯 HTTP 预检（不切桌面就能判断要不要动手）
        const dailyNeed = runDaily
          ? await readDailyClaimStatus(account.accessToken, baseUrl, account.orgCode).catch(() => ({ claimable: false, status: 'error' }))
          : { claimable: false };
        const commInfo = runCommunity
          ? await probeActivity(account.accessToken, baseUrl, activityCode, account.device?.deviceId || '').catch(() => ({ done: false, eligible: false, status: 'error', activityStatus: 'error' }))
          : { done: false, eligible: false };

        let modelCheck = null;
        if (commInfo.eligible && !commInfo.done) {
          modelCheck = await probeModelPermission(account, baseUrl, { logger });
          if (!modelCheck.ok) {
            if (modelCheck.kind === 'forbidden') recordModelForbidden(account, pool);
            else if (modelCheck.kind === 'auth') pool?.update?.(account.id, { lastError: modelCheck.message }).catch(() => {});
          } else {
            clearModelForbidden(account, pool);
          }
        }

        const commWillRun = runCommunity && commInfo.eligible && !commInfo.done && (!modelCheck || modelCheck.ok);
        const needAnyDesktop = (dailyNeed.claimable && allowSwitchCfg)
          || (commWillRun && allowSwitchCfg);

        let switchedOk = true;
        if (needAnyDesktop) {
          try {
            await ensureOnAccount(account);
          } catch (e) {
            switchedOk = false;
            const msg = `桌面客户端切换到「${label}」失败：${String(e?.message || e)}`;
            if (dailyNeed.claimable) row.daily = { ok: false, status: 'error', points: dailyNeed.points || 300, message: msg };
            if (runCommunity) row.community = { ok: false, status: 'error', activityCode, message: msg };
            results.push(row);
            onProgress?.({ accountId: account.id, label, phase: 'done', result: row, total: accounts.length, done: results.length });
            continue;
          }
          // 切完二次确认磁盘与主进程都是目标 token，绝不在别的号上执行
          const actual = readDesktopCredential()?.accessToken || '';
          if (actual !== account.accessToken) {
            switchedOk = false;
            const msg = `桌面切号校验未通过（期望 ${label}，桌面仍是其它账号），已停止本号操作避免串号`;
            if (dailyNeed.claimable) row.daily = { ok: false, status: 'not-switched', points: dailyNeed.points || 300, message: msg };
            if (runCommunity) row.community = { ok: false, status: 'not-switched', activityCode, message: msg };
            results.push(row);
            onProgress?.({ accountId: account.id, label, phase: 'done', result: row, total: accounts.length, done: results.length });
            continue;
          }
        }

        if (runDaily) {
          row.daily = (dailyNeed.claimable && switchedOk)
            ? await runDailyOnCurrentDesktopInner(account, baseUrl, { logger }).catch((e) => ({ ok: false, status: 'error', points: dailyNeed.points || 300, message: String(e?.message || e) }))
            : { ok: dailyNeed.status === 'claimed', status: dailyNeed.status, points: dailyNeed.points || 0, message: dailyNeed.status === 'claimed' ? '今日积分已领取' : '今日暂无可领积分' };
        }
        if (runCommunity) {
          if (modelCheck && !modelCheck.ok) {
            row.community = { ok: false, skipped: true, precheckFailed: true, reason: modelCheck.kind, activityCode, title: commInfo.title, status: commInfo.status, consecutiveDays: commInfo.consecutiveDays, message: modelCheck.message };
          } else {
            row.community = await runCommunityOnCurrentDesktopInner(account, activityCode, commInfo, { baseUrl, getConfig, logger: logger })
              .catch((e) => ({ ok: false, status: 'error', activityCode, message: String(e?.message || e) }));
            if (row.community?.reason === 'forbidden') recordModelForbidden(account, pool);
          }
          onProgress?.({ accountId: account.id, label, phase: 'community', result: row.community, total: accounts.length, done: results.length + 1 });
        }
        results.push(row);
      }
    } finally {
      if (session) await session.restore().catch(() => null);
    }
    return {
      ok: results.every((r) => (r.community ? r.community.ok || r.community.skipped : true)),
      results,
      ranAt: new Date().toISOString(),
    };
  });
}

/**
 * 自动签到调度器：内部维护两套【完全独立】的定时器与状态：
 *  1. dailyTimer —— 每日积分签到（autoDailyCheckin，默认每 180 分钟）：只跑积分，绝不发社区案例、不新建对话草稿。
 *  2. communityTimer —— 社区活动打卡（autoWinterCheckin，默认关，用户开启后按 autoCheckinIntervalMinutes 默认 360 分钟跑）：
 *     只在有未打卡且当日状态 today 的账号时才切桌面跑案例；模型 200114 被拒的号跳过；同日失败达到 3 次进入冷却不再反复刷草稿。
 *  与 accounts.startKeepAlive（令牌刷新/心跳保活，纯接口，从不碰桌面 App）三者互不影响。
 */
export function createAutoCheckin({ getConfig, logger, pool }) {
  const state = {
    daily: { running: false, lastRunAt: '', lastResult: null },
    community: { running: false, lastRunAt: '', lastResult: null },
  };
  const inFlight = { daily: null, community: null };
  // 自动社区打卡的按日失败预算：防止失败账号每 30 分钟无限弹窗新建草稿
  const failBudget = new Map(); // accountId -> { date, count, lastMessage }

  async function runDailyNow({ accountIds = null, force = false } = {}) {
    if (inFlight.daily) return inFlight.daily;
    const cfg = getConfig();
    if (!cfg.enabled) return { ok: false, skipped: true, reason: '插件已停用' };
    if (!force && cfg.accounts?.autoDailyCheckin === false) return { ok: true, skipped: true, reason: '积分自动签到已关闭' };

    inFlight.daily = (async () => {
      state.daily.running = true;
      await pool?.load?.().catch(() => undefined);
      const all = (pool?.list?.() || []).filter((a) => !a.disabled);
      const targets = Array.isArray(accountIds) && accountIds.length > 0 ? all.filter((a) => accountIds.includes(a.id)) : all;
      if (targets.length === 0) return { ok: false, skipped: true, reason: '没有目标账号', results: [] };
      // 先用 HTTP 查一遍，只有确有「可领且未领」的号才唤起桌面客户端
      const baseUrl = cfg.baseUrl || 'https://xiaohuanxiong.com';
      const needClaim = [];
      const summaryResults = [];
      for (const account of targets) {
        const st = await readDailyClaimStatus(account.accessToken, baseUrl, account.orgCode).catch((e) => ({ status: 'error', claimable: false, points: 0 }));
        if (st.claimable) needClaim.push(account);
        else summaryResults.push({ id: account.id, uid: account.uid || account.id, label: account.name || account.id, daily: { ok: st.status === 'claimed', status: st.status, points: st.points, message: st.status === 'claimed' ? '今日积分已领取' : '今日不可领' } });
      }
      if (needClaim.length > 0) {
        const batch = await runBatchForAccounts(needClaim, { getConfig, logger, pool, runCommunity: false, runDaily: true });
        summaryResults.push(...batch.results);
      }
      const out = { ok: true, ranAt: new Date().toISOString(), results: summaryResults };
      state.daily.lastRunAt = out.ranAt;
      state.daily.lastResult = out;
      return out;
    })().finally(() => { state.daily.running = false; inFlight.daily = null; });
    return inFlight.daily;
  }

  async function runCommunityNow({ accountIds = null, activityCode = '2026-winter', force = false } = {}) {
    if (inFlight.community) return inFlight.community;
    const cfg = getConfig();
    if (!cfg.enabled) return { ok: false, skipped: true, reason: '插件已停用' };
    if (!force && cfg.accounts?.autoWinterCheckin !== true) return { ok: true, skipped: true, reason: '社区自动打卡已关闭' };

    inFlight.community = (async () => {
      state.community.running = true;
      await pool?.load?.().catch(() => undefined);
      const all = (pool?.list?.() || []).filter((a) => !a.disabled);
      const targets = Array.isArray(accountIds) && accountIds.length > 0 ? all.filter((a) => accountIds.includes(a.id)) : all;
      const today = todayShanghai();
      // 过滤掉今天已打卡、活动非进行中、今日已失败 >=3 次的账号（不碰桌面、不弹窗）
      const candidates = [];
      const skippedRows = [];
      for (const account of targets) {
        const budget = failBudget.get(account.id);
        if (!force && budget?.date === today && budget.count >= 3) {
          skippedRows.push({ id: account.id, label: account.name || account.id, community: { ok: false, skipped: true, message: `今日自动打卡已连续失败 ${budget.count} 次，暂停重试（可手动点「打卡」重试）：${budget.lastMessage}` } });
          continue;
        }
        const info = await probeActivity(account.accessToken, cfg.baseUrl, activityCode, account.device?.deviceId || '').catch(() => ({ done: false, eligible: false, activityStatus: 'error', status: 'error' }));
        if (!info.eligible || info.done) {
          skippedRows.push({ id: account.id, label: account.name || account.id, community: info.done ? { ok: true, already: true, status: info.status, message: '今天已打卡' } : { ok: false, skipped: true, message: info.activityStatus !== 'active' ? '活动未在进行中' : `今日状态 ${info.status}` } });
          continue;
        }
        // 自动轮预检模型权限：若已知 200114 被拒，直接跳过不弹窗（手动强制 force:true 也会走 runBatch 内的预检，给出准确原因）
        const mfCached = modelForbiddenMessageOf(account);
        if (mfCached) {
          skippedRows.push({ id: account.id, label: account.remark || account.phone || account.name || account.id, community: { ok: false, skipped: true, message: `模型权限受限（200114），已跳过自动打卡避免反复弹草稿；重新登录该手机号后可恢复：${mfCached}` } });
          continue;
        }
        candidates.push(account);
      }

      let batch = { ok: true, results: [] };
      if (candidates.length > 0) {
        batch = await runBatchForAccounts(candidates, { activityCode, getConfig, logger, pool, runCommunity: true, runDaily: false });
        for (const r of batch.results) {
          if (r.community && !r.community.ok && !r.community.already) {
            const prev = failBudget.get(r.id);
            failBudget.set(r.id, { date: today, count: (prev?.date === today ? prev.count : 0) + 1, lastMessage: r.community.message || '' });
          } else if (r.community?.ok) {
            failBudget.delete(r.id);
          }
        }
      }
      const results = [...skippedRows, ...batch.results];
      const out = { ok: results.every((r) => r.community?.ok || r.community?.skipped), ranAt: new Date().toISOString(), results };
      state.community.lastRunAt = out.ranAt;
      state.community.lastResult = out;
      return out;
    })().finally(() => { state.community.running = false; inFlight.community = null; });
    return inFlight.community;
  }

  async function runOnce({ accountIds = null, activityCode = '2026-winter', includeDaily = true, includeCommunity = true, force = true } = {}) {
    if (!includeDaily && !includeCommunity) return { ok: true, ranAt: new Date().toISOString(), results: [] };
    // 手动触发（force:true）时合并成一次批量：每个目标账号只切一次桌面，积分与社区案例在同一登录态内依次完成，避免切两轮。
    if (force && includeDaily && includeCommunity) {
      await pool?.load?.().catch(() => undefined);
      const all = (pool?.list?.() || []).filter((a) => !a.disabled);
      const targets = Array.isArray(accountIds) && accountIds.length > 0 ? all.filter((a) => accountIds.includes(a.id)) : all;
      if (targets.length === 0) return { ok: false, skipped: true, reason: '没有目标账号', results: [], ranAt: new Date().toISOString() };
      const batch = await runBatchForAccounts(targets, { activityCode, getConfig, logger, pool, runCommunity: true, runDaily: true });
      state.daily.running = false;
      state.community.running = false;
      state.daily.lastRunAt = batch.ranAt;
      state.community.lastRunAt = batch.ranAt;
      state.daily.lastResult = batch;
      state.community.lastResult = batch;
      return { ...batch, ok: true };
    }
    const merged = [];
    if (includeDaily) {
      const r = await runDailyNow({ accountIds, force });
      merged.push(...(r.results || []));
    }
    if (includeCommunity) {
      const r = await runCommunityNow({ accountIds, activityCode, force });
      for (const row of (r.results || [])) {
        const existing = merged.find((m) => m.id === row.id);
        if (existing) Object.assign(existing, row);
        else merged.push(row);
      }
    }
    return { ok: true, ranAt: new Date().toISOString(), results: merged };
  }

  function status() {
    const cfg = getConfig();
    const codes = [...new Set([...DEFAULT_ACTIVITY_CODES, ...(cfg.accounts?.checkinActivityCodes || [])])];
    return {
      // 社区打卡自动状态（保持旧字段名兼容面板）
      enabled: cfg.accounts?.autoWinterCheckin === true,
      communityEnabled: cfg.accounts?.autoWinterCheckin === true,
      intervalMinutes: Number(cfg.accounts?.autoCheckinIntervalMinutes ?? 360),
      // 积分签到独立状态
      dailyEnabled: cfg.accounts?.autoDailyCheckin !== false,
      dailyIntervalMinutes: Number(cfg.accounts?.autoDailyCheckinIntervalMinutes ?? 180),
      dailyRunning: state.daily.running,
      dailyLastRunAt: state.daily.lastRunAt,
      communityRunning: state.community.running,
      communityLastRunAt: state.community.lastRunAt,
      monitoredActivities: codes,
      running: state.daily.running || state.community.running,
      lastRunAt: state.community.lastRunAt || state.daily.lastRunAt,
      lastResult: state.community.lastResult || state.daily.lastResult,
    };
  }

  function start() {
    // 两条独立定时器，各自读各自的开关与间隔；改掉旧的「启动 90 秒就弹窗」为延迟启动 15 分钟且首次先跑积分
    const dailyTimer = setInterval(() => {
      if (getConfig().accounts?.autoDailyCheckin === false) return;
      void runDailyNow({ force: false });
    }, Math.max(15, Number(getConfig().accounts?.autoDailyCheckinIntervalMinutes ?? 180)) * 60_000);
    dailyTimer.unref?.();

    const communityTimer = setInterval(() => {
      if (getConfig().accounts?.autoWinterCheckin !== true) return;
      void runCommunityNow({ force: false });
    }, Math.max(60, Number(getConfig().accounts?.autoCheckinIntervalMinutes ?? 360)) * 60_000);
    communityTimer.unref?.();

    const bootDaily = setTimeout(() => {
      if (getConfig().accounts?.autoDailyCheckin === false) return;
      void runDailyNow({ force: false });
    }, 12 * 60_000);
    bootDaily.unref?.();

    return () => { clearInterval(dailyTimer); clearInterval(communityTimer); clearTimeout(bootDaily); };
  }

  return { runOnce, runDailyNow, runCommunityNow, status, start };
}
