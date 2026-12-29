/**
 * 插件内登录：浏览器 loopback 授权。
 *
 * 流程（对齐官方桌面端）：
 *   1. 插件在 127.0.0.1:<port> 起一个一次性回调服务，生成带 state 的授权页地址；
 *   2. 用户在浏览器打开该地址并登录，官方登录完成后 302 回
 *      `http://127.0.0.1:<port>/auth/callback?code=...&state=...`；
 *   3. 插件用 code 调 `POST /api/web/auth/v1/login_with_authorization_code` 换双令牌；
 *   4. 用令牌取用户信息（拿 uid / 昵称 / 组织 / 可信设备）、绑定设备、领桌面端登录积分；
 *   5. 凭据写进账号池（DSH credentials 或本机文件）。
 *
 * 也支持「手动粘贴授权码」，用于 DSH 跑在服务器、浏览器不在同一台机器的情况。
 */

import crypto from 'node:crypto';
import http from 'node:http';
import {
  ENDPOINTS,
  SMS_CAPTCHA,
  buildAuthorizeUrl,
  desktopHeaders,
  encryptAuthField,
  normalizeDeviceProfile,
  parseUserInfo,
  qrContentOf,
  tokenExpiry,
  webHeaders,
} from './upstream.js';
import { UPSTREAM_CODE, UpstreamError, redact } from './http.js';

const CALLBACK_PATH = '/auth/callback';

const SUCCESS_HTML = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<title>商汤小浣熊 · 授权完成</title>
<style>body{font:14px/1.7 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;margin:0;height:100vh;display:grid;place-items:center;background:#0f1115;color:#e8eaed}
.card{max-width:420px;padding:32px 36px;border:1px solid #2a2f3a;border-radius:14px;background:#161a21;text-align:center}
h1{font-size:17px;margin:0 0 10px}p{margin:0;color:#9aa3b2}</style></head>
<body><div class="card"><h1>已收到授权，可以关闭此页面</h1><p>回到 DeepSeek Harness 的「设置 → 商汤小浣熊」查看登录结果。</p></div></body></html>`;

const FAIL_HTML = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>授权失败</title>
<style>body{font:14px/1.7 -apple-system,sans-serif;margin:0;height:100vh;display:grid;place-items:center;background:#0f1115;color:#e8eaed}
.card{max-width:420px;padding:32px 36px;border:1px solid #3a2a2a;border-radius:14px;background:#1c1618;text-align:center}</style></head>
<body><div class="card"><h1>授权未完成</h1><p>__REASON__</p></div></body></html>`;

/**
 * 创建登录管理器。
 * @param deps.upstream
 * @param deps.pool 账号池
 * @param deps.getConfig
 * @param deps.logger
 */
export function createLoginManager({ upstream, pool, getConfig, logger }) {
  /** sessionId → 会话 */
  const sessions = new Map();

  function gc() {
    const now = Date.now();
    for (const [id, session] of sessions) {
      if (session.expiresAt <= now && session.status === 'pending') {
        session.status = 'expired';
        session.message = '登录会话已过期，请重新发起';
        closeServer(session);
      }
      if (session.expiresAt + 10 * 60_000 <= now) sessions.delete(id);
    }
  }

  function closeServer(session) {
    const server = session.server;
    session.server = null;
    if (server !== null) {
      try {
        server.close();
      } catch {
        /* 已关闭 */
      }
    }
  }

  /** 起本地回调服务；端口被占用就换随机端口。 */
  function listen(port) {
    return new Promise((resolve, reject) => {
      const server = http.createServer();
      const onError = (error) => {
        server.removeListener('error', onError);
        if (error?.code === 'EADDRINUSE' && port !== 0) {
          listen(0).then(resolve, reject);
          return;
        }
        reject(error);
      };
      server.once('error', onError);
      server.listen(port, '127.0.0.1', () => {
        server.removeListener('error', onError);
        resolve(server);
      });
    });
  }

  /** 发起登录：返回面板要展示的授权地址与会话 id。 */
  async function start({ expectedPhone = '' } = {}) {
    gc();
    const cfg = getConfig();
    const sessionId = crypto.randomUUID();
    const state = crypto.randomBytes(32).toString('hex');
    const server = await listen(cfg.login.callbackPort);
    const port = server.address().port;
    const redirect = `http://127.0.0.1:${port}${CALLBACK_PATH}`;
    const session = {
      id: sessionId,
      state,
      port,
      redirect,
      authorizeUrl: buildAuthorizeUrl({ baseUrl: cfg.baseUrl, redirect, state, appName: cfg.login.appName }),
      createdAt: Date.now(),
      expiresAt: Date.now() + Math.max(1, cfg.login.sessionTtlMinutes) * 60_000,
      status: 'pending',
      message: '',
      account: null,
      server,
      expectedPhone: String(expectedPhone || '').replace(/\D/g, ''),
    };
    sessions.set(sessionId, session);

    server.on('request', (req, res) => {
      const url = new URL(req.url ?? '/', `http://127.0.0.1:${port}`);
      if (url.pathname !== CALLBACK_PATH) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end('not found');
        return;
      }
      const repliedState = url.searchParams.get('state') ?? '';
      const code = url.searchParams.get('code') ?? '';
      if (repliedState !== session.state) {
        res.writeHead(400, { 'content-type': 'text/html; charset=utf-8' });
        res.end(FAIL_HTML.replace('__REASON__', 'state 校验失败，可能是伪造的回调，请重新发起登录。'));
        return;
      }
      if (code === '') {
        const error = url.searchParams.get('error') ?? url.searchParams.get('error_description') ?? '授权页没有返回 code';
        res.writeHead(400, { 'content-type': 'text/html; charset=utf-8' });
        res.end(FAIL_HTML.replace('__REASON__', escapeHtml(error)));
        session.status = 'error';
        session.message = error;
        closeServer(session);
        return;
      }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      res.end(SUCCESS_HTML);
      closeServer(session);
      void completeWithCode(session, code);
    });

    logger?.info?.(`dsh-raccoon: 已启动登录回调 127.0.0.1:${port}`);
    return {
      sessionId,
      authorizeUrl: session.authorizeUrl,
      redirect,
      port,
      expiresAt: session.expiresAt,
    };
  }

  /** 用授权码完成登录（回调与手动粘贴共用）。 */
  async function completeWithCode(session, code) {
    session.status = 'exchanging';
    session.message = '';
    const cfg = getConfig();
    try {
      const payload = await upstream.json(ENDPOINTS.loginWithCode, {
        method: 'POST',
        headers: desktopHeaders({ json: true }),
        body: { authorization_code: code },
        timeoutMs: cfg.timeouts.catalogMs,
      });
      const data = payload?.data !== null && typeof payload?.data === 'object' ? payload.data : {};
      const accessToken = String(data.access_token || data.accessToken || '').trim();
      if (accessToken === '') {
        throw new UpstreamError('授权响应缺少 access_token', { code: UPSTREAM_CODE.INVALID_RESPONSE });
      }
      const refreshToken = String(data.refresh_token || data.refreshToken || '').trim();
      const expiresAt = tokenExpiry(accessToken) || Math.floor(Date.now() / 1000) + 3_600;

      const infoPayload = await upstream.json(ENDPOINTS.userInfo, {
        headers: desktopHeaders({ token: accessToken }),
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [accessToken],
      });
      const info = parseUserInfo(infoPayload?.data);
      if (info.uid === '') {
        throw new UpstreamError('用户信息缺少账号 id', { code: UPSTREAM_CODE.INVALID_RESPONSE });
      }
      if (session.expectedPhone && info.phone !== session.expectedPhone) {
        throw new UpstreamError(`本次登录回来的是手机号 ${info.phone || '未知'}，不是期望的 ${session.expectedPhone}（可能授权页直接用了浏览器里已登录的账号）。请在授权页先切换账号/退出当前登录，再用 ${session.expectedPhone} 的手机验证码登录。`, { code: UPSTREAM_CODE.INVALID_REQUEST });
      }
      // 同一账号重登时保留原有稳定 deviceId，避免每次随机换设备 ID 导致设备画像漂移
      const existingForCode = (pool.list?.() || []).find((a) => a.id === info.uid || a.uid === info.uid);
      const keptDeviceId = existingForCode?.device?.deviceId || undefined;

      const account = await pool.upsert({
        id: info.uid,
        uid: info.uid,
        name: info.name || `小浣熊 ${info.uid.slice(-6)}`,
        phone: info.phone,
        orgCode: info.orgCode,
        avatar: info.avatar,
        accessToken,
        refreshToken,
        expiresAt,
      device: normalizeDeviceProfile({ ...(keptDeviceId ? { deviceId: keptDeviceId } : {}), trustedDeviceId: info.trustedDeviceId }),
        lastProbe: { outcome: 'ok', message: '登录成功', atMs: Date.now() },
        createdAt: Math.floor(Date.now() / 1000),
        lastRefreshAt: Math.floor(Date.now() / 1000),
        lastError: '',
        grantedDesktop: false,
        iam: refreshToken === '',
      });

      // 绑定可信设备 + 领桌面登录积分：都失败也不阻断登录。
      await pool.bindDevice(account.id).catch((error) => {
        logger?.warn?.(`dsh-raccoon: 绑定可信设备失败（忽略）${error?.message ?? error}`);
      });
      await pool.grantDesktopPoints(account.id).catch(() => null);
      await pool.fetchBalance(account.id).catch(() => null);

      session.status = 'success';
      session.account = pool.views().find((view) => view.id === account.id) ?? null;
      logger?.info?.(`dsh-raccoon: 登录成功 ${account.name}（${account.id}）`);
    } catch (error) {
      session.status = 'error';
      session.message = redact(error instanceof Error ? error.message : String(error));
      logger?.warn?.(`dsh-raccoon: 登录失败 ${session.message}`);
    }
  }

  /** 手动粘贴授权码（服务器部署 / 回调不通时）。 */
  async function submitCode(rawCode) {
    gc();
    const code = String(rawCode ?? '').trim();
    if (code === '') throw new UpstreamError('授权码不能为空', { code: UPSTREAM_CODE.INVALID_REQUEST });
    // 允许整段回调地址直接贴进来
    let parsed = code;
    if (/^https?:\/\//i.test(code)) {
      try {
        parsed = new URL(code).searchParams.get('code') ?? '';
      } catch {
        parsed = '';
      }
    }
    if (parsed === '') throw new UpstreamError('没能从这段内容里读到 code 参数', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const sessionId = crypto.randomUUID();
    const session = {
      id: sessionId,
      state: '',
      port: 0,
      redirect: '',
      authorizeUrl: '',
      createdAt: Date.now(),
      expiresAt: Date.now() + 5 * 60_000,
      status: 'exchanging',
      message: '',
      account: null,
      server: null,
    };
    sessions.set(sessionId, session);
    await completeWithCode(session, parsed);
    return {
      sessionId,
      status: session.status,
      message: session.message,
      account: session.account,
    };
  }

  /** 查登录状态。 */
  function poll(sessionId) {
    gc();
    const session = sessions.get(String(sessionId ?? ''));
    if (session === undefined) {
      return { status: 'unknown', message: '登录会话不存在或已过期，请重新发起', account: null };
    }
    return {
      status: session.status,
      message: session.message,
      account: session.account,
      authorizeUrl: session.authorizeUrl,
      redirect: session.redirect,
      expiresAt: session.expiresAt,
    };
  }

  function cancel(sessionId) {
    const session = sessions.get(String(sessionId ?? ''));
    if (session === undefined) return false;
    session.status = 'cancelled';
    closeServer(session);
    return true;
  }

  /** —— 微信扫码登录 —— */
  const qrSessions = new Map();

  /** 发起扫码：向 IAM 要服务端签发的二维码。 */
  async function startQr() {
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.qrCreate, {
      method: 'POST',
      headers: webHeaders(),
      body: {},
      timeoutMs: cfg.timeouts.catalogMs,
    });
    const data = payload?.data ?? {};
    const code = String(data.qrcode_code ?? '').trim();
    const scanPath = String(data.scan_path ?? '').trim();
    if (code === '' || scanPath === '' || !scanPath.startsWith('/')) {
      throw new UpstreamError('上游返回了无效的扫码地址', { code: UPSTREAM_CODE.INVALID_RESPONSE });
    }
    const sessionId = crypto.randomUUID();
    const expiresInSec = Number(data.expires_in ?? 300) || 300;
    const session = {
      id: sessionId,
      code,
      content: qrContentOf(scanPath, code, cfg.baseUrl),
      expiresAt: Date.now() + expiresInSec * 1000,
      pollIntervalMs: Math.min(10_000, Math.max(1_000, Number(data.poll_interval ?? 2) * 1000)),
      status: 'pending',
      message: '',
      account: null,
    };
    qrSessions.set(sessionId, session);
    logger?.info?.(`dsh-raccoon: 已创建扫码会话 ${sessionId.slice(0, 8)}（${expiresInSec}s）`);
    return { sessionId, content: session.content, expiresAt: session.expiresAt, pollIntervalMs: session.pollIntervalMs };
  }

  /** 轮询扫码状态；成功时把令牌收进账号池。 */
  async function pollQr(sessionId) {
    const session = qrSessions.get(String(sessionId ?? ''));
    if (session === undefined) return { status: 'unknown', message: '扫码会话不存在或已过期', account: null };
    if (session.status === 'success' || session.status === 'error' || session.status === 'expired') {
      return { status: session.status, message: session.message, account: session.account };
    }
    if (Date.now() > session.expiresAt) {
      session.status = 'expired';
      session.message = '二维码已过期，请重新获取';
      return { status: session.status, message: session.message, account: null };
    }
    const cfg = getConfig();
    let payload;
    try {
      payload = await upstream.json(ENDPOINTS.qrPoll, {
        method: 'POST',
        headers: webHeaders(),
        body: { qrcode_code: session.code },
        timeoutMs: cfg.timeouts.catalogMs,
      });
    } catch (error) {
      // 一次抖动不能杀死正在进行的扫码。
      return { status: 'pending', message: error instanceof Error ? error.message : String(error), account: null };
    }
    const data = payload?.data ?? {};
    const status = String(data.status ?? '');
    if (status === 'success') {
      const accessToken = String(data.access_token ?? '').replace(/^Bearer\s+/i, '').trim();
      if (accessToken === '') {
        session.status = 'error';
        session.message = '扫码成功但响应里没有访问令牌';
        return { status: session.status, message: session.message, account: null };
      }
      try {
        const account = await finishWithToken(accessToken, String(data.refresh_token ?? ''), { source: 'qr' });
        session.status = 'success';
        session.account = account;
        logger?.info?.(`dsh-raccoon: 扫码登录成功 ${account?.name ?? ''}`);
      } catch (error) {
        session.status = 'error';
        session.message = error instanceof Error ? error.message : String(error);
      }
      return { status: session.status, message: session.message, account: session.account };
    }
    if (status === 'canceled') {
      session.status = 'error';
      session.message = '你在手机上取消了这次授权';
      return { status: session.status, message: session.message, account: null };
    }
    return { status: 'pending', message: status === 'logging' ? '已扫码，等待确认' : '', account: null };
  }

  /** 拿一个 access token 完成「取用户信息 → 绑设备 → 领积分 → 入池」。 */
  async function finishWithToken(accessToken, refreshToken, { source = 'login', device = undefined, phone = '' } = {}) {
    const cfg = getConfig();
    const infoPayload = await upstream.json(ENDPOINTS.userInfo, {
      headers: desktopHeaders({ token: accessToken }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [accessToken],
    });
    const info = parseUserInfo(infoPayload?.data);
    if (info.uid === '') throw new UpstreamError('用户信息缺少账号 id', { code: UPSTREAM_CODE.INVALID_RESPONSE });
    // 同一账号重登时保留原有稳定 deviceId（不要每次重新随机生成导致设备画像漂移），仅首次登录生成。
    const existing = pool.get?.(info.uid) || (pool.list?.() || []).find((a) => a.uid === info.uid);
    const mergedDevice = {
      ...(existing?.device ?? {}),
      ...(device ?? {}),
      deviceId: device?.deviceId || existing?.device?.deviceId || device?.device_id || undefined,
      trustedDeviceId: info.trustedDeviceId || existing?.device?.trustedDeviceId || '',
    };
    const account = await pool.upsert({
      id: info.uid,
      uid: info.uid,
      name: info.name || `小浣熊 ${info.uid.slice(-6)}`,
      phone: info.phone || phone,
      orgCode: info.orgCode,
      avatar: info.avatar,
      accessToken,
      refreshToken,
      expiresAt: tokenExpiry(accessToken) || Math.floor(Date.now() / 1000) + 3_600,
      device: normalizeDeviceProfile(mergedDevice),
      source,
      inPool: true,
      createdAt: Math.floor(Date.now() / 1000),
      lastRefreshAt: Math.floor(Date.now() / 1000),
      lastError: '',
      grantedDesktop: false,
      iam: refreshToken === '',
      lastProbe: { outcome: 'ok', message: '登录成功', atMs: Date.now() },
    });
    await pool.bindDevice(account.id).catch(() => undefined);
    await pool.grantDesktopPoints(account.id).catch(() => null);
    await pool.fetchBalance(account.id).catch(() => null);
    return pool.views().find((view) => view.id === account.id) ?? null;
  }

  /**
   * 发送手机登录短信验证码。阿里云滑块通过本机弹出的官方域名窗口完成，
   * 由登录管理器通过环境变量或注入回调拿到 captchaParam 后调用。
   */
  async function sendSmsCode({ phone, nationCode = '86', captchaParam = '', userAgent = '' } = {}) {
    const cleanPhone = String(phone || '').replace(/\D/g, '');
    if (!/^1[3-9]\d{9}$/.test(cleanPhone) && String(nationCode) === '86') {
      throw new UpstreamError('请输入正确的 11 位大陆手机号', { code: UPSTREAM_CODE.INVALID_REQUEST });
    }
    if (!cleanPhone) throw new UpstreamError('手机号不能为空', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const body = {
      nation_code: String(nationCode || '86'),
      phone: encryptAuthField(cleanPhone),
      captcha_param: String(captchaParam || ''),
    };
    const ua = String(userAgent || 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36');
    try {
      const payload = await upstream.json(ENDPOINTS.sendSms, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json',
          'user-agent': ua,
          origin: cfg.baseUrl || 'https://xiaohuanxiong.com',
          referer: `${cfg.baseUrl || 'https://xiaohuanxiong.com'}/login`,
          'x-raccoon-language': 'zh-CN',
        },
        body,
        timeoutMs: cfg.timeouts.catalogMs,
      });
      return { ok: true, data: payload?.data ?? {} };
    } catch (error) {
      const raw = String(error?.message || error);
      throw new UpstreamError(raw, { code: error?.code || UPSTREAM_CODE.UNKNOWN, bizCode: error?.bizCode });
    }
  }

  /** 手机号 + 短信验证码登录，成功后走 finishWithToken 入库并覆盖同手机号旧凭据。 */
  async function loginWithSms({ phone, smsCode, nationCode = '86' } = {}) {
    const cleanPhone = String(phone || '').replace(/\D/g, '');
    const cleanCode = String(smsCode || '').trim();
    if (!cleanPhone) throw new UpstreamError('手机号不能为空', { code: UPSTREAM_CODE.INVALID_REQUEST });
    if (!/^\d{4,6}$/.test(cleanCode)) throw new UpstreamError('请输入正确的短信验证码', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.loginWithSms, {
      method: 'POST',
      headers: { ...desktopHeaders({ json: true }), origin: cfg.baseUrl || 'https://xiaohuanxiong.com' },
      body: {
        nation_code: String(nationCode || '86'),
        phone: encryptAuthField(cleanPhone),
        sms_code: encryptAuthField(cleanCode),
      },
      timeoutMs: cfg.timeouts.catalogMs,
    });
    const data = payload?.data && typeof payload.data === 'object' ? payload.data : {};
    const accessToken = String(data.access_token || '').replace(/^Bearer\s+/i, '').trim();
    if (!accessToken) throw new UpstreamError('短信登录响应缺少 access_token', { code: UPSTREAM_CODE.INVALID_RESPONSE });
    const refreshToken = String(data.refresh_token || '').trim();
    return finishWithToken(accessToken, refreshToken, { source: 'sms', phone: cleanPhone });
  }

  return { start, poll, submitCode, cancel, sessions, startQr, pollQr, finishWithToken, sendSmsCode, loginWithSms };
}

export { SMS_CAPTCHA };

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
