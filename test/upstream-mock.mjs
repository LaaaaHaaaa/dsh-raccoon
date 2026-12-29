// 上游形状：请求头、设备画像、会话 id、JWT、授权地址、错误归类。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { classifyFailure, UPSTREAM_CODE } = await import('../src/http.js');
const {
  buildAuthorizeUrl,
  desktopHeaders,
  agentHeaders,
  desktopGrantHeaders,
  mobileGrantHeaders,
  normalizeDeviceProfile,
  formatSessionId,
  decodeJwtPayload,
  tokenExpiry,
  isIamToken,
  parseUserInfo,
  trustedDeviceHeaders,
} = await import('../src/upstream.js');

const fail = [];
const t = (name, fn) => {
  try {
    fn();
    console.log(`  ✓ ${name}`);
  } catch (error) {
    fail.push(`${name}: ${error.message}`);
    console.error(`  ✗ ${name}: ${error.message}`);
  }
};

const device = normalizeDeviceProfile({ deviceId: '11111111-1111-4111-8111-111111111111', os: 'macos', arch: 'arm64' });

t('设备画像稳定且字段合法', () => {
  assert.equal(device.deviceId, '11111111-1111-4111-8111-111111111111');
  assert.equal(device.os, 'macos');
  assert.equal(device.arch, 'arm64');
  assert.ok(/^raccoon-[0-9a-f]{8}$/u.test(device.hostname));
  assert.equal(normalizeDeviceProfile({ os: 'darwin' }).os, process.platform === 'darwin' ? 'macos' : normalizeDeviceProfile({}).os);
  assert.match(normalizeDeviceProfile({}).deviceId, /^[0-9a-f-]{36}$/u);
});

t('控制面请求头对齐 Electron/undici 形状', () => {
  const headers = desktopHeaders({ token: 'abc', orgCode: 'org-9', json: true });
  assert.equal(headers['user-agent'], 'node');
  assert.equal(headers['accept-language'], '*');
  assert.equal(headers['sec-fetch-mode'], 'cors');
  assert.equal(headers['accept-encoding'], 'br, gzip, deflate');
  assert.equal(headers.authorization, 'Bearer abc');
  assert.equal(headers['x-org-code'], 'org-9');
  assert.equal(headers['content-type'], 'application/json');
  // 个人号不带组织码
  assert.equal(desktopHeaders({ token: 'a', orgCode: 'personal' })['x-org-code'], undefined);
});

t('推理面请求头对齐 openai/httpx 形状', () => {
  const headers = agentHeaders(device, { token: 'tok', sessionId: 'acp-v1-x', turnId: 'turn-1' });
  assert.equal(headers['user-agent'], 'AsyncOpenAI/Python 2.8.0');
  assert.equal(headers['X-Stainless-Lang'], 'python');
  assert.equal(headers['X-Stainless-OS'], 'MacOS');
  assert.equal(headers['X-Stainless-Arch'], 'arm64');
  assert.equal(headers['X-Stainless-Runtime-Version'], '3.12.16');
  assert.equal(headers['X-RACCOON-Session-ID'], 'acp-v1-x');
  assert.equal(headers['X-RACCOON-Turn-ID'], 'turn-1');
  assert.equal(headers['X-RACCOON-Title'], 'Box-Agent');
  assert.equal(headers['x-client-platform'], 'desktop-macos-arm64');
  assert.equal(headers['x-client-version'], 'v1.3.2');
  assert.equal(headers['x-stainless-read-timeout'], '1200.0');
  assert.equal(headers.authorization, 'Bearer tok');
});

t('可信设备 / 桌面领分 / 移动端领分请求头', () => {
  const trusted = trustedDeviceHeaders(device, 'tok');
  assert.equal(trusted['x-client-device-id'], device.deviceId);
  assert.match(trusted['x-request-id'], /^[0-9a-f-]{36}$/u);
  assert.equal(desktopGrantHeaders(device, 'tok', '')['x-client-version'], 'v1.3.2');
  const mobile = mobileGrantHeaders(device, 'tok', '', 'install-1');
  assert.equal(mobile['x-client-platform'], 'app-android');
  assert.equal(mobile['x-client-device-id'], 'install-1');
  assert.equal(mobile['x-requested-with'], 'com.xiaohuanxiong.office');
});

t('会话 id 用 acp-v1-<base64(uuid)> 且同源稳定', () => {
  const a = formatSessionId('session-abc');
  const b = formatSessionId('session-abc');
  assert.equal(a, b);
  assert.match(a, /^acp-v1-[A-Za-z0-9+/=]+$/u);
  const decoded = Buffer.from(a.slice('acp-v1-'.length), 'base64').toString('utf8');
  assert.match(decoded, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u);
  assert.equal(formatSessionId('acp-v1-already'), 'acp-v1-already');
  assert.notEqual(formatSessionId('x'), formatSessionId('y'));
});

t('JWT 解析与到期 / IAM 判定', () => {
  const payload = Buffer.from(JSON.stringify({ exp: 1893456000, iss: 'https://x/iam' })).toString('base64url');
  const token = `h.${payload}.s`;
  assert.equal(decodeJwtPayload(token).exp, 1893456000);
  assert.equal(tokenExpiry(token), 1893456000);
  assert.equal(isIamToken(token), true);
  assert.equal(isIamToken('iam_abc'), true);
  assert.equal(isIamToken('plain-token'), false);
  assert.equal(tokenExpiry('not-a-jwt'), 0);
});

t('用户信息解析（个人号 / 企业号 / 可信设备）', () => {
  const personal = parseUserInfo({ id: 42, name: '小明', office_identity: 'personal', trusted_device: { device_id: 'dev-1' } });
  assert.deepEqual(personal, { uid: '42', name: '小明', phone: '', nationCode: '', orgCode: '', trustedDeviceId: 'dev-1', avatar: '' });
  assert.equal(parseUserInfo({ id: 1, phone: '13800138000' }).phone, '13800138000');
  const enterprise = parseUserInfo({ id: 'u-9', office_identity: 'org-abc' });
  assert.equal(enterprise.orgCode, 'org-abc');
  assert.equal(parseUserInfo(null).uid, '');
});

t('授权地址带齐官方参数', () => {
  const url = new URL(buildAuthorizeUrl({ baseUrl: 'https://xiaohuanxiong.com', redirect: 'http://127.0.0.1:53682/auth/callback', state: 'st-1' }));
  assert.equal(url.pathname, '/authorize');
  assert.equal(url.searchParams.get('login_source'), 'desktop');
  assert.equal(url.searchParams.get('desktop_callback'), 'loopback');
  assert.equal(url.searchParams.get('redirect'), 'http://127.0.0.1:53682/auth/callback');
  assert.equal(url.searchParams.get('state'), 'st-1');
  assert.equal(url.searchParams.get('appname'), '商汤小浣熊');
});

t('错误归类：业务码优先，覆盖风控 / 限流 / 鉴权', () => {
  assert.equal(classifyFailure(401, { code: 200001, message: 'authorization_empty_error' }).code, UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED);
  assert.equal(classifyFailure(401, { code: 200003 }).code, UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID);
  assert.equal(classifyFailure(200, { code: 200109 }).code, UPSTREAM_CODE.RATE_LIMIT);
  assert.equal(classifyFailure(200, { code: 200109 }).retriable, true);
  assert.equal(classifyFailure(400, { code: 200035 }).code, UPSTREAM_CODE.INVALID_REQUEST);
  assert.equal(classifyFailure(400, { code: 'unsupported_content', message: '该平台首期仅支持文本内容' }).code, UPSTREAM_CODE.UNSUPPORTED_CONTENT);
  assert.equal(classifyFailure(429, {}).retriable, true);
  assert.equal(classifyFailure(503, {}).code, UPSTREAM_CODE.SERVER);
  assert.equal(classifyFailure(418, {}).code, UPSTREAM_CODE.INVALID_REQUEST);
  assert.equal(classifyFailure(402, {}).code, UPSTREAM_CODE.QUOTA);
});

if (fail.length > 0) {
  console.error(`upstream-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('upstream-mock: 全部通过');
