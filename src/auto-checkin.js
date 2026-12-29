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
import { ENDPOINTS } from './upstream.js';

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
  try {
    const out = execFileSync('pgrep', ['-f', 'office-raccoon|MacOS/商汤小浣熊'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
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
    for (let i = 0; i < 15 && isDesktopRunning(); i++) await new Promise((r) => setTimeout(r, 1000));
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
    const payload = `${JSON.stringify({ access_token: token, office_identity: 'personal' }, null, 2)}\n`;
    writeAuthFileAtomic(authPath, payload);
  };

  const current = await readDesktopAuth().catch(() => null);
  if (target.uid && current?.accountId && String(current.accountId) === String(target.uid)) {
    return {
      authPath,
      alreadyDesktop: true,
      restore: async () => {},
    };
  }

  writeToken(target.accessToken);
  let switched = null;
  for (let attempt = 0; attempt < 16; attempt++) {
    switched = await readDesktopAuth().catch(() => null);
    if (switched?.accessToken && (!target.uid || String(switched.accountId) === String(target.uid))) break;
    await new Promise((r) => setTimeout(r, 1800));
  }
  if (!switched?.accessToken || (target.uid && String(switched.accountId) !== String(target.uid))) {
    // 切不过去必须立刻还原原文件
    if (originalRaw !== null) {
      writeAuthFileAtomic(authPath, originalRaw);
    }
    throw new Error(`桌面客户端未能切换到账号 ${target.name || target.uid || ''}（返回 ${switched?.accountId || '未知'}）`);
  }
  logger?.info?.(`dsh-raccoon: 桌面客户端已切换到 ${target.name || target.uid}（原桌面账号 ${current?.accountId || '无'}）`);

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
export async function runOneActivityOnCurrentDesktop(token, baseUrl, deviceId, info, { logger, timeoutMs = 240_000 } = {}) {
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
  const link = `office-raccoon://scenario/?exampleId=${encodeURIComponent(task.example_id)}&source=checkin`;
  try { execFileSync('open', [link], { timeout: 15_000 }); } catch {}
  await new Promise((r) => setTimeout(r, 4500));

  const { ws, evalJs } = await connectDesktopPage();
  try {
    let clicked = false;
    for (let i = 0; i < 40; i++) {
      const res = await evalJs(`(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.getAttribute('aria-label') === '发送' && !b.disabled);
        const ed = document.querySelector('.desktop-composer [contenteditable=true], [contenteditable=true]');
        const txt = ed ? ed.innerText : '';
        if (!btn) return { clicked: false };
        if (txt.trim()) { btn.click(); return { clicked: true }; }
        return { clicked: false };
      })()`).catch(() => ({ clicked: false }));
      if (res?.clicked) { clicked = true; break; }
      if (i === 10) { try { execFileSync('open', [link], { timeout: 15_000 }); } catch {} }
      await new Promise((r) => setTimeout(r, 1000));
    }
    if (!clicked) throw new Error('未能在客户端页面触发打卡案例发送（可能有未发送草稿占用输入框）');

    logger?.info?.(`dsh-raccoon: 客户端已开始执行「${info.title || info.activityCode}」打卡案例（${task.name || task.example_id}）`);
    const deadline = Date.now() + timeoutMs;
    let after = info;
    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 5000));
      after = await probeActivity(token, baseUrl, info.activityCode, deviceId).catch(() => after);
      if (after.done) break;
      // 若客户端会话因 403 / 设备异常提前终止，避免空等 4 分钟：连续 3 次间隔检查仍 today 且本地已 error 时由日历状态继续兜底到 timeoutMs（上限内退出）。
    }
    return {
      ok: Boolean(after.done),
      already: false,
      activityCode: info.activityCode,
      status: after.status,
      consecutiveDays: after.consecutiveDays,
      message: after.done
        ? `打卡成功（连续 ${after.consecutiveDays} 天）`
        : `客户端已执行案例，当前日历状态 ${after.status}${after.status === 'today' ? '（该账号模型调用可能被拒，如设备信任异常需重新登录）' : ''}`,
    };
  } finally {
    ws.close();
  }
}

/** 兼容旧签名：给 token 本身所属的桌面登录态跑单个活动。 */
export async function runOneActivity(token, baseUrl, deviceId, info, opts = {}) {
  return runOneActivityOnCurrentDesktop(token, baseUrl, deviceId, info, opts);
}

/** 对「指定的一个账号」执行社区打卡：需要桌面切换时临时切换并在结束后恢复。 */
export async function runCommunityCheckinForAccount(account, activityCode, { baseUrl, getConfig, logger, switchDesktop = true } = {}) {
  const token = account.accessToken;
  const deviceId = account.device?.deviceId || '';
  const code = String(activityCode || '2026-winter');
  const info = await probeActivity(token, baseUrl, code, deviceId).catch((e) => ({
    activityCode: code, title: code, activityStatus: 'error', status: 'error', done: false, eligible: false, consecutiveDays: 0, message: String(e?.message || e),
  }));
  if (info.done) {
    return {
      ok: true, already: true, activityCode: code, title: info.title, activityStatus: info.activityStatus,
      status: info.status, consecutiveDays: info.consecutiveDays, message: `今天已打卡（连续 ${info.consecutiveDays} 天）`,
    };
  }
  if (!info.eligible) {
    const reason = info.activityStatus !== 'active' ? `活动未在进行中（${info.activityStatus || '未知'}）` : `今日状态 ${info.status}`;
    return { ok: false, skipped: true, activityCode: code, title: info.title, activityStatus: info.activityStatus, status: info.status, consecutiveDays: info.consecutiveDays, message: reason };
  }

  // 精确判断桌面当前 accountId（桌面已是该账号则直接执行，否则临时切换并在 finally 恢复）
  let desktopUid = '';
  try {
    const cred = readDesktopCredential();
    if (cred) {
      const r = await fetch(`${String(baseUrl).replace(/\/+$/, '')}${ENDPOINTS.userInfo}`, { headers: { Authorization: `Bearer ${cred.accessToken}` }, signal: AbortSignal.timeout(12_000) });
      const b = await r.json();
      desktopUid = String(b?.data?.id || '');
    }
  } catch {}
  const needSwitch = !desktopUid || !account.uid || desktopUid !== String(account.uid || account.id);
  const allowSwitch = switchDesktop !== false && (getConfig ? getConfig()?.accounts?.autoDesktopSwitchCheckin !== false : true);

  if (needSwitch && !allowSwitch) {
    return {
      ok: false, skipped: true, activityCode: code, title: info.title, status: info.status, consecutiveDays: info.consecutiveDays,
      message: `该账号未登录桌面客户端（当前桌面为另一账号），自动切换桌面账号已关闭`,
    };
  }

  let session = null;
  try {
    if (needSwitch) session = await switchDesktopAccount(account, { logger });
    return await runOneActivityOnCurrentDesktop(token, baseUrl, deviceId, info, { logger });
  } catch (error) {
    return {
      ok: false, activityCode: code, title: info.title, status: 'error', consecutiveDays: info.consecutiveDays,
      message: error instanceof Error ? error.message : String(error),
    };
  } finally {
    if (session) await session.restore().catch(() => null);
  }
}

/** 对「指定的一个账号」执行积分每日签到：优先切到桌面客户端点「领取积分」弹窗。 */
export async function runDailyClaimForAccount(account, { upstream, getConfig, logger, switchDesktop = true, onCurrentDesktop = false } = {}) {
  const baseUrl = getConfig ? getConfig().baseUrl : 'https://xiaohuanxiong.com';
  const status = await readDailyClaimStatus(account.accessToken, baseUrl, account.orgCode).catch((e) => ({ status: 'error', claimable: false, points: 0, message: String(e?.message || e) }));
  if (!status.claimable || status.status !== 'claimable') {
    return {
      ok: status.status === 'claimed',
      status: status.status === 'claimed' ? 'claimed' : status.status,
      points: status.points,
      message: status.status === 'claimed' ? '今日 300 分已领取' : (status.message || '今日暂无可领签到积分'),
    };
  }
  const allowSwitch = switchDesktop && (getConfig ? getConfig()?.accounts?.autoDesktopSwitchCheckin !== false : true);
  if (allowSwitch || onCurrentDesktop) {
    try {
      return await withDesktopLock(async () => {
        let session = null;
        try {
          if (!onCurrentDesktop) {
            session = await switchDesktopAccount({ ...account, uid: account.uid || account.id }, { logger });
          }
          return await runDailyClaimPopupOnDesktop(account, baseUrl, { logger });
        } finally {
          if (session) await session.restore().catch(() => null);
        }
      });
    } catch (e) {
      logger?.warn?.(`dsh-raccoon: 客户端弹窗领取积分异常，降级为纯接口预检：${e?.message || e}`);
    }
  }
  if (!upstream) {
    return { ok: false, status: 'need-captcha', points: status.points, message: `今日可领 ${status.points} 分（需阿里云滑块验证码，请到官网领取）` };
  }
  const cfg = getConfig ? getConfig() : { timeouts: { catalogMs: 20_000 } };
  const headers = {
    Authorization: `Bearer ${account.accessToken}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'x-raccoon-language': 'zh-CN',
  };
  try {
    const prep = await upstream.json(ENDPOINTS.dailyClaimPrepare, { method: 'POST', headers, body: {}, timeoutMs: cfg.timeouts.catalogMs, secrets: [account.accessToken] });
    if (!prep?.data?.claim_token) return { ok: false, status: 'unavailable', points: 0, message: '暂无可领签到积分' };
    return { ok: false, status: 'need-captcha', points: Number(prep.data.points ?? status.points), message: `今日可领 ${Number(prep.data.points ?? status.points)} 分（官方需滑块验证码，请到官网领取）` };
  } catch (e) {
    return { ok: false, status: 'need-captcha', points: status.points, message: `今日可领 ${status.points} 分（需验证码）：${String(e?.message || '').slice(0, 60)}` };
  }
}

/** 批量执行：对所有指定账号逐个查询状态，并执行需要执行的活动打卡/签到尝试。 */
export async function runBatchForAccounts(accounts, { activityCode = '2026-winter', getConfig, upstream, logger, runCommunity = true, runDaily = true, onProgress } = {}) {
  const baseUrl = getConfig ? getConfig().baseUrl : 'https://xiaohuanxiong.com';
  const results = [];
  for (const account of accounts) {
    const label = account.remark || account.phone || account.name || account.id;
    onProgress?.({ accountId: account.id, label, phase: 'start', total: accounts.length, done: results.length });
    const row = { id: account.id, uid: account.uid || account.id, label };
    if (runCommunity) {
      row.community = await runCommunityCheckinForAccount(account, activityCode, { baseUrl, getConfig, logger }).catch((e) => ({ ok: false, message: String(e?.message || e) }));
      onProgress?.({ accountId: account.id, label, phase: 'community', result: row.community, total: accounts.length, done: results.length + 1 });
    }
    if (runDaily && getConfig().accounts?.autoDailyCheckin !== false) {
      row.daily = await runDailyClaimForAccount(account, { upstream, getConfig, logger, switchDesktop: true }).catch((e) => ({ ok: false, status: 'error', message: String(e?.message || e) }));
    }
    results.push(row);
  }
  return {
    ok: results.every((r) => (r.community ? r.community.ok || r.community.skipped : true)),
    results,
    ranAt: new Date().toISOString(),
  };
}

export function createAutoCheckin({ getConfig, logger, pool, upstream }) {
  const state = { running: false, lastRunAt: '', lastResult: null };
  let inFlight = null;

  async function runOnce({ force = false, accountIds = null, activityCode = '2026-winter', includeDaily = true } = {}) {
    if (inFlight) return inFlight;
    const cfg = getConfig();
    if (!cfg.enabled) return { ok: false, skipped: true, reason: '插件已停用' };

    inFlight = (async () => {
      state.running = true;
      await pool?.load?.().catch(() => undefined);
      const all = (pool?.list?.() || []).filter((a) => !a.disabled);
      const targets = Array.isArray(accountIds) && accountIds.length > 0
        ? all.filter((a) => accountIds.includes(a.id))
        : all;
      if (targets.length === 0) {
        const empty = { ok: false, skipped: true, reason: pool ? '账号池中没有可执行的账号' : '账号池未挂载', results: [] };
        state.lastResult = empty;
        return empty;
      }
      const summary = await runBatchForAccounts(targets, {
        activityCode,
        getConfig,
        upstream,
        logger,
        runCommunity: true,
        runDaily: includeDaily && cfg.accounts?.autoDailyCheckin !== false,
      });
      state.lastRunAt = summary.ranAt;
      state.lastResult = summary;
      if (summary.ok) logger?.info?.(`dsh-raccoon: 按账号批量签到/打卡完成（${targets.length} 个账号）`);
      return summary;
    })().finally(() => {
      state.running = false;
      inFlight = null;
    });
    return inFlight;
  }

  function status() {
    const codes = [...new Set([...DEFAULT_ACTIVITY_CODES, ...(getConfig().accounts?.checkinActivityCodes || [])])];
    return {
      enabled: getConfig().accounts?.autoWinterCheckin !== false,
      intervalMinutes: Number(getConfig().accounts?.autoCheckinIntervalMinutes ?? 30),
      monitoredActivities: codes,
      running: state.running,
      lastRunAt: state.lastRunAt,
      lastResult: state.lastResult,
    };
  }

  function start() {
    const tick = () => {
      if (getConfig().accounts?.autoWinterCheckin === false) return;
      void runOnce();
    };
    const minutes = Math.max(5, Number(getConfig().accounts?.autoCheckinIntervalMinutes ?? 30));
    const timer = setInterval(tick, minutes * 60_000);
    timer.unref?.();
    const first = setTimeout(tick, 90_000);
    first.unref?.();
    return () => { clearInterval(timer); clearTimeout(first); };
  }

  return { runOnce, status, start };
}
