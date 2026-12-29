/** 社区打卡与无头引擎共享的纯函数（避免模块循环依赖）。 */
import { ENDPOINTS } from './upstream.js';

export function todayShanghai(now = Date.now()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(now);
}

export function communityOriginOf(baseUrl) {
  const raw = String(baseUrl || 'https://xiaohuanxiong.com').replace(/\/+$/, '');
  if (raw.includes('code-test.xiaohuanxiong.com')) return 'https://community-test.xiaohuanxiong.com';
  if (raw.includes('pre.xiaohuanxiong.com')) return 'https://community-pre.xiaohuanxiong.com';
  return 'https://community.xiaohuanxiong.com';
}

async function getJson(url, token, deviceId = '', timeoutMs = 20_000) {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Client-Name': 'raccoon-work',
    'X-Client-Platform': 'desktop-macos',
    'X-Client-Version': '1.3.7',
    'X-Client-Page': 'local-agent',
    ...(deviceId ? { 'X-Client-Device-ID': deviceId } : {}),
  };
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
  const text = await res.text();
  let parsed = null;
  try { parsed = JSON.parse(text); } catch { parsed = { code: res.status, raw: text.slice(0, 200) }; }
  return { httpStatus: res.status, payload: parsed };
}

/** 查询单个账号在指定活动下的元信息与今日打卡状态。 */
export async function probeActivity(token, baseUrl, activityCode, deviceId = '') {
  const community = communityOriginOf(baseUrl);
  const today = todayShanghai();
  const [metaPair, calPair] = await Promise.all([
    getJson(`${community}${ENDPOINTS.activityMetaPath(activityCode)}`, token, deviceId).catch(() => null),
    getJson(`${community}${ENDPOINTS.activityCalendarPath(activityCode)}`, token, deviceId).catch(() => null),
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

/** 轻量模型权限预检（max_tokens=1）：识别 403 code=200114 / 积分不足 / 401 登录失效。 */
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
        message: `模型调用被上游拒绝（403 code=${code || 200114}：${msg}）。该账号积分/查询正常但模型会话权限异常，需重新登录该手机号恢复模型权限后再打卡`,
      };
    }
    if (code === 1000007 || /积分.*不足|请充值/.test(msg)) {
      return { ok: false, kind: 'quota', code: 1000007, message: `该账号可用积分不足，模型调用被拒（${msg}）` };
    }
    if (res.status === 401 || code === 200001 || code === 200003) {
      return { ok: false, kind: 'auth', message: `该账号登录态已失效（HTTP ${res.status} ${msg}），请重新登录` };
    }
    return { ok: true, warning: `模型预检返回 HTTP ${res.status}，仍尝试执行` };
  } catch (error) {
    return { ok: true, warning: `预检网络异常（${error?.message || error}），继续尝试` };
  }
}
