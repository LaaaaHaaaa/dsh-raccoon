// 登录：本地回调接收 code → 换令牌 → 取用户信息 → 绑设备 → 领积分；手动贴码与异常路径。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { readRaccoonConfig } = await import('../src/config.js');
const { createLoginManager } = await import('../src/auth.js');
const { UpstreamError } = await import('../src/http.js');
const { makeUpstream } = await import('./_env.mjs');
const { createAccountPool } = await import('../src/accounts.js');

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

const TOKEN = (() => {
  const exp = Math.floor(Date.now() / 1000) + 30 * 86400;
  return `h.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.s`;
})();

function build({ jsonHandler, config = {} } = {}) {
  const cfg = readRaccoonConfig({ login: { callbackPort: 0 }, ...config });
  const calls = [];
  const upstream = makeUpstream({
    jsonHandler: jsonHandler ?? ((path) => {
      calls.push(path);
      if (path.includes('login_with_authorization_code')) {
        return { code: 0, data: { access_token: TOKEN, refresh_token: 'rt-1', office_identity: 'personal' } };
      }
      if (path.includes('user_info')) {
        return { code: 0, data: { id: 7788, name: '小浣熊测试', office_identity: 'personal', trusted_device: { device_id: 'td-1' } } };
      }
      return { code: 0, data: { device_id: 'td-1', points: 3000 } };
    }),
  });
  // 用真实账号池（内存 credentials），顺带覆盖绑设备 / 领积分 / 查余额。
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
  const pool = createAccountPool({ getDshCredentials: () => credentials, upstream, getConfig: () => cfg, logger: null });
  const login = createLoginManager({ upstream, pool, getConfig: () => cfg, logger: null });
  return { cfg, upstream, pool, login, calls };
}

/** 轮询直到状态离开 pending / exchanging。 */
async function waitStatus(login, sessionId, timeoutMs = 4000) {
  const started = Date.now();
  for (;;) {
    const status = login.poll(sessionId);
    if (status.status !== 'pending' && status.status !== 'exchanging') return status;
    if (Date.now() - started > timeoutMs) return status;
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
}

await t('浏览器回调整链路：授权页地址 / state / 换令牌 / 存账号', async () => {
  const { login, pool, calls } = build();
  const started = await login.start();
  assert.match(started.authorizeUrl, /^https:\/\/xiaohuanxiong\.com\/authorize\?/u);
  assert.match(started.redirect, /^http:\/\/127\.0\.0\.1:\d+\/auth\/callback$/u);
  assert.ok(started.port > 0);

  // 模拟浏览器回调
  const state = new URL(started.authorizeUrl).searchParams.get('state');
  const response = await fetch(`${started.redirect}?code=CODE-123&state=${encodeURIComponent(state)}`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /已收到授权/u);

  const status = await waitStatus(login, started.sessionId);
  assert.equal(status.status, 'success', JSON.stringify(status));
  assert.ok(pool.get('7788'), '账号应写入账号池');
  assert.equal(pool.get('7788').name, '小浣熊测试');
  assert.equal(pool.get('7788').accessToken, TOKEN);
  assert.equal(pool.get('7788').device.trustedDeviceId, 'td-1');
  assert.ok(calls.some((path) => path.includes('login_with_authorization_code')));
  assert.ok(calls.some((path) => path.includes('devices_current_bind')), '应绑定可信设备');
  assert.ok(calls.some((path) => path.includes('desktop/v1/login/points/grant')), '应领桌面端积分');
  assert.ok(calls.some((path) => path.includes('points/v1/balance')), '应查一次余额');
});

await t('state 不匹配的回调被拒绝，不会去换令牌', async () => {
  const { login, calls } = build();
  const started = await login.start();
  const response = await fetch(`${started.redirect}?code=CODE-123&state=wrong-state`);
  assert.equal(response.status, 400);
  assert.match(await response.text(), /state 校验失败/u);
  await new Promise((resolve) => setTimeout(resolve, 80));
  assert.ok(!calls.some((path) => path.includes('login_with_authorization_code')));
  assert.equal(login.poll(started.sessionId).status, 'pending');
  login.cancel(started.sessionId);
});

await t('回调缺 code 时报错并结束会话', async () => {
  const { login } = build();
  const started = await login.start();
  const state = new URL(started.authorizeUrl).searchParams.get('state');
  const response = await fetch(`${started.redirect}?state=${encodeURIComponent(state)}&error=access_denied`);
  assert.equal(response.status, 400);
  const status = login.poll(started.sessionId);
  assert.equal(status.status, 'error');
  assert.match(status.message, /access_denied/u);
});

await t('手动粘贴授权码（可整段 URL）', async () => {
  const { login, pool } = build();
  const out = await login.submitCode('http://127.0.0.1:1234/auth/callback?code=MANUAL-1&state=x');
  assert.equal(out.status, 'success');
  assert.ok(pool.get('7788'));
  assert.equal(out.account.uid, '7788');
  const text = JSON.stringify(out.account);
  assert.ok(!text.includes('rt-1') && !text.includes(TOKEN), '返回视图不得含令牌');
});

await t('授权码失效（200035）会带出可读提示', async () => {
  const { login } = build({
    jsonHandler: () => ({ code: 200035, message: 'authorization code expired' }),
  });
  const out = await login.submitCode('EXPIRED-CODE');
  assert.equal(out.status, 'error');
  assert.match(out.message, /授权码/u);
});

await t('换令牌成功但用户信息缺 id 视为失败', async () => {
  const { login, pool } = build({
    jsonHandler: (path) => {
      if (path.includes('login_with_authorization_code')) return { code: 0, data: { access_token: TOKEN, refresh_token: 'rt' } };
      return { code: 0, data: {} };
    },
  });
  const out = await login.submitCode('CODE-X');
  assert.equal(out.status, 'error');
  assert.match(out.message, /账号 id/u);
  assert.equal(pool.list().length, 0);
});

await t('绑定设备 / 领积分失败不阻断登录', async () => {
  const { login, pool } = build({
    jsonHandler: (path) => {
      if (path.includes('login_with_authorization_code')) return { code: 0, data: { access_token: TOKEN, refresh_token: 'rt' } };
      if (path.includes('user_info')) return { code: 0, data: { id: 9911, name: '容错账号' } };
      if (path.includes('devices_current_bind')) throw new UpstreamError('bind boom', { code: 'SERVER', status: 500 });
      if (path.includes('points/grant')) throw new UpstreamError('grant boom', { code: 'SERVER', status: 500 });
      return { code: 0, data: {} };
    },
  });
  const out = await login.submitCode('CODE-OK');
  assert.equal(out.status, 'success');
  assert.ok(pool.get('9911'));
});

await t('过期会话查状态给出 expired/unknown 提示', async () => {
  const { login } = build();
  assert.equal(login.poll('no-such-session').status, 'unknown');
});

if (fail.length > 0) {
  console.error(`auth-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('auth-mock: 全部通过');
process.exit(0);
