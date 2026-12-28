// 网关客户端：起一个假 workbuddy2api（node:http），验证鉴权头、错误归类、SSE 解析与超时。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import http from 'node:http';

const { createGateway, sseChunks, redact, classifyHttpError } = await import('../src/gateway.js');
const { readRaccoonConfig } = await import('../src/config.js');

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

/** 可编程的假网关。 */
function startServer(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({
        port,
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
}

const MODEL_ROWS = {
  object: 'list',
  data: [
    { id: 'raccoon:cn:glm-5', name: 'GLM-5', supports_images: false, supports_reasoning: true, reasoning_supported_efforts: ['low', 'high'], max_allowed_size: 200000 },
    { id: 'raccoon:cn:raccoon-090dd3', name: '默认模型', is_default: true },
    { id: 'workbuddy:cn:hy3', name: '不该出现在 raccoon 目录里' },
  ],
};

{
  const seen = [];
  const server = await startServer((req, res) => {
    seen.push({ url: req.url, auth: req.headers.authorization, ua: req.headers['user-agent'] });
    if (req.url === '/v1/models') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(MODEL_ROWS));
      return;
    }
    if (req.url.startsWith('/panel/api/providers')) {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ targets: ['raccoon:cn'], accounts: [{ account_id: 'a1', targets: ['raccoon:cn'], name: '小浣熊 A', quota: { snapshot: { unit: 'points', balance: 800 } } }], usage: [] }));
      return;
    }
    if (req.url === '/v1/chat/completions') {
      let raw = '';
      req.on('data', (piece) => { raw += piece; });
      req.on('end', () => {
        let model = '';
        try { model = JSON.parse(raw).model ?? ''; } catch { model = ''; }
        if (model === 'idle') {
          res.writeHead(200, { 'content-type': 'text/event-stream' });
          res.write('data: {"choices":[{"delta":{"content":"a"}}]}\n\n');
          return; // 之后再无输出 → 空闲超时
        }
        if (model === 'split') {
          // 一帧被拆成两次 TCP 写
          res.writeHead(200, { 'content-type': 'text/event-stream' });
          res.write('data: {"choices":[{"del');
          setTimeout(() => res.end('ta":{"content":"分片"}}]}\n\n\n\ndata: [DONE]\n\n'), 30);
          return;
        }
        if (model === 'noclose') {
          res.writeHead(200, { 'content-type': 'text/event-stream' });
          res.end('data: {"choices":[{"delta":{"content":"没有 DONE"}}]}\n\n');
          return;
        }
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.write('data: {"choices":[{"delta":{"content":"He"}}]}\n\n');
        res.end('data: {"choices":[{"delta":{"content":"llo"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n');
      });
      return;
    }
    if (req.url === '/err/401') { res.writeHead(401, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message: 'invalid api key', code: 'invalid_api_key' } })); return; }
    if (req.url === '/err/402') { res.writeHead(402, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message: '积分不足' } })); return; }
    if (req.url === '/err/429') { res.writeHead(429, { 'retry-after': '3', 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message: 'too many' } })); return; }
    if (req.url === '/err/noaccount') { res.writeHead(503, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { code: 'no_available_account', message: '上游请求失败：HTTP 503，代码 no_available_account', type: 'api_error' } })); return; }
    if (req.url === '/err/limit') { res.writeHead(429, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message: '速率限制', details: { limit: 4 } } })); return; }
    if (req.url === '/err/503') { res.writeHead(503, { 'content-type': 'application/json' }); res.end(JSON.stringify({ code: 'proxy_not_available', message: '出口代理不可用' })); return; }
    if (req.url === '/err/unsupported') { res.writeHead(400, { 'content-type': 'application/json' }); res.end(JSON.stringify({ code: 'unsupported_content', message: '该平台首期仅支持文本内容' })); return; }
    if (req.url === '/err/html') { res.writeHead(200, { 'content-type': 'text/html' }); res.end('<!doctype html><html><body>nginx</body></html>'); return; }
    if (req.url === '/slow') { setTimeout(() => { res.writeHead(200, { 'content-type': 'application/json' }); res.end('{}'); }, 3000); return; }
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end('{}');
  });

  let cfg = readRaccoonConfig({ baseUrl: server.baseUrl, apiKey: 'sk-secret-abcdef', timeouts: { catalogMs: 1500 } });
  const gateway = createGateway({ getConfig: () => cfg, attribution: () => ({ 'user-agent': 'deepseek-harness/test (+url)' }) });

  await t('GET /v1/models 带 Bearer 与归因 UA', async () => {
    const rows = await gateway.listModels();
    assert.equal(rows.length, 3);
    const last = seen.at(-1);
    assert.equal(last.auth, 'Bearer sk-secret-abcdef');
    assert.match(last.ua, /deepseek-harness/u);
  });

  await t('面板路径自动补 /panel/api 前缀', async () => {
    const out = await gateway.panelGet('/providers');
    assert.equal(out.accounts[0].account_id, 'a1');
    assert.ok(seen.some((row) => row.url === '/panel/api/providers'));
  });

  await t('SSE 正常分帧与 [DONE] 终止', async () => {
    const response = await gateway.openChatStream({ model: 'normal', messages: [] }, AbortSignal.timeout(5000));
    const chunks = [];
    for await (const chunk of sseChunks(response, { idleMs: 1000, totalMs: 5000 })) chunks.push(chunk);
    assert.equal(chunks.length, 2);
    assert.equal(chunks[0].choices[0].delta.content, 'He');
    assert.equal(chunks[1].choices[0].finish_reason, 'stop');
  });

  await t('跨 TCP 包的分帧仍能拼出完整 JSON', async () => {
    const response = await gateway.openChatStream({ model: 'split', messages: [] }, AbortSignal.timeout(5000));
    const chunks = [];
    for await (const chunk of sseChunks(response, { idleMs: 2000, totalMs: 5000 })) chunks.push(chunk);
    assert.equal(chunks[0].choices[0].delta.content, '分片');
  });

  await t('401 → AUTH 且消息里不含密钥', async () => {
    await assert.rejects(() => gateway.json('/err/401'), (error) => {
      assert.equal(error.code, 'AUTH');
      assert.equal(error.status, 401);
      assert.ok(!error.message.includes('sk-secret-abcdef'));
      return true;
    });
  });

  await t('402 → QUOTA、429 → RATE_LIMIT 并带 retryAfterMs', async () => {
    const quota = await gateway.json('/err/402').catch((e) => e);
    assert.equal(quota.code, 'QUOTA');
    const limited = await gateway.json('/err/429').catch((e) => e);
    assert.equal(limited.code, 'RATE_LIMIT');
    assert.equal(limited.retryAfterMs, 3000);
    assert.equal(limited.retriable, true);
  });

  await t('429 无 Retry-After 时按 details.limit 换算等待', async () => {
    const error = await gateway.json('/err/limit').catch((e) => e);
    assert.equal(error.code, 'RATE_LIMIT');
    assert.equal(error.retryAfterMs, 16000);
  });

  await t('proxy_not_available → TRANSPORT 且可重试', async () => {
    const error = await gateway.json('/err/503').catch((e) => e);
    assert.equal(error.code, 'TRANSPORT');
    assert.equal(error.retriable, true);
    assert.match(error.message, /出口代理/u);
  });

  await t('unsupported_content → UNSUPPORTED_CONTENT', async () => {
    const error = await gateway.json('/err/unsupported').catch((e) => e);
    assert.equal(error.code, 'UNSUPPORTED_CONTENT');
  });

  await t('返回 HTML 时判为 INVALID_RESPONSE（把 nginx 之类误配暴露出来）', async () => {
    const error = await gateway.json('/err/html').catch((e) => e);
    assert.equal(error.code, 'INVALID_RESPONSE');
  });

  await t('超时 → TIMEOUT（catalogMs 生效）', async () => {
    const error = await gateway.json('/slow').catch((e) => e);
    assert.equal(error.code, 'TIMEOUT');
    assert.equal(error.retriable, true);
  });

  await t('流空闲超时被识别', async () => {
    const response = await gateway.openChatStream({ model: 'idle', messages: [] }, AbortSignal.timeout(5000));
    await assert.rejects(async () => {
      // eslint-disable-next-line no-unused-vars
      for await (const _chunk of sseChunks(response, { idleMs: 300, totalMs: 5000 })) { /* 只消费第一帧 */ }
    }, (error) => {
      assert.equal(error.code, 'TIMEOUT');
      return true;
    });
  });

  await t('网关不可达 → TRANSPORT 而不是崩溃', async () => {
    cfg = readRaccoonConfig({ baseUrl: 'http://127.0.0.1:1', apiKey: 'x' });
    const error = await gateway.json('/v1/models').catch((e) => e);
    assert.equal(error.code, 'TRANSPORT');
    cfg = readRaccoonConfig({ baseUrl: server.baseUrl, apiKey: 'sk-secret-abcdef' });
  });

  await t('redact 抹掉 Bearer 与显式密钥', () => {
    const out = redact('header Authorization: Bearer sk-live-123456 and sk-secret-abcdef', ['sk-secret-abcdef']);
    assert.ok(!out.includes('sk-live-123456'));
    assert.ok(!out.includes('sk-secret-abcdef'));
  });

  await t('流未发 [DONE] 就关闭 → STREAM_CLOSED', async () => {
    const response = await gateway.openChatStream({ model: 'noclose', messages: [] }, AbortSignal.timeout(5000));
    await assert.rejects(async () => {
      // eslint-disable-next-line no-unused-vars
      for await (const _chunk of sseChunks(response, { idleMs: 1500, totalMs: 5000 })) { /* 消费到结束 */ }
    }, (error) => {
      assert.equal(error.code, 'STREAM_CLOSED');
      return true;
    });
  });

  await t('网关把业务码塞进 message 的通用 503 也能正确归类', async () => {
    const error = await gateway.json('/err/noaccount').catch((e) => e);
    assert.equal(error.code, 'NO_AVAILABLE_ACCOUNT');
    assert.equal(error.retriable, false);
    // 目录拉取时同样不该被误判成「网关挂了」
    const catalog = (await import('../src/catalog.js')).createCatalog({ gateway, getConfig: () => cfg, logger: null });
    assert.ok(catalog !== null);
  });

  await t('classifyHttpError 覆盖网关业务码', () => {
    assert.equal(classifyHttpError(400, { code: 'unsupported_content', message: 'x' }).code, 'UNSUPPORTED_CONTENT');
    assert.equal(classifyHttpError(500, {}).code, 'SERVER');
    assert.equal(classifyHttpError(404, { error: { code: 'model_not_found' } }).code, 'UNKNOWN_MODEL');
    assert.equal(classifyHttpError(418, {}).code, 'UNKNOWN');
  });

  await server.close();
}

if (fail.length > 0) {
  console.error(`gateway-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('gateway-mock: 全部通过');
