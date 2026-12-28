// 真网关联通性检查（可选）：设 WB2_BASE / WB2_KEY 才跑，否则跳过。
// 例：WB2_BASE=http://127.0.0.1:17863 WB2_KEY=xxx node test/live-gateway.mjs
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';

const { readRaccoonConfig } = await import('../src/config.js');
const { createGateway } = await import('../src/gateway.js');
const { createCatalog } = await import('../src/catalog.js');
const { RaccoonAdapter } = await import('../src/adapter.js');
const { createQuotaCache, createRaccoonRoutesHandler } = await import('../src/routes.js');

const base = process.env.WB2_BASE ?? '';
const key = process.env.WB2_KEY ?? '';
if (base === '') {
  console.log('live-gateway: 跳过（未设置 WB2_BASE）');
  process.exit(0);
}

const cfg = readRaccoonConfig({ baseUrl: base, apiKey: key });
const gateway = createGateway({ getConfig: () => cfg, attribution: () => ({ 'user-agent': 'dsh-raccoon/live-test' }) });
const catalog = createCatalog({ gateway, getConfig: () => cfg, logger: console });
const quotaCache = createQuotaCache({ gateway, getConfig: () => cfg });

console.log(`目标网关：${cfg.baseUrl}`);

const rows = await gateway.listModels().catch((error) => {
  console.log(`  /v1/models 读取失败：${error.code} ${error.message}`);
  if (String(error?.code ?? '') === 'AUTH') {
    console.log('  密钥不对或已失效：请在网关「客户端密钥」里核对后重试');
    process.exit(1);
  }
  return [];
});
const raccoon = rows.filter((row) => String(row.id).startsWith('raccoon'));
console.log(`  /v1/models 共 ${rows.length} 条，其中 raccoon 通道 ${raccoon.length} 条`);

const providers = await gateway.panelGet('/panel/api/providers').catch((error) => {
  console.log(`  /panel/api/providers 读取失败：${error.code} ${error.message}`);
  if (String(error?.code ?? '') === 'AUTH') {
    console.log('  密钥不对或已失效：请在网关「客户端密钥」里核对后重试');
    process.exit(1);
  }
  return null;
});
if (providers !== null) {
  const accounts = (providers.accounts ?? []).filter((a) => (a.targets ?? []).some((t) => String(t).startsWith('raccoon')));
  console.log(`  小浣熊账号 ${accounts.length} 个：${accounts.map((a) => `${a.name ?? a.account_id}(${(a.quota?.snapshot?.balance ?? '?')}分)`).join('、') || '无'}`);
}

const models = await catalog.list({ force: true });
console.log(`  目录投影后对 DSH 暴露 ${models.length} 个模型：${models.map((m) => m.id).join(', ') || '（空）'}`);

if (models.length > 0) {
  const adapter = new RaccoonAdapter({ gateway, catalog, getConfig: () => cfg, logger: console });
  const out = [];
  for await (const chunk of adapter.stream({
    provider: 'raccoon',
    model: models[0].id,
    messages: [{ role: 'user', content: [{ type: 'text', text: '只回复两个字：收到' }] }],
    maxTokens: 64,
  })) out.push(chunk);
  const text = out.filter((c) => c.type === 'text-delta').map((c) => c.text).join('');
  const finish = out.at(-1);
  console.log(`  流式对话：${JSON.stringify(text.slice(0, 40))} 终态=${finish?.reason?.kind}`);
  assert.ok(['stop', 'max-tokens', 'tool-calls'].includes(finish?.reason?.kind), `异常终态：${JSON.stringify(finish)}`);
} else {
  console.log('  没有小浣熊模型可对话（网关里没有 raccoon 账号或密钥未放行该通道），跳过对话用例');
  const adapter = new RaccoonAdapter({ gateway, catalog, getConfig: () => cfg, logger: console });
  await assert.rejects(async () => {
    for await (const _chunk of adapter.stream({
      provider: 'raccoon',
      model: 'raccoon:cn:glm-5',
      messages: [{ role: 'user', content: [{ type: 'text', text: '只回复两个字：收到' }] }],
    })) { /* 只触发 */ }
  }, (error) => {
    console.log(`  预期失败：${error?.failure?.code ?? error?.code} — ${error?.message ?? error}`);
    return true;
  });
}

const handler = createRaccoonRoutesHandler({ getConfig: () => cfg, gateway, catalog, quotaCache, logger: console });
const chunks = [];
const res = {
  writableEnded: false,
  writeHead(status) { this.status = status; },
  end(payload) { chunks.push(String(payload)); this.writableEnded = true; },
};
await handler({ url: '/plugins/dsh-raccoon/state', method: 'GET' }, res, { principal: { kind: 'owner' } });
const state = JSON.parse(chunks.join(''));
assert.ok(!JSON.stringify(state).includes(key), '响应不得含密钥');
console.log(`  面板 /state：模型 ${state.models.length} · 账号 ${state.accounts.length} · 合计 ${state.totals.points} 分 · panelError=${state.panelError || '无'}`);

console.log('live-gateway: 通过');
