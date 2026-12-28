/**
 * dsh-raccoon 客户端：DSH 设置面板里的「商汤小浣熊」分区 + 输入框积分胶囊。
 *
 * 界面结构借用 dsh-qwenwork 的四标签布局（连接 / 账号与额度 / 模型 / 高级设置），
 * 组件全部走 dsh-provider-ui（与 qwenwork 同一套 UI kit），观感与交互保持一致；
 * 数据来自本插件 Host 的 /plugins/dsh-raccoon/* 路由（网关账号、积分、目录）。
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  SecretInput,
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
  baseUrl: 'http://127.0.0.1:7863',
  apiKey: '',
  targets: ['raccoon:cn'],
  modelAllowlist: [],
  modelBlocklist: [],
  generation: { contextWindow: 200000, maxOutputTokens: 32768, defaultEffort: '', temperature: null, sendMaxTokens: true },
  images: { mode: 'auto', maxImages: 4, maxPerImageBytes: 4194304, maxTotalBytes: 12582912, pixelBudget: 8294400 },
  reasoning: { enabled: true, emitEffort: true, emitThinkingLevel: true, effortMap: {} },
  timeouts: { headerMs: 30000, firstByteMs: 120000, idleMs: 180000, totalMs: 1200000, catalogMs: 20000 },
  retry: { maxAttempts: 3, baseMs: 800, maxMs: 20000, retryQuota: false },
  pacing: { enabled: false, minIntervalMs: 0 },
  proxy: { url: '' },
  panel: { showQuotaPill: true, quotaRefreshMinutes: 10, lowPointsThreshold: 100, showModelLocks: true },
  catalog: { ttlMs: 300000, includeUnavailable: false },
  debug: { logRequests: false, logStreamErrors: true },
};

/** 反代挂子路径时（如 /dsh/）也要命中插件路由：按页面 baseURI 解析。 */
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
  if (!response.ok) {
    throw new Error(payload?.message ?? payload?.error ?? `HTTP ${response.status}`);
  }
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

function accountStatus(account) {
  if (account.disabled || account.manualDisabled) return { tone: 'idle', label: '已停用' };
  if (account.paused) return { tone: 'warn', label: '已暂停' };
  if (account.error) return { tone: 'error', label: '异常' };
  if (account.coolUntil) return { tone: 'warn', label: '冷却中' };
  if (!account.validated) return { tone: 'brand', label: '未核验' };
  return { tone: 'ok', label: '可用' };
}

/** 网关状态拉取（面板与胶囊共用同一套逻辑，各自独立请求）。 */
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

function ConnectionTab({ settings, state, error, loading, reload, testing, testResult, onTest }) {
  const baseUrlInput = useCommittedInput({
    value: settings.value.baseUrl ?? DEFAULTS.baseUrl,
    trim: true,
    onCommit: (baseUrl) => { void settings.setField('baseUrl', baseUrl); },
  });
  const keyInput = useCommittedInput({
    value: settings.value.apiKey ?? '',
    trim: true,
    onCommit: (apiKey) => { void settings.setField('apiKey', apiKey); },
  });
  const proxyInput = useCommittedInput({
    value: settings.value.proxy?.url ?? '',
    trim: true,
    onCommit: (url) => { void settings.update({ proxy: { url } }); },
  });
  const targetsInput = useCommittedInput({
    value: (settings.value.targets ?? []).join(', '),
    trim: true,
    onCommit: (text) => {
      void settings.update({ targets: text.split(/[,，\s]+/u).map((item) => item.trim()).filter(Boolean) });
    },
  });

  const healthy = !error && state !== null && !state.panelError;
  const summary = state === null
    ? (loading ? '正在连接网关…' : '尚未取得网关状态')
    : `模型 ${state.models?.length ?? 0} 个 · 小浣熊账号 ${state.accounts?.length ?? 0} 个 · ${formatTimeAgo(state.lastSyncAt)}`;

  return (
    <SettingsGroup title="workbuddy2api 网关">
      <SettingsRow
        title="启用商汤小浣熊"
        description="关闭后不再注册 provider，模型选择器里的小浣熊会消失。"
        busy={settings.isPending('enabled')}
        error={errText(settings.errorOf('enabled'))}
        onRetry={() => { void settings.retry('enabled'); }}
        control={(
          <Switch
            checked={settings.value.enabled !== false}
            onChange={(enabled) => { void settings.setField('enabled', enabled); }}
            aria-label="启用商汤小浣熊"
          />
        )}
      />
      <SettingsRow
        title="网关地址"
        sub
        description="OpenAI 兼容 /v1 与管理面板 /panel/api 同源，如 http://127.0.0.1:7863 或 https://example.com"
        controlWidth="wide"
        busy={settings.isPending('baseUrl')}
        error={errText(settings.errorOf('baseUrl'))}
        onRetry={() => { void settings.retry('baseUrl'); }}
        control={<TextInput {...baseUrlInput.inputProps} placeholder="http://127.0.0.1:7863" spellCheck={false} />}
      />
      <SettingsRow
        title="网关密钥"
        sub
        description="workbuddy2api 的 api_key，同时用于 /v1 与 /panel/api；网关没设密钥就留空。"
        controlWidth="wide"
        busy={settings.isPending('apiKey')}
        error={errText(settings.errorOf('apiKey'))}
        onRetry={() => { void settings.retry('apiKey'); }}
        control={<SecretInput {...keyInput.inputProps} placeholder="留空表示网关未启用密钥" />}
      />
      <SettingsRow
        title="接入通道"
        sub
        description="逗号分隔，默认 raccoon:cn（商汤小浣熊国内版）。"
        controlWidth="wide"
        busy={settings.isPending('targets')}
        control={<TextInput {...targetsInput.inputProps} placeholder="raccoon:cn" spellCheck={false} />}
      />
      <SettingsRow
        title="出站代理"
        sub
        description="访问网关所用的代理（http:// 或 socks5://），留空直连；需要主机装有 undici。"
        controlWidth="wide"
        busy={settings.isPending('proxy')}
        control={<TextInput {...proxyInput.inputProps} placeholder="socks5://127.0.0.1:7890" spellCheck={false} />}
      />
      <SettingsRow
        title="连通状态"
        sub
        description={error !== '' ? `网关状态读取失败：${error}` : summary}
        note={state?.panelError ? `账号接口：${state.panelError}` : undefined}
        noteTone="warn"
        control={(
          <Row gap="0.5rem" wrap align="center">
            <StatusDot tone={healthy ? 'ok' : 'warn'} />
            <Button size="sm" variant="ghost" loading={loading} onClick={() => { void reload({ force: true }); }}>
              刷新
            </Button>
            <Button size="sm" variant="subtle" loading={testing} disabled={settings.value.enabled === false} onClick={onTest}>
              发送测试请求
            </Button>
          </Row>
        )}
      />
      {settings.value.baseUrl && state?.baseUrlError ? (
        <Notice kind="warn" title="网关地址不合法，已回落到默认值。" />
      ) : null}
      {state?.catalogError ? <Notice kind="warn" title={`模型目录读取失败：${state.catalogError}`} /> : null}
      {testResult ? (
        <Notice kind={testResult.ok ? 'ok' : 'error'} title={testResult.ok
          ? `测试通过 · ${testResult.model} · ${testResult.latencyMs}ms`
          : `测试失败：${testResult.message}`}
        >
          {testResult.ok && testResult.reply ? <Text size="sm">{testResult.reply}</Text> : null}
        </Notice>
      ) : null}
    </SettingsGroup>
  );
}

function AccountCard({ account, busy, onAction }) {
  const status = accountStatus(account);
  const balance = account.quota?.balance;
  const used = account.quota?.used;
  const total = account.quota?.total;
  const packages = account.quota?.packages ?? [];
  const percent = typeof balance === 'number' && typeof total === 'number' && total > 0
    ? Math.max(0, Math.min(100, (balance / total) * 100))
    : null;
  return (
    <Card as="section">
      <Stack gap="0.55rem">
        <Row between wrap align="center">
          <Row gap="0.5rem" align="center" wrap>
            <Text weight="semibold" truncate>{account.name || account.id}</Text>
            <Tag tone={status.tone}>{status.label}</Tag>
            {account.priority > 0 ? <Tag tone="brand">优先 {account.priority}</Tag> : null}
            {(account.groups ?? []).map((group) => <Tag key={group}>{group}</Tag>)}
          </Row>
          <Text size="sm" mono truncate>{account.id}</Text>
        </Row>

        <QuotaProgressBar
          label="可用积分"
          valueText={balance === null || balance === undefined ? '未查询' : formatPoints(balance)}
          percent={percent}
          tone={typeof balance === 'number' && balance <= 100 ? 'warn' : 'ok'}
          subtitle={account.quota?.error
            ? `额度查询失败：${account.quota.error}`
            : `单位 ${account.quota?.unit ?? 'points'}${typeof used === 'number' ? ` · 已用 ${formatPoints(used)}` : ''}`}
        />

        {packages.length > 0 ? (
          <Grid gap="0.4rem" minColumn="7rem">
            {packages.map((item) => (
              <KeyValueRow
                key={`${item.name}`}
                label={item.name}
                value={item.unlimited ? '不限' : formatPoints(item.total)}
              />
            ))}
          </Grid>
        ) : null}

        {account.error ? <Notice kind="error" title={account.error} /> : null}
        {(account.blockedModels ?? []).length > 0 ? (
          <Text size="sm" tone="muted">已屏蔽模型：{account.blockedModels.join('、')}</Text>
        ) : null}

        <Row gap="0.4rem" wrap>
          <Button size="sm" variant="ghost" loading={busy === 'quota'} onClick={() => onAction(account, 'quota')}>查积分</Button>
          <Button size="sm" variant="ghost" loading={busy === 'liveness'} onClick={() => onAction(account, 'liveness')}>测活</Button>
          <Button size="sm" variant="ghost" loading={busy === 'models'} onClick={() => onAction(account, 'models')}>刷新模型</Button>
          <Button size="sm" variant="ghost" loading={busy === 'checkin'} onClick={() => onAction(account, 'checkin')}>签到</Button>
          <Button size="sm" variant="ghost" loading={busy === 'mobile-reward'} onClick={() => onAction(account, 'mobile-reward')}>
            领移动端奖励
          </Button>
          <Button
            size="sm"
            variant="ghost"
            loading={busy === 'update'}
            onClick={() => onAction(account, 'update', { disabled: !(account.disabled || account.manualDisabled) })}
          >
            {account.disabled || account.manualDisabled ? '启用' : '停用'}
          </Button>
          <ConfirmButton
            size="sm"
            variant="danger"
            label="删除"
            confirmLabel="确认删除"
            loading={busy === 'delete'}
            onConfirm={() => onAction(account, 'delete')}
          />
        </Row>
      </Stack>
    </Card>
  );
}

function AccountsTab({ state, error, loading, reload, busyAction, onAction, notice }) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const usage = state?.usage ?? [];
  const panelBase = (state?.baseUrl ?? DEFAULTS.baseUrl).replace(/\/+$/u, '');
  return (
    <Stack gap="0.9rem">
      <SettingsGroup title="账号池总览">
        <SettingsRow
          title="可用积分合计"
          sub
          description={`${formatPoints(totals.points)} 分 · ${totals.usable}/${totals.accounts} 个账号可路由${totals.lowestExpiry ? ` · 最早到期 ${String(totals.lowestExpiry).slice(0, 10)}` : ''}`}
          control={(
            <Button size="sm" variant="subtle" loading={loading} onClick={() => { void reload({ force: true }); }}>
              重新同步
            </Button>
          )}
        />
        <SettingsRow
          title="去网关面板"
          sub
          description="登录小浣熊账号、导入凭证、代理池与签到策略都在 workbuddy2api 面板完成；本面板只做展示与快捷操作。"
          control={(
            <Button
              size="sm"
              variant="ghost"
              onClick={() => globalThis.open?.(`${panelBase}/panel/`, '_blank', 'noopener')}
            >
              打开面板
            </Button>
          )}
        />
      </SettingsGroup>

      {error !== '' ? <Notice kind="error" title={`读取网关失败：${error}`} /> : null}
      {notice ? <Notice kind={notice.kind} title={notice.text} dismissible /> : null}

      {accounts.length === 0 && !loading ? (
        <EmptyState
          title="网关里还没有商汤小浣熊账号"
          description="在 workbuddy2api 面板的「平台账号」里登录 / 导入 raccoon:cn 账号，再回来点重新同步。"
        />
      ) : null}

      {accounts.length > 0 ? (
        <Grid gap="0.75rem" minColumn="22rem">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} busy={busyAction} onAction={onAction} />
          ))}
        </Grid>
      ) : null}

      {usage.length > 0 ? (
        <SettingsGroup title="用量（网关侧统计）">
          <Stack gap="0.3rem">
            {usage.slice(0, 12).map((row, index) => (
              <KeyValueRow
                key={`${row.account}-${row.model}-${index}`}
                label={`${row.model || '—'} · ${row.account || '—'}`}
                value={`请求 ${row.requests} · 失败 ${row.failed} · token ${row.promptTokens + row.completionTokens}${row.charge ? ` · ${row.charge}${row.unit ?? ''}` : ''}`}
              />
            ))}
          </Stack>
        </SettingsGroup>
      ) : null}
    </Stack>
  );
}

function ModelsTab({ settings, state, reload, loading }) {
  const [query, setQuery] = useState('');
  const models = state?.models ?? [];
  const blocked = settings.value.modelBlocklist ?? [];
  const allow = settings.value.modelAllowlist ?? [];
  const isBlocked = (model) => blocked.includes(model.id) || blocked.includes(model.bare);
  const enabledIds = models.filter((model) => !isBlocked(model)).map((model) => model.id);

  const items = useMemo(() => models.map((model) => {
    const tags = [];
    if (model.supportsImages) tags.push({ label: '图片', tone: 'ok' });
    if (model.supportsReasoning) tags.push({ label: '思考', tone: 'brand' });
    if (model.supportsToolCall) tags.push({ label: '工具', tone: 'default' });
    if (model.isDefault) tags.push({ label: '默认', tone: 'warn' });
    return {
      id: model.id,
      name: model.name || model.bare,
      group: model.target || 'raccoon',
      description: model.description || undefined,
      tags,
      meta: `${Math.round((model.contextWindow ?? 0) / 1000)}k${(model.efforts ?? []).length ? ` · ${model.efforts.length} 档` : ''}`,
    };
  }), [models]);

  const byId = useMemo(() => new Map(models.map((model) => [model.id, model])), [models]);

  const toggle = (id, enabled) => {
    const model = byId.get(id);
    const keys = [id, model?.bare].filter(Boolean);
    const next = new Set(blocked);
    if (enabled) keys.forEach((key) => next.delete(key));
    else keys.forEach((key) => next.add(key));
    void settings.setField('modelBlocklist', [...next]);
  };

  return (
    <Stack gap="0.6rem">
      <SettingsGroup title="目录">
        <SettingsRow
          title="模型来源"
          sub
          description={`网关 ${state?.baseUrl ?? '—'} 的 /v1/models，只保留 raccoon 通道；「停用」写入 modelBlocklist。`}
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
          description="auto 跟随网关能力；官方首期拒绝图片，未打补丁的网关选「关闭」。"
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
        {allow.length > 0 ? (
          <Notice kind="info" title={`白名单生效中（${allow.length} 项）：只有名单内且未被停用的模型会出现在选择器里。`} />
        ) : null}
      </SettingsGroup>
      <ModelList
        models={items}
        enabledIds={enabledIds}
        onToggle={toggle}
        onBatchToggle={(ids, enabled) => {
          const keys = [];
          for (const id of ids) {
            const model = byId.get(id);
            keys.push(id, model?.bare);
          }
          const clean = keys.filter(Boolean);
          if (enabled) void settings.setField('modelBlocklist', blocked.filter((entry) => !clean.includes(entry)));
          else void settings.setField('modelBlocklist', [...new Set([...blocked, ...clean])]);
        }}
        search={query}
        onSearchChange={setQuery}
        searchable
        searchPlaceholder="筛选模型…"
        collapsibleGroups
        showEnabledFilter
        loading={loading && models.length === 0}
        refreshing={loading}
        emptyState={<EmptyState title="没有可用模型" description="检查网关地址、密钥与通道配置，或点上方刷新目录。" />}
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

function AdvancedTab({ settings, state }) {
  const [allowText, setAllowText] = useState((settings.value.modelAllowlist ?? []).join('\n'));
  const [blockText, setBlockText] = useState((settings.value.modelBlocklist ?? []).join('\n'));
  useEffect(() => {
    setAllowText((settings.value.modelAllowlist ?? []).join('\n'));
  }, [settings.value.modelAllowlist]);
  useEffect(() => {
    setBlockText((settings.value.modelBlocklist ?? []).join('\n'));
  }, [settings.value.modelBlocklist]);

  const commitList = (key, text) => {
    void settings.setField(key, text.split(/[\n,，\s]+/u).map((item) => item.trim()).filter(Boolean));
  };

  const generation = groupOf(settings, 'generation');
  const reasoning = groupOf(settings, 'reasoning');
  const images = groupOf(settings, 'images');
  const retry = groupOf(settings, 'retry');
  const pacing = groupOf(settings, 'pacing');
  const timeouts = groupOf(settings, 'timeouts');
  const catalog = groupOf(settings, 'catalog');
  const panel = groupOf(settings, 'panel');
  const debug = groupOf(settings, 'debug');

  return (
    <Stack gap="0.9rem">
      <SettingsGroup title="生成参数">
        <NumberRow
          title="默认上下文（token）"
          description="上游未给 max_allowed_size 时使用"
          value={generation.contextWindow}
          min={1000}
          max={4000000}
          step={1000}
          busy={settings.isPending('generation')}
          onCommit={(contextWindow) => { void settings.update({ generation: { ...generation, contextWindow } }); }}
        />
        <NumberRow
          title="输出上限（token）"
          description="0 表示不带 max_tokens"
          value={generation.maxOutputTokens}
          min={0}
          max={1000000}
          step={512}
          onCommit={(maxOutputTokens) => { void settings.update({ generation: { ...generation, maxOutputTokens } }); }}
        />
        <SettingsRow
          title="下发 max_tokens"
          sub
          control={(
            <Switch
              checked={generation.sendMaxTokens !== false}
              onChange={(sendMaxTokens) => { void settings.update({ generation: { ...generation, sendMaxTokens } }); }}
            />
          )}
        />
        <SettingsRow
          title="默认思考档位"
          sub
          description="调用方没指定档位时使用；留空沿用上游默认。"
          control={(
            <Select
              value={generation.defaultEffort ?? ''}
              onChange={(event) => { void settings.update({ generation: { ...generation, defaultEffort: event.target.value } }); }}
            >
              <option value="">沿用上游</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
              <option value="xhigh">xhigh</option>
              <option value="max">max</option>
            </Select>
          )}
        />
      </SettingsGroup>

      <SettingsGroup title="思考档位下发">
        <SettingsRow
          title="允许下发思考档位"
          sub
          control={(
            <Switch
              checked={reasoning.enabled !== false}
              onChange={(enabled) => { void settings.update({ reasoning: { ...reasoning, enabled } }); }}
            />
          )}
        />
        <SettingsRow
          title="发标准 reasoning_effort"
          sub
          control={(
            <Switch
              checked={reasoning.emitEffort !== false}
              onChange={(emitEffort) => { void settings.update({ reasoning: { ...reasoning, emitEffort } }); }}
            />
          )}
        />
        <SettingsRow
          title="发 raccoon_thinking_level"
          sub
          description="网关私有字段，可精确对齐官方 off / level_1…level_5。"
          control={(
            <Switch
              checked={reasoning.emitThinkingLevel !== false}
              onChange={(emitThinkingLevel) => { void settings.update({ reasoning: { ...reasoning, emitThinkingLevel } }); }}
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
          onCommit={(maxImages) => { void settings.update({ images: { ...images, maxImages } }); }}
        />
        <NumberRow
          title="单张字节上限"
          value={images.maxPerImageBytes}
          min={1024}
          max={67108864}
          step={1024}
          onCommit={(maxPerImageBytes) => { void settings.update({ images: { ...images, maxPerImageBytes } }); }}
        />
        <NumberRow
          title="单次请求总字节"
          value={images.maxTotalBytes}
          min={1024}
          max={268435456}
          step={1024}
          onCommit={(maxTotalBytes) => { void settings.update({ images: { ...images, maxTotalBytes } }); }}
        />
      </SettingsGroup>

      <SettingsGroup title="重试与节流">
        <NumberRow
          title="额外重试次数"
          value={retry.maxAttempts}
          min={0}
          max={8}
          onCommit={(maxAttempts) => { void settings.update({ retry: { ...retry, maxAttempts } }); }}
        />
        <NumberRow
          title="退避基数（毫秒）"
          value={retry.baseMs}
          min={0}
          max={60000}
          step={100}
          onCommit={(baseMs) => { void settings.update({ retry: { ...retry, baseMs } }); }}
        />
        <NumberRow
          title="请求最小间隔（毫秒）"
          description="0 = 关闭；仅在网关上游按模型限流时开启"
          value={pacing.minIntervalMs}
          min={0}
          max={600000}
          step={500}
          onCommit={(minIntervalMs) => {
            void settings.update({ pacing: { ...pacing, minIntervalMs, enabled: minIntervalMs > 0 } });
          }}
        />
        <SettingsRow
          title="积分耗尽也重试"
          sub
          control={(
            <Switch
              checked={retry.retryQuota === true}
              onChange={(retryQuota) => { void settings.update({ retry: { ...retry, retryQuota } }); }}
            />
          )}
        />
      </SettingsGroup>

      <SettingsGroup title="超时与目录">
        <NumberRow
          title="等待响应头（毫秒）"
          value={timeouts.headerMs}
          min={1000}
          max={600000}
          step={500}
          onCommit={(headerMs) => { void settings.update({ timeouts: { ...timeouts, headerMs } }); }}
        />
        <NumberRow
          title="流空闲（毫秒）"
          value={timeouts.idleMs}
          min={1000}
          max={1800000}
          step={1000}
          onCommit={(idleMs) => { void settings.update({ timeouts: { ...timeouts, idleMs } }); }}
        />
        <NumberRow
          title="单次请求总时长（毫秒）"
          value={timeouts.totalMs}
          min={1000}
          max={7200000}
          step={1000}
          onCommit={(totalMs) => { void settings.update({ timeouts: { ...timeouts, totalMs } }); }}
        />
        <NumberRow
          title="目录缓存（毫秒）"
          value={catalog.ttlMs}
          min={0}
          max={86400000}
          step={10000}
          onCommit={(ttlMs) => { void settings.update({ catalog: { ...catalog, ttlMs } }); }}
        />
        <SettingsRow
          title="列出不可用模型"
          sub
          description="把被网关锁掉 / 无账号服务的模型也显示出来（请求时由网关给权威错误）。"
          control={(
            <Switch
              checked={catalog.includeUnavailable === true}
              onChange={(includeUnavailable) => { void settings.update({ catalog: { ...catalog, includeUnavailable } }); }}
            />
          )}
        />
      </SettingsGroup>

      <SettingsGroup title="模型过滤">
        <SettingsRow
          title="白名单（每行一个）"
          sub
          description="留空表示网关目录里全部 raccoon 模型。"
          controlWidth="wide"
          layout="block"
          control={(
            <Textarea
              rows={3}
              value={allowText}
              spellCheck={false}
              onChange={(event) => setAllowText(event.target.value)}
              onBlur={() => commitList('modelAllowlist', allowText)}
            />
          )}
        />
        <SettingsRow
          title="黑名单（每行一个）"
          sub
          description="优先级高于白名单；模型页的「停用」也写这里。"
          controlWidth="wide"
          layout="block"
          control={(
            <Textarea
              rows={3}
              value={blockText}
              spellCheck={false}
              onChange={(event) => setBlockText(event.target.value)}
              onBlur={() => commitList('modelBlocklist', blockText)}
            />
          )}
        />
      </SettingsGroup>

      <SettingsGroup title="面板与调试">
        <SettingsRow
          title="输入框积分胶囊"
          sub
          busy={settings.isPending('panel')}
          control={(
            <Switch
              checked={panel.showQuotaPill !== false}
              onChange={(showQuotaPill) => { void settings.update({ panel: { ...panel, showQuotaPill } }); }}
            />
          )}
        />
        <NumberRow
          title="积分刷新间隔（分钟）"
          value={panel.quotaRefreshMinutes}
          min={0}
          max={1440}
          onCommit={(quotaRefreshMinutes) => { void settings.update({ panel: { ...panel, quotaRefreshMinutes } }); }}
        />
        <NumberRow
          title="低积分提醒阈值"
          value={panel.lowPointsThreshold}
          min={0}
          max={1000000}
          step={10}
          onCommit={(lowPointsThreshold) => { void settings.update({ panel: { ...panel, lowPointsThreshold } }); }}
        />
        <SettingsRow
          title="打印每次请求日志"
          sub
          description="写到 DSH 主机日志，排查网关问题用。"
          control={(
            <Switch
              checked={debug.logRequests === true}
              onChange={(logRequests) => { void settings.update({ debug: { ...debug, logRequests } }); }}
            />
          )}
        />
      </SettingsGroup>

      {state?.modelLocks ? (
        <Notice kind="info" title="网关侧存在模型级限流锁：部分模型会短暂不出现在目录里，属正常现象。" />
      ) : null}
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
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [busyAction, setBusyAction] = useState('');
  const [notice, setNotice] = useState(null);
  const [tab, setTab] = useState('connection');

  const onTest = useCallback(async () => {
    setTesting(true);
    setTestResult(null);
    try {
      setTestResult({ ok: true, ...(await api('/test', { method: 'POST', body: {} })) });
    } catch (e) {
      setTestResult({ ok: false, message: errText(e) });
    } finally {
      setTesting(false);
    }
  }, []);

  const onAction = useCallback(async (account, action, patch) => {
    setBusyAction(action);
    setNotice(null);
    try {
      await api(`/account/${encodeURIComponent(account.id)}`, { method: 'POST', body: { action, patch } });
      setNotice({
        kind: 'ok',
        text: action === 'delete'
          ? `已删除账号 ${account.name || account.id}`
          : `${action === 'quota' ? '查积分' : action === 'liveness' ? '测活' : action === 'checkin' ? '签到' : action === 'models' ? '模型刷新' : action === 'mobile-reward' ? '领取移动端奖励' : '账号更新'}完成`,
      });
      await reload({ force: true });
    } catch (e) {
      setNotice({ kind: 'error', text: `操作失败：${errText(e)}` });
    } finally {
      setBusyAction('');
    }
  }, [reload]);

  return (
    <SettingsPage title="商汤小浣熊" description="经 workbuddy2api 网关反代的模型提供方" readOnly={readOnly}>
      <SettingsTabs
        value={tab}
        onChange={setTab}
        ariaLabel="商汤小浣熊设置"
        tabs={[
          {
            id: 'connection',
            label: '连接',
            content: (
              <ConnectionTab
                settings={settings}
                state={state}
                error={error}
                loading={loading}
                reload={reload}
                testing={testing}
                testResult={testResult}
                onTest={onTest}
              />
            ),
          },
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
                notice={notice}
              />
            ),
          },
          {
            id: 'models',
            label: state?.models?.length ? `模型 (${state.models.length})` : '模型',
            content: <ModelsTab settings={settings} state={state} reload={reload} loading={loading} />,
          },
          { id: 'advanced', label: '高级设置', content: <AdvancedTab settings={settings} state={state} /> },
        ]}
      />
    </SettingsPage>
  );
}

/** 纯展示层：不调任何 hook，门控决定要不要挂它。 */
function RaccoonQuotaView({ state, loading, model, onRefresh }) {
  const accounts = state?.accounts ?? [];
  const totals = state?.totals ?? { points: 0, accounts: 0, usable: 0 };
  const average = accounts.length > 0 ? totals.points / accounts.length : 0;
  const lowBelow = typeof state?.lowPointsThreshold === 'number' ? state.lowPointsThreshold : 100;
  const currentModel = (state?.models ?? []).find((entry) => entry.id === model || entry.bare === model);
  return (
    <ComposerQuotaPill
      label={state ? `${formatPoints(totals.points)} 分` : '小浣熊'}
      title={currentModel ? `商汤小浣熊 · ${currentModel.name || currentModel.bare}` : '商汤小浣熊积分'}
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
      {accounts.length === 0 ? <Text size="sm">网关里还没有小浣熊账号，去 workbuddy2api 面板导入。</Text> : null}
      {accounts.slice(0, 8).map((account) => (
        <PopoverItem key={account.id} description={accountStatus(account).label}>
          {account.name || account.id}：{formatPoints(account.quota?.balance)}
        </PopoverItem>
      ))}
    </ComposerQuotaPill>
  );
}

/**
 * 输入框积分胶囊的门控。
 *
 * 只有当前会话选的模型属于本插件（provider `raccoon`）才渲染。
 * `conversation.input.right` 是 per-session 的列表位，按 provider 归属，
 * 天然同一时刻只有一个连接器的积分相关；无条件挂会让胶囊出现在
 * DeepSeek / 千问 / WorkBuddy 的会话里，还白跑一轮 /state 轮询。
 *
 * 读数来自宿主的 `modelSelection` 投影——模型选择器写它、下一次请求就用它，
 * 所以胶囊不会和实际生效的模型不一致；`next` 优先于 `lastUsed`：
 * 刚切换还没发消息时，输入框显示的也应该是新选的那个。
 */
const NO_PROJECTION = () => null;

function RaccoonQuotaGate(props) {
  const useProjection = typeof props.useProjection === 'function' ? props.useProjection : NO_PROJECTION;
  const selection = useProjection('modelSelection');
  const current = selection?.next ?? selection?.lastUsed ?? null;
  const { state, loading, reload } = useGatewayState({ auto: current?.provider === 'raccoon' });
  if (current?.provider !== 'raccoon') return null;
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
        summary: () => 'workbuddy2api 反代',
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
