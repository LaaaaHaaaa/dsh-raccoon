/**
 * 账号池：凭据存取、自动选号、令牌刷新与保活。
 *
 * 凭据来源优先 DSH 的 credentials 服务（ctx.get('credentials')），没有时回落到
 * `~/.dsh/raccoon-accounts.json`（0600）。凭据只在 Host 侧使用，面板只看到脱敏视图。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  ENDPOINTS,
  desktopHeaders,
  isIamToken,
  normalizeDeviceProfile,
  parseUserInfo,
  tokenExpiry,
  trustedDeviceHeaders,
} from './upstream.js';
import { UPSTREAM_CODE, UpstreamError, redact } from './http.js';

const POOL_KEY = 'dsh-raccoon/pool';

/** 文件回落存储（没有 credentials 服务时用）。 */
function createFileStore(filePath = path.join(os.homedir(), '.dsh', 'raccoon-accounts.json')) {
  const read = () => {
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      return parsed !== null && typeof parsed === 'object' ? parsed : { accounts: [] };
    } catch {
      return { accounts: [] };
    }
  };
  const write = (value) => {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    const tmp = `${filePath}.tmp-${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, filePath);
    try {
      fs.chmodSync(filePath, 0o600);
    } catch {
      /* 某些文件系统不支持 */
    }
  };
  return { read, write, filePath };
}

/** 账号记录 → 面板安全视图（绝不带令牌）。 */
export function toAccountView(account) {
  return {
    id: account.id,
    name: account.name || account.uid || account.id,
    uid: account.uid || '',
    orgCode: account.orgCode || '',
    disabled: account.disabled === true,
    expiresAt: account.expiresAt ?? 0,
    expiresInSec: account.expiresAt ? Math.max(0, account.expiresAt - Math.floor(Date.now() / 1000)) : 0,
    hasRefreshToken: typeof account.refreshToken === 'string' && account.refreshToken !== '',
    iam: isIamToken(account.accessToken),
    createdAt: account.createdAt ?? 0,
    lastUsedAt: account.lastUsedAt ?? 0,
    lastRefreshAt: account.lastRefreshAt ?? 0,
    lastError: account.lastError || '',
    grantedDesktop: account.grantedDesktop === true,
    device: {
      deviceId: account.device?.deviceId ?? '',
      os: account.device?.os ?? '',
      arch: account.device?.arch ?? '',
      hostname: account.device?.hostname ?? '',
      trusted: (account.device?.trustedDeviceId ?? '') !== '',
    },
    quota: account.quota ?? null,
  };
}

/**
 * 创建账号池。
 * @param deps.getDshCredentials () => credentials 服务（可选）
 * @param deps.upstream 上游客户端
 * @param deps.getConfig 读取夹取后的配置
 * @param deps.logger
 */
export function createAccountPool({ getDshCredentials, upstream, getConfig, logger }) {
  const fileStore = createFileStore();
  let accounts = [];
  let loaded = false;
  let loadPromise = null;
  const refreshing = new Map();
  let roundRobin = 0;

  async function readPool() {
    const service = getDshCredentials?.();
    if (service === undefined || service === null) return fileStore.read();
    try {
      const record = await service.readRecord(POOL_KEY);
      const payload = record?.kind === 'grant' ? record.payload : undefined;
      if (payload !== null && typeof payload === 'object' && Array.isArray(payload.accounts)) return payload;
      return { accounts: [] };
    } catch (error) {
      logger?.warn?.(`dsh-raccoon: 读取凭据失败，改用本机文件：${error?.message ?? error}`);
      return fileStore.read();
    }
  }

  async function writePool(next) {
    const service = getDshCredentials?.();
    if (service === undefined || service === null) {
      fileStore.write(next);
      return;
    }
    await service.modifyRecord(POOL_KEY, async () => ({ kind: 'grant', payload: next }));
  }

  async function load({ force = false } = {}) {
    if (loaded && !force) return accounts;
    if (loadPromise !== null) return loadPromise;
    loadPromise = (async () => {
      const pool = await readPool();
      accounts = (Array.isArray(pool.accounts) ? pool.accounts : [])
        .filter((account) => account !== null && typeof account === 'object' && typeof account.id === 'string' && account.id !== '')
        .map((account) => ({ ...account, device: normalizeDeviceProfile(account.device) }));
      loaded = true;
      return accounts;
    })().finally(() => {
      loadPromise = null;
    });
    return loadPromise;
  }

  async function persist() {
    await writePool({ version: 1, accounts });
    loaded = true;
  }

  const list = () => accounts;

  function get(id) {
    return accounts.find((account) => account.id === id);
  }

  async function upsert(credential) {
    await load();
    const index = accounts.findIndex((account) => account.id === credential.id || (credential.uid && account.uid === credential.uid));
    if (index === -1) {
      accounts.push(credential);
    } else {
      // 保留原有设备身份（除非新凭据显式带了不同的 deviceId）与首次创建时间。
      const existing = accounts[index];
      accounts[index] = {
        ...existing,
        ...credential,
        createdAt: existing.createdAt ?? credential.createdAt ?? Math.floor(Date.now() / 1000),
        device: {
          ...existing.device,
          ...credential.device,
          trustedDeviceId: credential.device?.trustedDeviceId || existing.device?.trustedDeviceId || '',
        },
      };
    }
    await persist();
    return accounts.find((account) => account.id === credential.id);
  }

  async function remove(id) {
    await load();
    const before = accounts.length;
    accounts = accounts.filter((account) => account.id !== id);
    if (accounts.length !== before) await persist();
    return accounts.length !== before;
  }

  async function update(id, patch) {
    await load();
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return undefined;
    accounts[index] = { ...accounts[index], ...patch };
    await persist();
    return accounts[index];
  }

  /** 选一个可用账号（跳过 disabled / 传进来的 exclude）。 */
  function select({ exclude = [] } = {}) {
    const cfg = getConfig();
    const usable = accounts.filter((account) => !account.disabled && !exclude.includes(account.id));
    if (usable.length === 0) return undefined;
    switch (cfg.accounts.autoSelect) {
      case 'first':
        return usable[0];
      case 'least-used': {
        return usable.reduce((best, account) => ((account.lastUsedAt ?? 0) < (best.lastUsedAt ?? 0) ? account : best), usable[0]);
      }
      default: {
        roundRobin = (roundRobin + 1) % usable.length;
        return usable[roundRobin];
      }
    }
  }

  async function markUsed(id) {
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return;
    accounts[index] = { ...accounts[index], lastUsedAt: Math.floor(Date.now() / 1000) };
    await persist();
  }

  async function markError(id, message) {
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return;
    accounts[index] = { ...accounts[index], lastError: String(message || '').slice(0, 300) };
    await persist();
  }

  /** 令牌是否该刷新：IAM 令牌不刷；没有 RT 不刷；到期前 N 分钟或已过期则刷。 */
  function needsRefresh(account, cfg) {
    if (account.disabled) return false;
    if (isIamToken(account.accessToken)) return false;
    if (typeof account.refreshToken !== 'string' || account.refreshToken === '') return false;
    const expiresAt = Number(account.expiresAt ?? 0);
    if (!Number.isFinite(expiresAt) || expiresAt <= 0) return false;
    const margin = (cfg.accounts.refreshBeforeExpiryMinutes ?? 0) * 60;
    return expiresAt - Math.floor(Date.now() / 1000) <= Math.max(margin, 0);
  }

  /** 刷新令牌（单飞：同一账号并发只打一次）。 */
  async function refresh(id, { force = false } = {}) {
    await load();
    const account = get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    if (!force && !needsRefresh(account, getConfig())) return account;
    if (refreshing.has(id)) return refreshing.get(id);
    const task = (async () => {
      const cfg = getConfig();
      const payload = await upstream.json(ENDPOINTS.refresh, {
        method: 'POST',
        headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode, json: true }),
        body: { refresh_token: account.refreshToken },
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken, account.refreshToken],
      });
      const data = payload?.data !== null && typeof payload?.data === 'object' ? payload.data : {};
      const accessToken = String(data.access_token || data.accessToken || '').trim();
      if (accessToken === '') {
        throw new UpstreamError('刷新令牌的响应缺少 access_token', { code: UPSTREAM_CODE.INVALID_RESPONSE });
      }
      const refreshToken = String(data.refresh_token || data.refreshToken || account.refreshToken).trim();
      const expiresAt = tokenExpiry(accessToken) || Math.floor(Date.now() / 1000) + 3_600;
      const next = {
        ...account,
        accessToken,
        refreshToken,
        expiresAt,
        lastRefreshAt: Math.floor(Date.now() / 1000),
        lastError: '',
        orgCode: normalizeOrg(data.office_identity, account.orgCode),
      };
      await update(id, next);
      logger?.info?.(`dsh-raccoon: 账号 ${account.name || account.id} 令牌已刷新（剩余 ${Math.max(0, expiresAt - Math.floor(Date.now() / 1000))}s）`);
      return next;
    })().finally(() => {
      refreshing.delete(id);
    });
    refreshing.set(id, task);
    return task;
  }

  /** 拿一个「可以直接用」的账号：必要时先刷新。 */
  async function acquire({ exclude = [] } = {}) {
    await load();
    const cfg = getConfig();
    const account = select({ exclude });
    if (account === undefined) {
      throw new UpstreamError('还没有登录任何小浣熊账号，请在 设置 → 商汤小浣熊 → 连接 里扫码或浏览器授权登录', {
        code: UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED,
      });
    }
    if (needsRefresh(account, cfg)) {
      try {
        return await refresh(account.id);
      } catch (error) {
        await markError(account.id, error instanceof Error ? error.message : String(error));
        logger?.warn?.(`dsh-raccoon: 账号 ${account.name || account.id} 刷新失败：${error?.message ?? error}`);
        return account;
      }
    }
    return account;
  }

  /** 拉一次用户信息（校验令牌 + 更新昵称 / 组织 / 可信设备）。 */
  async function syncUserInfo(id) {
    await load();
    const account = get(id);
    if (account === undefined) return undefined;
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.userInfo, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const info = parseUserInfo(payload?.data);
    if (info.uid === '') {
      throw new UpstreamError('用户信息缺少账号 id', { code: UPSTREAM_CODE.INVALID_RESPONSE });
    }
    return update(id, {
      uid: info.uid,
      name: info.name || account.name,
      orgCode: info.orgCode,
      avatar: info.avatar || account.avatar,
      lastError: '',
      device: {
        ...account.device,
        trustedDeviceId: info.trustedDeviceId || account.device?.trustedDeviceId || '',
      },
    });
  }

  /** 绑定可信设备（官方要求登录后做一次）。 */
  async function bindDevice(id) {
    await load();
    const account = get(id);
    if (account === undefined) return undefined;
    const cfg = getConfig();
    const device = normalizeDeviceProfile(account.device);
    const payload = await upstream.json(ENDPOINTS.bindDevice, {
      method: 'POST',
      headers: trustedDeviceHeaders(device, account.accessToken),
      body: {
        client_device_id_source: 'unknown',
        client_device_id: device.deviceId,
        client_platform: `desktop-${device.os}`,
        client_version: '1.3.2',
        device_name: device.hostname,
        os: device.os,
        os_version: device.osVersion,
        application: 'desktop',
        push_permission: 'unknown',
      },
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const trustedDeviceId = String(payload?.data?.device_id || '').trim();
    if (trustedDeviceId === '') return account;
    return update(id, { device: { ...device, trustedDeviceId } });
  }

  /** 设备心跳（保活用；失败不抛）。 */
  async function heartbeat(id) {
    await load();
    const account = get(id);
    if (account === undefined) return false;
    const cfg = getConfig();
    const device = normalizeDeviceProfile(account.device);
    try {
      await upstream.json(ENDPOINTS.deviceHeartbeat, {
        method: 'POST',
        headers: trustedDeviceHeaders(device, account.accessToken),
        body: { client_device_id: device.deviceId, client_platform: `desktop-${device.os}`, client_version: '1.3.2' },
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken],
      });
      return true;
    } catch (error) {
      logger?.debug?.(`dsh-raccoon: 心跳失败（忽略）${error?.message ?? error}`);
      return false;
    }
  }

  /** 余额（可用积分 + 分项）。 */
  async function fetchBalance(id) {
    const account = id === undefined ? await acquire() : get(id) ?? await acquire();
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.balance, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const data = payload?.data !== null && typeof payload.data === 'object' ? payload.data : {};
    const num = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : Number.isFinite(Number(value)) && value !== null && value !== '' ? Number(value) : null);
    const packages = [];
    for (const [key, label] of [
      ['daily_points', '每日积分'],
      ['monthly_points', '月度积分'],
      ['reward_points', '奖励积分'],
      ['topup_points', '充值积分'],
      ['enterprise_topup_points', '企业充值积分'],
    ]) {
      const value = num(data[key]);
      if (value !== null && value > 0) packages.push({ name: label, unit: 'points', total: value });
    }
    const quota = {
      unit: 'points',
      balance: num(data.available_points),
      packages,
      fetchedAt: Math.floor(Date.now() / 1000),
    };
    await update(account.id, { quota });
    return quota;
  }

  /** 领桌面端登录积分（幂等，失败不阻断）。 */
  async function grantDesktopPoints(id) {
    await load();
    const account = get(id);
    if (account === undefined) return null;
    const cfg = getConfig();
    if (!cfg.accounts.grantDesktopPoints) return null;
    const device = normalizeDeviceProfile(account.device);
    try {
      const payload = await upstream.json(ENDPOINTS.desktopGrant, {
        method: 'POST',
        headers: {
          ...desktopHeaders({ token: account.accessToken, orgCode: account.orgCode, json: true }),
          'x-client-platform': `desktop-${device.os}`,
          'x-client-version': 'v1.3.2',
        },
        body: {},
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken],
      });
      const points = Number(payload?.data?.points ?? payload?.data?.granted_points ?? 0);
      await update(id, { grantedDesktop: true, ...(points > 0 ? { lastGrantPoints: points } : {}) });
      return { ok: true, points };
    } catch (error) {
      logger?.warn?.(`dsh-raccoon: 领取桌面端登录积分失败（忽略）${error?.message ?? error}`);
      return { ok: false, message: error instanceof Error ? error.message : String(error) };
    }
  }

  /** 后台保活：按间隔刷令牌 + 设备心跳。 */
  function startKeepAlive() {
    const tick = async () => {
      const cfg = getConfig();
      if (!cfg.enabled || cfg.accounts.keepAliveMinutes <= 0) return;
      await load();
      for (const account of accounts) {
        if (account.disabled) continue;
        try {
          if (needsRefresh(account, cfg)) await refresh(account.id).catch(() => undefined);
          await heartbeat(account.id);
        } catch {
          /* 单个账号失败不影响其它 */
        }
      }
    };
    let timer = null;
    const schedule = () => {
      const minutes = Math.max(1, getConfig().accounts.keepAliveMinutes);
      timer = setInterval(() => void tick(), minutes * 60_000);
      timer.unref?.();
    };
    schedule();
    return () => {
      if (timer !== null) clearInterval(timer);
    };
  }

  return {
    load,
    list,
    get,
    upsert,
    remove,
    update,
    select,
    acquire,
    markUsed,
    markError,
    refresh,
    needsRefresh: (account) => needsRefresh(account, getConfig()),
    syncUserInfo,
    bindDevice,
    heartbeat,
    fetchBalance,
    grantDesktopPoints,
    startKeepAlive,
    /** 供 UI 展示：脱敏后的账号列表 */
    views: () => accounts.map(toAccountView),
    _filePath: fileStore.filePath,
    redact,
  };
}

function normalizeOrg(identity, fallback) {
  const text = String(identity || '').trim();
  if (text === 'personal') return '';
  if (text !== '') return text;
  return fallback ?? '';
}
