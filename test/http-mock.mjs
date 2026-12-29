// HTTP 层：起假上游（node:http），验证鉴权头、错误归类、SSE 分帧、超时与 200 业务错误。
import './_peer-resolve.mjs';
import assert from 'node:assert/strict';
import http from 'node:http';

const { createUpstream, redact, classifyFailure, sseEvents, UPSTREAM_CODE } = await import('../src/http.js');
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

function startServer(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => resolve({
      baseUrl: `http://127.0.0.1:${server.address().port}`,
      close: () => new Promise((r) => server.close(r)),
    }));
  });
}

const seen = [];
const server = await startServer((req, res) => {
  let raw = '';
  req.on('data', (piece) => { raw += piece; });
  req.on('end', () => {
    seen.push({ url: req.url, headers: req.headers, body: raw });
    const send = (status, payload, headers = {}) => {
      res.writeHead(status, { 'content-type': 'application/json', ...headers });
      res.end(JSON.stringify(payload));
    };
    if (req.url === '/api/web/auth/v1/user_info') {
      return send(200, { code: 0, data: { id: 'u1', name: '小明', office_identity: 'personal' } });
    }
    if (req.url === '/biz-error') return send(200, { code: 200109, message: '请求过于频繁' });
    if (req.url === '/auth-empty') return send(401, { code: 200001, biz_code: 'AUTH_ACCESS_TOKEN_MISSING', message: 'authorization_empty_error', details: 'authorization empty' });
    if (req.url === '/auth-bad') return send(401, { code: 200003, message: 'authorization_verify_error' });
    if (req.url === '/rate') return send(429, { message: 'too many' }, { 'retry-after': '3' });
    if (req.url === '/quota') return send(402, { message: '积分不足' });
    if (req.url === '/boom') return send(503, { message: 'upstream down' });
    if (req.url === '/html') {
      res.writeHead(200, { 'content-type': 'text/html' });
      res.end('<!doctype html><html>waf</html>');
      return;
    }
    if (req.url === '/slow') { setTimeout(() => send(200, { code: 0, data: {} }), 2000); return; }
    if (req.url === '/api/web/llm/v2/chat/completions') {
      const body = (() => { try { return JSON.parse(raw); } catch { return {}; } })();
      if (body.model === 'json-error') return send(200, { code: 200109, message: '限流' });
      if (body.model === 'idle') {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.write('data: {"choices":[{"delta":{"content":"a"}}]}\n\n');
        return;
      }
      if (body.model === 'split') {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.write('data: {"choices":[{"del');
        setTimeout(() => res.end('ta":{"content":"分片"}}]}\n\n\n\ndata: [DONE]\n\n'), 30);
        return;
      }
      if (body.model === 'noclose') {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.end('data: {"choices":[{"delta":{"content":"没 DONE"}}]}\n\n');
        return;
      }
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      res.write('data: {"choices":[{"delta":{"content":"He"}}]}\n\n');
      res.end('data: {"choices":[{"delta":{"content":"llo"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n');
      return;
    }
    send(404, { message: 'not found' });
  });
});

let cfg = readRaccoonConfig({ baseUrl: server.baseUrl, timeouts: { catalogMs: 1200 } });
const upstream = createUpstream({ getConfig: () => cfg });

await t('JSON 请求透传请求头并解析 code:0', async () => {
  const payload = await upstream.json('/api/web/auth/v1/user_info', {
    headers: { authorization: 'Bearer tok', 'user-agent': 'node' },
  });
  assert.equal(payload.data.id, 'u1');
  const last = seen.at(-1);
  assert.equal(last.headers.authorization, 'Bearer tok');
  assert.equal(last.headers['user-agent'], 'node');
});

await t('HTTP 200 的业务错误包按业务码归类', async () => {
  const error = await upstream.json('/biz-error').catch((e) => e);
  assert.equal(error.code, UPSTREAM_CODE.RATE_LIMIT);
  assert.equal(error.retriable, true);
});

await t('401 区分「没登录」与「令牌无效」', async () => {
  const empty = await upstream.json('/auth-empty').catch((e) => e);
  assert.equal(empty.code, UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED);
  assert.match(empty.message, /authorization empty/u);
  const bad = await upstream.json('/auth-bad').catch((e) => e);
  assert.equal(bad.code, UPSTREAM_CODE.ACCOUNT_TOKEN_INVALID);
});

await t('403 200114 模型权限被拒归类 MODEL_FORBIDDEN，不冒充登录失效', async () => {
  const { classifyFailure } = await import('../src/http.js');
  const c = classifyFailure(403, { error: { code: 200114, message: '当前请求无权访问模型服务' } });
  assert.equal(c.code, UPSTREAM_CODE.MODEL_FORBIDDEN);
  assert.notEqual(c.code, UPSTREAM_CODE.ACCOUNT_SIGN_IN_REQUIRED);
  assert.match(c.message, /小浣熊/);
});

await t('400 嵌套 error.code=1000007 积分不足归类 QUOTA 而非 INVALID_REQUEST', async () => {
  const { classifyFailure } = await import('../src/http.js');
  const c = classifyFailure(400, { error: { code: 1000007, message: '积分余额不足，请充值后重试', param: null, type: 'invalid_request_error' } });
  assert.equal(c.code, UPSTREAM_CODE.QUOTA);
  assert.match(c.message, /积分余额不足/);
});

await t('429 带 Retry-After、402 → QUOTA、503 → SERVER', async () => {
  const rate = await upstream.json('/rate').catch((e) => e);
  assert.equal(rate.retryAfterMs, 3000);
  assert.equal((await upstream.json('/quota').catch((e) => e)).code, UPSTREAM_CODE.QUOTA);
  assert.equal((await upstream.json('/boom').catch((e) => e)).code, UPSTREAM_CODE.SERVER);
});

await t('返回 HTML 判为 INVALID_RESPONSE', async () => {
  const error = await upstream.json('/html').catch((e) => e);
  assert.equal(error.code, UPSTREAM_CODE.INVALID_RESPONSE);
});

await t('超时 → TIMEOUT', async () => {
  const error = await upstream.json('/slow').catch((e) => e);
  assert.equal(error.code, UPSTREAM_CODE.TIMEOUT);
});

await t('上游不可达 → TRANSPORT', async () => {
  cfg = readRaccoonConfig({ baseUrl: 'http://127.0.0.1:1' });
  const error = await upstream.json('/x').catch((e) => e);
  assert.equal(error.code, UPSTREAM_CODE.TRANSPORT);
  cfg = readRaccoonConfig({ baseUrl: server.baseUrl, timeouts: { catalogMs: 1200 } });
});

await t('SSE 正常分帧并止于 [DONE]', async () => {
  const response = await upstream.openStream('/api/web/llm/v2/chat/completions', { body: { model: 'normal' } });
  const events = [];
  for await (const event of sseEvents(response, { idleMs: 1000, totalMs: 5000 })) events.push(event);
  assert.equal(events.length, 2);
  assert.equal(events[0].choices[0].delta.content, 'He');
  assert.equal(events[1].choices[0].finish_reason, 'stop');
});

await t('跨 TCP 包分帧仍能拼出完整 JSON', async () => {
  const response = await upstream.openStream('/api/web/llm/v2/chat/completions', { body: { model: 'split' } });
  const events = [];
  for await (const event of sseEvents(response, { idleMs: 2000, totalMs: 5000 })) events.push(event);
  assert.equal(events[0].choices[0].delta.content, '分片');
});

await t('200 + application/json 的业务错误按限流抛出', async () => {
  const error = await upstream.openStream('/api/web/llm/v2/chat/completions', { body: { model: 'json-error' } }).catch((e) => e);
  assert.equal(error.code, UPSTREAM_CODE.RATE_LIMIT);
});

await t('空闲超时与缺 [DONE] 都能识别', async () => {
  const idle = await upstream.openStream('/api/web/llm/v2/chat/completions', { body: { model: 'idle' } });
  await assert.rejects(async () => {
    // eslint-disable-next-line no-unused-vars
    for await (const _event of sseEvents(idle, { idleMs: 250, totalMs: 5000 })) { /* 只等第一帧 */ }
  }, (error) => error.code === UPSTREAM_CODE.TIMEOUT);
  const noclose = await upstream.openStream('/api/web/llm/v2/chat/completions', { body: { model: 'noclose' } });
  await assert.rejects(async () => {
    // eslint-disable-next-line no-unused-vars
    for await (const _event of sseEvents(noclose, { idleMs: 1500, totalMs: 5000 })) { /* 消费到结束 */ }
  }, (error) => error.code === UPSTREAM_CODE.STREAM_CLOSED);
});

await t('redact 抹掉 Bearer 与显式令牌', () => {
  const out = redact('Authorization: Bearer abcdefgh12345678 and tok-refresh-1', ['tok-refresh-1']);
  assert.ok(!out.includes('abcdefgh12345678'));
  assert.ok(!out.includes('tok-refresh-1'));
});

await t('classifyFailure 覆盖常见组合', () => {
  assert.equal(classifyFailure(200, { code: 0 }).code, UPSTREAM_CODE.UNKNOWN);
  assert.equal(classifyFailure(400, { code: 'unsupported_content', message: '仅支持文本' }).code, UPSTREAM_CODE.UNSUPPORTED_CONTENT);
});

await server.close();

if (fail.length > 0) {
  console.error(`http-mock: ${fail.length} 项失败`);
  process.exit(1);
}
console.log('http-mock: 全部通过');
