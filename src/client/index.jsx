/**
 * dsh-raccoon 客户端：设置面板里的「商汤小浣熊」分区 + 输入框积分胶囊。
 *
 * 布局参考 dsh-connect-workbuddy 的账号池表格形态：
 *  - 三个标签：账号（合并账号池与签到打卡）/ 模型 / 高级设置。
 *  - 登录入口统一收进「添加账号」弹窗（浏览器授权 / 微信扫码 / 导入凭据三选一），登录结果直接展示手机号与昵称。
 *  - 签到与社区打卡都以「账号」为最小单位展示与执行，每行清楚标注手机号或备注，杜绝不知道在给谁打卡。
 *  - 每个账号支持手机号自动回显 + 自定义备注（拿不到手机号时也能一眼认出账号）。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Button,
  ComposerQuotaPill,
  ConfirmButton,
  EmptyState,
  KeyValueRow,
  Modal,
  ModelList,
  Notice,
  PopoverDivider,
  PopoverItem,
  QuotaProgressBar,
  Row,
  SegmentedControl,
  Select,
  SettingsGroup,
  SettingsPage,
  SettingsRow,
  SettingsTabs,
  Stack,
  Switch,
  Tag,
  Text,
  TextInput,
  Textarea,
  commitDshConfigForm,
  registerComposerQuotaSlot,
  registerProviderSettings,
  useCommittedInput,
  useOptimisticSettings,
} from 'dsh-provider-ui';

const PKG = 'dsh-raccoon';
const PREFIX = '/plugins/dsh-raccoon';

const DEFAULTS = {
  enabled: true,
  baseUrl: 'https://xiaohuanxiong.com',
  login: { callbackPort: 53682, sessionTtlMinutes: 10, appName: '商汤小浣熊' },
  accounts: {
    autoSelect: 'rule',
    autoKeepAlive: true,
    keepAliveMinutes: 30,
    refreshBeforeExpiryMinutes: 30,
    grantDesktopPoints: true,
    autoWinterCheckin: false,
    autoCheckinIntervalMinutes: 360,
    autoDailyCheckin: true,
    autoDailyCheckinIntervalMinutes: 180,
    autoDesktopSwitchCheckin: true,
    headlessConcurrency: 2,
  },
  generation: { temperature: null },
  images: { mode: 'auto', maxImages: 4, maxPerImageBytes: 4194304, maxTotalBytes: 12582912, pixelBudget: 8294400 },
  timeouts: { headerMs: 30000, idleMs: 180000, totalMs: 1200000, catalogMs: 20000 },
  retry: { maxAttempts: 3, baseMs: 800, maxMs: 20000 },
  pacing: { enabled: false, minIntervalMs: 0 },
  proxy: { url: '' },
  panel: { showQuotaPill: true, quotaRefreshMinutes: 10, lowPointsThreshold: 100, showModelLocks: false },
  catalog: { ttlMs: 300000, includeHidden: true, disabledModels: [] },
  debug: { logRequests: false, logStreamErrors: true },
};

/** 面板局部样式：仅使用宿主主题变量，深浅色自动适配。 */
const PANEL_CSS = `
.rc-wrap, .rc-scope { --rc-line: var(--dsw-alias-border-l2, rgba(128,128,128,.2)); --rc-line-soft: var(--dsw-alias-border-l1, rgba(128,128,128,.12));
  --rc-text: var(--dsw-alias-label-primary); --rc-muted: var(--dsw-alias-label-secondary); --rc-faint: var(--dsw-alias-label-tertiary);
  --rc-surface: var(--dsw-alias-bg-layer-1, transparent); --rc-subtle: var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.08));
  --rc-ok: var(--dsw-alias-state-success-primary, #16a34a); --rc-warn: var(--dsw-alias-state-warn-primary, #d97706); --rc-err: var(--dsw-alias-state-error-primary, #dc2626); }
.rc-card { border: 0.5px solid var(--rc-line); border-radius: 8px; background: var(--rc-surface); padding: 12px 14px; }
.rc-card-tint { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 24%, var(--rc-line)); }
.rc-list-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 8px; margin-top: 4px; }
.rc-title { font-size: 14px; font-weight: 600; color: var(--rc-text); line-height: 20px; }
.rc-sub { font-size: 12px; color: var(--rc-faint); line-height: 18px; }
.rc-table { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
.rc-row { display: flex; flex-direction: column; gap: 4px; padding: 9px 12px; border-top: 0.5px solid var(--rc-line-soft); font-size: 13px; line-height: 20px; color: var(--rc-muted); }
.rc-row:first-child { border-top: 0; }
.rc-row-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.rc-row-id { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1 1 auto; overflow: hidden; }
.rc-row-meta { display: flex; align-items: center; flex: none; gap: 8px; flex-wrap: wrap; justify-content: flex-end; margin-left: auto; }
.rc-row-sub { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 6px; font-size: 12px; line-height: 18px; padding-left: 24px; color: var(--rc-muted); }
.rc-row-selected { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 5%, transparent); }
.rc-row-disabled { opacity: .62; }
.rc-cell { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.rc-id-line { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: wrap; }
.rc-name { font-weight: 600; color: var(--rc-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; max-width: 100%; flex: 0 1 auto; }
.rc-phone { font-family: var(--ds-font-family-code, ui-monospace, monospace); font-size: 11px; color: var(--rc-faint); font-variant-numeric: tabular-nums; white-space: nowrap; flex: none; }
.rc-faint { font-size: 12px; color: var(--rc-faint); }
.rc-muted { font-size: 12px; color: var(--rc-muted); }
.rc-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; display: inline-block; background: var(--rc-faint); }
.rc-dot-ok { background: var(--rc-ok); }
.rc-dot-warn { background: var(--rc-warn); }
.rc-dot-err { background: var(--rc-err); }
.rc-pencil { appearance: none; border: 0.5px solid transparent; background: transparent; color: var(--rc-faint); width: 20px; height: 20px;
  border-radius: 4px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.rc-pencil:hover { background: var(--rc-subtle); color: var(--rc-text); }
.rc-pts { font-size: 13px; font-weight: 600; color: var(--rc-text); font-variant-numeric: tabular-nums; white-space: nowrap; }
.rc-row-actions { display: inline-flex; flex-wrap: nowrap; justify-content: flex-end; align-items: center; gap: 2px; flex: none; }
.rc-row-actions .dp2-button { padding: 4px 8px; }
.rc-ok-text { color: var(--rc-ok); }
.rc-warn-text { color: var(--rc-warn); }
.rc-err-text { color: var(--rc-err); }
.rc-row-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 3px; max-width: 200px; }
.rc-model-select { width: auto; min-width: 136px; max-width: 152px; flex: 0 0 auto; }
.rc-model-select--ctx { min-width: 108px; max-width: 128px; }
.dp2-model-row-actions { flex-wrap: wrap; justify-content: flex-end; }
@media (max-width: 640px) {
  .rc-model-select, .rc-model-select--ctx { flex: 1 1 auto; max-width: none; min-width: 130px; }
  .dp2-model-row { flex-wrap: wrap; }
}
.rc-wrap input[type="checkbox"] { accent-color: var(--dsw-alias-brand-primary, #2563eb); cursor: pointer; margin: 0; }
.rc-modal-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.rc-progress-card { border: 0.5px solid color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 28%, var(--rc-line)); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 4%, var(--rc-surface)); padding: 12px 14px; }
.rc-bar-track { height: 5px; border-radius: 999px; background: var(--rc-subtle); overflow: hidden; margin-top: 6px; }
.rc-bar-fill { height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary, #2563eb); transition: width .35s ease; }
.rc-stage-list { display: flex; flex-direction: column; margin-top: 8px; border-top: 0.5px solid var(--rc-line-soft); }
.rc-stage-row { display: grid; grid-template-columns: minmax(130px, .8fr) minmax(0, 2.2fr) auto auto; gap: 12px; align-items: center; padding: 8px 0; border-bottom: 0.5px dashed var(--rc-line-soft); font-size: 12px; }
.rc-status-badge { font-size: 12px; line-height: 20px; font-weight: 500; color: var(--rc-muted); }
.rc-status-badge.ok { color: var(--rc-ok); }
.rc-status-badge.skip { color: var(--rc-warn); }
.rc-status-badge.fail { color: var(--rc-err); }
.rc-status-badge.running { color: var(--dsw-alias-brand-primary, #2563eb); }
.rc-stage-row:last-child { border-bottom: 0; }
.rc-dot-pulse { animation: rcPulse 1.2s ease-in-out infinite; }
@keyframes rcPulse { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
.rc-tag-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; line-height: 20px; }
@media (max-width: 720px) {
  .rc-stage-row { grid-template-columns: 1fr; gap: 4px; }
}
`;

function RcStyles() {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const id = 'dsh-raccoon-panel-styles';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      document.head.appendChild(el);
    }
    if (el.textContent !== PANEL_CSS) el.textContent = PANEL_CSS;
    return undefined;
  }, []);
  return <style>{PANEL_CSS}</style>;
}

/** 反代挂子路径时（如 /dsh/）也要命中插件路由。 */
export function resolveRequestUrl(logical, base = globalThis.document?.baseURI) {
  if (base === undefined || base === null) return logical;
  try {
    const url = new URL(String(logical).replace(/^\/+/u, ''), base);
    return `${url.pathname}${url.search}`;
  } catch {
    return logical;
  }
}

async function api(path, { method = 'GET', body } = {}) {
  const response = await fetch(resolveRequestUrl(`${PREFIX}${path}`), {
    method,
    ...(body === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    credentials: 'same-origin',
  });
  const text = await response.text();
  let payload = null;
  try {
    payload = text === '' ? null : JSON.parse(text);
  } catch {
    payload = { error: 'bad-json', message: text.slice(0, 200) };
  }
  if (!response.ok) throw new Error(payload?.message ?? payload?.error ?? `HTTP ${response.status}`);
  return payload;
}


/** 轮询后台打卡任务进度：运行中每 2s 查一次，结束后触发 onSettled 回调刷新状态。 */
function useBatchProgress(onSettled) {
  const [taskId, setTaskId] = useState('');
  const [task, setTask] = useState(null);
  const timerRef = useRef(null);
  const settledRef = useRef(null);
  settledRef.current = onSettled;

  const clear = useCallback(() => {
    if (timerRef.current !== null) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const watch = useCallback((id) => {
    if (!id) return;
    setTaskId(id);
    clear();
    const poll = async () => {
      try {
        const out = await api(`/checkin/batch-status?taskId=${encodeURIComponent(id)}`);
        const t = out?.task || null;
        setTask(t);
        if (t && t.status !== 'running') {
          clear();
          await settledRef.current?.(t);
        }
      } catch {
        // transient poll failure, keep polling
      }
    };
    void poll();
    timerRef.current = setInterval(() => { void poll(); }, 2000);
  }, [clear]);

  useEffect(() => () => clear(), [clear]);
  const setTaskAndStore = useCallback((t) => setTask(t), []);
  return { taskId, task, watch, setTask: setTaskAndStore, clear, setTaskId };
}

/** 渲染实时任务进度卡片（在「账号」标签页统一展示社区打卡进度）。 */
function BatchProgressCard({ task, onTaskUpdate, onRefreshAfter }) {
  const [actionBusy, setActionBusy] = useState('');
  if (!task) return null;

  const items = Array.isArray(task.items) ? task.items : [];
  const total = Number(task.total || items.length || 0);
  const done = Number(task.completedCount ?? items.filter((i) => i.done).length);
  const running = task.status === 'running';
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  // 与后端统计口径完全一致：成功 / 跳过 / 失败分开统计
  const okCount = items.filter((i) => i.done && i.ok).length;
  const skipCount = items.filter((i) => i.done && !i.ok && (i.skipped || i.stage === 'skipped')).length;
  const failCount = items.filter((i) => i.done && !i.ok && !(i.skipped || i.stage === 'skipped')).length;

  const handleSkipOne = async (it) => {
    setActionBusy(it.accountId);
    try {
      const out = await api('/checkin/batch-skip', { method: 'POST', body: { taskId: task.taskId, accountId: it.accountId } });
      if (out.task) onTaskUpdate?.(out.task);
    } finally {
      setActionBusy('');
    }
  };

  const handleIgnoreOne = async (it) => {
    setActionBusy(it.accountId);
    try {
      const out = await api('/checkin/batch-dismiss', { method: 'POST', body: { taskId: task.taskId, accountId: it.accountId } });
      onTaskUpdate?.(out.task || null);
      if (!out.task || out.task.items.length === 0) await onRefreshAfter?.();
    } finally {
      setActionBusy('');
    }
  };

  const handleCancelAll = async () => {
    setActionBusy('__all');
    try {
      const out = await api('/checkin/batch-cancel', { method: 'POST', body: { taskId: task.taskId } });
      if (out.task) onTaskUpdate?.(out.task);
    } finally {
      setActionBusy('');
    }
  };

  const handleClose = async () => {
    setActionBusy('__close');
    try {
      await api('/checkin/batch-dismiss', { method: 'POST', body: { taskId: task.taskId } });
      onTaskUpdate?.(null);
      await onRefreshAfter?.();
    } finally {
      setActionBusy('');
    }
  };

  const titleText = running
    ? `后台打卡进行中（${done}/${total}）`
    : (() => {
      const parts = [`成功 ${okCount}`];
      if (skipCount) parts.push(`跳过 ${skipCount}`);
      if (failCount) parts.push(`失败 ${failCount}`);
      // 没有失败只有跳过时标题不显示红色/失败语气
      return failCount === 0 && skipCount > 0 ? `打卡处理完毕（${parts.join(' · ')}）` : `打卡完成（${parts.join(' · ')}）`;
    })();

  return (
    <div className={running ? 'rc-progress-card' : 'rc-card'}>
      <Stack gap="0.5rem">
        <Row between wrap align="center" gap="0.5rem">
          <span className="rc-title">{titleText}</span>
          <Row gap="0.35rem" wrap align="center">
            {running ? (
              <Button size="sm" variant="ghost" loading={actionBusy === '__all'} onClick={() => { void handleCancelAll(); }}>全部跳过</Button>
            ) : null}
            <Button size="sm" variant="subtle" loading={actionBusy === '__close'} onClick={() => { void handleClose(); }}>
              {running ? '停止并关闭' : '关闭'}
            </Button>
          </Row>
        </Row>
        <div className="rc-bar-track"><div className="rc-bar-fill" style={{ width: `${running ? Math.max(6, pct) : 100}%` }} /></div>
        {items.length > 0 ? (
          <div className="rc-stage-list">
            {items.map((it) => {
              const isSkipped = !it.ok && (it.skipped || it.stage === 'skipped');
              let badgeClass = 'fail';
              let badgeText = '失败';
              if (!it.done) { badgeClass = 'running'; badgeText = '进行中…'; }
              else if (it.ok) { badgeClass = 'ok'; badgeText = '成功'; }
              else if (isSkipped) { badgeClass = 'skip'; badgeText = it.message === '已手动跳过' || it.message.includes('已跳过') ? '已跳过' : '已跳过'; }

              return (
                <div key={it.accountId} className="rc-stage-row">
                  <span style={{ fontWeight: 600, color: 'var(--rc-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={it.label}>
                    {it.label}
                  </span>
                  <span
                    style={{ color: !it.done ? 'var(--rc-muted)' : it.ok ? 'var(--rc-ok)' : isSkipped ? 'var(--rc-warn)' : 'var(--rc-err)', wordBreak: 'break-word' }}
                    title={it.message}
                  >
                    {it.message?.includes('200114') || it.message?.includes('模型调用被上游拒绝') ? '已跳过，请重新登录' : (it.message || (it.done ? '' : '处理中…'))}
                  </span>
                  <span className={`rc-status-badge ${badgeClass}`}>{badgeClass === 'running' && <span className="rc-dot rc-dot-ok rc-dot-pulse" style={{ marginRight: 5 }} />}{badgeText}</span>
                  <span style={{ minWidth: 58, textAlign: 'right' }}>
                    {!it.done ? (
                      <Button size="sm" variant="ghost" loading={actionBusy === it.accountId} onClick={() => { void handleSkipOne(it); }}>跳过</Button>
                    ) : (!it.ok ? (
                      <Button size="sm" variant="ghost" loading={actionBusy === it.accountId} onClick={() => { void handleIgnoreOne(it); }}>忽略</Button>
                    ) : null)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </Stack>
    </div>
  );
}

function errText(error) {
  if (!error) return '';
  return error instanceof Error ? error.message : String(error);
}

function formatPoints(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.round(value));
}

function formatTimeAgo(ms) {
  if (!ms) return '尚未同步';
  const diff = Date.now() - ms;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  return `${Math.floor(diff / 86400000)} 天前`;
}

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '已过期';
  if (seconds > 86400) return `${Math.floor(seconds / 86400)} 天后到期`;
  if (seconds > 3600) return `${Math.floor(seconds / 3600)} 小时后到期`;
  return `${Math.max(1, Math.floor(seconds / 60))} 分钟后到期`;
}

/** 积分批次到期提示：短标签放列表，完整日期时间放 title / 详情。 */
function formatPointsExpiry(batch) {
  if (!batch || !batch.expiresAt) return null;
  const diffMs = batch.expiresAt - Date.now();
  if (diffMs <= 0) return null;
  const date = new Date(batch.expiresAt);
  const dateLabel = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  const hours = Math.max(1, Math.floor(diffMs / 3_600_000));
  const label = diffMs < 86_400_000
    ? (diffMs < 3_600_000 ? `积分不足 1 小时到期` : `积分约 ${hours} 小时后到期`)
    : `积分 ${Math.floor(diffMs / 86_400_000)} 天后到期`;
  const shortLabel = diffMs < 86_400_000 ? '今天到期' : `${Math.floor(diffMs / 86_400_000)} 天后到期`;
  return { shortLabel, label: `${label}（${dateLabel}）`, expiringSoon: batch.expiringSoon === true };
}

function needsRelogin(account) {
  if (!account || account.disabled) return false;
  if (account.expiresInSec <= 0) return true;
  if (account.modelForbidden || /模型权限受限|模型调用被拒|200114/.test(String(account.lastError || ''))) return true;
  return /重新登录|登录已失效|令牌已过期|token.*invalid|sign.?in/i.test(String(account.lastError || account.lastAliveMessage || ''));
}

/** 该账号当前是否具备执行社区打卡的条件（已停用/需重登/模型权限受限/活动未开放的不显示打卡按钮）。 */
function canRunCommunity(account, cal) {
  if (!account || account.disabled) return false;
  if (needsRelogin(account)) return false;
  if (account.expiresInSec <= 0) return false;
  // cal 尚未返回时默认视为可尝试（若活动未开放由后端提示），但明确返回非 active 则不显示
  if (cal && cal.activityStatus && cal.activityStatus !== 'active') return false;
  return true;
}

function accountStatus(account) {
  if (account.disabled) return { tone: 'default', label: '已停用', dot: 'idle' };
  if (needsRelogin(account)) return { tone: 'error', label: '需重新登录', dot: 'err' };
  if (account.lastError) return { tone: 'error', label: '异常', dot: 'err' };
  if (!account.hasRefreshToken) return { tone: 'ok', label: '可用', dot: 'ok' };
  return { tone: 'ok', label: '可用', dot: 'ok' };
}

/** 保活能力说明：仅用于详情弹窗 title 提示，不在列表里给正常 IAM 号挂橙色警告标签。 */
function keepAliveCapability(account) {
  if (account.hasRefreshToken) {
    return { renewable: true, label: '可续期保活', hint: '带 refresh_token：支持自动刷新令牌' };
  }
  return { renewable: false, label: '固定有效期', hint: '无 refresh_token：约 30 天到期后需重新登录' };
}

/** 令牌有效期短文案：27 天 / 8 小时 / 45 分钟。 */
function formatTokenTtl(seconds) {
  if (!seconds || seconds <= 0) return '已过期';
  if (seconds >= 86400) return `${Math.floor(seconds / 86400)} 天`;
  if (seconds >= 3600) return `${Math.floor(seconds / 3600)} 小时`;
  return `${Math.max(1, Math.floor(seconds / 60))} 分钟`;
}

/** 账号的唯一识别标签：优先备注 + 手机号，其次是昵称。 */
function accountIdentityLabel(account) {
  if (!account) return '未知账号';
  const base = account.name || account.uid || account.id;
  if (account.remark && account.phone) return `${account.remark} · ${account.phone}`;
  if (account.remark) return `${account.remark}（${base}）`;
  if (account.phone) return `${base} · ${account.phone}`;
  return base;
}

function useGatewayState({ auto = true } = {}) {
  const [state, setState] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(auto);
  const inFlight = useRef(false);

  const load = useCallback(async ({ force = false } = {}) => {
    if (inFlight.current) return null;
    inFlight.current = true;
    setLoading(true);
    try {
      const payload = force ? await api('/refresh', { method: 'POST' }) : await api('/state');
      setState(payload);
      setError('');
      return payload;
    } catch (e) {
      setError(errText(e));
      return null;
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!auto) return undefined;
    void load();
    const timer = setInterval(() => void load(), 5 * 60000);
    timer.unref?.();
    return () => clearInterval(timer);
  }, [auto, load]);

  return { state, error, loading, reload: load };
}

/** 统一登录弹窗：浏览器授权（含手动贴 code）/ 微信扫码 / 导入凭据，只有这一个登录入口。 */
function AddAccountModal({ open, onClose, onDone, initialTab = 'browser' }) {
  const [mode, setMode] = useState(initialTab);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);


  // 浏览器授权状态
  const [session, setSession] = useState(null);
  const [loginStatus, setLoginStatus] = useState('');
  const [manualCode, setManualCode] = useState('');
  const pollTimer = useRef(null);
  // 扫码状态
  const [qr, setQr] = useState(null);
  const [qrImage, setQrImage] = useState('');
  const [qrStatus, setQrStatus] = useState('');
  const qrTimer = useRef(null);
  // 导入状态
  const [importText, setImportText] = useState('');
  const [adoptBusy, setAdoptBusy] = useState(false);

  const adoptDesktopAccount = useCallback(async () => {
    setAdoptBusy(true);
    setNotice(null);
    try {
      const out = await api('/accounts/adopt-desktop', { method: 'POST' });
      await api('/accounts/sync-info', { method: 'POST', body: { onlyMissing: true } }).catch(() => null);
      await onDone?.();
      setNotice({ kind: 'ok', text: `已导入：${out.account?.name || ''}` });
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    } finally {
      setAdoptBusy(false);
    }
  }, [onDone]);

  const stopAll = useCallback(() => {
    if (pollTimer.current !== null) { clearInterval(pollTimer.current); pollTimer.current = null; }
    if (qrTimer.current !== null) { clearInterval(qrTimer.current); qrTimer.current = null; }
  }, []);

  const [nowTick, setNowTick] = useState(() => Date.now());
  useEffect(() => {
    if (!qr) return undefined;
    const t = setInterval(() => setNowTick(Date.now()), 5000);
    t.unref?.();
    return () => clearInterval(t);
  }, [qr]);

  const resetFormState = useCallback(() => {
    setNotice(null);
    setSession(null);
    setLoginStatus('');
    setQr(null);
    setQrImage('');
    setQrStatus('');
  }, []);

  useEffect(() => {
    if (open) {
      setMode(initialTab);
      resetFormState();
    } else {
      stopAll();
      if (session !== null) {
        void api('/login/cancel', { method: 'POST', body: { sessionId: session.sessionId } }).catch(() => null);
      }
    }
    return stopAll;
  }, [open, initialTab, stopAll, resetFormState]); // eslint-disable-line react-hooks/exhaustive-deps

  const closeModal = useCallback(() => {
    stopAll();
    if (session !== null) {
      void api('/login/cancel', { method: 'POST', body: { sessionId: session.sessionId } }).catch(() => null);
    }
    resetFormState();
    onClose();
  }, [onClose, session, stopAll, resetFormState]);

  const handleSuccess = useCallback(async (account, prefixMsg = '登录成功') => {
    const label = account ? `${account.name || ''}${account.phone ? `（${account.phone}）` : ''}` : '';
    setNotice({ kind: 'ok', text: `${prefixMsg}：${label}，已加入/更新到账号列表` });
    await onDone?.();
  }, [onDone]);

  const startBrowserLogin = useCallback(async () => {
    setBusy(true);
    setNotice(null);
    setLoginStatus('正在获取官方授权链接…');
    try {
      const out = await api('/login/start', { method: 'POST' });
      setSession(out);
      setLoginStatus('等待浏览器授权完成…');
      stopAll();
      pollTimer.current = setInterval(async () => {
        try {
          const poll = await api(`/login/poll?sessionId=${encodeURIComponent(out.sessionId)}`);
          if (poll.status === 'success') {
            stopAll();
            setSession(null);
            setLoginStatus('');
            await handleSuccess(poll.account, '授权登录成功');
          } else if (['error', 'expired', 'unknown'].includes(poll.status)) {
            stopAll();
            setSession(null);
            setLoginStatus('');
            setNotice({ kind: 'error', text: `授权登录失败：${poll.message || poll.status}` });
          }
        } catch (e) {
          stopAll();
          setSession(null);
          setNotice({ kind: 'error', text: `查询登录结果失败：${errText(e)}` });
        }
      }, 2000);
      pollTimer.current.unref?.();
    } catch (e) {
      setNotice({ kind: 'error', text: `发起授权失败：${errText(e)}` });
    } finally {
      setBusy(false);
    }
  }, [handleSuccess, stopAll]);

  const submitManual = useCallback(async () => {
    if (!manualCode.trim()) return;
    setBusy(true);
    setNotice(null);
    try {
      const out = await api('/login/code', { method: 'POST', body: { code: manualCode.trim() } });
      if (out.status !== 'success') throw new Error(out.message || '授权码校验未通过');
      setManualCode('');
      await handleSuccess(out.account, '授权码登录成功');
    } catch (e) {
      setNotice({ kind: 'error', text: `授权码登录失败：${errText(e)}` });
    } finally {
      setBusy(false);
    }
  }, [manualCode, handleSuccess]);

  const startQr = useCallback(async () => {
    setBusy(true);
    setNotice(null);
    try {
      const out = await api('/login/qr/start', { method: 'POST' });
      setQr(out);
      setQrImage(await QRCode.toDataURL(out.content, { margin: 1, width: 200, errorCorrectionLevel: 'M' }));
      setQrStatus('用微信扫一扫，在小程序里确认登录');
      stopAll();
      qrTimer.current = setInterval(async () => {
        try {
          const poll = await api(`/login/qr/poll?sessionId=${encodeURIComponent(out.sessionId)}`);
          if (poll.status === 'success') {
            stopAll();
            setQr(null);
            setQrStatus('');
            await handleSuccess(poll.account, '扫码登录成功');
          } else if (poll.status === 'expired' || poll.status === 'error' || poll.status === 'unknown') {
            stopAll();
            setQr(null);
            setQrStatus('');
            setNotice({ kind: 'error', text: `扫码未完成：${poll.message || poll.status}` });
          } else if (poll.message) {
            setQrStatus(poll.message);
          }
        } catch (e) {
          stopAll();
          setQrStatus('');
          setNotice({ kind: 'error', text: `扫码轮询失败：${errText(e)}` });
        }
      }, out.pollIntervalMs ?? 2000);
      qrTimer.current.unref?.();
    } catch (e) {
      setNotice({ kind: 'error', text: `获取二维码失败：${errText(e)}` });
    } finally {
      setBusy(false);
    }
  }, [handleSuccess, stopAll]);

  const submitImport = useCallback(async () => {
    setBusy(true);
    setNotice(null);
    try {
      const out = await api('/accounts/import', { method: 'POST', body: { text: importText } });
      const ok = out.imported?.length ?? 0;
      const failed = out.failed ?? [];
      // 刚导入的账号顺手拉一次手机号，保证立即能看到手机号
      await api('/accounts/sync-info', { method: 'POST', body: { onlyMissing: true } }).catch(() => null);
      await onDone?.();
      if (ok > 0) {
        setImportText('');
        setNotice({ kind: failed.length > 0 ? 'warn' : 'ok', text: `成功导入 ${ok} 个账号${failed.length ? `；失败 ${failed.length} 个：${failed.map((f) => f.message).join('；')}` : ''}` });
      } else {
        setNotice({ kind: 'error', text: `导入失败：${failed.map((f) => f.message).join('；') || '没有可导入的账号'}` });
      }
    } catch (e) {
      setNotice({ kind: 'error', text: `导入失败：${errText(e)}` });
    } finally {
      setBusy(false);
    }
  }, [importText, onDone]);

  return (
    <Modal
      open={open}
      onOpenChange={(next) => { if (!next) closeModal(); }}
      title="添加账号"
      size="md"
      footer={<Row gap="0.5rem" style={{ justifyContent: 'flex-end' }}><Button size="sm" variant="subtle" onClick={closeModal}>关闭</Button></Row>}
    >
      <Stack gap="0.7rem" className="rc-scope">
        <SegmentedControl
          ariaLabel="添加账号方式"
          value={mode}
          options={[
            { value: 'browser', label: '浏览器授权' },
            { value: 'qr', label: '微信扫码' },
            { value: 'import', label: '导入 JSON' },
            { value: 'adopt', label: '桌面端' },
          ]}
          onChange={(next) => { stopAll(); setSession(null); setQr(null); setNotice(null); setMode(next); }}
        />

        {mode === 'browser' ? (
          <Stack gap="0.6rem">
            <Row gap="0.5rem" wrap>
              <Button size="sm" variant="primary" loading={busy} onClick={() => { void startBrowserLogin(); }}>
                {session ? '重新发起授权' : '开始浏览器授权'}
              </Button>
              {session ? (
                <>
                  <Button size="sm" variant="subtle" onClick={() => globalThis.open?.(session.authorizeUrl, '_blank', 'noopener')}>打开授权页</Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      void api('/login/cancel', { method: 'POST', body: { sessionId: session.sessionId } }).catch(() => null);
                      stopAll(); setSession(null); setLoginStatus('已取消');
                    }}
                  >取消</Button>
                </>
              ) : null}
            </Row>
            {loginStatus !== '' ? <Text size="xs" tone="muted">{loginStatus}</Text> : null}
            {session ? <Text mono size="xs" wrap="anywhere">{session.authorizeUrl}</Text> : null}
            <details className="rc-details">
              <summary>手动粘贴授权码</summary>
              <Stack gap="0.4rem" style={{ marginTop: 6 }}>
                <Textarea rows={2} value={manualCode} spellCheck={false} placeholder="粘贴回调 URL 或 code" onChange={(e) => setManualCode(e.target.value)} />
                <Row>
                  <Button size="sm" variant="subtle" disabled={!manualCode.trim()} loading={busy} onClick={() => { void submitManual(); }}>提交</Button>
                </Row>
              </Stack>
            </details>
          </Stack>
        ) : null}

        {mode === 'qr' ? (
          <Stack gap="0.6rem" align="start">
            <Button size="sm" variant="primary" loading={busy} onClick={() => { void startQr(); }}>
              {qr ? '刷新二维码' : '获取二维码'}
            </Button>
            {qr ? (
              <Row gap="0.8rem" align="center" wrap>
                {qrImage ? <img src={qrImage} width={180} height={180} alt="微信登录二维码" /> : null}
                <Stack gap="0.3rem">
                  <Text size="sm">{qrStatus}</Text>
                  <Text size="xs" tone="muted">{Math.max(0, Math.round((qr.expiresAt - nowTick) / 1000))}s</Text>
                </Stack>
              </Row>
            ) : null}
          </Stack>
        ) : null}

        {mode === 'import' ? (
          <Stack gap="0.5rem">
            <Textarea rows={6} value={importText} spellCheck={false} placeholder='粘贴凭据 JSON，如 [{"access_token":"..."}]' onChange={(e) => setImportText(e.target.value)} />
            <Row>
              <Button size="sm" variant="primary" loading={busy} disabled={importText.trim() === ''} onClick={() => { void submitImport(); }}>导入</Button>
            </Row>
          </Stack>
        ) : null}

        {mode === 'adopt' ? (
          <Row>
            <Button size="sm" variant="primary" loading={adoptBusy} onClick={() => { void adoptDesktopAccount(); }}>导入当前桌面端账号</Button>
          </Row>
        ) : null}

        {notice ? <Notice kind={notice.kind} title={notice.text} /> : null}
      </Stack>
    </Modal>
  );
}

function RemarkModal({ account, onClose, onSaved }) {
  const [draft, setDraft] = useState(account?.remark || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { setDraft(account?.remark || ''); setError(''); }, [account]);
  if (!account) return null;

  const save = async (value) => {
    setBusy(true);
    setError('');
    try {
      const trimmed = String(value ?? '').trim();
      await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: 'remark', remark: trimmed } });
      await onSaved?.();
      onClose();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={Boolean(account)}
      onOpenChange={(open) => { if (!open) onClose(); }}
      title={`备注 · ${account.name || account.uid}`}
      size="sm"
      footer={(
        <Row between gap="0.5rem">
          <Button size="sm" variant="ghost" disabled={busy || !account.remark} onClick={() => { void save(''); }}>清除备注</Button>
          <Row gap="0.5rem">
            <Button size="sm" variant="subtle" disabled={busy} onClick={onClose}>取消</Button>
            <Button size="sm" variant="primary" loading={busy} onClick={() => { void save(draft.trim()); }}>保存</Button>
          </Row>
        </Row>
      )}
    >
      <Stack gap="0.5rem">
        <Text size="xs" tone="muted">{account.phone || account.uid || account.name || ''}</Text>
        <TextInput
          value={draft}
          maxLength={60}
          placeholder="备注名称"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !busy) { e.preventDefault(); void save(draft.trim()); } }}
        />
        {error ? <Text size="sm" tone="error">{error}</Text> : null}
      </Stack>
    </Modal>
  );
}

function AccountDetailModal({ account, state, onClose, onAction, busyAction, onRefreshPhone, phoneBusy, onClaimCaptcha }) {
  const [bills, setBills] = useState(null);
  const [billsError, setBillsError] = useState('');
  const [exportInfo, setExportInfo] = useState('');
  const [captchaText, setCaptchaText] = useState('');
  const [captchaBusy, setCaptchaBusy] = useState(false);
  if (!account) return null;
  const status = accountStatus(account);
  const capability = keepAliveCapability(account);
  const packages = account.quota?.packages ?? [];

  const loadBills = async () => {
    setBillsError('');
    try {
      const out = await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: 'bills' } });
      setBills(out.bills ?? []);
    } catch (e) {
      setBillsError(errText(e));
    }
  };

  const exportOne = async () => {
    setBillsError('');
    setExportInfo('');
    try {
      const out = await api('/accounts/export', { method: 'POST', body: { ids: [account.id] } });
      setExportInfo(out.path || '已导出');
    } catch (e) {
      setBillsError(`导出失败：${errText(e)}`);
    }
  };

  return (
    <Modal
      open={Boolean(account)}
      onOpenChange={(open) => { if (!open) onClose(); }}
      title={account.remark || account.name || account.uid || account.id}
      size="md"
      footer={(
        <Row between wrap gap="0.5rem">
          <Button size="sm" variant="ghost" onClick={() => { void loadBills(); }}>账单</Button>
          <Button size="sm" variant="primary" onClick={onClose}>关闭</Button>
        </Row>
      )}
    >
      <Stack gap="0.7rem" className="rc-scope">
        <Stack gap="0.15rem">
          <KeyValueRow label="状态" value={status.label} />
          <KeyValueRow label="手机号" value={account.phone || '—'} />
          <KeyValueRow label="昵称 / UID" value={`${account.name || '—'} / ${account.uid || account.id}`} />
          {account.remark ? <KeyValueRow label="备注" value={account.remark} /> : null}
          <KeyValueRow label="令牌有效期" value={`${formatDuration(account.expiresInSec)}（${capability.label}）`} />
          {account.orgCode ? <KeyValueRow label="企业编码" value={account.orgCode} /> : null}
          {account.lastError ? <Notice kind="error" title={account.lastError} /> : null}
        </Stack>

        <Stack gap="0.15rem">
          <KeyValueRow label="可用积分" value={formatPoints(account.quota?.balance)} />
          {(() => {
            const expiry = formatPointsExpiry(account.nearestPointsExpiry);
            return expiry ? <KeyValueRow label="最早积分到期" value={expiry.label} /> : null;
          })()}
          {packages.map((item) => (
            <KeyValueRow key={item.name} label={item.name} value={formatPoints(item.total)} />
          ))}
          {bills !== null ? (
            bills.length > 0 ? (
              <Stack gap="0.1rem">
                {bills.slice(0, 6).map((b, idx) => (
                  <KeyValueRow key={`${b.id}-${idx}`} label={b.event || b.type || '积分变动'} value={`${b.points > 0 ? '+' : ''}${b.points}`} />
                ))}
              </Stack>
            ) : <Text size="xs" tone="muted">暂无账单</Text>
          ) : null}
          {billsError ? <Text size="xs" tone="error">{billsError}</Text> : null}
          {exportInfo ? <Text size="xs" tone="muted">{exportInfo}</Text> : null}
        </Stack>

        <div className="rc-modal-actions">
          <Button size="sm" variant="subtle" loading={busyAction === 'quota'} onClick={() => onAction(account, 'quota')}>查积分</Button>
          <Button size="sm" variant="subtle" loading={busyAction === 'test'} onClick={() => onAction(account, 'test')}>测试</Button>
          <Button size="sm" variant="subtle" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busyAction === 'keepalive'} onClick={() => onAction(account, 'keepalive')}>立即保活</Button>
          {account.hasRefreshToken ? (
            <Button size="sm" variant="subtle" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busyAction === 'refresh'} onClick={() => onAction(account, 'refresh')}>刷新令牌</Button>
          ) : null}
          {!account.grantedDesktop ? (
            <Button size="sm" variant="ghost" loading={busyAction === 'mobile-grant'} onClick={() => onAction(account, 'mobile-grant')}>领登录奖励</Button>
          ) : null}
          <Button size="sm" variant="ghost" loading={phoneBusy} onClick={() => { void onRefreshPhone(account); }}>同步资料</Button>
          <Button size="sm" variant="ghost" onClick={() => { void exportOne(); }}>导出凭据</Button>
        </div>
        <details className="rc-details">
          <summary>手动填码补领</summary>
          <Row gap="0.3rem" wrap style={{ marginTop: 6 }}>
            <TextInput value={captchaText} placeholder="captcha_param" style={{ flex: 1, minWidth: 160 }} onChange={(e) => setCaptchaText(e.target.value)} />
            <Button size="sm" variant="subtle" disabled={captchaBusy || !captchaText.trim()} loading={captchaBusy} onClick={() => {
              setCaptchaBusy(true);
              void Promise.resolve(onClaimCaptcha?.(account, captchaText)).then(() => { setCaptchaText(''); onClose(); }).finally(() => setCaptchaBusy(false));
            }}>领取</Button>
          </Row>
        </details>

        <Row between wrap gap="0.5rem" style={{ borderTop: '0.5px solid var(--rc-line-soft)', paddingTop: 10 }}>
          <Button size="sm" variant="subtle" loading={busyAction === 'select'} onClick={() => { void Promise.resolve(onAction(account, 'select')).then(() => onClose()); }}>
            固定使用此号
          </Button>
          <Row gap="0.5rem">
            <Button size="sm" variant="subtle" loading={busyAction === 'toggle'} onClick={() => onAction(account, account.disabled ? 'enable' : 'disable')}>
              {account.disabled ? '启用' : '停用'}
            </Button>
            <ConfirmButton size="sm" variant="danger" label="删除" confirmLabel="确认删除" loading={busyAction === 'remove'} onConfirm={() => { void Promise.resolve(onAction(account, 'remove')).then(() => onClose()); }} />
          </Row>
        </Row>
      </Stack>
    </Modal>
  );
}

function PencilIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10.8 2.6l2.6 2.6-7.6 7.6-3.2.6.6-3.2 7.6-7.6zM9.6 3.8l2.6 2.6" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AccountIdentityCell({ account, onTogglePool, onEditRemark }) {
  const status = accountStatus(account);
  const inPool = account.inPool !== false;
  const title = account.remark || account.name || account.uid || account.id;
  return (
    <div className="rc-row-id">
      <input
        type="checkbox"
        checked={inPool}
        aria-label={`勾选 ${accountIdentityLabel(account)} 参与账号池`}
        onChange={(event) => onTogglePool(account, event.target.checked)}
        style={{ flex: 'none' }}
      />
      <span className={`rc-dot ${status.dot === 'ok' ? 'rc-dot-ok' : status.dot === 'warn' ? 'rc-dot-warn' : status.dot === 'err' ? 'rc-dot-err' : ''}`} title={status.label} />
      <span className="rc-name" title={account.name}>{title}</span>
      <button type="button" className="rc-pencil" title="编辑备注" aria-label={`编辑备注 ${title}`} onClick={() => onEditRemark(account)}>
        <PencilIcon />
      </button>
    </div>
  );
}

function AccountsTab({
  settings, state, error, loading, reload, busyMap, onAccountAction, onTogglePool, onPool, onKeepAlive,
  setNotice, overviewMap, onRefreshOverview, overviewLoading, accountsBatchTask, batchTaskRunning, setAccountsBatch, startBatchCommunity,
}) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const accountsCfg = groupOf(settings, 'accounts');
  const autoKeepAlive = settings.value.accounts?.autoKeepAlive !== false;
  const poolEnabled = state?.pool?.poolEnabled !== false;
  const [addOpen, setAddOpen] = useState(false);
  const [addTab, setAddTab] = useState('browser');
  const [detailId, setDetailId] = useState('');
  const [remarkId, setRemarkId] = useState('');
  const [phoneBusyId, setPhoneBusyId] = useState('');
  const [dailyBusyId, setDailyBusyId] = useState('');
  const [commBusyId, setCommBusyId] = useState('');

  const selectedIds = accounts.filter((a) => a.inPool !== false).map((a) => a.id);
  const allChecked = accounts.length > 0 && selectedIds.length === accounts.length;
  const [selectAllBusy, setSelectAllBusy] = useState(false);
  const setAllPool = async (nextChecked) => {
    const ids = accounts.filter((a) => (nextChecked ? a.inPool === false : a.inPool !== false)).map((a) => a.id);
    if (ids.length === 0) return;
    setSelectAllBusy(true);
    try {
      await api('/accounts/batch', { method: 'POST', body: { ids, action: nextChecked ? 'in-pool' : 'out-pool' } });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    } finally {
      setSelectAllBusy(false);
    }
  };

  const detailAccount = accounts.find((a) => a.id === detailId) || null;
  const remarkAccount = accounts.find((a) => a.id === remarkId) || null;

  const onRefreshPhone = useCallback(async (account) => {
    setPhoneBusyId(account.id);
    try {
      const out = await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: 'sync-info' } });
      if (out.account?.phone) setNotice({ kind: 'ok', text: `已获取手机号：${out.account.phone}` });
      else setNotice({ kind: 'warn', text: '上游未返回手机号，可在备注中标记' });
      await reload({ force: true });
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    } finally {
      setPhoneBusyId('');
    }
  }, [reload, setNotice]);

  const exportAll = async () => {
    try {
      const out = await api('/accounts/export', { method: 'POST', body: {} });
      setNotice({ kind: 'ok', text: `已导出 ${out.count} 个账号` });
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    }
  };

  const refreshAfterTask = useCallback(async () => {
    await reload({ force: true });
    await onRefreshOverview();
  }, [reload, onRefreshOverview]);

  const runDaily = async (accountIds) => {
    const key = accountIds?.length === 1 ? accountIds[0] : '__all';
    if (dailyBusyId || batchTaskRunning) return;
    setDailyBusyId(key);
    setNotice(null);
    try {
      const out = await api('/checkin/desktop-auto', {
        method: 'POST',
        body: { accountIds: accountIds || null, includeDaily: true, includeCommunity: false, force: true },
      });
      const results = out.results || [];
      const claimed = results.filter((r) => r.daily?.status === 'claimed').length;
      const needCap = results.filter((r) => r.daily?.status === 'need-captcha' || (r.daily && !r.daily.ok)).length;
      setNotice({
        kind: needCap ? 'warn' : 'ok',
        text: results.length === 0 ? '没有待领积分' : `已领 ${claimed} 个${needCap ? `，${needCap} 个需过验证码` : ''}`,
      });
      await refreshAfterTask();
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    } finally {
      setDailyBusyId('');
    }
  };

  const runSingleCommunity = async (account) => {
    setCommBusyId(account.id);
    setNotice(null);
    try {
      await startBatchCommunity([account.id]);
    } finally {
      setCommBusyId('');
    }
  };

  const claimWithCaptcha = async (account, captcha) => {
    const out = await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: 'claim-daily', captchaParam: captcha || '' } });
    setNotice({ kind: out.status === 'claimed' ? 'ok' : 'warn', text: `${accountIdentityLabel(account)}：${out.message || (out.status === 'claimed' ? '已领取' : '未领取')}` });
    await refreshAfterTask();
  };

  const activeAccounts = accounts.filter((a) => !a.disabled);
  const activeCount = activeAccounts.length;
  const doneCommunity = accounts.filter((a) => overviewMap[a.id]?.calendar?.done).length;
  const claimedDaily = accounts.filter((a) => overviewMap[a.id]?.daily?.status === 'claimed').length;
  const undoneIds = activeAccounts.filter((a) => canRunCommunity(a, overviewMap[a.id]?.calendar) && overviewMap[a.id]?.calendar?.done === false).map((a) => a.id);

  const taskByAccount = useMemo(() => {
    const m = {};
    if (accountsBatchTask) for (const it of accountsBatchTask.items || []) m[it.accountId] = it;
    return m;
  }, [accountsBatchTask]);

  return (
    <Stack gap="0.8rem" className="rc-wrap">
      {error !== '' ? <Notice kind="error" title={error} /> : null}

      <div className="rc-card">
        <Row gap="1rem" wrap align="center">
          <Row gap="0.4rem" align="center">
            <Switch checked={poolEnabled} aria-label="自动选号" onChange={(enabled) => onPool({ enabled })} />
            <Text size="sm">自动选号</Text>
          </Row>
          <Row gap="0.4rem" align="center">
            <Switch
              checked={autoKeepAlive}
              aria-label="自动保活"
              onChange={async (next) => {
                await settings.setField('accounts', { ...(settings.value.accounts ?? DEFAULTS.accounts), autoKeepAlive: next });
                await reload();
              }}
            />
            <Text size="sm">自动保活</Text>
          </Row>
          <Row gap="0.4rem" align="center">
            <Switch
              checked={accountsCfg.autoWinterCheckin === true}
              aria-label="自动打卡"
              onChange={(next) => { void settings.setField('accounts', { ...accountsCfg, autoWinterCheckin: next }); }}
            />
            <Text size="sm">自动打卡</Text>
          </Row>
          <Row gap="0.4rem" align="center">
            <Switch
              checked={accountsCfg.autoDailyCheckin !== false}
              aria-label="自动签到"
              onChange={(next) => { void settings.setField('accounts', { ...accountsCfg, autoDailyCheckin: next }); }}
            />
            <Text size="sm">自动签到</Text>
          </Row>
        </Row>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Text size="xs" tone="muted">
          {formatPoints(totals.points)} 分 · 可用 {totals.usable}/{totals.accounts} · 打卡 {doneCommunity}/{activeCount} · 已领 {claimedDaily}/{activeCount}
        </Text>
        <Row gap="0.3rem" wrap align="center">
          <Button size="sm" variant="ghost" loading={selectAllBusy} onClick={() => { void setAllPool(!allChecked); }}>{allChecked ? '全不选' : '全选'}</Button>
          <Button size="sm" variant="ghost" loading={loading || overviewLoading} onClick={() => { void refreshAfterTask(); }}>刷新</Button>
          <Button size="sm" variant="ghost" onClick={() => { void exportAll(); }}>导出</Button>
          <Button size="sm" variant="ghost" loading={dailyBusyId === '__all'} disabled={dailyBusyId !== '' || batchTaskRunning || activeCount === 0} onClick={() => { void runDaily(selectedIds.length ? selectedIds : null); }}>领积分</Button>
          {undoneIds.length > 0 ? (
            <Button
              size="sm"
              variant="subtle"
              loading={batchTaskRunning}
              disabled={batchTaskRunning}
              onClick={() => { void startBatchCommunity(undoneIds); }}
            >
              {batchTaskRunning ? '打卡中…' : `打卡未打卡 (${undoneIds.length})`}
            </Button>
          ) : null}
          <Button size="sm" variant="primary" style={{ marginLeft: 'auto' }} onClick={() => { setAddTab('browser'); setAddOpen(true); }}>添加账号</Button>
        </Row>
      </div>

      {accountsBatchTask ? <BatchProgressCard task={accountsBatchTask} onTaskUpdate={(t) => setAccountsBatch(t)} onRefreshAfter={refreshAfterTask} /> : null}

      {accounts.length === 0 ? (
        <EmptyState title="还没有账号" action={<Button size="sm" variant="primary" onClick={() => { setAddTab('browser'); setAddOpen(true); }}>添加账号</Button>} />
      ) : (
        <div className="rc-table">
          {accounts.map((account) => {
            const balance = account.quota?.balance;
            const expiry = formatPointsExpiry(account.nearestPointsExpiry);
            const ov = overviewMap[account.id];
            const cal = ov?.calendar;
            const daily = ov?.daily;
            const taskItem = taskByAccount[account.id];
            const isRunningThis = Boolean(taskItem && !taskItem.done);
            const canRun = canRunCommunity(account, cal) && !cal?.done;
            const canClaimDaily = Boolean(daily?.claimable && !account.disabled);

            const renderStatus = () => {
              const title = account.lastError || (account.lastAliveAt ? `上次验活：${formatTimeAgo(account.lastAliveAt * 1000)}` : '');
              if (account.disabled) return <span className="rc-faint" title={title}>已停用</span>;
              if (needsRelogin(account)) return <span className="rc-err-text" title={title}>需重新登录</span>;
              if (account.lastError) return <span className="rc-warn-text" title={title}>异常</span>;
              return <span className="rc-ok-text" title={title}>可用</span>;
            };

            return (
<div key={account.id} className={`rc-row${state?.pool?.selectedId === account.id ? ' rc-row-selected' : ''}${account.disabled ? ' rc-row-disabled' : ''}`}>
                  <div className="rc-row-top">
                    <AccountIdentityCell
                      account={account}
                      onTogglePool={onTogglePool}
                      onEditRemark={(a) => setRemarkId(a.id)}
                    />
                    <div className="rc-row-meta">
                      <span style={{ whiteSpace: 'nowrap' }}><span className="rc-pts">{formatPoints(balance)}</span> <span className="rc-faint">分</span></span>
                      <span
                        className={account.expiresInSec <= 0 ? 'rc-err-text' : 'rc-faint'}
                        style={{ fontSize: 12, whiteSpace: 'nowrap' }}
                        title={`令牌：${formatDuration(account.expiresInSec)}${expiry ? `；${expiry.label}` : ''}`}
                      >
                        {account.expiresInSec <= 0 ? '已过期' : formatTokenTtl(account.expiresInSec)}
                        {expiry?.expiringSoon ? <span className="rc-warn-text"> ·</span> : null}
                      </span>
                      <div className="rc-row-actions">
                        {needsRelogin(account) ? (
                          <Button size="sm" variant="subtle" onClick={() => { setAddTab('browser'); setAddOpen(true); }}>重登</Button>
                        ) : null}
                        {canRun ? (
                          <Button
                            size="sm"
                            variant="subtle"
                            disabled={isRunningThis || batchTaskRunning || commBusyId !== ''}
                            loading={isRunningThis || commBusyId === account.id}
                            onClick={() => { void runSingleCommunity(account); }}
                          >打卡</Button>
                        ) : null}
                        {canClaimDaily ? (
                          <Button size="sm" variant="subtle" loading={dailyBusyId === account.id} disabled={dailyBusyId !== '' || batchTaskRunning} onClick={() => { void runDaily([account.id]); }}>领积分</Button>
                        ) : null}
                        {!account.disabled && !needsRelogin(account) ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={isRunningThis}
                            loading={busyMap[`${account.id}:test`] === true}
                            onClick={() => onAccountAction(account, 'test')}
                          >测试</Button>
                        ) : null}
                        <Button size="sm" variant="ghost" onClick={() => setDetailId(account.id)}>详情</Button>
                      </div>
                    </div>
                  </div>
                  <div className="rc-row-sub">
                    {account.phone ? <span className="rc-phone">{account.phone}</span> : null}
                    {account.remark && account.name ? <span className="rc-faint">{account.name}</span> : null}
                    {account.phone || (account.remark && account.name) ? <span className="rc-faint">·</span> : null}
                    {renderStatus()}
                    <span className="rc-faint">·</span>
                    <span>
                      {cal === undefined ? <span className="rc-faint">打卡 …</span>
                        : cal.done ? <span className="rc-ok-text">已打卡{cal.consecutiveDays ? ` ${cal.consecutiveDays}天` : ''}</span>
                          : <span className="rc-muted">{cal.activityStatus === 'active' ? '未打卡' : '未开放'}</span>}
                    </span>
                    <span className="rc-faint">·</span>
                    <span>
                      {daily === undefined ? <span className="rc-faint">签到 …</span>
                        : daily.status === 'claimed' ? <span className="rc-ok-text">已签到</span>
                          : canClaimDaily ? <span className="rc-warn-text">可领</span>
                            : <span className="rc-faint">未领</span>}
                    </span>
                    {taskItem && (!taskItem.done || !taskItem.ok) ? (
                      <span className={taskItem.done ? 'rc-warn-text' : 'rc-faint'} title={taskItem.message}>
                        · {isRunningThis ? '执行中…' : (taskItem.message || '未完成')}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      <AddAccountModal
        open={addOpen}
        initialTab={addTab}
        onClose={() => setAddOpen(false)}
        onDone={async () => {
          await api('/accounts/sync-info', { method: 'POST', body: { onlyMissing: true } }).catch(() => null);
          await refreshAfterTask();
        }}
      />
      <RemarkModal
        account={remarkAccount}
        onClose={() => setRemarkId('')}
        onSaved={async () => { await reload(); }}
      />
      <AccountDetailModal
        account={detailAccount}
        state={state}
        busyMap={busyMap}
        busyAction={detailAccount ? Object.keys(busyMap).find((k) => k.startsWith(`${detailAccount.id}:`) && busyMap[k])?.split(':')[1] || '' : ''}
        onClose={() => setDetailId('')}
        onAction={onAccountAction}
        onRefreshPhone={onRefreshPhone}
        phoneBusy={Boolean(detailAccount && phoneBusyId === detailAccount.id)}
        onClaimCaptcha={claimWithCaptcha}
      />
    </Stack>
  );
}

/** 把上下文 token 数格式化成易读文案。 */
function formatContextLabel(n) {
  if (!n) return '—';
  if (n >= 1048576) return `${+(n / 1048576).toFixed(2)}M`;
  if (n >= 1000000 && n % 1000000 === 0) return `${n / 1000000}M`;
  return `${Math.round(n / 1000)}k`;
}

function ModelsTab({ settings, state, reload, loading, setNotice }) {
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const models = state?.models ?? [];
  const savedDisabled = useMemo(() => settings.value.catalog?.disabledModels ?? [], [settings.value.catalog?.disabledModels]);

  useEffect(() => {
    setDraft({ disabledModels: [...savedDisabled] });
  }, [savedDisabled]);

  const effectiveDraft = draft ?? { disabledModels: [...savedDisabled] };
  const dirty = JSON.stringify([...effectiveDraft.disabledModels].sort()) !== JSON.stringify([...savedDisabled].sort());
  const isDisabled = (id) => effectiveDraft.disabledModels.includes(id);

  const saveDraft = async () => {
    setSaving(true);
    try {
      const nextCatalog = {
        ...(settings.value.catalog ?? DEFAULTS.catalog),
        disabledModels: effectiveDraft.disabledModels,
      };
      const ok = await settings.update({ catalog: nextCatalog });
      if (ok === false) throw new Error('保存失败');
      setDraft(null);
      await reload({ force: true });
      setNotice?.({ kind: 'ok', text: '已保存' });
    } catch (e) {
      setNotice?.({ kind: 'error', text: `保存失败：${errText(e)}` });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack gap="0.6rem">
      <div className="rc-wrap">
        <SettingsGroup title="模型">
          <SettingsRow
            title="图片输入"
            busy={settings.isPending('images')}
            control={(
              <SegmentedControl
                ariaLabel="图片输入"
                value={settings.value.images?.mode ?? 'auto'}
                options={[{ value: 'auto', label: '跟随' }, { value: 'on', label: '开' }, { value: 'off', label: '关' }]}
                onChange={(mode) => { void settings.update({ images: { ...(settings.value.images ?? DEFAULTS.images), mode } }); }}
              />
            )}
          />
          <SettingsRow
            title="显示内部模型"
            control={(
              <Switch
                checked={settings.value.catalog?.includeHidden !== false}
                onChange={(includeHidden) => { void settings.setField('catalog', { ...(settings.value.catalog ?? DEFAULTS.catalog), includeHidden }); }}
              />
            )}
          />
        </SettingsGroup>
      </div>

      <ModelList
        models={models.map((m) => ({
          id: m.id,
          name: m.name || m.id,
          group: '',
          description: undefined,
          tags: [
            ...(m.supportsImages ? [{ label: '图' }] : []),
            ...(m.visible === false ? [{ label: '内部', tone: 'warn' }] : []),
          ],
          meta: `${m.id} · 上下文 ${formatContextLabel(m.upstreamContextWindow || m.contextWindow)} · 输出 ${formatContextLabel(m.maxOutputTokens)}`,
        }))}
        enabledIds={models.filter((m) => !isDisabled(m.id)).map((m) => m.id)}
        onToggle={(id, enabled) => {
          const next = new Set(effectiveDraft.disabledModels);
          if (enabled) next.delete(id); else next.add(id);
          setDraft({ disabledModels: [...next] });
        }}
        onBatchToggle={(ids, enabled) => {
          const next = new Set(effectiveDraft.disabledModels);
          for (const id of ids) { if (enabled) next.delete(id); else next.add(id); }
          setDraft({ disabledModels: [...next] });
        }}
        onRefresh={() => { void reload({ force: true }); }}
        search={query}
        onSearchChange={setQuery}
        searchable
        searchPlaceholder="搜索模型…"
        collapsibleGroups={false}
        showEnabledFilter
        enabledOnlyLabel="只看启用"
        enableAllLabel="全启"
        disableAllLabel="全停"
        clearLabel="清除"
        refreshLabel="刷新"
        refreshingLabel="刷新中"
        loading={loading && models.length === 0}
        refreshing={loading}
        emptyState={<EmptyState title="没有模型" compact />}
      />
      {dirty ? (
        <div style={{ position: 'sticky', bottom: 8, zIndex: 5, display: 'flex', justifyContent: 'flex-end', gap: 8, padding: 8, borderRadius: 8, background: 'var(--rc-surface)', border: '0.5px solid var(--rc-line)', boxShadow: '0 4px 16px rgba(0,0,0,.12)' }}>
          <Button size="sm" variant="ghost" disabled={saving} onClick={() => setDraft(null)}>取消</Button>
          <Button size="sm" variant="primary" loading={saving} onClick={() => { void saveDraft(); }}>保存</Button>
        </div>
      ) : null}
    </Stack>
  );
}

function NumberRow({ title, description, value, onCommit, min, max, step, busy, unit }) {
  const [draft, setDraft] = useState(String(value ?? ''));
  useEffect(() => { setDraft(String(value ?? '')); }, [value]);
  return (
    <SettingsRow
      title={unit ? `${title}（${unit}）` : title}
      description={description}
      busy={busy}
      controlWidth="compact"
      control={(
        <TextInput
          type="number"
          value={draft}
          min={min}
          max={max}
          step={step}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => {
            const next = Number(draft);
            if (!Number.isFinite(next) || next < (min ?? -Infinity) || next > (max ?? Infinity)) {
              setDraft(String(value ?? ''));
              return;
            }
            onCommit(Math.round(next));
          }}
          onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur(); }}
        />
      )}
    />
  );
}

function groupOf(settings, name) {
  return { ...(DEFAULTS[name] ?? {}), ...(settings.value[name] ?? {}) };
}

function AdvancedTab({ settings }) {
  const baseUrlInput = useCommittedInput({
    value: settings.value.baseUrl ?? DEFAULTS.baseUrl,
    trim: true,
    onCommit: (baseUrl) => { void settings.setField('baseUrl', baseUrl); },
  });
  const proxyInput = useCommittedInput({
    value: settings.value.proxy?.url ?? '',
    trim: true,
    onCommit: (url) => { void settings.update({ proxy: { url } }); },
  });
  const images = groupOf(settings, 'images');
  const retry = groupOf(settings, 'retry');
  const pacing = groupOf(settings, 'pacing');
  const timeouts = groupOf(settings, 'timeouts');
  const catalog = groupOf(settings, 'catalog');
  const panel = groupOf(settings, 'panel');
  const debug = groupOf(settings, 'debug');
  const accounts = groupOf(settings, 'accounts');
  const login = groupOf(settings, 'login');

  return (
    <Stack gap="0.6rem" className="rc-wrap">
      <SettingsGroup title="账号与选号">
        <SettingsRow
          title="自动选号策略"
          control={(
            <Select value={accounts.autoSelect ?? 'rule'} onChange={(event) => { void settings.setField('accounts', { ...accounts, autoSelect: event.target.value }); }}>
              <option value="rule">规则优先</option>
              <option value="round-robin">轮询</option>
              <option value="first">固定第一个</option>
              <option value="least-used">最久未用</option>
            </Select>
          )}
        />
        <NumberRow title="保活间隔" unit="分钟，0 为关" value={accounts.keepAliveMinutes} min={0} max={1440} onCommit={(keepAliveMinutes) => { void settings.setField('accounts', { ...accounts, keepAliveMinutes }); }} />
        <SettingsRow title="首次登录领奖励" control={<Switch checked={accounts.grantDesktopPoints !== false} onChange={(grantDesktopPoints) => { void settings.setField('accounts', { ...accounts, grantDesktopPoints }); }} />} />
        <details className="rc-details">
          <summary>更多账号参数</summary>
          <SettingsGroup title="高级账号">
            <NumberRow title="后台打卡并发数" value={accounts.headlessConcurrency ?? 2} min={1} max={4} onCommit={(headlessConcurrency) => { void settings.setField('accounts', { ...accounts, headlessConcurrency }); }} />
            <NumberRow title="到期前刷新（仅可续期号）" unit="分钟" value={accounts.refreshBeforeExpiryMinutes} min={0} max={10080} onCommit={(refreshBeforeExpiryMinutes) => { void settings.setField('accounts', { ...accounts, refreshBeforeExpiryMinutes }); }} />
            <NumberRow title="登录回调端口" value={login.callbackPort} min={0} max={65535} onCommit={(callbackPort) => { void settings.setField('login', { ...login, callbackPort }); }} />
          </SettingsGroup>
        </details>
      </SettingsGroup>

      <SettingsGroup title="网络与重试">
        <SettingsRow title="官方站点" controlWidth="wide" busy={settings.isPending('baseUrl')} control={<TextInput {...baseUrlInput.inputProps} spellCheck={false} />} />
        <SettingsRow title="出站代理" controlWidth="wide" control={<TextInput {...proxyInput.inputProps} placeholder="socks5:// 或 http://，留空直连" spellCheck={false} />} />
        <NumberRow title="额外重试次数" value={retry.maxAttempts} min={0} max={8} onCommit={(maxAttempts) => { void settings.setField('retry', { ...retry, maxAttempts }); }} />
      </SettingsGroup>

      <SettingsGroup title="积分胶囊">
        <SettingsRow title="显示输入框积分" control={<Switch checked={panel.showQuotaPill !== false} onChange={(showQuotaPill) => { void settings.setField('panel', { ...panel, showQuotaPill }); }} />} />
        <NumberRow title="低积分提醒阈值" value={panel.lowPointsThreshold} min={0} max={1000000} onCommit={(lowPointsThreshold) => { void settings.setField('panel', { ...panel, lowPointsThreshold }); }} />
      </SettingsGroup>

      <details className="rc-details">
        <summary>更多高级参数（图片预算 / 超时 / 节流 / 调试）</summary>
        <SettingsGroup title="图片预算">
          <NumberRow title="最多图片张数" value={images.maxImages} min={0} max={32} onCommit={(maxImages) => { void settings.setField('images', { ...images, maxImages }); }} />
          <NumberRow title="单张字节上限" unit="字节" value={images.maxPerImageBytes} min={1024} max={67108864} onCommit={(maxPerImageBytes) => { void settings.setField('images', { ...images, maxPerImageBytes }); }} />
          <NumberRow title="单次总字节上限" unit="字节" value={images.maxTotalBytes} min={1024} max={268435456} onCommit={(maxTotalBytes) => { void settings.setField('images', { ...images, maxTotalBytes }); }} />
        </SettingsGroup>
        <SettingsGroup title="重试与超时">
          <NumberRow title="退避基数" unit="毫秒" value={retry.baseMs} min={0} max={60000} onCommit={(baseMs) => { void settings.setField('retry', { ...retry, baseMs }); }} />
          <NumberRow title="请求最小间隔（0 关闭）" unit="毫秒" value={pacing.minIntervalMs} min={0} max={600000} onCommit={(minIntervalMs) => { void settings.setField('pacing', { ...pacing, minIntervalMs, enabled: minIntervalMs > 0 }); }} />
          <NumberRow title="等待响应头" unit="毫秒" value={timeouts.headerMs} min={1000} max={600000} onCommit={(headerMs) => { void settings.setField('timeouts', { ...timeouts, headerMs }); }} />
          <NumberRow title="流空闲上限" unit="毫秒" value={timeouts.idleMs} min={1000} max={1800000} onCommit={(idleMs) => { void settings.setField('timeouts', { ...timeouts, idleMs }); }} />
          <NumberRow title="单次总超时" unit="毫秒" value={timeouts.totalMs} min={1000} max={7200000} onCommit={(totalMs) => { void settings.setField('timeouts', { ...timeouts, totalMs }); }} />
          <NumberRow title="目录缓存" unit="毫秒" value={catalog.ttlMs} min={0} max={86400000} onCommit={(ttlMs) => { void settings.setField('catalog', { ...catalog, ttlMs }); }} />
          <NumberRow title="积分刷新间隔" unit="分钟" value={panel.quotaRefreshMinutes} min={0} max={1440} onCommit={(quotaRefreshMinutes) => { void settings.setField('panel', { ...panel, quotaRefreshMinutes }); }} />
        </SettingsGroup>
        <SettingsGroup title="调试">
          <SettingsRow title="打印请求日志" control={<Switch checked={debug.logRequests === true} onChange={(logRequests) => { void settings.setField('debug', { ...debug, logRequests }); }} />} />
        </SettingsGroup>
      </details>
    </Stack>
  );
}

function RaccoonSettingsPage(props) {
  const form = 'form' in props ? props.form : undefined;
  const readOnly = form ? !form.state.writable : false;
  const [remoteCfg, setRemoteCfg] = useState(null);
  const reloadConfig = useCallback(async () => {
    try {
      const out = await api('/config');
      if (out?.value && typeof out.value === 'object') setRemoteCfg(out.value);
    } catch {
      // 宿主未升级到新 /config 接口时退回 form.state.value
    }
  }, []);
  useEffect(() => { void reloadConfig(); }, [reloadConfig]);
  const source = useMemo(() => ({
    ...DEFAULTS,
    ...(form?.state.value ?? {}),
    ...(remoteCfg ?? {}),
    catalog: { ...DEFAULTS.catalog, ...(form?.state.value?.catalog ?? {}), ...(remoteCfg?.catalog ?? {}) },
  }), [form?.state.value, remoteCfg]);
  const settings = useOptimisticSettings({
    source,
    revision: remoteCfg ? JSON.stringify(remoteCfg.catalog ?? {}) : form?.state.revision,
    onCommit: async (patch) => {
      try {
        const out = await api('/config', { method: 'POST', body: { patch } });
        if (out?.ok === false) return false;
        if (out?.value && typeof out.value === 'object') setRemoteCfg(out.value);
        return true;
      } catch (err) {
        // 回退到 props.form（如果可用）
        if (form) return commitDshConfigForm(form, patch);
        throw err;
      }
    },
  });

  const { state, error, loading, reload } = useGatewayState();
  const [busyMap, setBusyMap] = useState({});
  const [notice, setNotice] = useState(null);
  const [tab, setTab] = useState('accounts');
  const [overviewMap, setOverviewMap] = useState({});
  const [overviewLoading, setOverviewLoading] = useState(false);

  const setBusy = useCallback((key, value, extra) => {
    setBusyMap((prev) => ({ ...prev, [key]: value, ...(extra || {}) }));
  }, []);

  const refreshOverview = useCallback(async () => {
    setOverviewLoading(true);
    try {
      const out = await api('/checkin/overview?activityCode=2026-winter');
      const map = {};
      for (const row of out.accounts || []) map[row.id] = row;
      setOverviewMap(map);
    } catch {
      // 概览接口未就绪（如宿主尚未重启到新代码）时不影响账号主界面
    } finally {
      setOverviewLoading(false);
    }
  }, []);

  useEffect(() => {
    if (state) void refreshOverview();
  }, [Boolean(state), refreshOverview]); // eslint-disable-line react-hooks/exhaustive-deps

  const onAccountAction = useCallback(async (account, action) => {
    if (action === '__noop') return null;
    const actionKey = action === 'enable' || action === 'disable' ? 'toggle' : action;
    setBusy(`${account.id}:${actionKey}`, true);
    setNotice(null);
    try {
      if (action === 'select') {
        await api('/pool', { method: 'POST', body: { selectedId: account.id, enabled: false } });
        setNotice({ kind: 'ok', text: `已固定使用「${accountIdentityLabel(account)}」` });
        await reload();
        return null;
      }
      const out = await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action } });
      if (action === 'remove') setNotice({ kind: 'ok', text: `已删除 ${accountIdentityLabel(account)}` });
      else if (action === 'test') setNotice({ kind: out.ok ? 'ok' : 'warn', text: `${account.remark || account.name || account.id}：${out.probe?.outcome === 'ok' ? `正常 (${out.probe.latencyMs ?? 0}ms)` : (out.probe?.message || out.message || '失败')}` });
      else setNotice({ kind: 'ok', text: '已完成' });
      await reload({ force: true });
      return out;
    } catch (e) {
      setNotice({ kind: 'error', text: `${accountIdentityLabel(account)} 操作失败：${errText(e)}` });
      return null;
    } finally {
      setBusy(`${account.id}:${actionKey}`, false);
    }
  }, [reload, setBusy]);

  const { task: accountsBatchTask, watch: watchAccountsBatch, setTask: setAccountsBatch } = useBatchProgress(async () => {
    await reload({ force: true });
    await refreshOverview();
  });

  // 切到其他标签也自动接上后台正在跑的打卡批次进度
  useEffect(() => {
    let cancelled = false;
    void api('/checkin/batch-status').then((out) => {
      if (!cancelled && out?.task && out.task.status === 'running') watchAccountsBatch(out.task.taskId);
    }).catch(() => null);
    return () => { cancelled = true; };
  }, [watchAccountsBatch]);

  const startBatchCommunity = useCallback(async (ids) => {
    if (!Array.isArray(ids) || ids.length === 0 || accountsBatchTask?.status === 'running') return;
    const eligibleIds = ids.filter((id) => {
      const a = state?.accounts?.find((x) => x.id === id);
      return canRunCommunity(a, overviewMap?.[id]?.calendar);
    });
    if (eligibleIds.length === 0) {
      setNotice({ kind: 'info', text: '没有可打卡的账号' });
      return;
    }
    try {
      const out = await api('/checkin/batch', {
        method: 'POST',
        body: { accountIds: eligibleIds, activityCode: '2026-winter', includeDaily: false },
      });
      if (out.taskId) {
        setAccountsBatch(out.task || null);
        watchAccountsBatch(out.taskId);
      } else {
        setNotice({ kind: out.ok ? 'info' : 'warn', text: out.message || '未启动打卡' });
        await refreshOverview();
      }
    } catch (e) {
      setNotice({ kind: 'error', text: errText(e) });
    }
  }, [accountsBatchTask, state, overviewMap, watchAccountsBatch, setAccountsBatch, refreshOverview, setNotice]);

  const onTogglePool = useCallback(async (account, checked) => {
    try {
      await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: checked ? 'in-pool' : 'out-pool' } });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `更新参与账号池失败：${errText(e)}` });
    }
  }, [reload]);

  const onPool = useCallback(async (patch) => {
    try {
      await api('/pool', { method: 'POST', body: patch });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `切换账号池失败：${errText(e)}` });
    }
  }, [reload]);

  const onKeepAlive = useCallback(async () => {
    setBusy('__keepalive', true);
    try {
      const out = await api('/keepalive/run', { method: 'POST' });
      setNotice({ kind: out.failed > 0 ? 'warn' : 'ok', text: `保活 ${out.ok}/${out.total} 成功` });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `保活失败：${errText(e)}` });
    } finally {
      setBusy('__keepalive', false);
    }
  }, [reload, setBusy]);

  return (
    <SettingsPage title="商汤小浣熊" readOnly={readOnly} className="rc-wrap">
      <RcStyles />
      {notice ? (
        <div style={{ marginBottom: '0.6rem' }}>
          <Notice kind={notice.kind} title={<span style={{ whiteSpace: 'pre-line' }}>{notice.text}</span>} dismissible onDismiss={() => setNotice(null)} />
        </div>
      ) : null}
      <SettingsTabs
        value={tab}
        onChange={setTab}
        ariaLabel="商汤小浣熊设置"
        tabs={[
          {
            id: 'accounts',
            label: state?.accounts?.length ? `账号 (${state.accounts.length})` : '账号',
            content: (
              <AccountsTab
                settings={settings}
                state={state}
                error={error}
                loading={loading}
                reload={reload}
                busyMap={busyMap}
                onAccountAction={onAccountAction}
                onTogglePool={onTogglePool}
                onPool={onPool}
                onKeepAlive={onKeepAlive}
                setNotice={setNotice}
                overviewMap={overviewMap}
                onRefreshOverview={refreshOverview}
                overviewLoading={overviewLoading}
                accountsBatchTask={accountsBatchTask}
                batchTaskRunning={accountsBatchTask?.status === 'running'}
                setAccountsBatch={setAccountsBatch}
                startBatchCommunity={startBatchCommunity}
              />
            ),
          },
          {
            id: 'models',
            label: state?.models?.length ? `模型 (${state.models.length})` : '模型',
            content: <ModelsTab settings={settings} state={state} reload={reload} loading={loading} setNotice={setNotice} />,
          },
          { id: 'advanced', label: '高级设置', content: <AdvancedTab settings={settings} /> },
        ]}
      />
    </SettingsPage>
  );
}

/** 纯展示层：不调 hook，门控决定要不要挂它。 */
function RaccoonQuotaView({ state, loading, model, onRefresh }) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const average = accounts.length > 0 ? totals.points / accounts.length : 0;
  const lowBelow = typeof state?.lowPointsThreshold === 'number' ? state.lowPointsThreshold : 100;
  const currentModel = (state?.models ?? []).find((entry) => entry.id === model);
  return (
    <ComposerQuotaPill
      label={state ? `${formatPoints(totals.points)} 分` : '小浣熊'}
      title={currentModel ? `商汤小浣熊 · ${currentModel.name}` : '商汤小浣熊积分'}
      percent={null}
      miniBars={[]}
      tone={accounts.length === 0 ? 'default' : (average < lowBelow ? 'warn' : 'ok')}
      stale={loading}
      unavailable={state === null && !loading}
      onRefresh={onRefresh}
      refreshing={loading}
    >
      <QuotaProgressBar
        label="合计可用积分"
        valueText={formatPoints(totals.points)}
        percent={null}
        subtitle={`${totals.usable ?? 0}/${totals.accounts ?? 0} 个账号可路由 · ${formatTimeAgo(state?.lastSyncAt)}`}
      />
      <PopoverDivider />
      {accounts.length === 0 ? <Text size="sm">还没有登录小浣熊账号，去 设置 → 商汤小浣熊 登录。</Text> : null}
      {accounts.slice(0, 8).map((account) => (
        <PopoverItem
          key={account.id}
          description={`${account.phone ? `${account.phone} · ` : ''}${accountStatus(account).label}`}
          onClick={() => {
            void (async () => {
              try {
                await api('/pool', { method: 'POST', body: { selectedId: account.id, enabled: false } });
                await onRefresh();
              } catch { /* 切换失败保持原状 */ }
            })();
          }}
        >
          {(account.remark ? `${account.remark} · ` : '') + (account.name || account.phone || account.uid)}：{formatPoints(account.quota?.balance)}
        </PopoverItem>
      ))}
    </ComposerQuotaPill>
  );
}

const NO_PROJECTION = () => null;

function RaccoonQuotaGate(props) {
  const useProjection = typeof props.useProjection === 'function' ? props.useProjection : NO_PROJECTION;
  const selection = useProjection('modelSelection');
  const current = selection?.next ?? selection?.lastUsed ?? null;
  const isRaccoon = current?.provider === 'raccoon';
  const { state, loading, reload } = useGatewayState({ auto: isRaccoon });
  if (!isRaccoon) return null;
  if (state && state.quotaPill === false) return null;
  return (
    <RaccoonQuotaView
      model={current.model}
      state={state}
      loading={loading}
      onRefresh={() => { void reload({ force: true }); }}
    />
  );
}

export const name = PKG;
export const inject = ['slots', 'locale'];

export function apply(ctx) {
  const disposers = [];
  try {
    disposers.push(registerProviderSettings(
      ctx,
      {
        id: 'raccoon',
        order: 46,
        label: () => '商汤小浣熊',
        bundleKey: PKG,
        rowKey: `${PKG}#main`,
        summary: () => '插件内登录 · 直连官方',
      },
      RaccoonSettingsPage,
    ));
  } catch (error) {
    console.error(`[${PKG}] 设置分区注册失败:`, error);
  }
  try {
    disposers.push(registerComposerQuotaSlot(ctx, { id: `${PKG}-quota`, order: 26 }, RaccoonQuotaGate));
  } catch (error) {
    console.error(`[${PKG}] 积分胶囊注册失败:`, error);
  }
  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.();
      } catch (error) {
        console.error(`[${PKG}] dispose 失败:`, error);
      }
    }
  };
}

