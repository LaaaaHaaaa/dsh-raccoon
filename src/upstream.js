/**
 * 小浣熊官方接口的「形状」：路径、请求头、设备画像、会话 id、JWT 解析。
 *
 * 全部照官方客户端对齐，依据见 workbuddy2api-panel 的 docs/official-client.md
 *（只参考其协议分析，不复制其代码）：
 *  - 控制面（认证 / 刷新 / 用户信息 / 设备 / 目录 / 积分）走 Electron 41 + Node 24 undici 形状；
 *  - 推理面走内置 box-agent-acp（httpx + openai 2.8.0）形状。
 */

import crypto from 'node:crypto';

export const UPSTREAM_DEFAULT_BASE = 'https://xiaohuanxiong.com';

export const ENDPOINTS = Object.freeze({
  authorize: '/authorize',
  loginWithCode: '/api/web/auth/v1/login_with_authorization_code',
  loginWithQrCode: '/api/web/auth/v1/login_with_qrcode_code',
  sendSms: '/api/web/auth/v1/send_sms',
  loginWithSms: '/api/web/auth/v1/login_with_sms',
  refresh: '/api/web/auth/v1/refresh',
  userInfo: '/api/web/auth/v1/user_info',
  bindDevice: '/api/web/auth/v1/devices_current_bind',
  deviceHeartbeat: '/api/web/auth/v1/devices_current_heartbeat',
  desktopGrant: '/api/web/desktop/v1/login/points/grant',
  mobileGrant: '/api/web/mobile/v1/login/points/grant',
  modelCatalog: '/api/web/llm/v2/model_catalog',
  qrCreate: '/api/iam/v1/auth/mp/qrcode',
  qrPoll: '/api/iam/v1/auth/mp/qrcode/login',
  settingInfo: '/api/web/office/v3/setting_info',
  bills: '/api/web/points/v2/bills',
  tasks: '/api/web/points/v1/tasks',
  dailyClaimPrepare: '/api/web/points/v2/daily-claim/prepare',
  dailyClaim: '/api/web/points/v2/daily-claim',
  // 社区打卡活动（不同 origin：community.xiaohuanxiong.com；路径按 activityCode 动态拼接）
  activityCalendar: '/api/web/community/v1/activities/2026-winter/checkin/calendar',
  activityCalendarPath: (code = '2026-winter') => `/api/web/community/v1/activities/${encodeURIComponent(code)}/checkin/calendar`,
  activityMetaPath: (code = '2026-winter') => `/api/web/community/v1/activities/${encodeURIComponent(code)}`,
  activityConsent: '/api/web/community/v1/winter/consent',
  activityConsentPath: (code = '2026-winter') => (code === '2026-winter'
    ? '/api/web/community/v1/winter/consent'
    : `/api/web/community/v1/${encodeURIComponent(code)}/consent`),
  activityCases: '/api/web/office/v3/activity_cases',
  localTurns: '/api/web/office/v3/activity_cases/local_turns',
  balance: '/api/web/points/v1/balance',
  chatCompletions: '/api/web/llm/v2/chat/completions',
});

/** 官方短信登录的 AES-128-CFB 参数加密（对齐官方前端：key='senseraccoon2023'，随机 16 字节 IV，输出 base64(iv + 密文)）。 */
export function encryptAuthField(value, secret = 'senseraccoon2023') {
  const key = Buffer.from(secret, 'utf8');
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-128-cfb', key, iv);
  cipher.setAutoPadding(false);
  const encrypted = Buffer.concat([cipher.update(String(value), 'utf8'), cipher.final()]);
  return Buffer.concat([iv, encrypted]).toString('base64');
}

/** 官方短信登录阿里云滑块参数（对齐官方登录页常量模块 43091）。 */
export const SMS_CAPTCHA = Object.freeze({
  sceneId: '1pkmy0x3',
  prefix: 'hk1r5l',
});

export const CLIENT = Object.freeze({
  version: '1.3.2',
  name: '@raccoon/office-desktop',
  channel: 'official',
  agentUserAgent: 'AsyncOpenAI/Python 2.8.0',
  agentSdkVersion: '2.8.0',
  agentPythonVersion: '3.12.16',
  agentTitle: 'Box-Agent',
});

/** 取本机设备画像（macOS / Linux / Windows 都归一成官方认的三个值）。 */
export function detectMachineProfile(overrides = {}) {
  const platform = process.platform;
  const os = platform === 'darwin' ? 'macos' : platform === 'win32' ? 'windows' : 'linux';
  const arch = process.arch === 'arm64' ? 'arm64' : 'x64';
  const osVersion = overrides.osVersion
    || (os === 'macos' ? '14.5.0' : os === 'windows' ? '10.0.22631' : '6.12.0');
  return {
    os: overrides.os || os,
    arch: overrides.arch || arch,
    osVersion,
    hostname: overrides.hostname || `raccoon-${crypto.randomUUID().replace(/-/g, '').slice(0, 8)}`,
  };
}

/** 补齐 / 收敛一个账号的设备画像（已有值一律保留，绝不覆盖）。 */
export function normalizeDeviceProfile(profile = {}) {
  const fallback = detectMachineProfile();
  const os = ['linux', 'windows', 'macos'].includes(String(profile.os))
    ? String(profile.os)
    : fallback.os;
  const arch = profile.arch === 'arm64' || profile.arch === 'x64' ? profile.arch : fallback.arch;
  const deviceId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(profile.deviceId || ''))
    ? String(profile.deviceId)
    : crypto.randomUUID();
  return {
    deviceId,
    os,
    arch,
    osVersion: String(profile.osVersion || '').trim() || fallback.osVersion,
    hostname: String(profile.hostname || '').trim() || `raccoon-${deviceId.replace(/-/g, '').slice(0, 8)}`,
    trustedDeviceId: String(profile.trustedDeviceId || '').trim(),
  };
}

function desktopPlatform(device) {
  return `desktop-${device.os}`;
}

function agentPlatform(device) {
  return `desktop-${device.os}-${device.arch}`;
}

function stainlessOs(device) {
  return device.os === 'windows' ? 'Windows' : device.os === 'macos' ? 'MacOS' : 'Linux';
}

/**
 * 控制面请求头（Electron/undici 形状）。
 * @param deps.token 访问令牌
 * @param deps.orgCode 企业组织码（个人号为空）
 * @param deps.json 是否带 content-type
 */
export function desktopHeaders({ token = '', orgCode = '', json = false } = {}) {
  const headers = {
    connection: 'keep-alive',
    accept: '*/*',
    'accept-language': '*',
    'sec-fetch-mode': 'cors',
    'user-agent': 'node',
    'accept-encoding': 'br, gzip, deflate',
  };
  if (json) headers['content-type'] = 'application/json';
  if (token !== '') headers.authorization = `Bearer ${token}`;
  const org = String(orgCode || '').trim();
  if (org !== '' && org !== 'personal') headers['x-org-code'] = org;
  return headers;
}

/**
 * 网页/业务请求头（浏览器与桌面壳共用的那套）：语言、客户端平台、版本、origin。
 * 签到状态、账单、扫码创码这类业务接口用它。
 */
export function webHeaders(token = '', orgCode = '') {
  const headers = {
    accept: 'application/json',
    'x-raccoon-language': 'zh-CN',
    'x-client-platform': process.platform === 'darwin' ? 'desktop-macos' : process.platform === 'win32' ? 'desktop-windows' : 'desktop-linux',
    'x-client-version': 'v1.0.35',
    'x-org-code': String(orgCode || '').trim() === 'personal' ? '' : String(orgCode || '').trim(),
    origin: 'https://xiaohuanxiong.com',
    'user-agent': 'node',
  };
  if (token !== '') headers.authorization = `Bearer ${token}`;
  return headers;
}

/** 社区域名（由主站派生：xiaohuanxiong.com → community.xiaohuanxiong.com）。 */
export function communityOriginOf(site) {
  try {
    const url = new URL(String(site || 'https://xiaohuanxiong.com'));
    const host = url.hostname;
    if (host.startsWith('community.')) return `${url.protocol}//${host}`;
    return `${url.protocol}//community.${host}`;
  } catch {
    return 'https://community.xiaohuanxiong.com';
  }
}

/** 北京时间当天日期（YYYY-MM-DD）。 */
export function todayInShanghai() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(Date.now());
}

/** 二维码内容（微信扫的那个地址）。 */
export function qrContentOf(scanPath, code, site = 'https://xiaohuanxiong.com') {
  try {
    const url = new URL(scanPath, site);
    url.search = '';
    url.searchParams.set('code', code);
    url.searchParams.set('appname', '商汤小浣熊');
    url.searchParams.set('source', 'platform');
    return url.href;
  } catch {
    return `${site}${scanPath}?code=${encodeURIComponent(code)}&appname=${encodeURIComponent('商汤小浣熊')}&source=platform`;
  }
}

/** 可信设备绑定 / 心跳头（对齐 desktopTrustedDeviceApi.js）。 */
export function trustedDeviceHeaders(device, token) {
  return {
    ...desktopHeaders({ token, json: true }),
    'x-client-platform': desktopPlatform(device),
    'x-client-device-id': device.deviceId,
    'x-client-version': CLIENT.version,
    'x-request-id': crypto.randomUUID(),
  };
}

/** 桌面端首次登录积分发放头（版本号带 v 前缀）。 */
export function desktopGrantHeaders(device, token, orgCode) {
  const headers = {
    ...desktopHeaders({ token }),
    'x-client-platform': desktopPlatform(device),
    'x-client-version': `v${CLIENT.version}`,
  };
  const org = String(orgCode || '').trim();
  if (org !== '' && org !== 'personal') headers['x-org-code'] = org;
  return headers;
}

/** 移动端领分头（官方 Android 1.1.4 Capacitor WebView 形状）。 */
export function mobileGrantHeaders(device, token, orgCode, installId) {
  const headers = {
    accept: '*/*',
    'accept-encoding': 'gzip, deflate, br',
    'accept-language': 'zh-CN,zh;q=0.9',
    origin: 'https://localhost',
    referer: 'https://localhost/',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'cross-site',
    'user-agent': 'Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A.241005.015; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.200 Mobile Safari/537.36',
    'x-client-platform': 'app-android',
    'x-client-version': 'v1.1.4',
    'x-client-device-id': installId,
    'x-raccoon-language': 'zh',
    'x-requested-with': 'com.xiaohuanxiong.office',
    authorization: `Bearer ${token}`,
  };
  const org = String(orgCode || '').trim();
  if (org !== '' && org !== 'personal') headers['x-org-code'] = org;
  return headers;
}

/**
 * 推理面请求头（openai 2.8.0 / httpx 形状）。大小写与线序都照官方。
 */
export function agentHeaders(device, { token, orgCode, sessionId, turnId }) {
  const headers = {
    'accept-encoding': 'gzip, deflate',
    connection: 'keep-alive',
    accept: 'application/json',
    'content-type': 'application/json',
    'user-agent': CLIENT.agentUserAgent,
    'X-Stainless-Lang': 'python',
    'X-Stainless-Package-Version': CLIENT.agentSdkVersion,
    'X-Stainless-OS': stainlessOs(device),
    'X-Stainless-Arch': device.arch,
    'X-Stainless-Runtime': 'CPython',
    'X-Stainless-Runtime-Version': CLIENT.agentPythonVersion,
    authorization: `Bearer ${token}`,
    'X-Stainless-Async': 'async:asyncio',
    'X-RACCOON-Session-ID': sessionId,
    'X-RACCOON-Turn-ID': turnId,
    'X-RACCOON-Title': CLIENT.agentTitle,
    'x-client-name': CLIENT.name,
    'x-client-platform': agentPlatform(device),
    'x-client-version': `v${CLIENT.version}`,
    'x-client-os-version': device.osVersion,
    'x-client-channel': CLIENT.channel,
    'X-Stainless-Raw-Response': 'true',
    'x-stainless-retry-count': '0',
    'x-stainless-read-timeout': '1200.0',
  };
  const org = String(orgCode || '').trim();
  if (org !== '' && org !== 'personal') headers['x-org-code'] = org;
  return headers;
}

/** DSH 会话 id → 官方 `acp-v1-<base64(uuid)>` 形状（同会话稳定）。 */
export function formatSessionId(session) {
  const raw = String(session || '').trim();
  if (raw.startsWith('acp-v1-') && raw.length > 12 && !/[\r\n]/.test(raw)) return raw;
  let uuid;
  if (raw === '') {
    uuid = crypto.randomUUID();
  } else {
    const sum = crypto.createHash('sha256').update(`raccoon-session:${raw}`).digest();
    const bytes = Buffer.from(sum.subarray(0, 16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = bytes.toString('hex');
    uuid = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
  }
  return `acp-v1-${Buffer.from(uuid, 'utf8').toString('base64')}`;
}

export function newTurnId() {
  return `turn-${crypto.randomUUID()}`;
}

/** 登录授权页地址（浏览器 loopback 授权）。 */
export function buildAuthorizeUrl({ baseUrl, redirect, state, appName = '商汤小浣熊' }) {
  const params = new URLSearchParams({
    login_source: 'desktop',
    appname: appName,
    desktop_callback: 'loopback',
    redirect,
    state,
  });
  return `${String(baseUrl || UPSTREAM_DEFAULT_BASE).replace(/\/+$/, '')}${ENDPOINTS.authorize}?${params.toString()}`;
}

/** 解 JWT payload（失败返回 null）。 */
export function decodeJwtPayload(token) {
  const parts = String(token || '').trim().split('.');
  if (parts.length < 2) return null;
  try {
    const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
    const parsed = JSON.parse(raw);
    return parsed !== null && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/** 令牌到期时间（Unix 秒）；非 JWT 或缺失返回 0。 */
export function tokenExpiry(token) {
  const claims = decodeJwtPayload(token);
  const exp = Number(claims?.exp);
  return Number.isFinite(exp) && exp > 0 ? Math.round(exp) : 0;
}

/** 企业 IAM 令牌：不支持自动刷新，只能重新登录。 */
export function isIamToken(token) {
  const raw = String(token || '').trim();
  if (raw.startsWith('iam_')) return true;
  const claims = decodeJwtPayload(raw);
  const iss = String(claims?.iss || '');
  return iss.endsWith('/iam');
}

/** 从用户信息响应里抽出账号画像。 */
export function parseUserInfo(data) {
  const source = data !== null && typeof data === 'object' ? data : {};
  const id = source.id ?? source.uid ?? source.user_id;
  const uid = typeof id === 'number' ? String(id) : String(id ?? '').trim();
  const identity = String(source.office_identity || '').trim();
  const trusted = source.trusted_device !== null && typeof source.trusted_device === 'object' ? source.trusted_device : {};
  return {
    uid,
    name: String(source.name || source.nickname || '').trim(),
    phone: String(source.phone || source.mobile || '').trim(),
    nationCode: String(source.nation_code || source.nationCode || '').trim(),
    orgCode: identity === 'personal' ? '' : identity,
    trustedDeviceId: String(trusted.device_id || '').trim(),
    avatar: String(source.avatar || source.avatar_url || '').trim(),
  };
}
