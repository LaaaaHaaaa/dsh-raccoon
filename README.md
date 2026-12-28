# dsh-raccoon

商汤小浣熊（SenseTime Raccoon）的 DeepSeek Harness 模型提供方插件：**把 workbuddy2api 网关反代进 DSH**，
让小浣熊的模型直接出现在 DSH 的模型选择器里，并在设置面板管理账号、积分与模型。

```
DSH（本插件 provider=raccoon）
   │  OpenAI 兼容 /v1/chat/completions（SSE）、/v1/models
   ▼
workbuddy2api 网关  ── 账号池 / 登录 / 积分 / 签到 / 出口代理 / 官方桌面端 TLS 指纹
   ▼
商汤小浣熊官方接口（/api/web/llm/v2/model_catalog、/api/web/points/v1/balance …）
```

## 为什么走网关而不是直连

商汤小浣熊桌面端（Electron 41 + 内置 box-agent-acp）的上游会校验客户端 TLS 指纹与私有请求头，
纯 Node 侧直连需要复刻 `raccoon-electron41-node24` / `raccoon-boxagent-openssl111k` 两套 ClientHello，
属于 workbuddy2api 已经在做的事。所以本插件不复刻协议，只当它的**标准 OpenAI 客户端 + 面板客户端**：

- 账号、令牌刷新、签到、代理池、TLS 指纹、多号轮询：留在网关；
- DSH 侧只负责：模型目录投影、消息/工具/图片翻译、流式回投影、思考档位映射、账号与积分可视化。

## 功能

**模型接入**

- provider `raccoon`，模型 id 沿用网关口径（如 `raccoon:cn:glm-5`），裸名也能解析到默认通道
- 流式对话：文本、思考链（`reasoning_content`）、工具调用分片拼装、`usage` 上报
- 工具：DSH 的 `tools` → OpenAI `function` 声明；`finish_reason: tool_calls` → DSH `tool-calls` 终态
- 思考档位：DSH 档位 → 标准 `reasoning_effort` **且**同时下发网关私有的 `raccoon_thinking_level`
  （`off / level_1 … level_5`，映射表可在高级设置里改）
- 图片输入：三档开关（跟随网关 `supports_images` / 强制开 / 关闭）
  · 官方首期拒绝图片（`unsupported_content`），未打补丁的网关请选「关闭」
  · 关闭时该模型对 DSH 声明 text-only，附件由 harness 自己投影成占位文本，不会撞墙
- 上下文长度、输出上限、可用档位全部来自网关 `/v1/models`，上游没给的一律不臆造

**面板（界面借用 [dsh-qwenwork](https://github.com/LaaaaHaaaa/dsh-qwenwork) 的四标签布局）**

- 连接：网关地址、密钥、通道、出站代理、连通状态、一键测试请求
- 账号与额度：从网关 `/panel/api/providers` 取小浣熊账号，逐号显示积分余额与分项包
  （每日 / 月度 / 奖励 / 充值），带查积分、测活、刷新模型、签到、领移动端奖励、停用启用、删除
- 模型：网关目录 + 启停（写 `modelBlocklist`）、图片/思考/工具标签、全选全不选、搜索与分组
- 高级：生成参数、思考档位下发、图片预算、重试与节流、超时、目录缓存、白/黑名单、面板与调试
- 输入框积分胶囊：合计可用积分，低于阈值转警示色，点开看逐号余额

**健壮性**

- 只在**首帧之前**失败才重试；流已开始就按 `error` 终态上抛，避免重复内容
- 网关错误码归类：401/403→`AUTH`、402→`QUOTA`、429→`RATE_LIMIT`（带 `Retry-After`，
  无该头时按 `details.limit` 换算等待）、`proxy_not_available`→`TRANSPORT`、
  `unsupported_content`→`UNSUPPORTED_CONTENT`、非 JSON（比如 nginx 页面）→`INVALID_RESPONSE`
- 配置热更新即时生效；改了网关地址/通道/过滤会作废目录缓存，避免旧结果冒充新配置
- 面板路由仅 owner 可调；密钥只在 Host 侧，所有响应与日志都脱敏

## 安装

见 [INSTALL.md](./INSTALL.md)。装完在 **插件** 页启用 `dsh-raccoon`，然后
**设置 → 商汤小浣熊 → 连接** 填网关地址与 `api_key`，点「发送测试请求」。

## 结构

| 路径 | 作用 |
| --- | --- |
| `src/index.js` | Host 入口：注册 provider、可配置目录、面板路由、后台刷新 |
| `src/config.js` | Schemastery 配置 schema + 夹取（非法值一律回落默认） |
| `src/gateway.js` | 网关客户端：Bearer、归因 UA、超时、SSE 解析、错误归类、脱敏 |
| `src/catalog.js` | 模型目录投影与缓存（含配置换代时丢弃过期结果） |
| `src/translate.js` | DSH ⇄ OpenAI 双向翻译 + 流式块投影器 |
| `src/adapter.js` | `RaccoonAdapter extends LlmAdapter`：列模型、解析模型、图片、派发与重试 |
| `src/routes.js` | `/plugins/dsh-raccoon/*`：状态、刷新、测试、账号操作、日志、概况 |
| `src/client/index.jsx` | 客户端设置面板与积分胶囊（React + dsh-provider-ui） |
| `client.js` | 由 `tools/build-client.mjs` 生成的客户端 bundle |
| `test/` | 纯离线测试：假网关用 `node:http`，不碰真实账号 |

## 开发

```bash
npm install
node tools/build-client.mjs
npm test
```

## 致谢与许可

- 反代目标与协议口径来自 **workbuddy2api-panel**（<https://github.com/yreidev/workbuddy2api-panel>）。
  本项目**未复制**其任何源码（该仓库为 AGPL-3.0-only + 署名条款），只作为其 HTTP 接口的调用方，
  并参考了其对商汤小浣熊桌面端的协议分析口径；再次感谢作者与贡献者。
- 界面结构借用 **dsh-qwenwork**（<https://github.com/LaaaaHaaaa/dsh-qwenwork>，MIT）的四标签布局；
  UI 组件来自 **dsh-provider-ui**（<https://github.com/AlaIchhe/dsh-provider-ui>，MIT）。
- 详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。本插件自身以 MIT 授权。
