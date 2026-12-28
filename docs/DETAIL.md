# 商汤小浣熊 · 细节说明

面向使用者与二次开发者的补充文档。安装步骤见 [INSTALL.md](../INSTALL.md)，功能总览见 [README.md](../README.md)。

## 链路

```
DSH 会话
  └─ provider `raccoon`（本插件 RaccoonAdapter）
       └─ POST {baseUrl}/v1/chat/completions  stream=true   ← OpenAI 兼容
       └─ GET  {baseUrl}/v1/models
       └─ GET/POST {baseUrl}/panel/api/*                    ← 面板只读与快捷操作
            └─ workbuddy2api 网关（账号池 / 令牌刷新 / 代理 / 官方桌面端 TLS 指纹）
                 └─ 商汤小浣熊官方接口
```

`baseUrl` 指网关根，不带 `/v1` 或 `/panel`（填了也会被规范化掉）。
鉴权统一用一个 Bearer 密钥，`/v1` 与 `/panel/api` 共用。

## 模型目录口径

网关 `/v1/models` 的一条小浣熊模型形如：

```json
{
  "id": "raccoon:cn:glm-5",
  "name": "GLM-5",
  "description": "[x0.29] 通用对话",
  "supports_reasoning": true,
  "supports_tool_call": true,
  "supports_images": false,
  "reasoning_supported_efforts": ["low", "medium", "high", "xhigh"],
  "reasoning_default_effort": "high",
  "max_allowed_size": 200000
}
```

本插件的处理：

| 网关字段 | DSH 侧效果 |
| --- | --- |
| `id` | 直接作为 DSH 模型 id（保留 `raccoon:cn:` 前缀，通道一目了然） |
| `name` / `description` / `credits` | 选择器标题与副标题 |
| `max_allowed_size` | `resolveModel().context.contextWindow`，缺失时用配置的默认上下文 |
| `supports_images` | `inputModalities` 含 `image`；配合 `images.mode` |
| `reasoning_supported_efforts` | `resolveModel().reasoning.efforts`，选择器里的思考档位 |
| `is_default` | 目录排序置顶 |
| 裸名别名（`glm-5`） | 不重复列出；请求时能解析回默认通道 |

上游没下发的字段一律省略，不编造能力。

## 思考档位映射

DSH 档位 → 小浣熊官方档位（`raccoon_thinking_level`）默认表：

| DSH | level |
| --- | --- |
| `none` | `off` |
| `minimal` | `level_1` |
| `low` | `level_2` |
| `medium` | `level_3` |
| `high` | `level_4` |
| `xhigh` / `max` | `level_5` |

同时仍发标准 `reasoning_effort`，网关会按模型支持的档位集合做规范化（降级或抬底）。
只想用其中一种时，在「高级设置 → 思考档位下发」里关掉另一个。

## 流式协议

- 收到 `delta.reasoning_content` → DSH `reasoning` 块；`delta.content` → `text` 块；
  `delta.tool_calls[]` → 每个 `index` 一个 `tool-call` 块，参数分片累加成完整 JSON。
- 类型切换时先闭合上一块，保证 `block-start / *-delta / block-end` 成对。
- `choices: []` 且带 `usage` 的尾帧 → `usage` 块（按「不相交」口径拆 `cached_tokens`）。
- `finish_reason` 映射：`stop → stop`、`length → max-tokens`、`tool_calls → tool-calls`。
- 一个块都没产出 → `EMPTY_RESPONSE` 失败（可重试），不会留下空气泡。
- 未收到 `[DONE]` 就断流 → `STREAM_CLOSED`。

## 重试纪律

| 失败点 | 行为 |
| --- | --- |
| 首帧之前（连接失败、401/402/429/5xx、超时） | 按 `retry.maxAttempts` 指数退避；429 优先用 `Retry-After`，没有就按配额 `60000/limit + 1000ms` |
| 流已开始之后 | **不重试**（避免重复内容），闭合已产出的块并给 `error` 终态 |
| 用户在 DSH 里取消 | 记 `aborted` 终态 |
| 积分耗尽（402） | 默认不重试，直接把 `QUOTA` 抛给 harness，便于换模型 / 提示充值 |

## 面板路由

前缀 `/plugins/dsh-raccoon`，仅 DSH 面板自身（owner principal）可访问：

| 方法 | 路径 | 作用 |
| --- | --- | --- |
| GET | `/state` | 连通状态 + 模型 + 小浣熊账号与积分 + 用量 + 模型锁 |
| POST | `/refresh` | 作废缓存并重取目录与账号 |
| POST | `/test` | 走 `/v1/chat/completions`（非流式）真发一次请求 |
| GET | `/providers` | 网关平台账号原样视图（只留 raccoon） |
| POST | `/account/{id}` | `quota / models / liveness / checkin / mobile-reward / update / delete` |
| GET | `/logs`、`/request-logs` | 网关运行日志与请求记录 |
| GET | `/keys`、`/overview` | 网关密钥列表与概况 |

任何响应都不会回显 `api_key`；日志里的密钥与 Bearer 一律脱敏。

## 已知边界

- 图片能力取决于网关：官方接口目前拒绝多模态内容，需要网关侧补丁才生效。
- 企业 IAM 令牌不支持自动刷新，过期后要在网关面板重新登录（本插件不代做登录）。
- 面板里的账号操作最终仍由网关执行；若网关未启用「平台账号管理」，接口返回 501，
  面板会把错误原样显示出来。
