/**
 * 账号池：凭据存取、自动选号、令牌刷新与保活。
 *
 * 凭据来源优先 DSH 的 credentials 服务（ctx.get('credentials')），没有时回落到
 * `~/.dsh/raccoon-accounts.json`（0600）。凭据只在 Host 侧使用，面板只看到脱敏视图。
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  ENDPOINTS,
  desktopHeaders,
  normalizeDeviceProfile,
  mobileGrantHeaders,
  communityOriginOf,
  todayInShanghai,
  formatSessionId,
  newTurnId,
  agentHeaders,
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
  const expiresInSec = account.expiresAt ? Math.max(0, account.expiresAt - Math.floor(Date.now() / 1000)) : 0;
  const usable = account.disabled !== true && expiresInSec > 0 && !account.coolUntil;
  const reason = account.disabled ? '已停用'
    : expiresInSec <= 0 ? '令牌已过期，需重新登录'
      : account.coolUntil ? '冷却中'
        : account.lastError ? account.lastError : '';
  return {
    id: account.id,
    name: account.name || account.uid || account.id,
    uid: account.uid || '',
    phone: account.phone || '',
    remark: account.remark || '',
    displayName: account.remark || (account.phone ? `${account.name || account.uid || '账号'}（${account.phone}）` : (account.name || account.uid || account.id)),
    orgCode: account.orgCode || '',
    source: account.source || 'login',
    inPool: account.inPool !== false,
    priority: account.priority ?? 0,
    groups: Array.isArray(account.groups) ? account.groups : [],
    usable,
    reason,
    disabled: account.disabled === true,
    expiresAt: account.expiresAt ?? 0,
    expiresAssumed: account.expiresAssumed === true,
    expiresInSec,
    hasRefreshToken: typeof account.refreshToken === 'string' && account.refreshToken !== '',
    iam: (account.refreshToken ?? '') === '',
    createdAt: account.createdAt ?? 0,
    lastUsedAt: account.lastUsedAt ?? 0,
    lastRefreshAt: account.lastRefreshAt ?? 0,
    lastError: account.lastError || '',
    grantedDesktop: account.grantedDesktop === true,
    lastUsedReason: account.lastUsedReason || '',
    lastProbe: account.lastProbe ?? null,
    coolUntil: account.coolUntil ?? 0,
    coolInSec: account.coolUntil ? Math.max(0, Math.round((account.coolUntil - Date.now()) / 1000)) : 0,
    lastAliveAt: account.lastAliveAt ?? 0,
    lastAliveOk: account.lastAliveOk === true,
    lastAliveMessage: account.lastAliveMessage || '',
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
export function createAccountPool({
  getDshCredentials,
  upstream,
  getConfig,
  logger,
  statePath = process.env.RACCOON_STATE_FILE?.trim() || path.join(os.homedir(), '.dsh', 'dsh-raccoon-state.json'),
  filePath = process.env.RACCOON_ACCOUNTS_FILE?.trim() || path.join(os.homedir(), '.dsh', 'raccoon-accounts.json'),
}) {
  const fileStore = createFileStore(filePath);
  /** 插件状态：池开关与「当前选用」账号（不进凭据库，纯界面偏好）。 */
  let state = { poolEnabled: true, selectedId: '' };
  const readState = () => {
    try {
      const parsed = JSON.parse(fs.readFileSync(statePath, 'utf8'));
      if (parsed !== null && typeof parsed === 'object') state = { ...state, ...parsed };
    } catch {
      /* 首次运行 */
    }
    return state;
  };
  const writeState = (patch) => {
    state = { ...state, ...patch };
    try {
      fs.mkdirSync(path.dirname(statePath), { recursive: true });
      fs.writeFileSync(statePath, JSON.stringify(state, null, 2), { encoding: 'utf8', mode: 0o600 });
    } catch (error) {
      logger?.warn?.(`dsh-raccoon: 写插件状态失败：${error?.message ?? error}`);
    }
    return state;
  };
  readState();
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
    // DSH credentials 的 JSON 校验器不接受 undefined（如可选 avatar 字段），落库前去掉。
    const clean = JSON.parse(JSON.stringify(next, (_key, value) => (value === undefined ? null : value)));
    await service.modifyRecord(POOL_KEY, async () => ({ kind: 'grant', payload: clean }));
  }

  async function load({ force = false } = {}) {
    if (loaded && !force) return accounts;
    if (loadPromise !== null) return loadPromise;
    loadPromise = (async () => {
      const pool = await readPool();
      const fromCredentials = Array.isArray(pool.accounts) ? pool.accounts : [];
      // 凭据库里还没有账号、但本机文件里有（CLI 注入 / 旧版回落），一次性迁移进凭据库。
      if (fromCredentials.length === 0 && (getDshCredentials?.() ?? null) !== null) {
        const fileData = fileStore.read();
        const staged = Array.isArray(fileData.accounts) ? fileData.accounts : [];
        if (staged.length > 0) {
          accounts = staged.map((account) => ({ ...account, device: normalizeDeviceProfile(account.device) }));
          await writePool({ version: 1, accounts });
          loaded = true;
          logger?.info?.(`dsh-raccoon: 已把本机文件里的 ${staged.length} 个账号迁入 DSH 凭据库`);
          return accounts;
        }
      }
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
    const snapshot = JSON.parse(JSON.stringify(accounts));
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
        phone: credential.phone || existing.phone || '',
        remark: credential.remark ?? existing.remark ?? '',
        device: {
          ...existing.device,
          ...credential.device,
          trustedDeviceId: credential.device?.trustedDeviceId || existing.device?.trustedDeviceId || '',
        },
      };
    }
    try {
      await persist();
    } catch (error) {
      accounts = snapshot;
      throw error;
    }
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

  /** 账号是否此刻能发请求（令牌未过期、未停用、不在冷却）。 */
  function usableOf(account) {
    const expiresInSec = account.expiresAt ? account.expiresAt - Math.floor(Date.now() / 1000) : 0;
    return account.disabled !== true && expiresInSec > 0 && !account.coolUntil;
  }

  /**
   * 选一个可用账号。
   *
   * 排序（依次比较）：可用 → 30 天内到期的额度先花 → 积分高 → 凭据新 → 优先级。
   * 池开关关着时永远用「当前选用」；开了就只在勾选了 inPool 的账号里挑。
   */
  function select({ exclude = [] } = {}) {
    const cfg = getConfig();
    const alive = accounts.filter((account) => usableOf(account) && !exclude.includes(account.id));
    if (alive.length === 0) return undefined;
    if (!state.poolEnabled) {
      const chosen = alive.find((account) => account.id === state.selectedId);
      return chosen ?? alive[0];
    }
    const candidates = alive.filter((account) => account.inPool !== false);
    const poolList = candidates.length > 0 ? candidates : alive;
    const ranked = rankCandidates(poolList);
    if (cfg.accounts.autoSelect === 'least-used') {
      return ranked.reduce((best, account) => ((account.lastUsedAt ?? 0) < (best.lastUsedAt ?? 0) ? account : best), ranked[0]);
    }
    if (cfg.accounts.autoSelect === 'round-robin') {
      const chosen = ranked[roundRobin % ranked.length];
      roundRobin = (roundRobin + 1) % ranked.length;
      return chosen;
    }
    return ranked[0];
  }

  /** 最近到期的一份额度时间（毫秒），没有则 undefined。 */
  function nearestExpiryMs(account) {
    const ends = (account.quota?.packages ?? [])
      .map((item) => (item.expiresAt ? Date.parse(item.expiresAt) : NaN))
      .filter((value) => Number.isFinite(value));
    return ends.length === 0 ? undefined : Math.min(...ends);
  }

  async function markUsed(id, reason = '') {
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return;
    accounts[index] = {
      ...accounts[index],
      lastUsedAt: Math.floor(Date.now() / 1000),
      lastUsedReason: String(reason || '').slice(0, 120),
    };
    await persist();
  }

  /** 给账号设置冷却（限流后暂时不参与选号）。 */
  async function setCooldown(id, ms, reason = '') {
    await load();
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return;
    const until = Date.now() + Math.max(1_000, ms);
    accounts[index] = { ...accounts[index], coolUntil: until, lastError: reason || accounts[index].lastError };
    await persist();
  }

  /** 记录一次自动换号（诊断用）。 */
  function recordFailover({ fromId, toId, reason }) {
    writeState({
      lastFailover: {
        at: Math.floor(Date.now() / 1000),
        fromId: fromId ?? '',
        toId: toId ?? '',
        reason: String(reason || '').slice(0, 160),
      },
    });
  }

  /** 预测下一次请求会用哪个账号，以及为什么（不消耗轮询计数）。 */
  function effective() {
    const alive = accounts.filter((account) => usableOf(account));
    if (alive.length === 0) return { id: undefined, reason: '没有可用账号' };
    if (!state.poolEnabled) {
      const chosen = alive.find((account) => account.id === state.selectedId) ?? alive[0];
      return { id: chosen.id, reason: state.selectedId === chosen.id ? '账号池已关闭，使用当前选用' : '账号池已关闭，当前选用不可用，回退到第一个可用账号' };
    }
    const inPool = alive.filter((account) => account.inPool !== false);
    if (inPool.length === 0) {
      const chosen = alive.find((account) => account.id === state.selectedId) ?? alive[0];
      return { id: chosen.id, reason: '没有账号勾选进池，回退到当前选用' };
    }
    const ranked = rankCandidates(inPool);
    return { id: ranked[0].id, reason: '池已启用：可用 → 快过期先花 → 积分高 → 凭据新 → 优先级' };
  }

  /** 抽出排序（select 与 effective 共用一份规则）。 */
  function rankCandidates(list) {
    const horizon = Date.now() + 30 * 24 * 3600_000;
    return [...list].sort((left, right) => {
      const leftExpiring = nearestExpiryMs(left) !== undefined && nearestExpiryMs(left) <= horizon;
      const rightExpiring = nearestExpiryMs(right) !== undefined && nearestExpiryMs(right) <= horizon;
      if (leftExpiring !== rightExpiring) return leftExpiring ? -1 : 1;
      if (leftExpiring && rightExpiring) return (nearestExpiryMs(left) ?? 0) - (nearestExpiryMs(right) ?? 0);
      const leftCredits = left.quota?.balance;
      const rightCredits = right.quota?.balance;
      const leftKnown = typeof leftCredits === 'number';
      const rightKnown = typeof rightCredits === 'number';
      if (leftKnown !== rightKnown) return leftKnown ? -1 : 1;
      if (leftKnown && rightKnown && leftCredits !== rightCredits) return rightCredits - leftCredits;
      if ((right.priority ?? 0) !== (left.priority ?? 0)) return (right.priority ?? 0) - (left.priority ?? 0);
      return (right.expiresAt ?? 0) - (left.expiresAt ?? 0);
    });
  }

  async function markError(id, message) {
    const index = accounts.findIndex((account) => account.id === id);
    if (index === -1) return;
    accounts[index] = { ...accounts[index], lastError: String(message || '').slice(0, 300) };
    await persist();
  }

  /** 令牌是否该刷新：先受「自动保活」总开关约束；再要求有 RT 且到期余量不足。 */
  function needsRefresh(account, cfg) {
    if (cfg.accounts.autoKeepAlive === false || account.disabled) return false;
    // 判定标准是「有没有 refresh_token」，不是令牌的 iss：
    // 官方现在连个人号也签 `iss=.../iam`，但它同样可能带 refresh_token。
    if (typeof account.refreshToken !== 'string' || account.refreshToken === '') return false;
    const expiresAt = Number(account.expiresAt ?? 0);
    if (!Number.isFinite(expiresAt) || expiresAt <= 0) return false;
    const margin = (cfg.accounts.refreshBeforeExpiryMinutes ?? 0) * 60;
    // 余量配成 0 表示「不主动刷新」，只在收到 401 时按需刷新。
    if (margin <= 0) return false;
    return expiresAt - Math.floor(Date.now() / 1000) <= margin;
  }

  /** 刷新令牌（单飞：同一账号并发只打一次）。 */
  async function refresh(id, { force = false } = {}) {
    await load();
    const account = get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    if (getConfig().accounts.autoKeepAlive === false) {
      throw new UpstreamError('自动保活已关闭：本机不刷新令牌（请在开启自动保活的主机上保活，或到面板重新导入/登录新凭证）', {
        code: UPSTREAM_CODE.INVALID_REQUEST,
      });
    }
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
      if (account.source === 'desktop') writeBackDesktop({ ...next, previousAccessToken: account.accessToken });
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
      phone: info.phone || account.phone || '',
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
    if (getConfig().accounts.autoKeepAlive === false) return false;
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

  /** 保活运行状态（面板展示用）。 */
  const keepAliveState = {
    running: false,
    lastRunAt: 0,
    lastResult: null,
  };

  /**
   * 给单个账号做一次保活：
   *  1. 非 IAM 且快到期 → 刷新令牌；
   *  2. 设备心跳（维持可信设备）；
   *  3. 用 user_info 验一次令牌是否真的还能用；401 时若有 refresh_token 再强制刷新一次。
   * 任何一步失败都只记在这个账号上，不影响其它账号。
   */
  async function keepAliveOne(id) {
    if (getConfig().accounts.autoKeepAlive === false) {
      return { id, ok: false, skipped: true, message: '自动保活已关闭' };
    }
    await load();
    const account = get(id);
    if (account === undefined) return { id, ok: false, message: '账号不存在' };
    if (account.disabled) return { id, ok: false, message: '已停用' };
    const cfg = getConfig();
    const steps = [];
    let refreshed = false;
    try {
      if (needsRefresh(account, cfg)) {
        await refresh(id);
        refreshed = true;
        steps.push('refresh');
      }
      await heartbeat(id);
      steps.push('heartbeat');
      // 验活：user_info 能过就说明令牌有效；401 时按需刷新一次。
      try {
        await syncUserInfo(id);
        steps.push('verify');
      } catch (error) {
        const authProblem = error?.code === UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED || error?.code === UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID;
        if (authProblem && !refreshed && (account.refreshToken ?? '') !== '') {
          await refresh(id, { force: true });
          await syncUserInfo(id);
          steps.push('refresh-after-401', 'verify');
        } else {
          throw error;
        }
      }
      await update(id, {
        lastAliveAt: Math.floor(Date.now() / 1000),
        lastAliveOk: true,
        lastAliveMessage: steps.join('+'),
        lastError: '',
      });
      return { id, ok: true, message: steps.join('+') };
    } catch (error) {
      const raw = redact(error instanceof Error ? error.message : String(error), [account.accessToken, account.refreshToken]);
      const authProblem = error?.code === UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED || error?.code === UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID;
      // 令牌类失败给一句人话，面板直接显示这句；其它错误保留上游原文。
      const message = authProblem
        ? ((account.refreshToken ?? '') === ''
          ? '登录已失效，且这份凭证没有 refresh_token，无法自动续期，请重新登录'
          : '登录已失效，请重新登录')
        : raw;
      await update(id, {
        lastAliveAt: Math.floor(Date.now() / 1000),
        lastAliveOk: false,
        lastAliveMessage: message,
        lastError: message,
      });
      logger?.warn?.(`dsh-raccoon: 账号 ${account.name || account.id} 保活失败：${message}`);
      return { id, ok: false, message };
    }
  }

  /** 对所有账号做一轮保活，返回汇总。 */
  async function keepAliveAll({ force = false } = {}) {
    if (getConfig().accounts.autoKeepAlive === false) {
      return { skipped: true, reason: '自动保活已关闭', total: 0, ok: 0, failed: 0, results: [] };
    }
    if (keepAliveState.running) return { skipped: true, ...keepAliveState.lastResult };
    const cfg = getConfig();
    if (!cfg.enabled) return { skipped: true, reason: '插件已停用' };
    if (!force && cfg.accounts.keepAliveMinutes <= 0) return { skipped: true, reason: '保活间隔为 0' };
    await load();
    keepAliveState.running = true;
    const results = [];
    try {
      for (const account of accounts) {
        if (account.disabled) continue;
        results.push(await keepAliveOne(account.id));
      }
      const summary = {
        at: Math.floor(Date.now() / 1000),
        total: results.length,
        ok: results.filter((item) => item.ok).length,
        failed: results.filter((item) => !item.ok).length,
        results,
      };
      keepAliveState.lastRunAt = summary.at;
      keepAliveState.lastResult = summary;
      logger?.info?.(`dsh-raccoon: 令牌保活完成 ${summary.ok}/${summary.total}${summary.failed > 0 ? `（失败 ${summary.failed}）` : ''}`);
      return summary;
    } finally {
      keepAliveState.running = false;
    }
  }

  /**
   * 后台保活：启动后立即跑一轮（不等到第一个间隔），之后按 keepAliveMinutes 周期跑。
   * 间隔配成 0 只关周期任务，「立即保活」按钮仍然可用。
   */
  function startKeepAlive() {
    let timer = null;
    let stopped = false;
    const tick = async () => {
      if (stopped) return;
      try {
        await keepAliveAll();
      } catch (error) {
        logger?.warn?.(`dsh-raccoon: 保活周期任务异常：${error?.message ?? error}`);
      }
    };
    // 启动后给凭据加载留一点时间，再立刻保活一次。
    const boot = setTimeout(() => void tick(), 8_000);
    boot.unref?.();
    const schedule = () => {
      const minutes = getConfig().accounts.keepAliveMinutes;
      if (minutes <= 0) return;
      timer = setInterval(() => void tick(), Math.max(1, minutes) * 60_000);
      timer.unref?.();
    };
    schedule();
    return () => {
      stopped = true;
      clearTimeout(boot);
      if (timer !== null) clearInterval(timer);
    };
  }

  /** 保活状态快照（面板展示）。 */
  function keepAliveStatus() {
    const cfg = getConfig();
    const last = keepAliveState.lastResult;
    return {
      enabled: cfg.enabled && cfg.accounts.autoKeepAlive !== false && cfg.accounts.keepAliveMinutes > 0,
      autoKeepAlive: cfg.accounts.autoKeepAlive !== false,
      intervalMinutes: cfg.accounts.keepAliveMinutes,
      running: keepAliveState.running,
      lastRunAt: keepAliveState.lastRunAt,
      lastOk: last?.ok ?? 0,
      lastFailed: last?.failed ?? 0,
      lastResults: last?.results ?? [],
    };
  }

  /**
   * 把刷新后的令牌写回桌面端 auth.json（保键序、保未知字段、临时文件 + rename）。
   * 只在 source === 'desktop' 且配置打开时做；首次写回前留一份备份。
   */
  function writeBackDesktop(credential) {
    const cfg = getConfig();
    if (cfg.accounts.writeBackDesktop !== true) return { ok: false, skipped: true };
    const probe = probeDesktop();
    if (probe.ok !== true) return { ok: false, skipped: true };
    try {
      const raw = fs.readFileSync(probe.path, 'utf8');
      const doc = JSON.parse(raw);
      const holder = doc?.data !== null && typeof doc.data === 'object' ? doc.data : doc;
      // 保护：只有磁盘上的 token 与当前刷新前账号一致（或对应同一 user sub）时才写回，
      // 绝不在桌面已切到别的账号（如打卡切号中）时把后台刷新覆盖上去。
      try {
        const decodeSub = (t) => {
          try { return String(JSON.parse(Buffer.from(String(t || '').split('.')[1] || '', 'base64url').toString('utf8')).sub || ''); } catch { return ''; }
        };
        const diskTok = String(holder.access_token || holder.accessToken || '');
        const diskSub = decodeSub(diskTok);
        const nextSub = decodeSub(credential.accessToken);
        if (diskTok && diskTok !== credential.previousAccessToken && diskSub && nextSub && diskSub !== nextSub) {
          logger?.debug?.('dsh-raccoon: 桌面当前登录的是另一账号，跳过写回 auth.json');
          return { ok: false, skipped: true, reason: 'desktop-account-mismatch' };
        }
      } catch {}
      const backupPath = path.join(os.homedir(), '.dsh', 'raccoon-desktop-auth-backup.json');
      if (!fs.existsSync(backupPath)) {
        fs.mkdirSync(path.dirname(backupPath), { recursive: true });
        fs.writeFileSync(backupPath, raw, { encoding: 'utf8', mode: 0o600 });
      }
      // 原地改值：JSON.stringify 保插入序，客户端 diff 才不会看到无意义变更。
      if ('access_token' in holder) holder.access_token = credential.accessToken;
      else holder.accessToken = credential.accessToken;
      if ('refresh_token' in holder && credential.refreshToken !== '') holder.refresh_token = credential.refreshToken;
      if ('expires_at' in holder) holder.expires_at = credential.expiresAt;
      const tmp = `${probe.path}.tmp-${process.pid}`;
      fs.writeFileSync(tmp, `${JSON.stringify(doc, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
      fs.renameSync(tmp, probe.path);
      logger?.info?.('dsh-raccoon: 已把刷新后的令牌写回桌面端 auth.json');
      return { ok: true, path: probe.path };
    } catch (error) {
      logger?.warn?.(`dsh-raccoon: 写回桌面端 auth.json 失败（忽略）：${error?.message ?? error}`);
      return { ok: false, message: error instanceof Error ? error.message : String(error) };
    }
  }

  /** 读本机小浣熊桌面端的登录态（`~/.box-agent/config/auth.json`）。 */
  function probeDesktop() {
    const dir = process.env.BOX_AGENT_CONFIG_DIR?.trim();
    const explicit = process.env.RACCOON_AUTH_FILE?.trim();
    const candidates = [
      explicit,
      dir ? path.join(dir, 'auth.json') : undefined,
      path.join(os.homedir(), 'Library/Application Support/office-raccoon/agent/config/auth.json'),
      path.join(os.homedir(), '.box-agent', 'config', 'auth.json'),
    ].filter(Boolean);
    for (const candidate of candidates) {
      try {
        const raw = fs.readFileSync(candidate, 'utf8');
        const doc = JSON.parse(raw);
        const data = doc?.data ?? doc;
        const accessToken = String(data?.access_token ?? data?.accessToken ?? '').trim();
        if (accessToken === '') {
          return { ok: false, path: candidate, reason: 'auth.json 里没有 access_token' };
        }
        return {
          ok: true,
          path: candidate,
          credential: {
            accessToken,
            refreshToken: String(data?.refresh_token ?? data?.refreshToken ?? ''),
            expiresAt: Number(data?.expires_at ?? 0) || tokenExpiry(accessToken),
          },
        };
      } catch (error) {
        if (error?.code === 'ENOENT') continue;
        return { ok: false, path: candidate, reason: error instanceof Error ? error.message : String(error) };
      }
    }
    return { ok: false, path: candidates[0] ?? '', reason: '没有找到桌面端 auth.json（装过并登录过小浣熊客户端才会生成）' };
  }

  /** 把桌面端登录态收进池子。 */
  async function adoptDesktop() {
    const probe = probeDesktop();
    if (probe.ok !== true) return probe;
    const cfg = getConfig();
    const infoPayload = await upstream.json(ENDPOINTS.userInfo, {
      headers: desktopHeaders({ token: probe.credential.accessToken }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [probe.credential.accessToken],
    });
    const info = parseUserInfo(infoPayload?.data);
    const account = await upsert({
      id: info.uid || `desktop-${probe.credential.accessToken.slice(-8)}`,
      uid: info.uid,
      name: info.name || '桌面端账号',
      phone: info.phone || '',
      orgCode: info.orgCode,
      accessToken: probe.credential.accessToken,
      refreshToken: probe.credential.refreshToken,
      expiresAt: probe.credential.expiresAt || tokenExpiry(probe.credential.accessToken),
      device: normalizeDeviceProfile({ trustedDeviceId: info.trustedDeviceId }),
      source: 'desktop',
      inPool: true,
      createdAt: Math.floor(Date.now() / 1000),
      lastRefreshAt: Math.floor(Date.now() / 1000),
    });
    await fetchBalance(account.id).catch(() => null);
    return { ok: true, path: probe.path, account: toAccountView(account) };
  }

  /**
   * 真正去领每日签到积分：
   *   prepare 拿 claim_token → claim（带 captcha_param）。
   * 官方这一步要过阿里云滑块验证码；拿不到验证码时返回 need-captcha，不假装成功。
   */
  async function claimDaily(id, captchaParam = '') {
    await load();
    const account = get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const headers = { ...desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }), accept: 'application/json', 'x-raccoon-language': 'zh-CN' };
    const prepare = await upstream.json(ENDPOINTS.dailyClaimPrepare, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: {},
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const token = String(prepare?.data?.claim_token ?? '').trim();
    if (token === '') {
      return { id, status: 'unavailable', message: '今天没有可领的签到积分', points: 0 };
    }
    const points = Number(prepare?.data?.points ?? 0);
    // 官方这一步必须带阿里云验证码产出的 captcha_param；空值直接判「需要验证码」，
    // 不去打上游（空体会被 100000 拒掉，报错文案反而误导）。
    if (String(captchaParam).trim() === '') {
      return { id, status: 'need-captcha', message: `需过阿里云滑块验证码才能领（${points} 分），请到官网领取；或把验证码参数传进来`, points };
    }
    try {
      const claimed = await upstream.json(ENDPOINTS.dailyClaim, {
        method: 'POST',
        headers: { ...headers, 'content-type': 'application/json' },
        body: { claim_token: token, captcha_param: captchaParam },
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken],
      });
      const granted = Number(claimed?.data?.granted_points ?? points);
      await fetchBalance(id).catch(() => null);
      return { id, status: 'claimed', message: `已领取 ${granted} 分`, points: granted };
    } catch (error) {
      const biz = Number(error?.bizCode ?? error?.cause?.bizCode ?? NaN);
      const text = String(error?.message ?? error);
      if (biz === 1000201 || /captcha/i.test(text)) {
        return { id, status: 'need-captcha', message: '官方要过阿里云滑块验证码，纯接口领不了；请到官网领取', points };
      }
      if (biz === 1000204 || /already|已领/i.test(text)) {
        return { id, status: 'already', message: '今天已经领过', points: 0 };
      }
      return { id, status: 'error', message: redact(text, [account.accessToken]), points: 0 };
    }
  }

  /**
   * 把「能自动完成的登录类任务」都跑一遍（都幂等）：
   * 桌面端登录积分、移动端登录积分；顺带刷新签到资格。
   */
  async function runAutoTasks(id) {
    const account = get(id);
    if (account === undefined) return { id, ok: false, message: '账号不存在' };
    const steps = [];
    try {
      const qualification = await checkinStatus(id).catch(() => null);
      if (qualification !== null) steps.push(`签到资格:${qualification.status}`);
    } catch { /* 忽略 */ }
    try {
      const desktop = await grantDesktopPoints(id);
      steps.push(`桌面登录奖励:${desktop?.ok === true ? (desktop.points ? `+${desktop.points}` : '已领') : '未确认'}`);
    } catch { steps.push('桌面登录奖励:失败'); }
    const cfg = getConfig();
    try {
      const payload = await upstream.json(ENDPOINTS.mobileGrant, {
        method: 'POST',
        headers: mobileGrantHeaders(account.device, account.accessToken, account.orgCode, crypto.randomUUID()),
        body: {},
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken],
      });
      const points = Number(payload?.data?.points ?? 0);
      steps.push(`移动端登录奖励:${points > 0 ? `+${points}` : '已领'}`);
    } catch (error) {
      const biz = Number(error?.bizCode ?? NaN);
      steps.push(`移动端登录奖励:${biz === 1000204 || /already/i.test(String(error?.message)) ? '已领' : '未确认'}`);
    }
    const daily = await claimDaily(id).catch((error) => ({ status: 'error', message: String(error?.message ?? error) }));
    steps.push(`每日签到:${daily.status}`);
    return { id, ok: true, daily, steps };
  }

  /** 社区活动打卡：某账号今天的打卡状态（calendar，默认 2026-winter）。 */
  async function checkinCalendar(id, activityCode = '2026-winter') {
    const account = id === undefined ? await acquire() : get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.activityCalendarPath ? ENDPOINTS.activityCalendarPath(activityCode) : ENDPOINTS.activityCalendar, {
      headers: { ...desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }), accept: 'application/json' },
      baseUrl: communityOriginOf(cfg.baseUrl),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const data = payload?.data ?? {};
    const today = todayInShanghai();
    const cycle = (Array.isArray(data.cycles) ? data.cycles : []).find((item) => (item.days ?? []).some((day) => day.date === today));
    const day = (cycle?.days ?? []).find((item) => item.date === today);
    return {
      activityStatus: data.activity_status ?? '',
      date: today,
      status: day?.status ?? 'unknown',
      done: day?.status === 'checked_auto' || day?.status === 'checked_makeup',
      consecutiveDays: cycle?.consecutive_days ?? 0,
      makeupUsed: cycle?.makeup_used ?? 0,
      makeupLimit: cycle?.makeup_limit ?? 0,
      cycleStart: cycle?.cycle_start ?? '',
      cycleEnd: cycle?.cycle_end ?? '',
    };
  }

  /** 今天可用的活动案例（prompt / 附件）。 */
  async function activityCase(id) {
    const account = id === undefined ? await acquire() : get(id);
    const cfg = getConfig();
    const payload = await upstream.json(`${ENDPOINTS.activityCases}?activity_code=2026-winter&date=${todayInShanghai()}`, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const cases = Array.isArray(payload?.data?.cases) ? payload.data.cases : [];
    const task = cases.find((item) => item.available === true) ?? null;
    if (task === null) return null;
    return {
      caseId: task.case_id ?? 0,
      exampleId: task.example_id ?? '',
      name: task.name ?? '',
      prompt: String(task.prompt ?? ''),
      files: Array.isArray(task.files) ? task.files : [],
    };
  }

  /**
   * 冬日打卡：接受协议 → 跑一次活动案例（真实对话 turn）→ 登记本地 turn → 查/结算状态。
   * 上游若判定 `ineligible`（需要桌面端真实会话记录），如实返回，不伪造成功。
   */
  async function runActivityCheckin(id, { model = '' } = {}) {
    const account = id === undefined ? await acquire() : get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const community = communityOriginOf(cfg.baseUrl);
    // 桌面端网页桥会给活动接口带 X-Client-Name / X-Client-Page，这里一并对齐。
    const headers = {
      ...desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      accept: 'application/json',
      'X-Client-Name': '@raccoon/office-desktop',
      'X-Client-Page': 'home',
    };
    const calendar = await checkinCalendar(id);
    if (calendar.done) return { id, status: 'already', message: '今天已经打过卡', calendar };
    const task = await activityCase(id);
    if (task === null) return { id, status: 'unavailable', message: '今天没有可用的活动案例', calendar };
    // 1) 同意活动协议（幂等）
    await upstream.json(ENDPOINTS.activityConsent, {
      method: 'POST',
      baseUrl: community,
      headers: { ...headers, 'content-type': 'application/json' },
      body: { accepted: true },
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    }).catch(() => null);
    // 2) 用活动原始提示词跑一次真实 turn（这就是「完成活动案例」）
    const sessionId = formatSessionId(`activity-${todayInShanghai()}-${account.id}`);
    const turnId = newTurnId();
    const message = task.files.length > 0
      ? `${task.prompt}\n\n参考资料：${task.files.join('\n')}`
      : task.prompt;
    const stream = await upstream.openStream(ENDPOINTS.chatCompletions, {
      body: { model, stream: true, max_tokens: 800, messages: [{ role: 'user', content: message }] },
      headers: agentHeaders(account.device, { token: account.accessToken, orgCode: account.orgCode, sessionId, turnId }),
      signal: AbortSignal.timeout?.(180_000),
      secrets: [account.accessToken],
    }).catch((error) => ({ error }));
    if (stream?.error !== undefined) {
      return { id, status: 'error', message: `跑活动案例失败：${redact(stream.error.message, [account.accessToken])}`, calendar };
    }
    // 消费掉流，确保服务端记到这一轮
    const { sseEvents } = await import('./http.js');
    let chars = 0;
    for await (const event of sseEvents(stream, { idleMs: 120_000, totalMs: 180_000 })) {
      const delta = event?.choices?.[0]?.delta;
      if (typeof delta?.content === 'string') chars += delta.content.length;
    }
    // 3) 登记本地活动 turn，再查/结算
    const body = { activity_code: '2026-winter', session_id: sessionId, turn_id: turnId };
    await upstream.json(ENDPOINTS.localTurns, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body, timeoutMs: cfg.timeouts.catalogMs, secrets: [account.accessToken] }).catch(() => null);
    let checkin = null;
    for (const action of ['status', 'complete']) {
      const payload = await upstream.json(`${ENDPOINTS.localTurns}/${action}`, {
        method: 'POST',
        headers: { ...headers, 'content-type': 'application/json' },
        body,
        timeoutMs: cfg.timeouts.catalogMs,
        secrets: [account.accessToken],
      }).catch(() => null);
      checkin = payload?.data?.checkin ?? checkin;
      if (checkin?.status === 'first_success' || checkin?.status === 'already_done') break;
    }
    const status = checkin?.status ?? 'unknown';
    const after = await checkinCalendar(id).catch(() => calendar);
    if (status === 'first_success' || status === 'already_done' || after.done) {
      return { id, status: 'success', message: `打卡成功（连续 ${after.consecutiveDays} 天）`, receiptId: checkin?.receipt_id ?? '', chars, calendar: after };
    }
    if (status === 'ineligible') {
      return { id, status: 'ineligible', message: '上游判定该次 turn 不符合活动资格（需要桌面端真实会话记录）', calendar: after };
    }
    return { id, status, message: `上游返回 ${status}（活动案例已跑完 ${chars} 字，但未计入打卡）`, calendar: after };
  }

  /** 读每日签到状态（官方 setting_info 里的 daily_point_claim）。 */
  async function checkinStatus(id) {
    const account = id === undefined ? await acquire() : get(id);
    if (account === undefined) throw new UpstreamError('账号不存在', { code: UPSTREAM_CODE.INVALID_REQUEST });
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.settingInfo, {
      headers: { ...desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }), accept: 'application/json', 'x-raccoon-language': 'zh-CN' },
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const claim = payload?.data?.daily_point_claim ?? null;
    return {
      status: claim?.status ?? 'unknown',
      points: Number(claim?.points ?? 0),
      enabled: claim?.enabled !== false,
      claimable: claim?.status === 'claimable',
      businessDate: claim?.business_date_timestamp ? new Date(claim.business_date_timestamp).toISOString().slice(0, 10) : '',
    };
  }

  /** 积分账单（用于看今日是否已入账、最近消耗）。 */
  async function fetchBills(id, limit = 30) {
    const account = id === undefined ? await acquire() : get(id);
    if (account === undefined) return [];
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.bills, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const items = Array.isArray(payload?.data?.items) ? payload.data.items : [];
    return items.slice(0, limit).map((item) => ({
      id: item.bill_id ?? '',
      points: Number(item.points ?? 0),
      event: item.event_name ?? '',
      createdAt: item.created_at ?? '',
      type: item.biz_type ?? '',
    }));
  }

  /** 活动中心：初始化任务 / 邀请 / 每日签到。 */
  async function fetchTasks(id) {
    const account = id === undefined ? await acquire() : get(id);
    if (account === undefined) return null;
    const cfg = getConfig();
    const payload = await upstream.json(ENDPOINTS.tasks, {
      headers: desktopHeaders({ token: account.accessToken, orgCode: account.orgCode }),
      timeoutMs: cfg.timeouts.catalogMs,
      secrets: [account.accessToken],
    });
    const data = payload?.data ?? {};
    const invite = data.invite ?? {};
    return {
      invite: {
        code: invite.invite_code ?? '',
        grantedPoints: Number(invite.granted_points ?? 0),
        rewardPerInvite: Number(invite.register_reward_points ?? 0),
        invitedCount: Number(invite.registered_invitee_count ?? 0),
        remainingSlots: Number(invite.remaining_reward_invitees ?? 0),
      },
      newUserTasks: Array.isArray(data.new_user_task_states)
        ? data.new_user_task_states.map((item) => ({ key: item.key ?? '', status: item.status ?? '' }))
        : [],
      inviteeTasks: Array.isArray(data.invitee_task_states) ? data.invitee_task_states : [],
    };
  }

  /** 设置池开关 / 当前选用。 */
  function setPool(patch) {
    if (patch.selectedId !== undefined) {
      const target = accounts.find((account) => account.id === patch.selectedId);
      if (!target) {
        // 无效 selectedId 不写入状态文件，避免界面显示指向不存在的账号
        const { selectedId: _drop, ...rest } = patch;
        return writeState({ ...rest, selectedId: state.selectedId && accounts.some((a) => a.id === state.selectedId) ? state.selectedId : '' });
      }
    }
    return writeState(patch);
  }

  /** 给账号设置备注（如手机号归属人 / 分组说明），即时持久化。 */
  async function setRemark(id, remark) {
    await load();
    const account = get(id);
    if (account === undefined) return undefined;
    const clean = String(remark ?? '').trim().slice(0, 60);
    return update(id, { remark: clean });
  }

  /** 导出账号（含令牌，仅写本机文件，返回路径与脱敏预览）。 */
  async function exportAccounts(ids) {
    const picked = accounts.filter((account) => ids.includes(account.id));
    const dir = path.join(os.homedir(), '.dsh', 'raccoon-exports');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    const file = path.join(dir, `raccoon-accounts-${Date.now()}.json`);
    const body = {
      version: 1,
      exportedAt: Math.floor(Date.now() / 1000),
      accounts: picked.map((account) => ({
        id: account.id,
        uid: account.uid,
        name: account.name,
        phone: account.phone || '',
        remark: account.remark || '',
        orgCode: account.orgCode,
        access_token: account.accessToken,
        refresh_token: account.refreshToken,
        expires_at: account.expiresAt,
        device: account.device,
        source: account.source,
      })),
    };
    fs.writeFileSync(file, `${JSON.stringify(body, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
    return { path: file, count: picked.length };
  }

  /**
   * 导入账号。同时兼容三种形状：
   *  - 本插件导出（accounts[].access_token）
   *  - workbuddy2api 的 platform-accounts（[].credential.access_token，含 iam 令牌）
   *  - 单个 { access_token }
   */
  async function importAccounts(input) {
    const text = typeof input === 'string' ? input : JSON.stringify(input);
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      throw new UpstreamError(`导入内容不是合法 JSON：${error instanceof Error ? error.message : String(error)}`, { code: UPSTREAM_CODE.INVALID_REQUEST });
    }
    const rows = Array.isArray(parsed) ? parsed
      : Array.isArray(parsed?.accounts) ? parsed.accounts
        : [parsed];
    const imported = [];
    const failed = [];
    for (const row of rows) {
      try {
        const credential = row?.credential ?? row;
        const accessToken = String(credential?.access_token ?? credential?.accessToken ?? '').trim();
        if (accessToken === '') throw new Error('缺少 access_token');
        const device = normalizeDeviceProfile({
          deviceId: credential?.device_id ?? row?.device?.deviceId,
          os: credential?.machine_os ?? row?.device?.os,
          arch: credential?.machine_type ?? row?.device?.arch,
          osVersion: credential?.os_version ?? row?.device?.osVersion,
          hostname: credential?.machine_hostname ?? row?.device?.hostname,
          trustedDeviceId: credential?.trusted_device_id ?? row?.device?.trustedDeviceId,
        });
        const account = await upsert({
          id: String(credential?.uid ?? row?.uid ?? row?.id ?? '').trim() || `import-${accessToken.slice(-8)}`,
          uid: String(credential?.uid ?? row?.uid ?? '').trim(),
          name: String(row?.name ?? credential?.name ?? '').trim() || '导入账号',
          phone: String(row?.phone ?? credential?.phone ?? '').trim(),
          remark: String(row?.remark ?? '').trim(),
          orgCode: String(row?.orgCode ?? '').trim(),
          accessToken,
          refreshToken: String(credential?.refresh_token ?? credential?.refreshToken ?? '').trim(),
          // 解析不出到期时间时按 30 天估（标记 assumed，面板会显示「按 30 天估」），
          // 否则 expiresAt=0 会被当成「已过期」直接不可用。
          expiresAt: Number(credential?.expires_at ?? credential?.expiresAt ?? 0) || tokenExpiry(accessToken) || Math.floor(Date.now() / 1000) + 30 * 86_400,
          expiresAssumed: (Number(credential?.expires_at ?? credential?.expiresAt ?? 0) || tokenExpiry(accessToken)) === 0,
          device,
          source: row?.source ?? (credential?.token_kind === 'iam' ? 'import-iam' : 'import'),
          inPool: row?.inPool !== false,
          priority: Number(row?.priority ?? 0) || 0,
          groups: Array.isArray(row?.groups) ? row.groups : [],
          createdAt: Math.floor(Date.now() / 1000),
          lastRefreshAt: Math.floor(Date.now() / 1000),
        });
        imported.push(toAccountView(account));
      } catch (error) {
        failed.push({ name: row?.name ?? '', message: error instanceof Error ? error.message : String(error) });
      }
    }
    return { imported, failed };
  }

  return {
    load,
    list,
    get,
    readState,
    writeState,
    setPool,
    setRemark,
    adoptDesktop,
    writeBackDesktop,
    probeDesktop,
    checkinStatus,
    claimDaily,
  checkinCalendar,
  activityCase,
  runActivityCheckin,
    runAutoTasks,
    fetchBills,
    fetchTasks,
    exportAccounts,
    importAccounts,
    usableOf,
    upsert,
    remove,
    update,
    select,
    acquire,
    markUsed,
    recordFailover,
    setCooldown,
    effective,
    markError,
    refresh,
    needsRefresh: (account) => needsRefresh(account, getConfig()),
    syncUserInfo,
    bindDevice,
    heartbeat,
    fetchBalance,
    grantDesktopPoints,
    startKeepAlive,
    keepAliveOne,
    keepAliveAll,
    keepAliveStatus,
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
