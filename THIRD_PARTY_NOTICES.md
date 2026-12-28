# 第三方声明

## workbuddy2api-panel（仅协议参考，无代码复用、无部署依赖）

- 项目：<https://github.com/yreidev/workbuddy2api-panel>
- 许可：AGPL-3.0-only（含依 AGPL-3.0 第 7 条的署名条款），v1.3.0 及更早为 MIT
- 与本插件的关系：**没有复制、改写或翻译其任何源码，也不依赖它运行**。本插件直连官方接口，
  只是参考了它公开的协议分析口径（`docs/official-client.md` 中商汤小浣熊桌面端 1.3.2 / Android 1.1.4 部分）：
  授权页参数与 loopback 回调、`login_with_authorization_code` / `refresh` / `user_info` 的用法、
  可信设备绑定与心跳、桌面端与移动端登录积分接口、`model_catalog` 与 `points/balance` 的字段、
  `params.raccoon_thinking` 档位语义、控制面与推理面的请求头形状、`200035` / `200109` / `200001`
  等业务码含义。
- 许可说明：仅参考实现思路、协议分析与文档时不触发 AGPL 的传染性；按要求在本文与 README「致谢」中
  注明出处与链接。
- 使用本插件访问官方服务时，请遵守商汤小浣熊的服务条款与 workbuddy2api-panel 的许可声明。

## dsh-connect-raccoon（做法参考，独立实现）

- 项目：<https://github.com/xinstart-1/dsh-connect-raccoon>（MIT）
- 关系：账号池的挑选规则（显式勾选 / 池开关 / 可用→快过期→积分高→凭据新 的排序键、
  400 与流中途不换号的边界）、桌面端 `~/.box-agent/config/auth.json` 导入、
  微信扫码（`/api/iam/v1/auth/mp/qrcode` 创码 + `/login` 轮询）、
  `setting_info.daily_point_claim` 读签到状态、`points/v2/bills` 读账单——
  这些**做法与端点**参考了该项目的公开文档与协议取证，代码为本项目按其 DSH 0.3 宿主 API 独立实现，
  未复制其 TypeScript 源码。许可为 MIT。

## dsh-qwenwork

- 项目：<https://github.com/LaaaaHaaaa/dsh-qwenwork>（MIT）
- 关系：设置面板的界面结构与信息架构沿用其布局（账号与额度 / 模型 / 高级设置），
  以及「插件内登录」「测试打通」「积分胶囊」等交互口径。代码为独立实现，未复制其产物。

## dsh-provider-ui

- 项目：<https://github.com/AlaIchhe/dsh-provider-ui>（MIT）
- 关系：客户端 UI 组件库（`SettingsPage` / `SettingsTabs` / `SettingsRow` / `ModelList` /
  `QuotaProgressBar` / `ComposerQuotaPill` / `Notice` 等），随 `client.js` 打包内联。
- 版本：1.5.0（对齐 DSH `^0.3.0-rc.1` 的宿主主题令牌与插槽契约）。

## DeepSeek Harness

- `@deepseek-ai/dsh-llm`（`LlmAdapter` / `LlmError`）与 `@deepseek-ai/schemastery`（配置 schema）
  作为 peer 依赖由宿主提供，不随本插件分发。
- `undici` 仅在配置了出站代理时用于构造 `ProxyAgent`。

## 构建期依赖（不进入运行时）

- `react` 19.3.1、`react-dom` 19.3.1、`esbuild`（仅用于 `tools/build-client.mjs`；
  `react` / `react-dom` 在 bundle 里保持外链，由宿主提供）、`happy-dom`（仅测试用）。
