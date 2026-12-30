/**
 * dsh-raccoon —— 商汤小浣熊的 DSH 模型提供方 Host 入口（直连，不经网关）。
 *
 * 链路：DSH ──> 本插件（登录 / 账号池 / 目录 / 对话）──> xiaohuanxiong.com 官方接口。
 *
 * 插件负责三件事：
 *  1. 在插件内完成登录（浏览器 loopback 授权 / 手动贴 code），凭据存 DSH credentials；
 *  2. 多账号池：自动选号、令牌刷新、设备心跳保活、积分与额度；
 *  3. 把官方模型目录与流式对话投影成 DSH provider `raccoon`，并挂面板路由。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Config, PROVIDER_ID, PROVIDER_LABEL, ROUTE_PREFIX, readRaccoonConfig } from './config.js';
import { createUpstream } from './http.js';
import { createAccountPool } from './accounts.js';
import { createLoginManager } from './auth.js';
import { createCatalog } from './catalog.js';
import { RaccoonAdapter } from './adapter.js';
import { createRaccoonRoutesHandler, pathnameOf, sendJson } from './routes.js';
import { createAutoCheckin } from './auto-checkin.js';

/** 插件版本（诊断页显示）。 */
const VERSION = (() => {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8'));
    return String(pkg.version ?? '');
  } catch {
    return '';
  }
})();

export const name = 'llm-raccoon';
export const inject = ['llm'];
export { Config };

export function apply(ctx, config) {
  const getConfig = () => readRaccoonConfig(config);
  const logger = ctx.logger;

  const upstream = createUpstream({ getConfig, logger });
  const pool = createAccountPool({
    getDshCredentials: () => ctx.get?.('credentials'),
    upstream,
    getConfig,
    logger,
  });
  const catalog = createCatalog({ upstream, pool, getConfig, logger });
  const login = createLoginManager({ upstream, pool, getConfig, logger });
  const autoCheckin = createAutoCheckin({ getConfig, logger, pool, upstream });

  const directoryEntries = [];
  let directoryHandle = null;
  let adapter = null;

  const publishModelsChanged = () => {
    try {
      directoryHandle?.replace?.(directoryEntries);
      ctx.emit('llm/models-updated', PROVIDER_ID);
    } catch (error) {
      logger?.warn?.(`dsh-raccoon: 目录刷新通知失败：${error?.message ?? error}`);
    }
  };

  const cfg = getConfig();
  if (cfg.enabled) {
    try {
      adapter = new RaccoonAdapter({
        upstream,
        catalog,
        pool,
        getConfig,
        logger,
        getAttachments: () => ctx.get?.('attachments'),
      });
      directoryEntries.push({
        provider: PROVIDER_ID,
        displayName: PROVIDER_LABEL,
        settingsNs: ctx.fiber?.entry?.options?.id ?? name,
        settingsPath: [],
      });
      const releaseAdapter = ctx.llm.registerAdapter([PROVIDER_ID], adapter);
      const releaseDirectory = ctx.llm.registerConfigurableProviders(directoryEntries);
      directoryHandle = releaseDirectory;
      ctx.effect(
        () => () => {
          directoryHandle = null;
          releaseDirectory();
          releaseAdapter();
        },
        'dsh-raccoon: llm adapter & directory',
      );
      logger?.info?.(`dsh-raccoon: 已注册 provider ${PROVIDER_ID} → ${cfg.baseUrl}`);
    } catch (error) {
      logger?.error?.(`dsh-raccoon: provider 注册失败：${error?.message ?? error}`);
    }
  } else {
    logger?.info?.('dsh-raccoon: 已停用（设置里打开「启用商汤小浣熊模型提供方」）');
  }

  // —— 账号池就绪后预热目录 ——
  ctx.inject(['credentials'], () => {
    void (async () => {
      await pool.load({ force: true }).catch(() => undefined);
      const entries = await catalog.list({ force: true }).catch(() => []);
      if (entries.length > 0) publishModelsChanged();
      // 登录过账号就顺手刷一遍余额；「自动保活」开启时才顺手刷新临期令牌。
      if (pool.list().length > 0) {
        const autoKeepAlive = getConfig().accounts.autoKeepAlive !== false;
        for (const account of pool.list()) {
          if (account.disabled) continue;
          if (autoKeepAlive) void pool.refresh(account.id).catch(() => undefined);
          void pool.fetchBalance(account.id).catch(() => undefined);
        }
      }
    })();
  });

  // 没有 credentials 服务的宿主也要能跑：延迟一点自己加载一次。
  setTimeout(() => {
    void (async () => {
      await pool.load().catch(() => undefined);
      if (catalog.error() === null && pool.list().length > 0) {
        const entries = await catalog.list().catch(() => []);
        if (entries.length > 0) publishModelsChanged();
      }
    })().catch((error) => logger?.warn?.(`dsh-raccoon: 预热异常（已忽略）：${error?.message ?? error}`));
  }, 3_000).unref?.();

  ctx.effect(() => {
    const stop = pool.startKeepAlive();
    return () => stop();
  }, 'dsh-raccoon: keep-alive');

  ctx.effect(() => {
    const stop = autoCheckin.start();
    return () => stop();
  }, 'dsh-raccoon: auto community checkin');

  // —— 面板路由 ——
  ctx.inject(['webServer'], (webCtx) => {
    const webServer = webCtx.get?.('webServer') ?? webCtx.webServer;
    if (webServer === undefined || typeof webServer.register !== 'function') return;
    const handler = createRaccoonRoutesHandler({
      getConfig,
      upstream,
      pool,
      catalog,
      login,
      autoCheckin,
      logger,
      version: VERSION,
      settingsNamespace: 'llm-raccoon',
      getSettingsService: () => {
        try { return ctx.get?.('settings') ?? null; } catch { return null; }
      },
      onConfigUpdated: () => {
        try { ctx.emit('llm/models-updated', PROVIDER_ID); } catch {}
      },
    });
    const dispose = webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      handler: async (req, res, peer) => {
        try {
          const handled = await handler(req, res, peer);
          if (handled === true) return;
        } catch (error) {
          logger?.warn?.(`dsh-raccoon: 路由分发异常 ${pathnameOf(req.url)}：${error?.message ?? error}`);
          sendJson(res, 500, { error: 'internal-error' });
          return;
        }
        sendJson(res, 404, { error: 'not-found', path: pathnameOf(req.url) });
      },
    });
    webCtx.effect(() => dispose, 'dsh-raccoon: panel web routes');
  });

  // —— 后台刷新积分 / 目录 ——
  ctx.effect(
    () => {
      const minutes = getConfig().panel.quotaRefreshMinutes;
      if (minutes <= 0 || !getConfig().enabled) return () => {};
      const timer = setInterval(() => {
        void (async () => {
          for (const account of pool.list()) {
            if (account.disabled) continue;
            await pool.fetchBalance(account.id).catch(() => null);
          }
          await catalog.list({ force: true }).then(() => publishModelsChanged()).catch(() => undefined);
        })().catch((error) => logger?.warn?.(`dsh-raccoon: 配额刷新异常（已忽略）：${error?.message ?? error}`));
      }, Math.max(1, minutes) * 60_000);
      timer.unref?.();
      return () => clearInterval(timer);
    },
    'dsh-raccoon: quota background refresh',
  );

  return undefined;
}
