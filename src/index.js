/**
 * dsh-raccoon —— 商汤小浣熊的 DSH 模型提供方 Host 入口。
 *
 * 反代链路：DSH ──(OpenAI 兼容 /v1)──> workbuddy2api 网关 ──(官方桌面端协议)──> 商汤小浣熊。
 * 账号、登录、积分、签到、出口代理与 TLS 指纹全部由网关承担；本插件只做三件事：
 *  1. 把网关模型目录投影成 DSH provider `raccoon` 的可选模型（含思考档位与图片能力）；
 *  2. 把 DSH 的消息 / 工具 / 图片请求翻译成 OpenAI 体并流式回投影；
 *  3. 把网关的平台账号与积分额度搬到 DSH 设置面板（借用 qwenwork 的界面结构）。
 */

import { attributionHeaders } from '@deepseek-ai/dsh-llm';
import { Config, PROVIDER_ID, PROVIDER_LABEL, ROUTE_PREFIX, readRaccoonConfig } from './config.js';
import { createGateway } from './gateway.js';
import { catalogKey, createCatalog } from './catalog.js';
import { RaccoonAdapter } from './adapter.js';
import { createQuotaCache, createRaccoonRoutesHandler, pathnameOf, sendJson } from './routes.js';

export const name = 'llm-raccoon';
export const inject = ['llm'];
export { Config };

export function apply(ctx, config) {
  const getConfig = () => readRaccoonConfig(config);
  const logger = ctx.logger;

  const gateway = createGateway({
    getConfig,
    logger,
    attribution: () => attributionHeaders(),
  });

  const catalog = createCatalog({
    getConfig,
    gateway,
    logger,
  });

  const quotaCache = createQuotaCache({ getConfig, gateway });

  // 网关地址 / 通道 / 过滤条件变了：目录由 catalog 自行失效，账号与积分缓存要在这里作废。
  let lastKey = catalogKey(getConfig());
  const maybeInvalidate = () => {
    const key = catalogKey(getConfig());
    if (key !== lastKey) {
      lastKey = key;
      quotaCache.invalidate();
    }
  };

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
        gateway,
        catalog,
        getConfig: () => {
          maybeInvalidate();
          return getConfig();
        },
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
      logger?.info?.(`dsh-raccoon: 已注册 provider ${PROVIDER_ID} → ${cfg.baseUrl}（通道 ${cfg.targets.join(', ')}）`);
    } catch (error) {
      logger?.error?.(`dsh-raccoon: provider 注册失败：${error?.message ?? error}`);
    }
  } else {
    logger?.info?.('dsh-raccoon: 已停用（设置里打开「启用商汤小浣熊模型提供方」）');
  }

  // —— 目录预热：启动后异步拉一次，成功就通知 GUI 刷新选择器 ——
  if (adapter !== null) {
    let warm = true;
    const warmUp = async () => {
      for (let round = 0; round < 6; round += 1) {
        try {
          const entries = await catalog.list({ force: round === 0 ? undefined : true, signal: AbortSignal.timeout?.(getConfig().timeouts.catalogMs) });
          if (entries.length > 0) {
            publishModelsChanged();
            warm = false;
            return;
          }
        } catch (error) {
          logger?.warn?.(`dsh-raccoon: 目录预热失败：${error?.message ?? error}`);
        }
        await new Promise((resolve) => setTimeout(resolve, 5_000).unref?.());
      }
      warm = false;
    };
    void warmUp();
    ctx.effect(
      () => () => {
        warm = false;
      },
      'dsh-raccoon: catalog warmup',
    );
  }

  // —— 凭据 / webServer 就绪后挂面板路由 ——
  ctx.inject(['webServer'], (webCtx) => {
    const webServer = webCtx.get?.('webServer') ?? webCtx.webServer;
    if (webServer === undefined || typeof webServer.register !== 'function') return;
    const handler = createRaccoonRoutesHandler({
      rootCtx: ctx,
      getConfig,
      gateway,
      catalog,
      quotaCache,
      logger,
    });
    const dispose = webServer.register({
      kind: 'prefix',
      path: ROUTE_PREFIX,
      handler: async (req, res, peer) => {
        maybeInvalidate();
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

  // —— 后台积分刷新（面板与输入框胶囊用）——
  ctx.effect(
    () => {
      const minutes = getConfig().panel.quotaRefreshMinutes;
      if (minutes <= 0 || !getConfig().enabled) return () => {};
      const timer = setInterval(() => {
        void quotaCache.providers({ force: true }).catch(() => undefined);
        void catalog.refresh().then(() => publishModelsChanged()).catch(() => undefined);
      }, Math.max(1, minutes) * 60_000);
      timer.unref?.();
      return () => clearInterval(timer);
    },
    'dsh-raccoon: quota background refresh',
  );

  return undefined;
}
