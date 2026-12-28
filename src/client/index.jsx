/**
 * dsh-raccoon 客户端：设置面板里的「商汤小浣熊」分区 + 输入框积分胶囊。
 *
 * 界面结构沿用 dsh-qwenwork 的四标签布局（连接 / 账号与额度 / 模型 / 高级设置），
 * 组件走 dsh-provider-ui。与 qwenwork 一样，**登录在插件里完成**：
 * 点「开始登录」→ 打开官方授权页 → 浏览器回调到本机回环端口 → 插件换令牌并保存账号。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Button,
  Card,
  ComposerQuotaPill,
  ConfirmButton,
  EmptyState,
  Grid,
  KeyValueRow,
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
  StatusDot,
  Switch,
  Tag,
  Text,
  Textarea,
  TextInput,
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
  accounts: { autoSelect: 'round-robin', autoKeepAlive: true, keepAliveMinutes: 30, refreshBeforeExpiryMinutes: 30, grantDesktopPoints: true },
  generation: { contextWindow: 200000, maxOutputTokens: 32768, defaultEffort: '', temperature: null, sendMaxTokens: true },
  images: { mode: 'auto', maxImages: 4, maxPerImageBytes: 4194304, maxTotalBytes: 12582912, pixelBudget: 8294400 },
  reasoning: { enabled: true, effortMap: {} },
  timeouts: { headerMs: 30000, idleMs: 180000, totalMs: 1200000, catalogMs: 20000 },
  retry: { maxAttempts: 3, baseMs: 800, maxMs: 20000 },
  pacing: { enabled: false, minIntervalMs: 0 },
  proxy: { url: '' },
  panel: { showQuotaPill: true, quotaRefreshMinutes: 10, lowPointsThreshold: 100, showModelLocks: false },
  catalog: { ttlMs: 300000, includeHidden: true, disabledModels: [] },
  debug: { logRequests: false, logStreamErrors: true },
};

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

function errText(error) {
  if (!error) return '';
  return error instanceof Error ? error.message : String(error);
}

function formatPoints(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  if (Math.abs(value) >= 10000) return `${(value / 1000).toFixed(1)}k`;
  return String(Math.round(value));
}

function formatTimeAgo(ms) {
  if (!ms) return '尚未同步';
  const diff = Date.now() - ms;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  return `${Math.floor(diff / 3600000)} 小时前`;
}

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '已过期';
  if (seconds > 86400) return `${Math.floor(seconds / 86400)} 天后`;
  if (seconds > 3600) return `${Math.floor(seconds / 3600)} 小时后`;
  return `${Math.max(1, Math.floor(seconds / 60))} 分钟后`;
}

function accountStatus(account) {
  if (account.disabled) return { tone: 'idle', label: '已停用' };
  if (account.lastError) return { tone: 'error', label: '异常' };
  if (account.expiresInSec <= 0) return { tone: 'warn', label: '需重新登录' };
  if (!account.hasRefreshToken) return { tone: 'warn', label: '无法自动续期' };
  return { tone: 'ok', label: '可用' };
}

/** 网关状态（面板与胶囊共用同一套逻辑）。 */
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
      const payload = force
        ? await api('/refresh', { method: 'POST' })
        : await api(`/state${force ? '?quota=1' : ''}`);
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

/** 微信扫码登录：向宿主要二维码，用 qrcode 渲染成图，轮询直到成功。 */
function QrSection({ onLoggedIn }) {
  const [session, setSession] = useState(null);
  const [image, setImage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);

  const stop = () => { if (timer.current !== null) { clearInterval(timer.current); timer.current = null; } };
  useEffect(() => stop, []);

  const refreshImage = useCallback(async (content) => {
    try {
      const url = await QRCode.toDataURL(content, { margin: 1, width: 220, errorCorrectionLevel: 'M' });
      setImage(url);
    } catch (error) {
      setStatus(`生成二维码失败：${errText(error)}`);
    }
  }, []);

  const start = useCallback(async () => {
    setBusy(true);
    setStatus('');
    try {
      const out = await api('/login/qr/start', { method: 'POST' });
      setSession(out);
      await refreshImage(out.content);
      setStatus('用微信扫一扫，在小程序里确认登录');
      stop();
      timer.current = setInterval(async () => {
        try {
          const poll = await api(`/login/qr/poll?sessionId=${encodeURIComponent(out.sessionId)}`);
          if (poll.status === 'success') {
            stop();
            setStatus('登录成功');
            setSession(null);
            await onLoggedIn?.();
          } else if (poll.status === 'expired' || poll.status === 'error' || poll.status === 'unknown') {
            stop();
            setStatus(`扫码失败：${poll.message || poll.status}`);
            setSession(null);
          } else if (poll.message) {
            setStatus(poll.message);
          }
        } catch (error) {
          stop();
          setStatus(`扫码失败：${errText(error)}`);
        }
      }, out.pollIntervalMs ?? 2000);
      timer.current.unref?.();
    } catch (error) {
      setStatus(`获取二维码失败：${errText(error)}`);
    } finally {
      setBusy(false);
    }
  }, [onLoggedIn, refreshImage]);

  return (
    <SettingsGroup title="微信扫码登录">
      <SettingsRow
        title="扫码登录"
        sub
        description="向官方要一张服务端签发的二维码，用微信扫并在小程序里确认；大概率拿不到 refresh token，过期需重扫。"
        control={(
          <Button size="sm" variant="subtle" loading={busy} onClick={() => { void start(); }}>
            {session ? '换个二维码' : '获取二维码'}
          </Button>
        )}
      />
      {session ? (
        <SettingsRow
          title="二维码"
          layout="block"
          sub
          description={`${Math.max(0, Math.round((session.expiresAt - Date.now()) / 1000))} 秒内有效`}
          control={image === '' ? <Text size="sm" tone="muted">正在生成…</Text> : <img src={image} width={220} height={220} alt="微信扫码" />}
        />
      ) : null}
      {status !== '' ? <Notice kind={status.includes('成功') ? 'ok' : status.includes('失败') ? 'error' : 'info'} title={status} /> : null}
    </SettingsGroup>
  );
}

/** 登录面板：浏览器授权 + 手动贴 code 两条路。 */
function LoginSection({ state, onLoggedIn }) {
  const [session, setSession] = useState(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [manualError, setManualError] = useState('');
  const pollTimer = useRef(null);

  const stopPolling = () => {
    if (pollTimer.current !== null) {
      clearInterval(pollTimer.current);
      pollTimer.current = null;
    }
  };

  useEffect(() => stopPolling, []);

  const startLogin = useCallback(async () => {
    setBusy(true);
    setStatus('');
    setManualError('');
    try {
      const out = await api('/login/start', { method: 'POST' });
      setSession(out);
      setStatus('等待浏览器授权…');
      stopPolling();
      pollTimer.current = setInterval(async () => {
        try {
          const poll = await api(`/login/poll?sessionId=${encodeURIComponent(out.sessionId)}`);
          if (poll.status === 'success') {
            stopPolling();
            setStatus('登录成功');
            setSession(null);
            await onLoggedIn?.();
          } else if (poll.status === 'error' || poll.status === 'expired' || poll.status === 'unknown') {
            stopPolling();
            setStatus(`登录失败：${poll.message || poll.status}`);
            setSession(null);
          }
        } catch (error) {
          stopPolling();
          setStatus(`登录失败：${errText(error)}`);
        }
      }, 2000);
      pollTimer.current.unref?.();
    } catch (error) {
      setStatus(`发起登录失败：${errText(error)}`);
    } finally {
      setBusy(false);
    }
  }, [onLoggedIn]);

  const submitManual = useCallback(async () => {
    setManualError('');
    setBusy(true);
    try {
      await api('/login/code', { method: 'POST', body: { code: manualCode } });
      setStatus('登录成功');
      setManualCode('');
      await onLoggedIn?.();
    } catch (error) {
      setManualError(errText(error));
    } finally {
      setBusy(false);
    }
  }, [manualCode, onLoggedIn]);

  const cancelLogin = useCallback(async () => {
    if (session !== null) {
      await api('/login/cancel', { method: 'POST', body: { sessionId: session.sessionId } }).catch(() => null);
    }
    stopPolling();
    setSession(null);
    setStatus('已取消');
  }, [session]);

  return (
    <SettingsGroup title="登录小浣熊账号">
      <SettingsRow
        title="浏览器授权登录"
        sub
        description="点开始登录后会打开官方授权页；登录完成后浏览器会跳回本机端口，插件自动保存账号。"
        control={(
          <Button size="sm" variant="primary" loading={busy} onClick={() => { void startLogin(); }}>
            {state?.hasAccounts ? '添加另一个账号' : '开始登录'}
          </Button>
        )}
      />

      {session !== null ? (
        <SettingsRow
          title="授权地址"
          sub
          layout="block"
          description={`回调：${session.redirect}（本机端口 ${session.port}，${Math.round((session.expiresAt - Date.now()) / 60000)} 分钟内有效）`}
          control={(
            <Stack gap="0.4rem">
              <Text mono size="sm" wrap="anywhere">{session.authorizeUrl}</Text>
              <Row gap="0.4rem" wrap>
                <Button size="sm" variant="subtle" onClick={() => globalThis.open?.(session.authorizeUrl, '_blank', 'noopener')}>
                  打开授权页
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => { void navigator.clipboard?.writeText(session.authorizeUrl).catch(() => null); }}
                >
                  复制链接
                </Button>
                <Button size="sm" variant="ghost" onClick={() => { void cancelLogin(); }}>取消</Button>
              </Row>
            </Stack>
          )}
        />
      ) : null}

      {status !== '' ? <Notice kind={status.includes('成功') ? 'ok' : status.includes('失败') ? 'error' : 'info'} title={status} /> : null}

      <SettingsRow
        title="手动粘贴授权码"
        sub
        layout="block"
        description="DSH 跑在服务器、浏览器在另一台机器时用这条：授权后从跳转地址里复制 code（或整段 URL）贴进来。"
        control={(
          <Stack gap="0.4rem">
            <Textarea
              rows={2}
              value={manualCode}
              spellCheck={false}
              placeholder="粘贴 code 或完整回调地址"
              onChange={(event) => setManualCode(event.target.value)}
            />
            <Row gap="0.4rem">
              <Button size="sm" variant="subtle" loading={busy} disabled={manualCode.trim() === ''} onClick={() => { void submitManual(); }}>
                提交授权码
              </Button>
            </Row>
            {manualError !== '' ? <Text size="sm" tone="error">{manualError}</Text> : null}
          </Stack>
        )}
      />
    </SettingsGroup>
  );
}

function AccountCard({ account, busy, onAction, state }) {
  const status = accountStatus(account);
  const balance = account.quota?.balance;
  const packages = account.quota?.packages ?? [];
  return (
    <Card as="section">
      <Stack gap="0.55rem">
        <Row between wrap align="center">
          <Row gap="0.5rem" align="center" wrap>
            <Text weight="semibold" truncate>{account.name || account.uid || account.id}</Text>
            <Tag tone={status.tone}>{status.label}</Tag>
            {account.orgCode ? <Tag>企业 {account.orgCode}</Tag> : null}
            {state?.pool?.selectedId === account.id ? <Tag tone="brand">当前选用</Tag> : null}
            {account.iam ? <Tag tone="warn">IAM</Tag> : null}
          </Row>
          <Text size="xs" mono truncate>{account.uid || account.id}</Text>
        </Row>

        <QuotaProgressBar
          label="可用积分"
          valueText={balance === null || balance === undefined ? '未查询' : formatPoints(balance)}
          percent={null}
          tone={typeof balance === 'number' && balance <= 100 ? 'warn' : 'ok'}
          subtitle={`单位 points · 令牌${formatDuration(account.expiresInSec)}到期${account.lastError ? ` · ${account.lastError}` : ''}`}
        />

        {packages.length > 0 ? (
          <Grid gap="0.4rem" minColumn="7rem">
            {packages.map((item) => (
              <KeyValueRow key={item.name} label={item.name} value={formatPoints(item.total)} />
            ))}
          </Grid>
        ) : null}

        <Row gap="0.5rem" wrap align="center">
          <Switch
            checked={account.inPool !== false}
            onChange={(next) => onAction(account, next ? 'in-pool' : 'out-pool')}
            aria-label="参与账号池"
          />
          <Text size="sm" tone="muted">参与账号池</Text>
          {account.source ? <Tag tone="default">{account.source}</Tag> : null}
        </Row>

        {account.lastProbe ? (
          <Text size="xs" tone={account.lastProbe.outcome === 'ok' ? 'muted' : 'warn'}>
            测试：{account.lastProbe.outcome === 'ok' ? `可用（${account.lastProbe.latencyMs ?? 0}ms）` : `${account.lastProbe.outcome} · ${account.lastProbe.message}`}
          </Text>
        ) : null}

        <Text size="xs" tone={account.lastAliveOk ? 'muted' : 'warn'}>
          保活：{account.lastAliveAt ? `${formatTimeAgo(account.lastAliveAt * 1000)}${account.lastAliveOk ? '（成功）' : `（失败：${account.lastAliveMessage || '未知'}）`}` : '尚未保活'}
        </Text>

        <Row gap="0.4rem" wrap>
          <Button size="sm" variant="ghost" loading={busy === 'test'} onClick={() => onAction(account, 'test')}>测试</Button>
          <Button size="sm" variant="ghost" loading={busy === 'select'} onClick={() => onAction(account, 'select')}>设为当前选用</Button>
          <Button size="sm" variant="ghost" loading={busy === 'quota'} onClick={() => onAction(account, 'quota')}>查积分</Button>
          <Button size="sm" variant="ghost" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busy === 'keepalive'} onClick={() => onAction(account, 'keepalive')}>立即保活</Button>
          <Button size="sm" variant="ghost" loading={busy === 'checkin'} onClick={() => onAction(account, 'checkin')}>签到状态</Button>
          <Button size="sm" variant="ghost" loading={busy === 'bills'} onClick={() => onAction(account, 'bills')}>账单</Button>
          <Button size="sm" variant="ghost" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busy === 'refresh'} onClick={() => onAction(account, 'refresh')}>刷新令牌</Button>
          <Button size="sm" variant="ghost" disabled={state?.keepAlive?.autoKeepAlive === false} loading={busy === 'heartbeat'} onClick={() => onAction(account, 'heartbeat')}>设备心跳</Button>
          <Button size="sm" variant="ghost" loading={busy === 'models'} onClick={() => onAction(account, 'models')}>刷新模型</Button>
          <Button size="sm" variant="ghost" loading={busy === 'mobile-grant'} onClick={() => onAction(account, 'mobile-grant')}>领移动端奖励</Button>
          <Button size="sm" variant="ghost" loading={busy === 'toggle'} onClick={() => onAction(account, account.disabled ? 'enable' : 'disable')}>
            {account.disabled ? '启用' : '停用'}
          </Button>
          <ConfirmButton
            size="sm"
            variant="danger"
            label="删除"
            confirmLabel="确认删除"
            loading={busy === 'remove'}
            onConfirm={() => onAction(account, 'remove')}
          />
        </Row>
      </Stack>
    </Card>
  );
}

function AccountsTab({ settings, state, error, loading, reload, busyAction, onAction, notice, onLoggedIn, onPool, onKeepAlive, onBatchCheckin, onAdoptDesktop, onExport, onImport }) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const autoKeepAlive = settings.value.accounts?.autoKeepAlive !== false;
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importResult, setImportResult] = useState('');
  return (
    <Stack gap="0.9rem">
      <SettingsGroup title="账号池">
        <SettingsRow
          title="启用账号池自动选号"
          sub
          description="关掉就永远用「当前选用」那个账号；开着只在勾选了「参与账号池」的账号里按 可用 → 快过期先花 → 积分高 → 凭据新 挑。"
          control={(
            <Switch
              checked={state?.pool?.poolEnabled !== false}
              onChange={(enabled) => onPool({ enabled })}
              aria-label="启用账号池自动选号"
            />
          )}
        />
        <SettingsRow
          title="令牌保活"
          sub
          description={!autoKeepAlive
            ? '已关闭：本机不做任何自动保活，遇到 401/令牌过期也绝不刷新凭证（适合只使用、由另一台电脑保活的场景）。'
            : state?.keepAlive === undefined
              ? '尚未运行'
              : `${state.keepAlive.enabled ? `每 ${state.keepAlive.intervalMinutes} 分钟` : '周期保活已暂停（间隔为 0）'} · 上次 ${formatTimeAgo((state.keepAlive.lastRunAt ?? 0) * 1000)} · 成功 ${state.keepAlive.lastOk} / 失败 ${state.keepAlive.lastFailed}`}
          note={state?.keepAlive?.lastFailed > 0 ? '有账号保活失败，见账号卡片上的原因或日志' : undefined}
          noteTone="warn"
          control={(
            <Row gap="0.5rem" align="center">
              <Switch
                checked={autoKeepAlive}
                aria-label="自动保活"
                onChange={async (next) => {
                  await settings.setField('accounts', { ...(settings.value.accounts ?? DEFAULTS.accounts), autoKeepAlive: next });
                  await reload();
                }}
              />
              <Button size="sm" variant="subtle" disabled={!autoKeepAlive} loading={busyAction === '__keepalive'} onClick={() => onKeepAlive()}>
                立即保活
              </Button>
            </Row>
          )}
        />
        <SettingsRow
          title="池内账号"
          sub
          description={`${accounts.filter((a) => a.inPool !== false && a.usable !== false).length} 个可路由 / 共 ${accounts.length} 个`}
          control={(
            <Row gap="0.4rem" wrap>
              <Button size="sm" variant="subtle" loading={busyAction === '__adopt'} onClick={() => onAdoptDesktop()}>
                从桌面端导入
              </Button>
              <Button size="sm" variant="subtle" loading={busyAction === '__export'} onClick={() => onExport()}>
                导出
              </Button>
              <Button size="sm" variant="subtle" loading={busyAction === '__checkin'} onClick={() => onBatchCheckin()}>
                批量签到
              </Button>
              <Button size="sm" variant="subtle" onClick={() => setImportOpen((open) => !open)}>
                {importOpen ? '收起导入' : '导入账号'}
              </Button>
            </Row>
          )}
        />
        {importOpen ? (
          <SettingsRow
            title="粘贴账号 JSON"
            sub
            layout="block"
            description="支持本插件导出、workbuddy2api 的 platform-accounts（含 IAM 令牌），或单个 { access_token }。"
            control={(
              <Stack gap="0.4rem">
                <Textarea rows={5} value={importText} spellCheck={false} placeholder='[{"credential":{"access_token":"..."}}]' onChange={(e) => setImportText(e.target.value)} />
                <Row gap="0.4rem">
                  <Button size="sm" variant="primary" loading={busyAction === '__import'} disabled={importText.trim() === ''} onClick={() => onImport()}>
                    导入
                  </Button>
                  {importResult !== '' ? <Text size="sm" tone="muted">{importResult}</Text> : null}
                </Row>
              </Stack>
            )}
          />
        ) : null}
      </SettingsGroup>

      <SettingsGroup title="账号池总览">
        <SettingsRow
          title="可用积分合计"
          sub
          description={`${formatPoints(totals.points)} 分 · ${totals.usable}/${totals.accounts} 个账号可路由 · ${formatTimeAgo(state?.lastSyncAt)}${totals.expiringSoon ? ` · ${totals.expiringSoon} 个账号 24 小时内到期` : ''}`}
          control={(
            <Button size="sm" variant="subtle" loading={loading} onClick={() => { void reload({ force: true }); }}>
              重新同步
            </Button>
          )}
        />
      </SettingsGroup>

      {error !== '' ? <Notice kind="error" title={`读取账号失败：${error}`} /> : null}
      {notice ? <Notice kind={notice.kind} title={notice.text} dismissible /> : null}
      {state?.catalogError ? <Notice kind="warn" title={`模型目录读取失败：${state.catalogError}`} /> : null}

      {accounts.length === 0 && !loading ? (
        <EmptyState
          title="还没有登录小浣熊账号"
          description="点上面的「开始登录」，用微信或手机号在官方授权页登录一次，插件会自动保存账号并领桌面端登录积分。"
        />
      ) : null}

      {accounts.length > 0 ? (
        <Grid gap="0.75rem" minColumn="22rem">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} busy={busyAction} onAction={onAction} state={state} />
          ))}
        </Grid>
      ) : null}
    </Stack>
  );
}

function ModelsTab({ settings, state, reload, loading }) {
  const [query, setQuery] = useState('');
  const models = state?.models ?? [];
  const disabled = settings.value.catalog?.disabledModels ?? [];
  const isDisabled = (model) => disabled.includes(model.id);
  const enabledIds = models.filter((model) => !isDisabled(model)).map((model) => model.id);
  const byId = useMemo(() => new Map(models.map((model) => [model.id, model])), [models]);

  const items = useMemo(() => models.map((model) => {
    const tags = [];
    if (model.supportsImages) tags.push({ label: '图片', tone: 'ok' });
    if ((model.efforts ?? []).length > 0) tags.push({ label: '思考', tone: 'brand' });
    if (model.supportsToolCall) tags.push({ label: '工具', tone: 'default' });
    if (model.visible === false) tags.push({ label: '内部', tone: 'warn' });
    if (model.promotionNote) tags.push({ label: model.promotionNote, tone: 'ok' });
    else if (model.billingStatus === 'limited_free') tags.push({ label: '限免', tone: 'ok' });
    if (typeof model.multiplier === 'number') tags.push({ label: `x${model.multiplier}`, tone: 'default' });
    return {
      id: model.id,
      name: model.name || model.id,
      group: '小浣熊',
      description: model.description || undefined,
      tags,
      meta: `${Math.round((model.contextWindow ?? 0) / 1000)}k${(model.efforts ?? []).length ? ` · ${model.efforts.join('/')}` : ''}${typeof model.effectiveMultiplier === 'number' && model.effectiveMultiplier === 0 ? ' · 当前免费' : ''}`,
    };
  }), [models]);

  const toggle = (id, enabled) => {
    const next = new Set(disabled);
    if (enabled) next.delete(id);
    else next.add(id);
    void settings.setField('catalog', { ...(settings.value.catalog ?? DEFAULTS.catalog), disabledModels: [...next] });
  };

  return (
    <Stack gap="0.6rem">
      <SettingsGroup title="目录">
        <SettingsRow
          title="模型来源"
          sub
          description="读官方 model_catalog（categories[type=chat]）；「停用」只影响 DSH 选择器，不改变上游。"
          note={state?.catalogError ? `上次刷新失败：${state.catalogError}` : undefined}
          noteTone="warn"
          control={(
            <Button size="sm" variant="ghost" loading={loading} onClick={() => { void reload({ force: true }); }}>
              刷新目录
            </Button>
          )}
        />
        <SettingsRow
          title="图片输入"
          sub
          description="auto 跟随目录（tags 含 vision 的模型才发图）；关闭后 DSH 会自己把图转成占位文本。"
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
          description="上游 visible:false 的默认 / 内部模型（如 raccoon-xxxx）也显示出来。"
          control={(
            <Switch
              checked={settings.value.catalog?.includeHidden !== false}
              onChange={(includeHidden) => {
                void settings.setField('catalog', { ...(settings.value.catalog ?? DEFAULTS.catalog), includeHidden });
              }}
            />
          )}
        />
      </SettingsGroup>
      <ModelList
        models={items}
        enabledIds={enabledIds}
        onToggle={toggle}
        onBatchToggle={(ids, enabled) => {
          const next = new Set(disabled);
          for (const id of ids) {
            if (enabled) next.delete(id);
            else if (byId.has(id)) next.add(id);
          }
          void settings.setField('catalog', { ...(settings.value.catalog ?? DEFAULTS.catalog), disabledModels: [...next] });
        }}
        search={query}
        onSearchChange={setQuery}
        searchable
        searchPlaceholder="筛选模型…"
        collapsibleGroups
        showEnabledFilter
        loading={loading && models.length === 0}
        refreshing={loading}
        emptyState={<EmptyState title="没有可用模型" description="先登录账号，再点上方刷新目录。" />}
      />
    </Stack>
  );
}

function NumberRow({ title, description, value, onCommit, min, max, step, busy }) {
  const [draft, setDraft] = useState(String(value ?? ''));
  useEffect(() => {
    setDraft(String(value ?? ''));
  }, [value]);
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
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur();
          }}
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
            <Select
              value={accounts.autoSelect ?? 'round-robin'}
              onChange={(event) => { void settings.setField('accounts', { ...accounts, autoSelect: event.target.value }); }}
            >
              <option value="round-robin">轮询</option>
              <option value="first">固定第一个</option>
              <option value="least-used">最久未用</option>
            </Select>
          )}
        />
        <NumberRow
          title="令牌到期前刷新（分钟）"
          description="0 = 只在收到 401 时刷新；「自动保活」关闭时完全不刷新"
          value={accounts.refreshBeforeExpiryMinutes}
          min={0}
          max={10080}
          onCommit={(refreshBeforeExpiryMinutes) => { void settings.setField('accounts', { ...accounts, refreshBeforeExpiryMinutes }); }}
        />
        <NumberRow
          title="保活间隔（分钟）"
          description="刷令牌 + 设备心跳；0 = 关闭周期任务；受「自动保活」总开关控制"
          value={accounts.keepAliveMinutes}
          min={0}
          max={1440}
          onCommit={(keepAliveMinutes) => { void settings.setField('accounts', { ...accounts, keepAliveMinutes }); }}
        />
        <SettingsRow
          title="登录后自动领桌面端积分"
          sub
          description="官方幂等接口，首次登录通常 +3000。"
          control={(
            <Switch
              checked={accounts.grantDesktopPoints !== false}
              onChange={(grantDesktopPoints) => { void settings.setField('accounts', { ...accounts, grantDesktopPoints }); }}
            />
          )}
        />
        <NumberRow
          title="登录回调端口"
          description="本机回环端口；被占用时自动换随机端口"
          value={login.callbackPort}
          min={0}
          max={65535}
          onCommit={(callbackPort) => { void settings.setField('login', { ...login, callbackPort }); }}
        />
      </SettingsGroup>

      <SettingsGroup title="连接">
        <SettingsRow
          title="官方站点"
          sub
          description="默认 https://xiaohuanxiong.com，一般不用改"
          controlWidth="wide"
          busy={settings.isPending('baseUrl')}
          control={<TextInput {...baseUrlInput.inputProps} spellCheck={false} />}
        />
        <SettingsRow
          title="出站代理"
          sub
          description="http:// 或 socks5://，留空直连"
          controlWidth="wide"
          control={<TextInput {...proxyInput.inputProps} placeholder="socks5://127.0.0.1:7890" spellCheck={false} />}
        />
      </SettingsGroup>

      <SettingsGroup title="生成参数">
        <NumberRow
          title="默认上下文（token）"
          description="上游未下发 context_window 时使用"
          value={generation.contextWindow}
          min={1000}
          max={4000000}
          step={1000}
          onCommit={(contextWindow) => { void settings.setField('generation', { ...generation, contextWindow }); }}
        />
        <NumberRow
          title="输出上限（token）"
          description="0 表示不带 max_tokens"
          value={generation.maxOutputTokens}
          min={0}
          max={1000000}
          step={512}
          onCommit={(maxOutputTokens) => { void settings.setField('generation', { ...generation, maxOutputTokens }); }}
        />
        <SettingsRow
          title="默认思考档位"
          sub
          description="调用方没指定时用；留空沿用上游默认"
          control={(
            <Select
              value={generation.defaultEffort ?? ''}
              onChange={(event) => { void settings.setField('generation', { ...generation, defaultEffort: event.target.value }); }}
            >
              <option value="">沿用上游</option>
              <option value="minimal">极轻</option>
              <option value="low">轻</option>
              <option value="medium">中</option>
              <option value="high">高</option>
              <option value="xhigh">超高</option>
            </Select>
          )}
        />
        <SettingsRow
          title="允许下发思考档位"
          sub
          description="按模型 params.raccoon_thinking 决定，档位以 raccoon_thinking_level 下发"
          control={(
            <Switch
              checked={reasoning.enabled !== false}
              onChange={(enabled) => { void settings.setField('reasoning', { ...reasoning, enabled }); }}
            />
          )}
        />
      </SettingsGroup>

      <SettingsGroup title="图片预算">
        <NumberRow
          title="最多图片张数"
          value={images.maxImages}
          min={0}
          max={32}
          onCommit={(maxImages) => { void settings.setField('images', { ...images, maxImages }); }}
        />
        <NumberRow
          title="单张字节上限"
          value={images.maxPerImageBytes}
          min={1024}
          max={67108864}
          step={1024}
          onCommit={(maxPerImageBytes) => { void settings.setField('images', { ...images, maxPerImageBytes }); }}
        />
        <NumberRow
          title="单次请求总字节"
          value={images.maxTotalBytes}
          min={1024}
          max={268435456}
          step={1024}
          onCommit={(maxTotalBytes) => { void settings.setField('images', { ...images, maxTotalBytes }); }}
        />
      </SettingsGroup>

      <SettingsGroup title="重试与节流">
        <NumberRow
          title="额外重试次数"
          value={retry.maxAttempts}
          min={0}
          max={8}
          onCommit={(maxAttempts) => { void settings.setField('retry', { ...retry, maxAttempts }); }}
        />
        <NumberRow
          title="退避基数（毫秒）"
          value={retry.baseMs}
          min={0}
          max={60000}
          step={100}
          onCommit={(baseMs) => { void settings.setField('retry', { ...retry, baseMs }); }}
        />
        <NumberRow
          title="请求最小间隔（毫秒）"
          description="0 = 关闭"
          value={pacing.minIntervalMs}
          min={0}
          max={600000}
          step={500}
          onCommit={(minIntervalMs) => { void settings.setField('pacing', { ...pacing, minIntervalMs, enabled: minIntervalMs > 0 }); }}
        />
      </SettingsGroup>

      <SettingsGroup title="超时与目录">
        <NumberRow
          title="等待响应头（毫秒）"
          value={timeouts.headerMs}
          min={1000}
          max={600000}
          step={500}
          onCommit={(headerMs) => { void settings.setField('timeouts', { ...timeouts, headerMs }); }}
        />
        <NumberRow
          title="流空闲（毫秒）"
          value={timeouts.idleMs}
          min={1000}
          max={1800000}
          step={1000}
          onCommit={(idleMs) => { void settings.setField('timeouts', { ...timeouts, idleMs }); }}
        />
        <NumberRow
          title="单次请求总时长（毫秒）"
          value={timeouts.totalMs}
          min={1000}
          max={7200000}
          step={1000}
          onCommit={(totalMs) => { void settings.setField('timeouts', { ...timeouts, totalMs }); }}
        />
        <NumberRow
          title="目录缓存（毫秒）"
          value={catalog.ttlMs}
          min={0}
          max={86400000}
          step={10000}
          onCommit={(ttlMs) => { void settings.setField('catalog', { ...catalog, ttlMs }); }}
        />
      </SettingsGroup>

      <SettingsGroup title="面板与调试">
        <SettingsRow
          title="输入框积分胶囊"
          sub
          description="只在选中 小浣熊 模型的会话里显示"
          control={(
            <Switch
              checked={panel.showQuotaPill !== false}
              onChange={(showQuotaPill) => { void settings.setField('panel', { ...panel, showQuotaPill }); }}
            />
          )}
        />
        <NumberRow
          title="积分刷新间隔（分钟）"
          value={panel.quotaRefreshMinutes}
          min={0}
          max={1440}
          onCommit={(quotaRefreshMinutes) => { void settings.setField('panel', { ...panel, quotaRefreshMinutes }); }}
        />
        <NumberRow
          title="低积分提醒阈值"
          value={panel.lowPointsThreshold}
          min={0}
          max={1000000}
          step={10}
          onCommit={(lowPointsThreshold) => { void settings.setField('panel', { ...panel, lowPointsThreshold }); }}
        />
        <SettingsRow
          title="打印每次请求日志"
          sub
          control={(
            <Switch
              checked={debug.logRequests === true}
              onChange={(logRequests) => { void settings.setField('debug', { ...debug, logRequests }); }}
            />
          )}
        />
      </SettingsGroup>
    </Stack>
  );
}

function ActivitiesTab({ state, reload }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [taskReport, setTaskReport] = useState([]);
  const [captchaParam, setCaptchaParam] = useState('');
  const [calendar, setCalendar] = useState(null);
  const [checkinResult, setCheckinResult] = useState('');
  const allClaimed = (data?.tasks?.newUserTasks ?? []).every((task) => task.status === 'completed');
  const load = useCallback(async () => {
    setBusy(true);
    try {
      setData(await api('/activities'));
      setError('');
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  }, []);
  const loadCalendar = useCallback(async () => {
    try { setCalendar(await api('/checkin/calendar')); } catch { /* 忽略 */ }
  }, []);

  useEffect(() => { void load(); void loadCalendar(); }, [load, loadCalendar]);

  const doCheckin = useCallback(async () => {
    setBusy(true);
    setCheckinResult('');
    try {
      const out = await api('/checkin/run', { method: 'POST', body: {} });
      setCheckinResult(out.status === 'success' ? `打卡成功${out.message ? ` · ${out.message}` : ''}` : `未计入：${out.status} · ${out.message ?? ''}`);
      setCalendar(out.calendar ?? null);
      await load();
    } catch (e) {
      setCheckinResult(`打卡失败：${errText(e)}`);
    } finally {
      setBusy(false);
    }
  }, [load]);

  const claimWithCaptcha = useCallback(async () => {
    setBusy(true);
    try {
      const out = await api('/tasks/claim-daily', { method: 'POST', body: { captchaParam } });
      const rows = (out.results ?? []).map((row) => {
        const account = (state?.accounts ?? []).find((a) => a.id === row.id);
        return { id: row.id, name: account?.name, text: `${row.status}${row.points ? ` · ${row.points} 分` : ''}${row.message ? ` · ${row.message}` : ''}` };
      });
      setTaskReport(rows);
      await load();
      await reload();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  }, [captchaParam, state, load, reload]);

  const runTasks = useCallback(async () => {
    setBusy(true);
    try {
      const out = await api('/tasks/run', { method: 'POST', body: {} });
      const rows = (out.results ?? []).map((row) => {
        const account = (state?.accounts ?? []).find((a) => a.id === row.id);
        const daily = row.daily?.status === 'claimed' ? '签到已领'
          : row.daily?.status === 'need-captcha' ? '签到需验证码'
            : row.daily?.status ?? '';
        return { id: row.id, name: account?.name, text: `${(row.steps ?? []).join(' · ')}${daily ? ` · ${daily}` : ''}` };
      });
      setTaskReport(rows);
      await load();
      await reload();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  }, [state, load, reload]);

  const TASK_LABEL = { register_pack: '注册礼包', desktop_login: '桌面端登录', mobile_login: '移动端登录' };
  const checkin = data?.checkin;
  const invite = data?.tasks?.invite;

  return (
    <Stack gap="0.9rem">
      <SettingsGroup title="冬日打卡（社区活动）">
        <SettingsRow
          title="今日打卡"
          sub
          description={calendar === null
              ? '还没读取打卡状态'
              : calendar.done
                ? `今天已打卡 · 连续 ${calendar.consecutiveDays} 天`
                : `${calendar.date} 可打卡 · 连续 ${calendar.consecutiveDays} 天 · 补签 ${calendar.makeupUsed}/${calendar.makeupLimit}`}
          control={(
            <Row gap="0.4rem" wrap>
              <Button size="sm" variant="ghost" loading={busy} onClick={() => { void load(); }}>刷新</Button>
              <Button size="sm" variant="primary" loading={busy} onClick={() => { void doCheckin(); }}>
                {calendar?.done ? '再跑一次' : '一键打卡'}
              </Button>
            </Row>
          )}
        />
        {checkinResult !== '' ? (
          <Notice kind={checkinResult.startsWith('打卡成功') ? 'ok' : 'warn'} title={checkinResult} />
        ) : null}
        <SettingsRow
          title="它是怎么打的"
          sub
          description="官方「2026-winter 冬日打卡」要求用桌面端跑一次当天活动案例并登记本地 turn。插件会用活动原始提示词跑一次真实对话、登记 turn，再结算；上游若判定需要桌面端真实会话，会如实报 ineligible。"
          control={<Text size="sm" mono>{calendar?.cycleStart ?? ''}~{calendar?.cycleEnd ?? ''}</Text>}
        />
      </SettingsGroup>

      <SettingsGroup title="积分每日签到">
        <SettingsRow
          title="每日签到"
          sub
          description={checkin === null || checkin === undefined
            ? '未取到签到状态'
            : `${checkin.claimable ? '今天还没领（' + checkin.points + ' 分）' : '今天已领 / 不可领'}${checkin.businessDate ? ' · ' + checkin.businessDate : ''}`}
          note="官方签到要过阿里云验证码，插件不代点；点右边去官网签到。"
          noteTone="muted"
          control={(
            <Button size="sm" variant="ghost" onClick={() => globalThis.open?.('https://xiaohuanxiong.com/points', '_blank', 'noopener')}>
              去官网签到
            </Button>
          )}
        />
        <SettingsRow
          title="一键完成任务"
          sub
          description="幂等跑一遍：桌面端登录奖励、移动端登录奖励、刷新签到资格，并尝试领每日签到（要过阿里云验证码，接口领不了会标出来）。"
          control={(
            <Button size="sm" variant="primary" loading={busy} onClick={() => { void runTasks(); }}>
              一键完成
            </Button>
          )}
        />
        <SettingsRow
          title="用验证码参数领取签到"
          sub
          layout="block"
          description="官方要阿里云滑块验证码。若你在别处拿到了 captcha_param（例如自己过码），贴进来可以对当前账号补领一次。"
          control={(
            <Row gap="0.4rem" wrap>
              <TextInput
                value={captchaParam}
                placeholder="captcha_param"
                spellCheck={false}
                onChange={(event) => setCaptchaParam(event.target.value)}
                style={{ minWidth: '16rem' }}
              />
              <Button size="sm" variant="subtle" loading={busy} disabled={captchaParam.trim() === ''} onClick={() => { void claimWithCaptcha(); }}>
                提交领取
              </Button>
            </Row>
          )}
        />
        {taskReport.length > 0 ? (
          <SettingsRow
            title="任务结果"
            sub
            layout="block"
            control={(
              <Stack gap="0.3rem">
                {taskReport.map((row) => (
                  <KeyValueRow key={row.id} label={row.name || row.id} value={row.text} />
                ))}
              </Stack>
            )}
          />
        ) : null}
        <SettingsRow
          title="新手任务"
          sub
          description={allClaimed ? '全部已完成（注册礼包 / 桌面端登录 / 移动端登录奖励都已领过）' : '有未完成任务，可在官网或客户端里完成'}
          control={<Button size="sm" variant="subtle" loading={busy} onClick={() => { void load(); }}>刷新</Button>}
        />
        {(data?.tasks?.newUserTasks ?? []).length > 0 ? (
          <SettingsRow
            title="任务明细"
            sub
            layout="block"
            control={(
              <Grid gap="0.4rem" minColumn="9rem">
                {(data.tasks.newUserTasks).map((task) => (
                  <KeyValueRow
                    key={task.key}
                    label={TASK_LABEL[task.key] ?? task.key}
                    value={task.status === 'completed' ? '已完成' : task.status}
                  />
                ))}
              </Grid>
            )}
          />
        ) : null}
        {invite ? (
          <SettingsRow
            title="邀请好友"
            sub
            description={`每邀 1 人 +${invite.rewardPerInvite} 分 · 已邀请 ${invite.invitedCount} 人 · 还剩 ${invite.remainingSlots} 个名额`}
            note={invite.code ? `邀请码：${invite.code}` : undefined}
            control={(
              <Button
                size="sm"
                variant="ghost"
                disabled={!invite.code}
                onClick={() => { void navigator.clipboard?.writeText(invite.code).catch(() => null); }}
              >
                复制邀请码
              </Button>
            )}
          />
        ) : null}
      </SettingsGroup>

      <SettingsGroup title="诊断">
        <SettingsRow
          title="账号池"
          sub
          description={state?.pool?.poolEnabled === false ? '已关闭自动选号（固定用当前选用）' : '自动选号已开启'}
          control={(
            <Text size="sm" mono>{state?.accounts?.length ?? 0} 个账号 / {state?.models?.length ?? 0} 个模型</Text>
          )}
        />
        <SettingsRow
          title="本次会用的账号"
          sub
          description={state?.effective?.reason ?? '—'}
          control={<Text size="sm" mono>{state?.effective?.id ?? '无'}</Text>}
        />
        <SettingsRow
          title="最近一次自动换号"
          sub
          description={state?.lastFailover
            ? `${state.lastFailover.reason}（${formatTimeAgo((state.lastFailover.at ?? 0) * 1000)}）`
            : '还没有发生过换号'}
          control={<Text size="sm" mono>{state?.lastFailover ? `${state.lastFailover.fromId} → ${state.lastFailover.toId}` : '—'}</Text>}
        />
        <SettingsRow
          title="桌面端凭据"
          sub
          description={state?.desktop?.detected ? `已探测到 ${state.desktop.path}` : (state?.desktop?.reason ?? '未探测到')}
          control={<Text size="sm" mono>{state?.version ? `v${state.version}` : '—'}</Text>}
        />
        <SettingsRow
          title="最近同步"
          sub
          description={formatTimeAgo(state?.lastSyncAt)}
          control={<Button size="sm" variant="ghost" loading={busy} onClick={() => { void reload({ force: true }); void load(); }}>重新拉取</Button>}
        />
        {error !== '' ? <Notice kind="error" title={`活动信息读取失败：${error}`} /> : null}
      </SettingsGroup>
    </Stack>
  );
}

function RaccoonSettingsPage(props) {
  const form = 'form' in props ? props.form : undefined;
  const readOnly = form ? !form.state.writable : false;
  const source = useMemo(() => ({ ...DEFAULTS, ...(form?.state.value ?? {}) }), [form?.state.value]);
  const settings = useOptimisticSettings({
    source,
    revision: form?.state.revision,
    onCommit: (patch) => (form ? commitDshConfigForm(form, patch) : Promise.resolve(true)),
  });

  const { state, error, loading, reload } = useGatewayState();
  const [busyAction, setBusyAction] = useState('');
  const [notice, setNotice] = useState(null);
  const [tab, setTab] = useState('accounts');

  const onAction = useCallback(async (account, action) => {
    setBusyAction(action === 'enable' || action === 'disable' ? 'toggle' : action);
    setNotice(null);
    try {
      if (action === 'select') {
        await api('/pool', { method: 'POST', body: { selectedId: account.id, enabled: false } });
        setNotice({ kind: 'ok', text: `已把 ${account.name || account.uid} 设为当前选用（账号池已关闭）` });
        await reload();
        setBusyAction('');
        return;
      }
      await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action } });
      const label = {
        quota: '查积分', refresh: '刷新令牌', heartbeat: '设备心跳', models: '刷新模型', test: '测试',
        'mobile-grant': '领移动端奖励', enable: '启用', disable: '停用', remove: '删除',
      }[action] ?? action;
      setNotice({ kind: 'ok', text: `${account.name || account.uid} ${label}完成` });
      await reload({ force: true });
    } catch (e) {
      setNotice({ kind: 'error', text: `操作失败：${errText(e)}` });
    } finally {
      setBusyAction('');
    }
  }, [reload]);

  const onLoggedIn = useCallback(async () => {
    setNotice({ kind: 'ok', text: '账号已保存' });
    await reload({ force: true });
  }, [reload]);

  const onBatchCheckin = useCallback(async () => {
    setBusyAction('__checkin');
    try {
      const ids = (state?.accounts ?? []).map((account) => account.id);
      const out = await api('/accounts/batch', { method: 'POST', body: { ids, action: 'checkin' } });
      const rows = out.results ?? [];
      const claimable = rows.filter((row) => row.claimable === true).length;
      setNotice({ kind: claimable > 0 ? 'warn' : 'ok', text: `签到状态：${rows.length} 个账号，${claimable} 个今天可领（官方需验证码，去官网领取）` });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `批量签到失败：${errText(e)}` });
    } finally {
      setBusyAction('');
    }
  }, [state, reload]);

  const onKeepAlive = useCallback(async () => {
    setBusyAction('__keepalive');
    try {
      const out = await api('/keepalive/run', { method: 'POST' });
      setNotice({ kind: out.failed > 0 ? 'warn' : 'ok', text: `保活完成：成功 ${out.ok}/${out.total}${out.failed > 0 ? `，失败 ${out.failed}` : ''}` });
      await reload();
    } catch (e) {
      setNotice({ kind: 'error', text: `保活失败：${errText(e)}` });
    } finally {
      setBusyAction('');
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

  const onAdoptDesktop = useCallback(async () => {
    setBusyAction('__adopt');
    try {
      const out = await api('/accounts/adopt-desktop', { method: 'POST' });
      setNotice({ kind: 'ok', text: `已从桌面端导入 ${out.account?.name ?? ''}` });
      await reload({ force: true });
    } catch (e) {
      setNotice({ kind: 'error', text: `桌面端导入失败：${errText(e)}` });
    } finally {
      setBusyAction('');
    }
  }, [reload]);

  const onExport = useCallback(async () => {
    setBusyAction('__export');
    try {
      const out = await api('/accounts/export', { method: 'POST', body: {} });
      setNotice({ kind: 'ok', text: `已导出 ${out.count} 个账号到 ${out.path}` });
    } catch (e) {
      setNotice({ kind: 'error', text: `导出失败：${errText(e)}` });
    } finally {
      setBusyAction('');
    }
  }, []);

  const onImport = useCallback(async (text, setResult) => {
    setBusyAction('__import');
    try {
      const out = await api('/accounts/import', { method: 'POST', body: { text } });
      const ok = out.imported?.length ?? 0;
      const bad = out.failed?.length ?? 0;
      setResult(`导入成功 ${ok} 个${bad > 0 ? `，失败 ${bad} 个：${out.failed.map((f) => f.message).join('；')}` : ''}`);
      await reload({ force: true });
    } catch (e) {
      setResult(`导入失败：${errText(e)}`);
    } finally {
      setBusyAction('');
    }
  }, [reload]);

  return (
    <SettingsPage title="商汤小浣熊" description="直连小浣熊官方接口，登录与账号都在插件里" readOnly={readOnly}>
      <SettingsTabs
        value={tab}
        onChange={setTab}
        ariaLabel="商汤小浣熊设置"
        tabs={[
          {
            id: 'accounts',
            label: state?.accounts?.length ? `账号与额度 (${state.accounts.length})` : '账号与额度',
            content: (
              <AccountsTab
                state={state}
                error={error}
                loading={loading}
                reload={reload}
                busyAction={busyAction}
                onAction={onAction}
                settings={settings}
                notice={notice}
                onLoggedIn={onLoggedIn}
                onPool={onPool}
                onKeepAlive={onKeepAlive}
                onBatchCheckin={onBatchCheckin}
                onAdoptDesktop={onAdoptDesktop}
                onExport={onExport}
                onImport={onImport}
              />
            ),
          },
          {
            id: 'login',
            label: '登录',
            content: (
              <Stack gap="0.9rem">
                <LoginSection state={state} onLoggedIn={onLoggedIn} />
                <QrSection onLoggedIn={onLoggedIn} />
              </Stack>
            ),
          },
          {
            id: 'models',
            label: state?.models?.length ? `模型 (${state.models.length})` : '模型',
            content: <ModelsTab settings={settings} state={state} reload={reload} loading={loading} />,
          },
          { id: 'activities', label: '活动与诊断', content: <ActivitiesTab state={state} reload={reload} /> },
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
      tone={accounts.length === 0 ? 'idle' : (average < lowBelow ? 'warn' : 'ok')}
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
          description={`${accountStatus(account).label}${state?.pool?.selectedId === account.id ? ' · 当前选用' : ''}`}
          onClick={() => {
            void (async () => {
              try {
                await api('/pool', { method: 'POST', body: { selectedId: account.id, enabled: false } });
                await onRefresh();
              } catch {
                /* 切换失败保持原状 */
              }
            })();
          }}
        >
          {account.name || account.uid}：{formatPoints(account.quota?.balance)}
        </PopoverItem>
      ))}
    </ComposerQuotaPill>
  );
}

/**
 * 积分胶囊门控：只有当前会话选的模型属于本插件（provider `raccoon`）才渲染。
 * 读宿主 `modelSelection` 投影（next 优先 lastUsed），非小浣熊会话不挂组件、不发请求。
 */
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
