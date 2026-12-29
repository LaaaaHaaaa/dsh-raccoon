/**
 * dsh-raccoon 客户端：设置面板里的「商汤小浣熊」分区 + 输入框积分胶囊。
 *
 * 布局参考 dsh-connect-workbuddy 的账号池表格形态：
 *  - 四个标签：账号 / 签到打卡 / 模型 / 高级设置（不再有重复的「登录」标签、也不再有全局视角含糊的「活动与诊断」）。
 *  - 登录入口统一收进「添加账号」弹窗（浏览器授权 / 微信扫码 / 导入凭据三选一），登录结果直接展示手机号与昵称。
 *  - 签到与社区打卡都以「账号」为最小单位展示与执行，每行清楚标注手机号或备注，杜绝不知道在给谁打卡。
 *  - 每个账号支持手机号自动回显 + 自定义备注（拿不到手机号时也能一眼认出账号）。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Button,
  Card,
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
  generation: { contextWindow: 200000, maxOutputTokens: 32768, defaultEffort: '', temperature: null, sendMaxTokens: true },
  images: { mode: 'auto', maxImages: 4, maxPerImageBytes: 4194304, maxTotalBytes: 12582912, pixelBudget: 8294400 },
  reasoning: { enabled: true, effortMap: {} },
  timeouts: { headerMs: 30000, idleMs: 180000, totalMs: 1200000, catalogMs: 20000 },
  retry: { maxAttempts: 3, baseMs: 800, maxMs: 20000 },
  pacing: { enabled: false, minIntervalMs: 0 },
  proxy: { url: '' },
  panel: { showQuotaPill: true, quotaRefreshMinutes: 10, lowPointsThreshold: 100, showModelLocks: false },
  catalog: { ttlMs: 300000, includeHidden: true, disabledModels: [], contextWindowOverride: 0, modelContextWindows: {} },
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
.rc-batch-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin: 8px 0; }
.rc-batch-left, .rc-batch-right { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.rc-table { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
.rc-row { display: grid; grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "id pts" "state actions";
  column-gap: 12px; row-gap: 3px; align-items: center; padding: 9px 12px; border-top: 0.5px solid var(--rc-line-soft); font-size: 13px; line-height: 20px; color: var(--rc-muted); }
.rc-row:first-child { border-top: 0; }
.rc-row > .rc-cell:nth-child(1) { grid-area: id; }
.rc-row > .rc-cell:nth-child(2) { grid-area: pts; text-align: right; align-items: flex-end; flex-direction: row; gap: 8px; align-items: baseline; }
.rc-row > .rc-cell:nth-child(3) { grid-area: state; }
.rc-row > .rc-row-actions { grid-area: actions; }
.rc-row-selected { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2563eb) 5%, transparent); }
.rc-row-disabled { opacity: .62; }
.rc-cell { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.rc-id-line { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: wrap; }
.rc-name { font-weight: 600; color: var(--rc-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 220px; }
.rc-phone { font-family: var(--ds-font-family-code, ui-monospace, monospace); font-size: 12px; color: var(--rc-muted); font-variant-numeric: tabular-nums; }
.rc-faint { font-size: 12px; color: var(--rc-faint); }
.rc-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; display: inline-block; background: var(--rc-faint); }
.rc-dot-ok { background: var(--rc-ok); }
.rc-dot-warn { background: var(--rc-warn); }
.rc-dot-err { background: var(--rc-err); }
.rc-pencil { appearance: none; border: 0.5px solid transparent; background: transparent; color: var(--rc-faint); width: 20px; height: 20px;
  border-radius: 4px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.rc-pencil:hover { background: var(--rc-subtle); color: var(--rc-text); }
.rc-pts { font-size: 14px; font-weight: 600; color: var(--rc-text); font-variant-numeric: tabular-nums; }
.rc-stamps { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; font-size: 12px; line-height: 18px; }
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
.rc-legend { display: flex; justify-content: space-between; font-size: 11px; color: var(--rc-faint); padding: 4px 12px; border: 0.5px solid var(--rc-line); border-bottom: 0; border-radius: 8px 8px 0 0; background: var(--rc-subtle); }
.rc-table.rc-table-attached { border-top-left-radius: 0; border-top-right-radius: 0; }
.rc-bottom-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px;
  padding: 10px 12px; border: 0.5px dashed var(--rc-line); border-radius: 8px; }
.rc-checkin-grid { border: 0.5px solid var(--rc-line); border-radius: 8px; overflow: hidden; background: var(--rc-surface); }
.rc-checkin-head, .rc-checkin-row { display: grid; grid-template-columns: minmax(145px, 1fr) minmax(200px, 1.5fr) auto; column-gap: 10px; align-items: center; padding: 9px 12px; }
.rc-checkin-head { background: var(--rc-subtle); font-weight: 600; color: var(--rc-muted); font-size: 12px; }
.rc-checkin-row { border-top: 0.5px solid var(--rc-line-soft); font-size: 12px; line-height: 18px; }
.rc-modal-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.rc-kpi-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; }
.rc-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 96px; }
.rc-kpi-num { font-size: 20px; font-weight: 650; line-height: 26px; color: var(--rc-text); font-variant-numeric: tabular-nums; }
.rc-kpi-label { font-size: 12px; color: var(--rc-muted); line-height: 18px; }
.rc-kpi-sep { width: 1px; height: 30px; background: var(--rc-line); }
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
  .rc-checkin-head { display: none; }
  .rc-checkin-row { grid-template-columns: 1fr; row-gap: 8px; }
  .rc-checkin-row .rc-row-actions { justify-content: flex-start; max-width: none; }
  .rc-stage-row { grid-template-columns: 1fr; gap: 4px; }
  .rc-kpi-sep { display: none; }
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

/** 渲染实时任务进度卡片（在「账号」与「签到打卡」两个标签页共用）。 */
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

/** 积分批次到期提示：days 按向下取整天数展示（如「0 天后到期（今天 23:59）」更明确），不足 1 天显示「今天到期」。 */
function formatPointsExpiry(batch) {
  if (!batch || !batch.expiresAt) return null;
  const diffMs = batch.expiresAt - Date.now();
  if (diffMs <= 0) return null;
  const date = new Date(batch.expiresAt);
  const dateLabel = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  const hours = Math.max(1, Math.floor(diffMs / 3_600_000));
  const label = diffMs < 86_400_000
    ? (diffMs < 3_600_000 ? `积分不足 1 小时到期（${dateLabel}）` : `积分约 ${hours} 小时后到期（今天）`)
    : `积分 ${Math.floor(diffMs / 86_400_000)} 天后到期（${dateLabel}）`;
  const shortLabel = diffMs < 86_400_000 ? '积分今天到期' : `积分 ${Math.floor(diffMs / 86_400_000)} 天后到期`;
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

/** 保活能力区分：有 refresh_token 的账号可被进程内保活无限续期；IAM/扫码令牌无 refresh_token，仅约 30 天有效。 */
function keepAliveCapability(account) {
  if (account.hasRefreshToken) {
    return {
      renewable: true,
      label: '可持久保活',
      tone: 'ok',
      hint: '带 refresh_token：插件进程常驻期间可自动刷新令牌、长期保活，不受 30 天硬过期限制',
    };
  }
  return {
    renewable: false,
    label: '仅 30 天有效',
    tone: 'warn',
    hint: '无 refresh_token（IAM/扫码令牌）：保活只能验活不能续期，约 30 天到期后必须重新登录',
  };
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
      footer={(
        <Row between wrap gap="0.5rem">
          <Text size="xs" tone="muted">同一个手机号/UID 重复登录会自动覆盖旧凭据，不会重复建号</Text>
          <Button size="sm" variant="subtle" onClick={closeModal}>关闭</Button>
        </Row>
      )}
    >
      <Stack gap="0.8rem" className="rc-scope">
        <SegmentedControl
          ariaLabel="添加账号方式"
          value={mode}
          options={[
            { value: 'browser', label: '浏览器授权' },
            { value: 'qr', label: '微信扫码' },
            { value: 'import', label: '导入凭据 JSON' },
          ]}
          onChange={(next) => { stopAll(); setSession(null); setQr(null); setNotice(null); setMode(next); }}
        />

        {mode === 'browser' ? (
          <Stack gap="0.7rem">
            <Text size="sm" tone="muted">打开官方授权页，用手机号或微信登录；完成后浏览器跳回插件，自动回显手机号。</Text>
            <Row gap="0.5rem" wrap>
              <Button size="sm" variant="primary" loading={busy} onClick={() => { void startBrowserLogin(); }}>
                {session ? '重新发起授权' : '开始浏览器授权'}
              </Button>
              {session ? (
                <>
                  <Button size="sm" variant="subtle" onClick={() => globalThis.open?.(session.authorizeUrl, '_blank', 'noopener')}>手动打开授权页</Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      void api('/login/cancel', { method: 'POST', body: { sessionId: session.sessionId } }).catch(() => null);
                      stopAll(); setSession(null); setLoginStatus('已取消本次授权');
                    }}
                  >取消</Button>
                </>
              ) : null}
            </Row>
            {loginStatus !== '' ? <Notice kind="info" title={loginStatus} /> : null}
            {session ? <Text mono size="xs" wrap="anywhere">{session.authorizeUrl}</Text> : null}
            <SettingsGroup title="授权页打不开时：手动粘贴授权码">
              <Stack gap="0.4rem">
                <Textarea rows={2} value={manualCode} spellCheck={false} placeholder="粘贴回调 URL 或其中的 code" onChange={(e) => setManualCode(e.target.value)} />
                <Row>
                  <Button size="sm" variant="subtle" disabled={!manualCode.trim()} loading={busy} onClick={() => { void submitManual(); }}>提交授权码</Button>
                </Row>
              </Stack>
            </SettingsGroup>
          </Stack>
        ) : null}

        {mode === 'qr' ? (
          <Stack gap="0.6rem" align="start">
            <Text size="sm" tone="muted">微信扫码登录通常只签发短期令牌（无 refresh token），过期后需要重新扫码，界面会明确标出「需重新登录」。</Text>
            <Button size="sm" variant="primary" loading={busy} onClick={() => { void startQr(); }}>
              {qr ? '换个二维码' : '获取微信二维码'}
            </Button>
            {qr ? (
              <Row gap="0.8rem" align="center" wrap>
                {qrImage ? <img src={qrImage} width={180} height={180} alt="微信登录二维码" /> : null}
                <Stack gap="0.3rem">
                  <Text size="sm">{qrStatus}</Text>
                  <Text size="xs" tone="muted">{Math.max(0, Math.round((qr.expiresAt - nowTick) / 1000))} 秒内有效</Text>
                </Stack>
              </Row>
            ) : null}
          </Stack>
        ) : null}

        {mode === 'import' ? (
          <Stack gap="0.5rem">
            <Text size="sm" tone="muted">支持本插件导出格式、platform-accounts（含 IAM 令牌）或单个 {"{ \"access_token\": \"...\" }"}。导入后自动补取手机号。</Text>
            <Textarea rows={6} value={importText} spellCheck={false} placeholder='[{"credential":{"access_token":"..."}}]' onChange={(e) => setImportText(e.target.value)} />
            <Row>
              <Button size="sm" variant="primary" loading={busy} disabled={importText.trim() === ''} onClick={() => { void submitImport(); }}>导入账号</Button>
            </Row>
          </Stack>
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
        <Text size="sm" tone="muted">手机号：{account.phone || '未获取到'}（备注用来标记是谁的号，比如「我的大号」「同事B」）</Text>
        <TextInput
          value={draft}
          maxLength={60}
          placeholder="填写便于识别的备注，最多 60 字"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !busy) { e.preventDefault(); void save(draft.trim()); } }}
        />
        {error ? <Text size="sm" tone="error">{error}</Text> : null}
      </Stack>
    </Modal>
  );
}

function AccountDetailModal({ account, state, onClose, onAction, busyAction, onRefreshPhone, phoneBusy }) {
  const [bills, setBills] = useState(null);
  const [billsError, setBillsError] = useState('');
  const [exportInfo, setExportInfo] = useState('');
  if (!account) return null;
  const status = accountStatus(account);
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
      title={accountIdentityLabel(account)}
      size="md"
      footer={(
        <Row between wrap gap="0.5rem">
          <Button size="sm" variant="subtle" onClick={() => { void loadBills(); }}>查看最近账单</Button>
          <Row gap="0.5rem">
            <Button size="sm" variant="subtle" loading={phoneBusy} onClick={() => { void onRefreshPhone(account); }}>同步手机号/昵称</Button>
            <Button size="sm" variant="primary" onClick={onClose}>完成</Button>
          </Row>
        </Row>
      )}
    >
      <Stack gap="0.8rem" className="rc-scope">
        <Stack gap="0.35rem">
          <Row gap="0.4rem" wrap align="center">
            <Tag tone={status.tone}>{status.label}</Tag>
            <Tag tone={keepAliveCapability(account).tone}>{keepAliveCapability(account).label}</Tag>
            <Tag>{account.source}</Tag>
            {account.orgCode ? <Tag tone="brand">企业 {account.orgCode}</Tag> : null}
          </Row>
          <KeyValueRow label="手机号" value={account.phone || '上游未返回（可填备注识别）'} />
          <KeyValueRow label="昵称 / UID" value={`${account.name || '—'} / ${account.uid || account.id}`} />
          {account.remark ? <KeyValueRow label="备注" value={account.remark} /> : null}
          <KeyValueRow label="令牌有效期" value={`${formatDuration(account.expiresInSec)}（${keepAliveCapability(account).label}）`} />
          <Text size="xs" tone={keepAliveCapability(account).renewable ? 'muted' : 'warn'}>{keepAliveCapability(account).hint}</Text>
          {account.lastError ? <Notice kind="error" title={account.lastError} /> : null}
        </Stack>

        <Stack gap="0.4rem">
          <Text size="sm" weight="semibold">积分与权益</Text>
          <KeyValueRow label="当前可用积分" value={formatPoints(account.quota?.balance)} />
          {(() => {
            const expiry = formatPointsExpiry(account.nearestPointsExpiry);
            return expiry ? <KeyValueRow label="最早到期的一批积分" value={expiry.label} /> : null;
          })()}
          {account.expiringPoints ? <KeyValueRow label="3 天内临期积分（优先消耗）" value={`${formatPoints(account.expiringPoints.points)} 分`} /> : null}
          {packages.map((item) => (
            <KeyValueRow key={item.name} label={item.name} value={formatPoints(item.total)} />
          ))}
          {bills !== null ? (
            bills.length > 0 ? (
              <Stack gap="0.2rem">
                {bills.slice(0, 6).map((b, idx) => (
                  <KeyValueRow key={`${b.id}-${idx}`} label={b.event || b.type || '积分变动'} value={`${b.points > 0 ? '+' : ''}${b.points}`} />
                ))}
              </Stack>
            ) : <Text size="xs" tone="muted">近期暂无账单记录</Text>
          ) : null}
          {billsError ? <Text size="xs" tone="error">{billsError}</Text> : null}
          {exportInfo ? <Notice kind="ok" title={`已导出到本机文件：${exportInfo}`} /> : null}
        </Stack>

        <Stack gap="0.4rem">
          <Text size="sm" weight="semibold">该账号维护操作</Text>
          <div className="rc-modal-actions">
            <Button size="sm" variant="subtle" loading={busyAction === 'quota'} onClick={() => onAction(account, 'quota')}>查积分</Button>
            <Button size="sm" variant="subtle" loading={busyAction === 'test'} onClick={() => onAction(account, 'test')}>测试对话</Button>
            <Button size="sm" variant="subtle" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busyAction === 'keepalive'} onClick={() => onAction(account, 'keepalive')}>立即保活</Button>
            <Button size="sm" variant="subtle" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busyAction === 'refresh'} onClick={() => onAction(account, 'refresh')}>刷新令牌</Button>
            <Button size="sm" variant="ghost" loading={busyAction === 'mobile-grant'} onClick={() => onAction(account, 'mobile-grant')}>领移动端登录奖励</Button>
            <Button size="sm" variant="ghost" loading={busyAction === 'models'} onClick={() => onAction(account, 'models')}>刷新模型目录</Button>
            <Button size="sm" variant="ghost" onClick={() => { void exportOne(); }}>导出凭据</Button>
          </div>
        </Stack>

        <Row between wrap gap="0.5rem">
          <Button size="sm" variant="subtle" loading={busyAction === 'select'} onClick={() => { void Promise.resolve(onAction(account, 'select')).then(() => onClose()); }}>
            固定用此账号（关闭自动选号）
          </Button>
          <Row gap="0.5rem">
            <Button size="sm" variant="subtle" loading={busyAction === 'toggle'} onClick={() => onAction(account, account.disabled ? 'enable' : 'disable')}>
              {account.disabled ? '启用此账号' : '停用此账号'}
            </Button>
            <ConfirmButton size="sm" variant="danger" label="删除账号" confirmLabel="确认删除" loading={busyAction === 'remove'} onConfirm={() => { void Promise.resolve(onAction(account, 'remove')).then(() => onClose()); }} />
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

function AccountIdentityCell({ account, overview, onTogglePool, onEditRemark }) {
  const status = accountStatus(account);
  const inPool = account.inPool !== false;
  const title = account.remark || account.name || account.uid || account.id;
  const calendar = overview?.calendar;
  void calendar;
  return (
    <div className="rc-cell">
      <div className="rc-id-line">
        <input
          type="checkbox"
          checked={inPool}
          aria-label={`勾选 ${accountIdentityLabel(account)} 参与账号池`}
          onChange={(event) => onTogglePool(account, event.target.checked)}
        />
        <span className={`rc-dot ${status.dot === 'ok' ? 'rc-dot-ok' : status.dot === 'warn' ? 'rc-dot-warn' : status.dot === 'err' ? 'rc-dot-err' : ''}`} title={status.label} />
        <span className="rc-name" title={account.name}>{title}</span>
        <button type="button" className="rc-pencil" title="编辑备注" aria-label={`编辑备注 ${title}`} onClick={() => onEditRemark(account)}>
          <PencilIcon />
        </button>
      </div>
      <div className="rc-id-line">
        {account.phone
          ? <span className="rc-phone">{account.phone}</span>
          : <span className="rc-faint">未获取手机号</span>}
        {account.remark && account.name ? <span className="rc-faint">· {account.name}</span> : null}
        {needsRelogin(account) ? <Tag tone="error">需重新登录</Tag> : account.disabled ? <Tag tone="default">已停用</Tag> : null}
      </div>
    </div>
  );
}

function AccountsTab({
  settings, state, error, loading, reload, busyMap, onAccountAction, onBatchRun, onTogglePool, onPool, onKeepAlive,
  notice, setNotice, setBusyMap, overviewMap, onRefreshOverview, overviewLoading, accountsBatchTask, setAccountsBatch,
}) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const autoKeepAlive = settings.value.accounts?.autoKeepAlive !== false;
  const poolEnabled = state?.pool?.poolEnabled !== false;
  const [addOpen, setAddOpen] = useState(false);
  const [addTab, setAddTab] = useState('browser');
  const [detailId, setDetailId] = useState('');
  const [remarkId, setRemarkId] = useState('');
  const [phoneBusyId, setPhoneBusyId] = useState('');
  // 与 WorkBuddy 一致：行勾选 = 参与账号池轮换 & 批量操作对象（唯一数据源，避免两套勾选打架）。
  const poolCheckedAccounts = accounts.filter((a) => a.inPool !== false);
  const selectedIds = poolCheckedAccounts.map((a) => a.id);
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
      setNotice({ kind: 'error', text: `批量勾选失败：${errText(e)}` });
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
      else setNotice({ kind: 'warn', text: '上游没有返回手机号，请用「备注」标记该账号' });
      await reload({ force: true });
    } catch (e) {
      setNotice({ kind: 'error', text: `同步失败（可能需重新登录）：${errText(e)}` });
    } finally {
      setPhoneBusyId('');
    }
  }, [reload, setNotice]);

  const runRowCheckin = async (account) => {
    await onBatchRun([account.id], `正在给「${accountIdentityLabel(account)}」执行社区打卡…`);
  };

  const rowStatusLine = (account) => {
    if (account.disabled) return <Row gap="0.4rem" align="center" wrap><span className="rc-faint">已停用，不参与请求</span><Tag tone={keepAliveCapability(account).tone} title={keepAliveCapability(account).hint}>{keepAliveCapability(account).label}{!keepAliveCapability(account).renewable ? '·到期需重登' : ''}</Tag></Row>;
    if (account.modelForbidden || /模型权限受限|模型调用被拒|200114/.test(String(account.lastError || ''))) {
      return <span className="rc-warn-text">模型权限受限，需重新登录</span>;
    }
    if (needsRelogin(account)) return <span className="rc-err-text" title={account.lastError || ""}>{account.expiresInSec <= 0 ? '令牌已过期 · 需重新登录' : (account.lastError || '需重新登录').slice(0, 34)}</span>;
    if (account.lastError) return <span className="rc-warn-text" title={account.lastError}>{account.lastError.slice(0, 34)}</span>;
    return (
      <Row gap="0.4rem" wrap align="center">
        <span className="rc-ok-text">✓ 可用{account.lastAliveAt ? ` · 保活于 ${formatTimeAgo(account.lastAliveAt * 1000)}` : ''}</span>
        <Tag tone={keepAliveCapability(account).tone} title={keepAliveCapability(account).hint}>
          {keepAliveCapability(account).label}{!keepAliveCapability(account).renewable ? '·到期需重登' : ''}
        </Tag>
      </Row>
    );
  };

  const stamps = (account) => {
    const ov = overviewMap[account.id];
    const daily = ov?.daily;
    const cal = ov?.calendar;
    return (
      <div className="rc-stamps">
        <span>
          打卡：{cal === undefined ? <span className="rc-faint">…</span>
            : cal.done ? <span className="rc-ok-text">已打卡{cal.consecutiveDays ? ` ${cal.consecutiveDays}天` : ''}</span>
              : cal.activityStatus === 'active' ? <span className="rc-warn-text">未打卡</span>
                : <span className="rc-faint">活动未开始/已结束</span>}
        </span>
        <span>
          签到：{daily === undefined ? <span className="rc-faint">…</span>
            : daily.status === 'claimed' ? <span className="rc-ok-text">已领</span>
              : daily.claimable ? <span className="rc-warn-text">可领{daily.points || 300}</span>
                : <span className="rc-faint">不可领</span>}
        </span>
      </div>
    );
  };

  return (
    <Stack gap="0.9rem" className="rc-wrap">
      {error !== '' ? <Notice kind="error" title={`读取账号失败：${error}`} /> : null}

      <div className={`rc-card rc-card-tint`}>
        <Stack gap="0.6rem">
          <Row between wrap align="center" gap="0.6rem">
            <Row gap="0.5rem" align="center" wrap>
              <Switch checked={poolEnabled} aria-label="启用账号池自动选号" onChange={(enabled) => onPool({ enabled })} />
              <span className="rc-title">启用账号池自动选号</span>
              <Tag tone={poolEnabled ? 'brand' : 'default'}>{poolEnabled ? '自动挑号' : '固定当前选用'}</Tag>
              {state?.effective?.id ? (() => {
                const target = accounts.find((a) => a.id === state.effective.id);
                return (
                  <span className="rc-faint" title={state.effective.reason || ''}>
                    下次选中：{target?.remark || target?.name || state.effective.id}
                  </span>
                );
              })() : null}
            </Row>
            <Row gap="0.4rem" wrap align="center">
              <Tag tone="ok">可持久保活 {accounts.filter((a) => a.hasRefreshToken).length}</Tag>
              <Tag tone="warn">仅 30 天有效 {accounts.filter((a) => !a.hasRefreshToken).length}</Tag>
              <Text size="xs" tone="muted">{formatPoints(totals.points)} 分 · {totals.usable}/{totals.accounts} 可用</Text>
            </Row>
          </Row>
          <Text size="sm" tone="muted">
            {poolEnabled
              ? '开启后每次请求在勾选了「参与账号池」的可用账号里自动轮换；关闭后固定用你选中的那个账号。'
              : '已关闭自动选号：固定使用「当前选用」账号。'}
          </Text>
          <Row between wrap align="center" gap="0.5rem">
            <Row gap="0.5rem" align="center">
              <Switch
                checked={autoKeepAlive}
                aria-label="自动保活"
                onChange={async (next) => {
                  await settings.setField('accounts', { ...(settings.value.accounts ?? DEFAULTS.accounts), autoKeepAlive: next });
                  await reload();
                }}
              />
              <Text size="sm">令牌自动保活</Text>
              <span className="rc-faint">每 {settings.value.accounts?.keepAliveMinutes ?? 30} 分钟 · 仅对可持久保活账号生效</span>
            </Row>
            <Button size="sm" variant="subtle" disabled={!autoKeepAlive} loading={busyMap.__keepalive} onClick={onKeepAlive}>立即保活全部</Button>
          </Row>
        </Stack>
      </div>

      <div>
        <div className="rc-list-head">
          <div>
            <div className="rc-title">本池账号（{accounts.length}）</div>
            <div className="rc-sub">勾选框同时决定「参与轮换」和「下方批量操作」的账号集合</div>
          </div>
          <Row gap="0.4rem" wrap align="center">
            <Button size="sm" variant="primary" onClick={() => { setAddTab('browser'); setAddOpen(true); }}>添加账号</Button>
            <Text size="sm" tone="muted">已勾 {selectedIds.length} / {accounts.length}</Text>
            <Button size="sm" variant="ghost" loading={selectAllBusy} onClick={() => { void setAllPool(!allChecked); }}>
              {allChecked ? '全不选' : '全选'}
            </Button>
          </Row>
        </div>

        <div className="rc-batch-bar">
          <div className="rc-batch-left">
            <Button
              size="sm"
              variant="primary"
              disabled={accounts.length === 0 || selectedIds.length === 0 || Boolean(busyMap.__batchTest)}
              loading={Boolean(busyMap.__batchCheckin)}
              onClick={() => onBatchRun(selectedIds, '正在按账号逐个执行签到与社区打卡…')}
            >
              签到勾选的账号
            </Button>
            <Button
              size="sm"
              variant="subtle"
              disabled={accounts.length === 0 || selectedIds.length === 0 || Boolean(busyMap.__batchCheckin)}
              loading={Boolean(busyMap.__batchTest)}
              onClick={() => onBatchRun(selectedIds, null, 'test')}
            >
              测试勾选的账号
            </Button>
          </div>
          <div className="rc-batch-right">
            <Button size="sm" variant="ghost" loading={overviewLoading} onClick={onRefreshOverview}>刷新状态</Button>
            <Button size="sm" variant="ghost" loading={loading} onClick={() => { void reload({ force: true }); }}>同步积分</Button>
          </div>
        </div>

        {busyMap.__batchCheckin && busyMap.__progressText ? <Notice kind="info" title={busyMap.__progressText} /> : null}
        {accountsBatchTask ? <BatchProgressCard task={accountsBatchTask} onTaskUpdate={(t) => setAccountsBatch(t)} onRefreshAfter={async () => { await reload({ force: true }); await onRefreshOverview(); }} /> : null}

        {accounts.length === 0 ? (
          <EmptyState title="还没有小浣熊账号" description="点下方「添加账号」用浏览器授权或微信扫码登录一次，手机号会自动显示在账号行里。" />
        ) : (
          <>
          <div className="rc-legend"><span>账号（勾选参与轮换与批量签到）</span><span>状态 · 今日打卡/签到 · 操作</span></div>
          <div className="rc-table rc-table-attached">
            {accounts.map((account) => {
              const balance = account.quota?.balance;
              const cal = overviewMap[account.id]?.calendar;
                            const currentBusy = false;
              return (
                <div key={account.id} className={`rc-row${state?.pool?.selectedId === account.id ? ' rc-row-selected' : ''}${account.disabled ? ' rc-row-disabled' : ''}`}>
                  <AccountIdentityCell
                    account={account}
                    overview={overviewMap[account.id]}
                    onTogglePool={onTogglePool}
                    onEditRemark={(a) => setRemarkId(a.id)}
                  />
                  <div className="rc-cell">
                    <div><span className="rc-pts">{formatPoints(balance)}</span> <span className="rc-faint">分</span></div>
                    <div className={account.expiresInSec <= 0 ? 'rc-err-text' : account.hasRefreshToken ? 'rc-faint' : 'rc-warn-text'} title={keepAliveCapability(account).hint}>令牌 {formatDuration(account.expiresInSec)}</div>
                    {(() => {
                      const expiry = formatPointsExpiry(account.nearestPointsExpiry);
                      return expiry ? (
                        <div className={expiry.expiringSoon ? 'rc-warn-text' : 'rc-faint'} title={expiry.label}>{expiry.shortLabel}{expiry.expiringSoon ? ' · 优先花' : ''}</div>
                      ) : null;
                    })()}
                  </div>
                  <div className="rc-cell">
                    {rowStatusLine(account)}
                    {stamps(account)}
                  </div>
                  <div className="rc-row-actions">
                    {needsRelogin(account) ? (
                      <Button size="sm" variant="subtle" onClick={() => { setAddTab('browser'); setAddOpen(true); }}>重新登录</Button>
                    ) : null}
                    {canRunCommunity(account, cal) ? (
                      <Button
                        size="sm"
                        variant={cal?.done ? 'ghost' : 'subtle'}
                        disabled={account.disabled || cal?.done || Boolean(busyMap.__batchCheckin) || accountsBatchTask?.status === 'running'}
                        loading={busyMap.__rowCheckinId === account.id || (accountsBatchTask?.status === 'running' && (accountsBatchTask.items || []).some((it) => it.accountId === account.id && !it.done))}
                        title={`给 ${accountIdentityLabel(account)} 执行社区打卡`}
                        onClick={() => { void runRowCheckin(account); }}
                      >
                        {cal?.done ? '已打卡' : '打卡'}
                      </Button>
                    ) : null}
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={account.disabled || Boolean(busyMap.__batchTest)}
                      loading={busyMap[`${account.id}:test`] === true}
                      onClick={() => onAccountAction(account, 'test')}
                    >测试</Button>
                    <Button size="sm" variant="ghost" onClick={() => setDetailId(account.id)}>详情</Button>
                  </div>
                </div>
              );
            })}
          </div>
          </>
        )}

        <div className="rc-bottom-bar">
          <Row gap="0.4rem" wrap>
            <Button size="sm" variant="subtle" onClick={() => { setAddTab('qr'); setAddOpen(true); }}>微信扫码</Button>
            <Button size="sm" variant="subtle" onClick={() => { setAddTab('import'); setAddOpen(true); }}>导入账号</Button>
            <Button size="sm" variant="subtle" loading={busyMap.__adopt} onClick={async () => {
              setBusyMap((prev) => ({ ...prev, __adopt: true }));
              try {
                const out = await api('/accounts/adopt-desktop', { method: 'POST' });
                const acc = out.account;
                await api('/accounts/sync-info', { method: 'POST', body: { onlyMissing: true } }).catch(() => null);
                setNotice({ kind: 'ok', text: `已从桌面端导入：${acc?.name || ''}${acc?.phone ? `（${acc.phone}）` : ''}` });
                await reload({ force: true });
              } catch (e) {
                setNotice({ kind: 'error', text: `从桌面端导入失败：${errText(e)}` });
              } finally {
                setBusyMap((prev) => ({ ...prev, __adopt: false }));
              }
            }}>从桌面端导入</Button>
            <Button size="sm" variant="subtle" onClick={() => {
              void (async () => {
                try {
                  const out = await api('/accounts/export', { method: 'POST', body: {} });
                  setNotice({ kind: 'ok', text: `已导出 ${out.count} 个账号到本机：${out.path}` });
                } catch (e) {
                  setNotice({ kind: 'error', text: `导出失败：${errText(e)}` });
                }
              })();
            }}>导出账号</Button>
          </Row>
          <Text size="xs" tone="muted">{loading ? '同步中…' : formatTimeAgo(state?.lastSyncAt)}</Text>
        </div>
      </div>

      <AddAccountModal
        open={addOpen}
        initialTab={addTab}
        onClose={() => setAddOpen(false)}
        onDone={async () => {
          await api('/accounts/sync-info', { method: 'POST', body: { onlyMissing: true } }).catch(() => null);
          await reload({ force: true });
          await onRefreshOverview();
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
      />
    </Stack>
  );
}

/** 签到打卡：按账号展示状态，社区打卡走后台无头执行并实时展示进度。 */
function CheckinTab({ state, reload, settings, setNotice }) {
  const accounts = state?.accounts ?? [];
  const [overview, setOverview] = useState({ accounts: [], auto: null });
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [captchaRowId, setCaptchaRowId] = useState('');
  const accountsCfg = groupOf(settings, 'accounts');
  const activityCode = '2026-winter';

  const loadOverview = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      setOverview(await api(`/checkin/overview?activityCode=${encodeURIComponent(activityCode)}`));
    } catch (e) {
      if (!silent) setNotice?.({ kind: 'error', text: `读取状态失败：${errText(e)}` });
    } finally {
      if (!silent) setLoading(false);
    }
  }, [setNotice]);

  const { task: batchTask, watch, setTask: setBatchTask } = useBatchProgress(async (finishedTask) => {
    await loadOverview({ silent: true });
    await reload({ force: true });
    const skip = Number(finishedTask?.skippedCount || 0);
    setNotice?.(null);
  });

  useEffect(() => { void loadOverview(); }, [loadOverview]);

  // 首次进入页面时，若后台恰好有正在跑的打卡批次，自动接上进度
  useEffect(() => {
    let cancelled = false;
    void api('/checkin/batch-status').then((out) => {
      if (!cancelled && out?.task && out.task.status === 'running') watch(out.task.taskId);
    }).catch(() => null);
    return () => { cancelled = true; };
  }, [watch]);

  const startCommunity = useCallback(async (accountIds = null, kind = 'community') => {
    const key = accountIds && accountIds.length === 1 ? `${accountIds[0]}:${kind}` : `__all:${kind}`;
    setBusyId(key);
    setNotice?.(null);
    try {
      const out = await api('/checkin/batch', {
        method: 'POST',
        body: { accountIds: accountIds || null, activityCode, includeDaily: false },
      });
      if (!out.ok) {
        setNotice?.({ kind: 'info', text: out.message || '已跳过，请重新登录' });
        await loadOverview({ silent: true });
        await reload({ force: true });
      } else if (out.taskId) {
        setBatchTask(out.task || null);
        watch(out.taskId);
      }
    } catch (e) {
      setNotice?.({ kind: 'error', text: `启动失败：${errText(e)}` });
    } finally {
      setBusyId('');
    }
  }, [setNotice, setBatchTask, watch, loadOverview, reload]);

  const runDailyOnly = useCallback(async (accountIds = null) => {
    const key = accountIds && accountIds.length === 1 ? `${accountIds[0]}:daily` : '__all:daily';
    setBusyId(key);
    setNotice?.(null);
    try {
      const out = await api('/checkin/desktop-auto', {
        method: 'POST',
        body: { accountIds: accountIds || null, includeDaily: true, includeCommunity: false, force: true },
      });
      const results = out.results || [];
      const claimed = results.filter((r) => r.daily?.status === 'claimed').length;
      const needCap = results.filter((r) => r.daily?.status === 'need-captcha' || (r.daily && !r.daily.ok)).length;
      setNotice?.({
        kind: needCap ? 'warn' : 'ok',
        text: results.length === 0 ? '当前没有需要领取积分的账号' : `积分签到：${claimed} 个已领${needCap ? `，${needCap} 个需手动过验证码领取` : ''}`,
      });
      await loadOverview({ silent: true });
      await reload();
    } catch (e) {
      setNotice?.({ kind: 'error', text: `积分签到失败：${errText(e)}` });
    } finally {
      setBusyId('');
    }
  }, [reload, loadOverview, setNotice]);

  const claimWithCaptcha = async (account, captcha) => {
    setBusyId(`${account.id}:captcha`);
    try {
      const out = await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action: 'claim-daily', captchaParam: captcha || '' } });
      setNotice?.({ kind: out.status === 'claimed' ? 'ok' : 'warn', text: `${accountIdentityLabel(account)}：${out.message}` });
      await loadOverview({ silent: true });
      await reload({ force: true });
    } catch (e) {
      setNotice?.({ kind: 'error', text: `${accountIdentityLabel(account)} 领取失败：${errText(e)}` });
    } finally {
      setBusyId('');
    }
  };

  const ovById = useMemo(() => {
    const m = {};
    for (const row of overview.accounts || []) m[row.id] = row;
    return m;
  }, [overview]);

  const taskByAccount = useMemo(() => {
    const m = {};
    if (batchTask) for (const it of batchTask.items || []) m[it.accountId] = it;
    return m;
  }, [batchTask]);

  const activeAccounts = accounts.filter((a) => !a.disabled);
  const activeCount = activeAccounts.length;
  const doneCommunity = accounts.filter((a) => ovById[a.id]?.calendar?.done).length;
  const claimedDaily = accounts.filter((a) => ovById[a.id]?.daily?.status === 'claimed').length;
  const undoneIds = activeAccounts.filter((a) => canRunCommunity(a, ovById[a.id]?.calendar) && ovById[a.id]?.calendar?.done === false).map((a) => a.id);
  const batchRunning = batchTask?.status === 'running';

  return (
    <Stack gap="0.9rem" className="rc-wrap">
      <div className="rc-card rc-card-tint">
        <Stack gap="0.8rem">
          <Row between wrap align="center" gap="0.6rem">
            <div className="rc-kpi-row">
              <div className="rc-kpi">
                <span className="rc-kpi-num">{doneCommunity}<span style={{ fontSize: 13, fontWeight: 400, color: 'var(--rc-muted)' }}> / {activeCount}</span></span>
                <span className="rc-kpi-label">社区打卡已完成</span>
              </div>
              <div className="rc-kpi-sep" />
              <div className="rc-kpi">
                <span className="rc-kpi-num">{claimedDaily}<span style={{ fontSize: 13, fontWeight: 400, color: 'var(--rc-muted)' }}> / {activeCount}</span></span>
                <span className="rc-kpi-label">每日积分已领</span>
              </div>
            </div>
            <Row gap="0.4rem" wrap>
              <Button size="sm" variant="ghost" loading={loading} onClick={() => { void loadOverview(); }}>刷新状态</Button>
              {undoneIds.length > 0 ? (
                <Button
                  size="sm"
                  variant="primary"
                  loading={batchRunning || busyId === '__all:community'}
                  onClick={() => { void startCommunity(undoneIds, 'community'); }}
                >
                  {batchRunning ? '打卡中…' : `一键打卡（${undoneIds.length} 个未打卡）`}
                </Button>
              ) : null}
            </Row>
          </Row>
          <Row gap="0.8rem" wrap align="center">
            <Row gap="0.4rem" align="center">
              <Switch
                checked={accountsCfg.autoWinterCheckin === true}
                aria-label="自动社区打卡"
                onChange={(next) => { void settings.setField('accounts', { ...accountsCfg, autoWinterCheckin: next }); }}
              />
              <Text size="xs" tone="muted">自动社区打卡</Text>
            </Row>
            <Row gap="0.4rem" align="center">
              <Switch
                checked={accountsCfg.autoDailyCheckin !== false}
                aria-label="自动积分签到"
                onChange={(next) => { void settings.setField('accounts', { ...accountsCfg, autoDailyCheckin: next }); }}
              />
              <Text size="xs" tone="muted">自动积分签到</Text>
            </Row>
            <Button size="sm" variant="subtle" loading={busyId === '__all:daily'} disabled={activeCount === 0 || busyId !== ''} onClick={() => { void runDailyOnly(null); }}>
              领取全部积分
            </Button>
          </Row>
        </Stack>
      </div>

      <BatchProgressCard task={batchTask} onTaskUpdate={(t) => setBatchTask(t)} onRefreshAfter={async () => { await loadOverview({ silent: true }); await reload({ force: true }); }} />

      {accounts.length === 0 ? (
        <EmptyState title="还没有账号" description="先到「账号」标签添加账号，这里会列出每个账号的今日打卡与积分状态。" />
      ) : (
        <div className="rc-checkin-grid">
          <div className="rc-checkin-head">
            <span>账号</span>
            <span>今日打卡与积分</span>
            <span style={{ textAlign: 'right' }}>操作</span>
          </div>
          {accounts.map((account) => {
            const ov = ovById[account.id];
            const cal = ov?.calendar;
            const daily = ov?.daily;
            const taskItem = taskByAccount[account.id];
            const isRunningThis = Boolean(taskItem && !taskItem.done);
            const isBlocked = !account.disabled && needsRelogin(account) && !account.expiresAtExpired && !(account.expiresInSec <= 0) && (account.modelForbidden || /模型权限受限|模型调用被拒|200114/.test(String(account.lastError || '')));
            const canRun = canRunCommunity(account, cal) && !cal?.done;

            return (
              <div key={account.id} className="rc-checkin-row">
                <div className="rc-cell">
                  <div className="rc-id-line">
                    <span className="rc-name" title={account.name}>{account.remark || account.name || account.id}</span>
                    {account.disabled ? <Tag tone="default">已停用</Tag> : null}
                  </div>
                  <span className="rc-phone">{account.phone || '未获取手机号'}</span>
                </div>
                <div className="rc-cell">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px', alignItems: 'center' }}>
                    <span>
                      <span className="rc-faint">社区 </span>
                      {cal === undefined ? <span className="rc-faint">读取中…</span>
                        : cal.done ? <span className="rc-ok-text">已打卡{cal.consecutiveDays ? `（连 ${cal.consecutiveDays} 天）` : ''}</span>
                          : cal.activityStatus === 'active' ? <span className="rc-warn-text">未打卡</span>
                            : <span className="rc-faint">活动未开放</span>}
                    </span>
                    <span>
                      <span className="rc-faint">积分 </span>
                      {daily === undefined ? <span className="rc-faint">…</span>
                        : daily.status === 'claimed' ? <span className="rc-ok-text">已领 300</span>
                          : daily.claimable ? <span className="rc-warn-text">可领 {daily.points || 300}</span>
                            : <span className="rc-faint">不可领</span>}
                    </span>
                  </div>
                  {taskItem ? (
                    <span style={{ color: taskItem.done ? (taskItem.ok ? 'var(--rc-ok)' : 'var(--rc-warn)') : 'var(--rc-muted)' }} title={taskItem.message}>
                      {isRunningThis && <span className="rc-dot rc-dot-ok rc-dot-pulse" style={{ marginRight: 5 }} />}
                      {taskItem.ok && taskItem.message?.includes('今天已打卡') ? '已打卡' : taskItem.message}
                    </span>
                  ) : isBlocked ? (
                    <span className="rc-warn-text">已跳过，请重新登录</span>
                  ) : null}
                </div>
                <div className="rc-row-actions">
                  {canRun ? (
                    <Button
                      size="sm"
                      variant="subtle"
                      disabled={isRunningThis}
                      loading={isRunningThis}
                      onClick={() => { void startCommunity([account.id], 'community'); }}
                    >
                      {isRunningThis ? '打卡中…' : '后台打卡'}
                    </Button>
                  ) : null}
                  {daily?.claimable && !account.disabled ? (
                    <>
                      <Button size="sm" variant="subtle" loading={busyId === `${account.id}:daily`} disabled={busyId !== '' || batchRunning} onClick={() => { void runDailyOnly([account.id]); }}>领积分</Button>
                      {captchaRowId !== account.id ? (
                        <Button size="sm" variant="ghost" disabled={busyId !== ''} onClick={() => setCaptchaRowId(account.id)}>手动填码</Button>
                      ) : (
                        <CaptchaInput onSubmit={(v) => { setCaptchaRowId(''); void claimWithCaptcha(account, v); }} onCancel={() => setCaptchaRowId('')} disabled={busyId !== ''} />
                      )}
                    </>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Stack>
  );
}

function CaptchaInput({ onSubmit, onCancel, disabled }) {
  const [value, setValue] = useState('');
  return (
    <>
      <TextInput value={value} placeholder="captcha_param" onChange={(e) => setValue(e.target.value)} />
      <Row gap="0.25rem">
        <Button size="sm" variant="subtle" disabled={disabled || !value.trim()} onClick={() => onSubmit(value)}>提交</Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>取消</Button>
      </Row>
    </>
  );
}

function DailyClaimInlineButton({ onSubmit, disabled }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  if (!open) {
    return <Button size="sm" variant="ghost" disabled={disabled} title="有 captcha_param 时粘贴领取" onClick={() => setOpen(true)}>验证码补领</Button>;
  }
  return (
    <Stack gap="0.25rem" style={{ minWidth: '10rem' }}>
      <TextInput value={value} placeholder="captcha_param" onChange={(e) => setValue(e.target.value)} />
      <Row gap="0.25rem">
        <Button size="sm" variant="subtle" disabled={disabled || !value.trim()} onClick={() => { void onSubmit(value); setOpen(false); setValue(''); }}>提交</Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>取消</Button>
      </Row>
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

const EFFORT_NAMES = {
  none: '不思考（关闭）',
  minimal: '极简 Minimal',
  low: '低 Low',
  medium: '中 Medium',
  high: '高 High',
  xhigh: '最高 Max',
};

function ModelsTab({ settings, state, reload, loading, setNotice }) {
  const [query, setQuery] = useState('');
  // 本地草稿：勾选与上下文修改先落草稿，点「保存模型配置」一次性写入并持久化。
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const models = state?.models ?? [];
  const savedCatalog = useMemo(() => ({
    ...(settings.value.catalog ?? DEFAULTS.catalog),
    ...(state?.catalogConfig ?? {}),
  }), [settings.value.catalog, state?.catalogConfig]);
  const savedGlobalEffort = settings.value.generation?.defaultEffort ?? '';

  useEffect(() => {
    setDraft({
      disabledModels: [...(savedCatalog.disabledModels ?? [])],
      contextWindowOverride: Number(savedCatalog.contextWindowOverride ?? 0) || 0,
      modelContextWindows: { ...(savedCatalog.modelContextWindows ?? {}) },
      modelEfforts: { ...(savedCatalog.modelEfforts ?? {}) },
      globalEffort: savedGlobalEffort,
    });
  }, [savedCatalog.disabledModels, savedCatalog.contextWindowOverride, savedCatalog.modelContextWindows, savedCatalog.modelEfforts, savedGlobalEffort]);

  const effectiveDraft = draft ?? {
    disabledModels: [...(savedCatalog.disabledModels ?? [])],
    contextWindowOverride: Number(savedCatalog.contextWindowOverride ?? 0) || 0,
    modelContextWindows: { ...(savedCatalog.modelContextWindows ?? {}) },
    modelEfforts: { ...(savedCatalog.modelEfforts ?? {}) },
    globalEffort: savedGlobalEffort,
  };

  const dirty = useMemo(() => JSON.stringify({
    d: [...(effectiveDraft.disabledModels ?? [])].sort(),
    c: effectiveDraft.contextWindowOverride || 0,
    m: effectiveDraft.modelContextWindows || {},
    e: effectiveDraft.modelEfforts || {},
    g: effectiveDraft.globalEffort || '',
  }) !== JSON.stringify({
    d: [...(savedCatalog.disabledModels ?? [])].sort(),
    c: Number(savedCatalog.contextWindowOverride ?? 0) || 0,
    m: savedCatalog.modelContextWindows || {},
    e: savedCatalog.modelEfforts || {},
    g: savedGlobalEffort || '',
  }), [effectiveDraft, savedCatalog]);

  const updateDraft = (patch) => setDraft((prev) => ({ ...(prev ?? effectiveDraft), ...patch }));
  const isDisabled = (id) => effectiveDraft.disabledModels.includes(id);
  const effectiveCtxOf = (model) => {
    const own = Number(effectiveDraft.modelContextWindows?.[model.id]);
    if (own > 0) return own;
    if (effectiveDraft.contextWindowOverride > 0) return effectiveDraft.contextWindowOverride;
    return model.upstreamContextWindow ?? model.contextWindow ?? 0;
  };

  const saveDraft = async () => {
    setSaving(true);
    try {
      const nextCatalog = {
        ...(settings.value.catalog ?? DEFAULTS.catalog),
        disabledModels: effectiveDraft.disabledModels,
        contextWindowOverride: Number(effectiveDraft.contextWindowOverride || 0),
        modelContextWindows: effectiveDraft.modelContextWindows || {},
        modelEfforts: effectiveDraft.modelEfforts || {},
      };
      const nextGeneration = {
        ...(settings.value.generation ?? DEFAULTS.generation),
        defaultEffort: effectiveDraft.globalEffort || '',
      };
      const ok = await settings.update({ catalog: nextCatalog, generation: nextGeneration });
      if (ok === false) throw new Error('保存被宿主拒绝（请查看错误提示）');
      setDraft(null);
      await reload({ force: true });
      setNotice?.({ kind: 'ok', text: '模型勾选、上下文与推理强度已保存并立即生效（DSH 模型选择器已同步）' });
    } catch (e) {
      setNotice?.({ kind: 'error', text: `保存失败：${errText(e)}` });
    } finally {
      setSaving(false);
    }
  };

  const setAllContexts = (tokens) => {
    if (tokens === 0) {
      updateDraft({ contextWindowOverride: 0, modelContextWindows: {} });
      return;
    }
    const map = {};
    for (const m of models) map[m.id] = tokens;
    updateDraft({ contextWindowOverride: tokens, modelContextWindows: map });
  };

  const modelsById = useMemo(() => new Map(models.map((m) => [m.id, m])), [models]);

  return (
    <Stack gap="0.6rem">
      {dirty ? (
        <div className="rc-bottom-bar" style={{ position: 'sticky', top: 0, zIndex: 5, background: 'var(--rc-surface)' }}>
          <Text size="sm">有未保存的模型配置更改</Text>
          <Row gap="0.4rem">
            <Button size="sm" variant="ghost" disabled={saving} onClick={() => setDraft(null)}>放弃更改</Button>
            <Button size="sm" variant="primary" loading={saving} onClick={() => { void saveDraft(); }}>保存模型配置</Button>
          </Row>
        </div>
      ) : null}
      <SettingsGroup title="目录">
        <SettingsRow
          title="模型来源"
          sub
          description="读官方 model_catalog；取消勾选只把该模型从 DSH 模型选择器隐藏，不会从本列表消失。"
          note={state?.catalogError ? `上次刷新失败：${state.catalogError}` : undefined}
          noteTone="warn"
          control={<Button size="sm" variant="ghost" loading={loading} onClick={() => { void reload({ force: true }); }}>刷新目录</Button>}
        />
        <SettingsRow
          title="图片输入"
          sub
          description="auto 跟随目录；关闭后 DSH 会自己把图转成占位文本。"
          busy={settings.isPending('images')}
          control={(
            <SegmentedControl
              ariaLabel="图片输入"
              value={settings.value.images?.mode ?? 'auto'}
              options={[{ value: 'auto', label: '跟随' }, { value: 'on', label: '强制开' }, { value: 'off', label: '关闭' }]}
              onChange={(mode) => { void settings.update({ images: { ...(settings.value.images ?? DEFAULTS.images), mode } }); }}
            />
          )}
        />
        <SettingsRow
          title="列出内部模型"
          sub
          description="上游 visible:false 的默认 / 内部模型也显示出来。"
          control={(
            <Switch
              checked={settings.value.catalog?.includeHidden !== false}
              onChange={(includeHidden) => { void settings.setField('catalog', { ...(settings.value.catalog ?? DEFAULTS.catalog), includeHidden }); }}
            />
          )}
        />
        <SettingsRow
          title="统一上下文上限"
          sub
          description="上游 model_catalog 目前把模型上下文统一报成 512K。可在这里批量设为 1M，也可在下方逐模型单独改。"
          controlWidth="compact"
          control={(
            <Select
              aria-label="统一上下文上限"
              value={String(effectiveDraft.contextWindowOverride || 0)}
              onChange={(ev) => {
                const v = Number(ev.target.value);
                setAllContexts(v);
              }}
            >
              <option value="0">跟随上游</option>
              <option value="524288">512K</option>
              <option value="1048576">1M（1024K）</option>
              <option value="1000000">1M（100万）</option>
            </Select>
          )}
        />
        <SettingsRow
          title="默认推理强度"
          sub
          description="设置所有模型默认的思考档位（会作为默认选项同步给 DSH 模型选择器，也可在下方逐模型覆盖）。"
          control={(
            <Select
              aria-label="默认推理强度"
              value={effectiveDraft.globalEffort || ''}
              onChange={(ev) => updateDraft({ globalEffort: ev.target.value })}
            >
              <option value="">跟随上游默认</option>
              <option value="none">不思考（关闭推理）</option>
              <option value="minimal">极简 Minimal</option>
              <option value="low">低 Low</option>
              <option value="medium">中 Medium</option>
              <option value="high">高 High</option>
              <option value="xhigh">最高 Max</option>
            </Select>
          )}
        />
      </SettingsGroup>

      <ModelList
        models={models.map((m) => ({
          id: m.id,
          name: m.name || m.id,
          group: '小浣熊',
          description: m.description && m.description !== m.name ? m.description : undefined,
          tags: [
            ...(m.supportsImages ? [{ label: '图片', tone: 'ok' }] : []),
            ...(m.visible === false ? [{ label: '内部', tone: 'warn' }] : []),
          ],
          meta: `ID: ${m.id} · 上游上下文 ${formatContextLabel(m.upstreamContextWindow)}`,
        }))}
        enabledIds={models.filter((m) => !isDisabled(m.id)).map((m) => m.id)}
        onToggle={(id, enabled) => {
          const next = new Set(effectiveDraft.disabledModels);
          if (enabled) next.delete(id); else next.add(id);
          updateDraft({ disabledModels: [...next] });
        }}
        onBatchToggle={(ids, enabled) => {
          const next = new Set(effectiveDraft.disabledModels);
          for (const id of ids) { if (enabled) next.delete(id); else next.add(id); }
          updateDraft({ disabledModels: [...next] });
        }}
        search={query}
        onSearchChange={setQuery}
        searchable
        searchPlaceholder="筛选模型名称 / ID…"
        collapsibleGroups={false}
        showEnabledFilter
        enabledOnlyLabel="只看已启用"
        enableAllLabel="全部启用"
        disableAllLabel="全部停用"
        clearLabel="清除"
        loading={loading && models.length === 0}
        refreshing={loading}
        emptyState={<EmptyState title="没有可用模型" description="先登录账号，再点上方刷新目录。" />}
        renderActions={(item) => {
          const m = modelsById.get(item.id);
          if (!m) return null;
          const ctxVal = effectiveCtxOf(m);
          const efforts = Array.isArray(m.efforts) ? m.efforts : [];
          const configuredEffort = effectiveDraft.modelEfforts?.[m.id] ?? '';
          const shownEffort = configuredEffort || m.defaultEffort || '';
          return (
            <>
              {efforts.length > 0 ? (
                <Select
                  className="rc-model-select"
                  aria-label={`${m.id} 推理强度`}
                  title="推理强度（默认思考档位）"
                  value={shownEffort}
                  onChange={(ev) => {
                    const next = { ...effectiveDraft.modelEfforts, [m.id]: ev.target.value };
                    updateDraft({ modelEfforts: next });
                  }}
                >
                  {efforts.map((ef) => <option key={ef} value={ef}>{EFFORT_NAMES[ef] ?? ef}</option>)}
                </Select>
              ) : null}
              <Select
                className="rc-model-select rc-model-select--ctx"
                aria-label={`${m.id} 上下文上限`}
                title="上下文上限（token）"
                value={String(ctxVal)}
                onChange={(ev) => {
                  const next = { ...effectiveDraft.modelContextWindows, [m.id]: Number(ev.target.value) };
                  updateDraft({ modelContextWindows: next });
                }}
              >
                <option value="262144">256K</option>
                <option value="512000">512K</option>
                <option value="524288">512K(二进制)</option>
                <option value="1000000">1M(百万)</option>
                <option value="1048576">1M(1024K)</option>
                {![262144, 512000, 524288, 1000000, 1048576].includes(ctxVal) ? <option value={String(ctxVal)}>{formatContextLabel(ctxVal)}</option> : null}
              </Select>
            </>
          );
        }}
      />
      <Row between wrap align="center" gap="0.5rem">
        <Text size="xs" tone="muted">
          提示：每行开关切换启用状态；右侧下拉框从左到右依次为「推理强度」和「上下文上限」。改完点下方保存一次性生效。
        </Text>
        <Button size="sm" variant="primary" disabled={!dirty} loading={saving} onClick={() => { void saveDraft(); }}>保存模型配置</Button>
      </Row>
    </Stack>
  );
}

function NumberRow({ title, description, value, onCommit, min, max, step, busy }) {
  const [draft, setDraft] = useState(String(value ?? ''));
  useEffect(() => { setDraft(String(value ?? '')); }, [value]);
  return (
    <SettingsRow
      title={title}
      sub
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
  const generation = groupOf(settings, 'generation');
  const images = groupOf(settings, 'images');
  const reasoning = groupOf(settings, 'reasoning');
  const retry = groupOf(settings, 'retry');
  const pacing = groupOf(settings, 'pacing');
  const timeouts = groupOf(settings, 'timeouts');
  const catalog = groupOf(settings, 'catalog');
  const panel = groupOf(settings, 'panel');
  const debug = groupOf(settings, 'debug');
  const accounts = groupOf(settings, 'accounts');
  const login = groupOf(settings, 'login');

  return (
    <Stack gap="0.9rem">
      <SettingsGroup title="账号与登录">
        <SettingsRow
          title="自动选号策略"
          sub
          description="多个账号时按哪种顺序挑号发请求。"
          control={(
            <Select value={accounts.autoSelect ?? 'rule'} onChange={(event) => { void settings.setField('accounts', { ...accounts, autoSelect: event.target.value }); }}>
              <option value="rule">规则优先（可用/临期/积分/凭据）</option>
              <option value="round-robin">轮询</option>
              <option value="first">固定第一个</option>
              <option value="least-used">最久未用</option>
            </Select>
          )}
        />
        <NumberRow
          title="后台打卡并发数"
          description="社区打卡在后台隔离环境静默执行（不打开或切换桌面客户端），这里控制同时跑几个账号（1~4）"
          value={accounts.headlessConcurrency ?? 2}
          min={1}
          max={4}
          onCommit={(headlessConcurrency) => { void settings.setField('accounts', { ...accounts, headlessConcurrency }); }}
        />
        <SettingsRow
          title="自动尝试积分每日签到"
          sub
          description="定时检查未领积分的账号，在桌面客户端点「领取积分」弹窗并自动拖滑块（手动执行走批量按钮，此开关管定时轮）。"
          control={(
            <Switch
              checked={accounts.autoDailyCheckin !== false}
              onChange={(next) => { void settings.setField('accounts', { ...accounts, autoDailyCheckin: next }); }}
            />
          )}
        />
        <NumberRow title="令牌到期前刷新（分钟）" description="仅对带 refresh_token（可持久保活）的账号生效；仅 30 天 IAM/扫码令牌到期仍需重新登录" value={accounts.refreshBeforeExpiryMinutes} min={0} max={10080} onCommit={(refreshBeforeExpiryMinutes) => { void settings.setField('accounts', { ...accounts, refreshBeforeExpiryMinutes }); }} />
        <NumberRow title="保活间隔（分钟）" description="纯接口刷令牌 + 设备心跳 + 验活，绝不打开客户端或发消息；0 = 关闭周期任务" value={accounts.keepAliveMinutes} min={0} max={1440} onCommit={(keepAliveMinutes) => { void settings.setField('accounts', { ...accounts, keepAliveMinutes }); }} />
        <SettingsRow title="登录后自动领桌面端积分" sub description="官方幂等接口，首次登录通常 +3000。" control={<Switch checked={accounts.grantDesktopPoints !== false} onChange={(grantDesktopPoints) => { void settings.setField('accounts', { ...accounts, grantDesktopPoints }); }} />} />
        <NumberRow title="登录回调端口" description="本机回环端口；被占用时自动换随机端口" value={login.callbackPort} min={0} max={65535} onCommit={(callbackPort) => { void settings.setField('login', { ...login, callbackPort }); }} />
      </SettingsGroup>
      <SettingsGroup title="连接">
        <SettingsRow title="官方站点" sub description="默认 https://xiaohuanxiong.com，一般不用改" controlWidth="wide" busy={settings.isPending('baseUrl')} control={<TextInput {...baseUrlInput.inputProps} spellCheck={false} />} />
        <SettingsRow title="出站代理" sub description="http:// 或 socks5://，留空直连" controlWidth="wide" control={<TextInput {...proxyInput.inputProps} placeholder="socks5://127.0.0.1:7890" spellCheck={false} />} />
      </SettingsGroup>
      <SettingsGroup title="生成参数">
        <NumberRow title="默认上下文（token）" value={generation.contextWindow} min={1000} max={4000000} step={1000} onCommit={(contextWindow) => { void settings.setField('generation', { ...generation, contextWindow }); }} />
        <NumberRow title="输出上限（token）" value={generation.maxOutputTokens} min={0} max={1000000} step={512} onCommit={(maxOutputTokens) => { void settings.setField('generation', { ...generation, maxOutputTokens }); }} />
        <SettingsRow title="默认思考档位" sub control={<Select value={generation.defaultEffort ?? ''} onChange={(event) => { void settings.setField('generation', { ...generation, defaultEffort: event.target.value }); }}><option value="">沿用上游</option><option value="low">轻</option><option value="medium">中</option><option value="high">高</option></Select>} />
        <SettingsRow title="允许下发思考档位" sub control={<Switch checked={reasoning.enabled !== false} onChange={(enabled) => { void settings.setField('reasoning', { ...reasoning, enabled }); }} />} />
      </SettingsGroup>
      <SettingsGroup title="图片预算">
        <NumberRow title="最多图片张数" value={images.maxImages} min={0} max={32} onCommit={(maxImages) => { void settings.setField('images', { ...images, maxImages }); }} />
        <NumberRow title="单张字节上限" value={images.maxPerImageBytes} min={1024} max={67108864} onCommit={(maxPerImageBytes) => { void settings.setField('images', { ...images, maxPerImageBytes }); }} />
        <NumberRow title="单次请求总字节" value={images.maxTotalBytes} min={1024} max={268435456} onCommit={(maxTotalBytes) => { void settings.setField('images', { ...images, maxTotalBytes }); }} />
      </SettingsGroup>
      <SettingsGroup title="重试与节流">
        <NumberRow title="额外重试次数" value={retry.maxAttempts} min={0} max={8} onCommit={(maxAttempts) => { void settings.setField('retry', { ...retry, maxAttempts }); }} />
        <NumberRow title="退避基数（毫秒）" value={retry.baseMs} min={0} max={60000} onCommit={(baseMs) => { void settings.setField('retry', { ...retry, baseMs }); }} />
        <NumberRow title="请求最小间隔（毫秒）" description="0 = 关闭" value={pacing.minIntervalMs} min={0} max={600000} onCommit={(minIntervalMs) => { void settings.setField('pacing', { ...pacing, minIntervalMs, enabled: minIntervalMs > 0 }); }} />
      </SettingsGroup>
      <SettingsGroup title="超时与目录">
        <NumberRow title="等待响应头（毫秒）" value={timeouts.headerMs} min={1000} max={600000} onCommit={(headerMs) => { void settings.setField('timeouts', { ...timeouts, headerMs }); }} />
        <NumberRow title="流空闲（毫秒）" value={timeouts.idleMs} min={1000} max={1800000} onCommit={(idleMs) => { void settings.setField('timeouts', { ...timeouts, idleMs }); }} />
        <NumberRow title="单次请求总时长（毫秒）" value={timeouts.totalMs} min={1000} max={7200000} onCommit={(totalMs) => { void settings.setField('timeouts', { ...timeouts, totalMs }); }} />
        <NumberRow title="目录缓存（毫秒）" value={catalog.ttlMs} min={0} max={86400000} onCommit={(ttlMs) => { void settings.setField('catalog', { ...catalog, ttlMs }); }} />
      </SettingsGroup>
      <SettingsGroup title="面板与调试">
        <SettingsRow title="输入框积分胶囊" sub control={<Switch checked={panel.showQuotaPill !== false} onChange={(showQuotaPill) => { void settings.setField('panel', { ...panel, showQuotaPill }); }} />} />
        <NumberRow title="积分刷新间隔（分钟）" value={panel.quotaRefreshMinutes} min={0} max={1440} onCommit={(quotaRefreshMinutes) => { void settings.setField('panel', { ...panel, quotaRefreshMinutes }); }} />
        <NumberRow title="低积分提醒阈值" value={panel.lowPointsThreshold} min={0} max={1000000} onCommit={(lowPointsThreshold) => { void settings.setField('panel', { ...panel, lowPointsThreshold }); }} />
        <SettingsRow title="打印每次请求日志" sub control={<Switch checked={debug.logRequests === true} onChange={(logRequests) => { void settings.setField('debug', { ...debug, logRequests }); }} />} />
      </SettingsGroup>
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
      if (action === 'remove') setNotice({ kind: 'ok', text: `已删除账号 ${accountIdentityLabel(account)}` });
      else if (action === 'test') setNotice({ kind: out.ok ? 'ok' : 'warn', text: `${accountIdentityLabel(account)} 测试：${out.probe?.outcome === 'ok' ? `可用（${out.probe.latencyMs ?? 0}ms）` : (out.probe?.message || out.message || '未通过')}` });
      else setNotice({ kind: 'ok', text: `${accountIdentityLabel(account)} 操作完成` });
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

  const onBatchRun = useCallback(async (ids, _label, mode = 'checkin') => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    const key = mode === 'test' ? '__batchTest' : '__batchCheckin';
    if (busyMap[key]) return;
    if (mode === 'test') {
      setBusy(key, true);
      setNotice(null);
      try {
        const results = [];
        for (const id of ids) {
          const a = state?.accounts?.find((x) => x.id === id);
          const out = await api(`/account/${encodeURIComponent(id)}`, { method: 'POST', body: { action: 'test' } });
          results.push(`${a ? accountIdentityLabel(a) : id}：${out.probe?.outcome === 'ok' ? '可用' : (out.probe?.message || '失败')}`);
        }
        setNotice({ kind: 'ok', text: results.join('\n') });
      } catch (e) {
        setNotice({ kind: 'error', text: `测试失败：${errText(e)}` });
      } finally {
        setBusy(key, false);
      }
      return;
    }

    // 社区打卡：后台无头批量执行，立即返回并展示实时进度卡片
    setBusy(key, true, { __progressText: '' });
    setNotice(null);
    try {
      const eligibleIds = ids.filter((id) => {
        const a = state?.accounts?.find((x) => x.id === id);
        return canRunCommunity(a, overviewMap?.[id]?.calendar);
      });
      if (eligibleIds.length === 0) {
        setNotice({ kind: 'info', text: '已跳过，请重新登录' });
        return;
      }
      const out = await api('/checkin/batch', {
        method: 'POST',
        body: { accountIds: eligibleIds, activityCode: '2026-winter', includeDaily: false },
      });
      if (out.taskId) {
        setAccountsBatch(out.task || null);
        watchAccountsBatch(out.taskId);
        setNotice({ kind: 'info', text: `已在后台启动 ${ids.length} 个账号的社区打卡（不切换桌面客户端，进度见下方列表）` });
      } else {
        setNotice({ kind: 'warn', text: out.message || '没有需要打卡的账号' });
      }
    } catch (e) {
      setNotice({ kind: 'error', text: `启动打卡失败：${errText(e)}` });
    } finally {
      setBusy(key, false, { __progressText: '' });
    }
  }, [busyMap, state, reload, refreshOverview, setBusy, setAccountsBatch, watchAccountsBatch]);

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
      setNotice({ kind: out.failed > 0 ? 'warn' : 'ok', text: `保活完成：成功 ${out.ok}/${out.total}${out.failed > 0 ? `，失败 ${out.failed}` : ''}` });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `保活失败：${errText(e)}` });
    } finally {
      setBusy('__keepalive', false);
    }
  }, [reload, setBusy]);

  return (
    <SettingsPage title="商汤小浣熊" description="直连小浣熊官方接口；账号、签到与打卡均按手机号/备注逐账号管理" readOnly={readOnly} className="rc-wrap">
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
                onBatchRun={onBatchRun}
                onTogglePool={onTogglePool}
                onPool={onPool}
                onKeepAlive={onKeepAlive}
                notice={notice}
                setNotice={setNotice}
                setBusyMap={setBusyMap}
                overviewMap={overviewMap}
                onRefreshOverview={refreshOverview}
                overviewLoading={overviewLoading}
                accountsBatchTask={accountsBatchTask}
                setAccountsBatch={setAccountsBatch}
              />
            ),
          },
          {
            id: 'checkin',
            label: '签到打卡',
            content: <CheckinTab state={state} reload={reload} settings={settings} setNotice={setNotice} />,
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
