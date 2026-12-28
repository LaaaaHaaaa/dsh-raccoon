// 测试公用：假上游、假账号池、配置读取。
import './_peer-resolve.mjs';

export const { readRaccoonConfig, CONFIG_DEFAULTS } = await import('../src/config.js');
export const { UpstreamError, UPSTREAM_CODE } = await import('../src/http.js');
export const upstreamUtil = await import('../src/upstream.js');

/** 把 SSE 帧数组包成 fetch Response 形状。 */
export function sseResponse(frames, { headers = {}, status = 200, json = null } = {}) {
  const encoder = new TextEncoder();
  if (json !== null) {
    return {
      ok: status < 400,
      status,
      headers: { get: (name) => headers[String(name).toLowerCase()] ?? (String(name).toLowerCase() === 'content-type' ? 'application/json' : null) },
      async text() { return JSON.stringify(json); },
      body: null,
    };
  }
  const payload = frames.map((frame) => (typeof frame === 'string' ? frame : `data: ${JSON.stringify(frame)}\n\n`));
  let index = 0;
  return {
    ok: status < 400,
    status,
    headers: { get: (name) => headers[String(name).toLowerCase()] ?? (String(name).toLowerCase() === 'content-type' ? 'text/event-stream' : null) },
    body: {
      getReader() {
        return {
          async read() {
            if (index >= payload.length) return { done: true, value: undefined };
            const piece = payload[index];
            index += 1;
            return { done: false, value: encoder.encode(piece) };
          },
          cancel() { index = payload.length; return Promise.resolve(); },
          releaseLock() {},
        };
      },
    },
  };
}

/** 假上游客户端：记录调用，按 handler 返回。 */
export function makeUpstream({ jsonHandler, streamHandler } = {}) {
  const calls = { json: [], stream: [] };
  return {
    calls,
    baseUrl: () => 'https://xiaohuanxiong.com',
    async json(path, options = {}) {
      calls.json.push({ path, ...options });
      const result = jsonHandler ? jsonHandler(path, options, calls.json.length) : { code: 0, data: {} };
      if (result instanceof Error) throw result;
      // 与真实客户端一致：HTTP 200 的业务错误包也要抛。
      const code = Number(result?.code);
      if (Number.isFinite(code) && code !== 0) {
        const { classifyFailure } = await import('../src/http.js');
        const classified = classifyFailure(200, result);
        const { UpstreamError } = await import('../src/http.js');
        throw new UpstreamError(classified.message, { code: classified.code, status: 200, bizCode: classified.bizCode, retriable: classified.retriable });
      }
      return result;
    },
    async openStream(path, options = {}) {
      calls.stream.push({ path, ...options });
      const result = streamHandler ? streamHandler(path, options, calls.stream.length) : sseResponse([
        { choices: [{ delta: { content: '好' } }] },
        { choices: [{ delta: {}, finish_reason: 'stop' }] },
        'data: [DONE]\n\n',
      ]);
      if (result instanceof Error) throw result;
      return result;
    },
  };
}

/** 假账号池：足够适配器 / 目录 / 路由用。 */
export function makePool(accounts = []) {
  let list = accounts.map((account) => ({ ...account }));
  const calls = { acquire: 0, refresh: [], markError: [], markUsed: [] };
  const pool = {
    calls,
    list: () => list,
    get: (id) => list.find((account) => account.id === id),
    views: () => list.map((account) => ({
      id: account.id,
      name: account.name,
      uid: account.uid ?? account.id,
      orgCode: account.orgCode ?? '',
      disabled: account.disabled === true,
      expiresInSec: 3600,
      hasRefreshToken: true,
      iam: false,
      quota: account.quota ?? null,
      lastError: account.lastError ?? '',
    })),
    async load() { return list; },
    async upsert(credential) {
      const index = list.findIndex((account) => account.id === credential.id);
      if (index === -1) list.push(credential);
      else list[index] = { ...list[index], ...credential };
      return list.find((account) => account.id === credential.id);
    },
    async update(id, patch) {
      const index = list.findIndex((account) => account.id === id);
      if (index === -1) return undefined;
      list[index] = { ...list[index], ...patch };
      return list[index];
    },
    async remove(id) {
      const before = list.length;
      list = list.filter((account) => account.id !== id);
      return list.length !== before;
    },
    select({ exclude = [] } = {}) {
      return list.find((account) => !account.disabled && !exclude.includes(account.id));
    },
    async acquire({ exclude = [] } = {}) {
      calls.acquire += 1;
      const account = pool.select({ exclude });
      if (account === undefined) {
        throw new UpstreamError('还没有登录任何小浣熊账号', { code: 'ACCOUNT_SIGN_IN_REQUIRED' });
      }
      return account;
    },
    async refresh(id, options = {}) {
      calls.refresh.push({ id, ...options });
      const account = pool.get(id);
      if (account === undefined) throw new UpstreamError('账号不存在', { code: 'INVALID_REQUEST' });
      await pool.update(id, { accessToken: `${account.accessToken}-refreshed`, lastRefreshAt: Date.now() });
      return pool.get(id);
    },
    needsRefresh: () => false,
    async markUsed(id) { calls.markUsed.push(id); },
    async markError(id, message) { calls.markError.push({ id, message }); },
    async syncUserInfo() { return undefined; },
    async bindDevice() { return undefined; },
    async heartbeat() { return true; },
    async fetchBalance(id) { return { unit: 'points', balance: 500, packages: [] }; },
    async grantDesktopPoints() { return { ok: true, points: 3000 }; },
    startKeepAlive: () => () => {},
    _setAccounts: (next) => { list = next.map((account) => ({ ...account })); },
  };
  return pool;
}

/** 造一个标准账号记录。 */
export function makeAccount(overrides = {}) {
  return {
    id: 'uid-1',
    uid: 'uid-1',
    name: '小浣熊 A',
    orgCode: '',
    accessToken: 'token-access-1',
    refreshToken: 'token-refresh-1',
    expiresAt: Math.floor(Date.now() / 1000) + 86400,
    device: upstreamUtil.normalizeDeviceProfile({ deviceId: '11111111-1111-4111-8111-111111111111' }),
    createdAt: Math.floor(Date.now() / 1000),
    grantedDesktop: true,
    ...overrides,
  };
}
