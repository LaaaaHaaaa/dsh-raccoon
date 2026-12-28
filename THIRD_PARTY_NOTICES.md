# 第三方声明

## workbuddy2api-panel

- 项目：<https://github.com/yreidev/workbuddy2api-panel>
- 许可：AGPL-3.0-only（含依 AGPL-3.0 第 7 条的署名条款），v1.3.0 及更早为 MIT
- 与本插件的关系：**没有复制、改写或翻译其任何源码**。本插件是它对外 HTTP 接口的调用方
  （OpenAI 兼容 `/v1/chat/completions`、`/v1/models` 与管理面板 `/panel/api/*`），
  并参考了其公开的协议分析口径（商汤小浣熊桌面端 1.3.2 / Electron 41 的模型目录、
  积分余额、思考档位 `off / level_1…level_5`、`unsupported_content` 行为）。
- 之所以走网关：上游对客户端 TLS 指纹与私有请求头有校验，网关已实现这部分；
  本插件不复刻，避免重复维护一份脆弱的逆向实现。
- 按 NOTICE 的署名要求，在此及 README 的「致谢」中注明出处与链接。
  使用本插件访问网关时，请同时遵守 workbuddy2api-panel 的许可与上游服务条款。

## dsh-qwenwork

- 项目：<https://github.com/LaaaaHaaaa/dsh-qwenwork>（MIT）
- 关系：设置面板的界面结构与信息架构沿用其四标签布局
  （连接 / 账号与额度 / 模型 / 高级设置），以及「测试请求」「全选 / 全不选」
  「逐模型输入类型」「积分胶囊」等交互口径。代码为独立实现，未复制其产物。

## dsh-provider-ui

- 项目：<https://github.com/AlaIchhe/dsh-provider-ui>（MIT）
- 关系：客户端 UI 组件库（`SettingsPage` / `SettingsTabs` / `SettingsRow` / `ModelList` /
  `QuotaProgressBar` / `ComposerQuotaPill` / `Notice` 等），随 `client.js` 打包内联。
- 版本：1.5.0（对齐 DSH `^0.3.0-rc.1` 的宿主主题令牌与插槽契约）。

## DeepSeek Harness

- `@deepseek-ai/dsh-llm`（`LlmAdapter` / `LlmError` / `attributionHeaders`）与
  `@deepseek-ai/schemastery`（配置 schema）作为 peer 依赖由宿主提供，不随本插件分发。
- 所有发往网关的请求都带上 DSH 归因 `User-Agent`。

## 构建期依赖（不进入运行时）

- `react` 19.3.1、`react-dom` 19.3.1、`esbuild`（仅用于 `tools/build-client.mjs`；
  `react` / `react-dom` 在 bundle 里保持外链，由宿主提供）。
