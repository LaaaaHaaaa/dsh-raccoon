# 商汤小浣熊 · 细节说明

面向使用者与二次开发者的补充文档。安装见 [INSTALL.md](../INSTALL.md)，功能总览见 [README.md](../README.md)。

## 直连架构

```
DSH 会话
  └─ provider `raccoon`（本插件 RaccoonAdapter）
       ├─ 账号池：选号 / 刷新令牌 / 设备心跳
       ├─ 目录：GET /api/web/llm/v2/model_catalog
       └─ 对话：POST /api/web/llm/v2/chat/completions（SSE）
            └─ https://xiaohuanxiong.com 官方接口
```

没有任何中间网关。登录、凭据、选号、额度都在插件 Host 进程内完成。

## 登录链路

1. `POST /plugins/dsh-raccoon/login/start`
   - Host 在 `127.0.0.1:<callbackPort>` 起一次性 HTTP 服务（端口占用自动换随机）；
   - 生成 `state`（32 位 hex）与授权地址：
     `https://xiaohuanxiong.com/authorize?login_source=desktop&appname=商汤小浣熊&desktop_callback=loopback&redirect=http://127.0.0.1:<port>/auth/callback&state=<state>`
2. 用户在浏览器完成官方登录，官方 302 回 `redirect?code=...&state=...`；
3. Host 校验 `state`（不匹配直接 400，且不换令牌），随后
   `POST /api/web/auth/v1/login_with_authorization_code { authorization_code }` 换双令牌；
4. `GET /api/web/auth/v1/user_info` 取 `id` / `name` / `office_identity` / `trusted_device.device_id`；
5. `POST /api/web/auth/v1/devices_current_bind` 绑定可信设备（IAM 令牌跳过），
   `POST /api/web/desktop/v1/login/points/grant` 领桌面端登录积分，`GET /api/web/points/v1/balance` 查余额；
6. 写账号池。面板用 `GET /login/poll?sessionId=` 轮询进度。

失败容错：绑设备 / 领积分 / 查余额失败都不阻断登录；换令牌失败或用户信息缺 id 才算失败。

## 请求头形状

两套 profile，都是从官方客户端采集的形状：

| 场景 | 关键头 |
| --- | --- |
| 控制面（登录 / 刷新 / 用户信息 / 设备 / 目录 / 余额） | `user-agent: node`、`accept: */*`、`accept-language: *`、`sec-fetch-mode: cors`、`accept-encoding: br, gzip, deflate`；JSON 请求加 `content-type`；企业号加 `x-org-code` |
| 推理面（对话） | `user-agent: AsyncOpenAI/Python 2.8.0`、Title-Case `X-Stainless-*`、`X-Stainless-Async: async:asyncio`、`X-RACCOON-Session-ID: acp-v1-<base64(uuid)>`、`X-RACCOON-Turn-ID`、`X-RACCOON-Title: Box-Agent`、小写 `x-client-*`、`x-stainless-read-timeout: 1200.0` |
| 可信设备绑定 / 心跳 | `x-client-platform: desktop-<os>`、`x-client-device-id`、`x-client-version`、`x-request-id` |
| 移动端领分 | `x-client-platform: app-android`、`x-client-version: v1.1.4`、`x-client-device-id`、`x-requested-with: com.xiaohuanxiong.office`、`origin/referer: https://localhost` |

`X-RACCOON-Session-ID` 由 DSH 的 `sessionId` 做 sha256 派生，同一会话稳定，账单里能看到对应的
`biz_id`。

## 账号池规则

排序键（默认 `autoSelect = rule`，仅在池开关打开、且账号勾选了 `inPool` 时生效）：

1. **可用优先**：被判定不可用（限流冷却未结束、近期探测凭据被拒）的账号排最后且**不参与选择**；连通性失败/超时只做短期软降级（排在后面但不一票否决，避免网络抖动把全池禁死）；冷却到期或请求成功后自动恢复可用。
2. **快过期的积分先花**：**3 天内到期**的积分排在前面；**先到期的先排**；到期时间相同时**临期积分多**的优先。临期批次通过 `GET /api/web/points/v2/bills?type=income` 的 `expire_at` / 有效期推算并按余额抵扣得出。面板账号行的积分下方会显示「积分 N 天后到期」（3 天内高亮并标「优先花」），详情弹窗显示最早到期批次的具体时间与 3 天内临期积分总量，池标题旁显示下次自动选中的账号。
3. **积分高者优先**：无临期积分的账号里选积分最多的；积分只在**新鲜读数（10 分钟内，`quota.fetchedAtMs`）**时参与比较，过期读数不参与；**普通选号只读本地缓存，绝不为此发起网络请求**（积分由后台定时任务与手动「查积分」刷新缓存）。
4. **凭据更晚过期的优先**：`expiresAt` 更晚的排前面；仍相同再比较 `priority`。

换号边界：401/403 令牌问题、429 限流、积分耗尽、5xx/传输错误 → 换号；
400/404 请求或模型问题 → 不换号；**流已开始（已产出第一块）→ 绝不换号**。
请求成功会清除该账号的冷却 / 探测失败标记；请求鉴权失败且强制刷新也失败时标记 `lastProbe.outcome = rejected`，连通性失败标记 `failed`，限流写入 `coolUntil`。

`autoSelect` 选 `'rule'`（默认）即严格按上面 4 条取第一名；显式改为 `'round-robin'`、`'least-used'`、`'first'` 时只在可用集内按对应策略取号。池开关与当前选用存在 `~/.dsh/dsh-raccoon-state.json`。

## 令牌保活

三层，逐账号执行（互不影响）：

1. **到期前刷新**：非 IAM 且 `expiresAt - now <= refreshBeforeExpiryMinutes*60` 时刷新（单飞）；
2. **设备心跳**：`POST /api/web/auth/v1/devices_current_heartbeat` 维持可信设备；
3. **验活**：`GET /api/web/auth/v1/user_info`；401 时若有 `refresh_token` 则强制刷新再验一次。

节奏：插件启动 8 秒后先跑一轮（不等第一个周期），之后每 `accounts.keepAliveMinutes` 分钟一轮（0 = 只保留手动）。
每轮结果落到账号记录的 `lastAliveAt / lastAliveOk / lastAliveMessage`，面板显示「上次保活 · 成功/失败 · 失败原因」，
并提供「立即保活」（`POST /plugins/dsh-raccoon/keepalive/run`）。

### 「自动保活」总开关（`accounts.autoKeepAlive`，默认 `true`）

适合两台电脑都装了本插件、但只想让其中一台负责保活的场景：

- **开启（默认）**：保持上面的保活与刷新行为。
- **关闭**：本机进入「只使用、不保活、不刷新凭证」模式——
  1. 启动后 8 秒的首轮与周期保活定时任务直接跳过；
  2. `pool.refresh()`（含 `force:true`）一律拒绝，不会打 `/auth/v1/refresh`，也不会写回桌面端 `auth.json`；
  3. 选号（`acquire`）不做到期前刷新；对话 401、拉模型目录 401、保活验活 401 都不触发强制刷新；
  4. 设备心跳不发送；面板上的「立即保活 / 刷新令牌 / 设备心跳」按钮禁用且接口返回 409。

注意：上游轮换 `refresh_token` 时，关闭保活的电脑不会自动拿到新令牌。本机令牌过期后，
从开启保活的主机「导出」账号 JSON 再在本机「导入」（或本机重新登录一次）即可继续使用。

**能否续期只看「有没有 `refresh_token`」，不看令牌的 `iss`。** 实测官方现在连个人号也签
`iss=xiaohuanxiong.com/iam`（`sub=pu-…`、`registration_type=sms`、`orgs=[]`），所以旧的
「iss 带 /iam = 企业令牌不可刷新」判据是错的；workbuddy2api 导出时正是按那个判据把 refresh_token 丢了。
本插件按 `refreshToken === ''` 判定不可续期，提示「这份凭证没有 refresh_token，无法自动续期，请重新登录」；
用网页授权/扫码重新登录拿到带 refresh_token 的令牌对后，保活即可长期续下去。

实测（2026-12-28，两个 IAM 号）：`keepAliveAll` 2/2 成功，步进 `heartbeat+verify`。

## 冬日打卡（社区活动，不是积分签到）

官方真正的「签到」是社区活动 `2026-winter`，走 `community.xiaohuanxiong.com`：

| 步骤 | 接口 | 实测 |
| --- | --- | --- |
| 打卡日历 | `GET /api/web/community/v1/activities/2026-winter/checkin/calendar` | 200，当天 `status=today`、连续天数、补签 0/2 |
| 同意协议 | `POST /api/web/community/v1/winter/consent {accepted:true}` | 200 |
| 今日案例 | `GET /api/web/office/v3/activity_cases?activity_code=2026-winter&date=…` | 200，返回 prompt 与附件 |
| 登记本地 turn | `POST /api/web/office/v3/activity_cases/local_turns {activity_code,session_id,turn_id}` | 200 |
| 查询 / 结算 | `POST …/local_turns/status`、`…/complete` | 200，但 `checkin.status = ineligible` |

### 逆向结论（2026-12-28，1.3.7 安装包 + 真账号）

- `local_turns` 的请求来自网页侧桥（`enableLocalActivityCompletions`），头里只多带桌面桥的
  `X-Client-Name / X-Client-Platform / X-Client-Version / X-Client-Page`（已对齐），body 只有
  `{activity_code, session_id, turn_id}`；
- 服务端**不看**这几个头，而是按 `session_id + turn_id` 去查**该会话已落库的消息/turn 记录**：
  我们自建的会话 `GET /api/web/office/v3/sessions/{id}/messages` 返回 `messages: []`，于是判定 `ineligible`；
- 服务端没有对外开放「写消息」接口：`POST/PUT /sessions/{id}/messages` 404、`PATCH /sessions/{id}` 只接 `title`
  （400 提示 `UpdateSessionRequest.title required`）、`sessions/upsert` 与 `mobile-relay/upsert` 在远端 404
  （那两个是桌面本地 `localApi.js` 的本地路由）；
- 桌面端的会话消息存在本地 SQLite，由原生侧通道上行，Web/远端没有等价写入口。

因此**纯接口无法补 turn 记录 → 打卡不可伪造**。插件保留：日历展示 + 一键打卡（真实跑一次案例并登记），
结果如实回报 `ineligible`，不伪造成功。

## 任务与签到领取

| 步骤 | 接口 | 实测 |
| --- | --- | --- |
| 领签到资格 | `POST /api/web/points/v2/daily-claim/prepare` | 200，返回 `claim_token` / `points(300)` / `business_date` |
| 领取 | `POST /api/web/points/v2/daily-claim`，body `{claim_token, captcha_param}` | 空 captcha → `100000 request_body_error`；`{}` → `1000201 captcha_invalid`（移动端通道同样） |
| 桌面登录奖励 | `POST /api/web/desktop/v1/login/points/grant` | 幂等，已领时返回成功 |
| 移动端登录奖励 | `POST /api/web/mobile/v1/login/points/grant` | 幂等，已领时返回成功 |

结论：**每日签到必须过阿里云滑块验证码**（captcha_param 由 `initAliyunCaptcha` 回调产出，绑浏览器会话），
纯接口无法自动完成；登录类奖励可以自动完成。任务中心把每项结果如实回报，不把失败伪装成成功。

## 活动与签到接口

| 用途 | 接口 |
| --- | --- |
| 每日签到状态 | `GET /api/web/office/v3/setting_info` → `data.daily_point_claim{status,points,business_date_timestamp}` |
| 新手任务 / 邀请 | `GET /api/web/points/v1/tasks` → `invite`、`new_user_task_states` |
| 积分账单 | `GET /api/web/points/v2/bills` |
| 桌面端登录奖励 | `POST /api/web/desktop/v1/login/points/grant` |
| 移动端登录奖励 | `POST /api/web/mobile/v1/login/points/grant` |
| 扫码创码 / 轮询 | `POST /api/iam/v1/auth/mp/qrcode` / `POST /api/iam/v1/auth/mp/qrcode/login` |

实测（2026-12-28，两个 IAM 号）：`setting_info` 返回 `status: claimable` 且**不会**自动入账，
说明签到必须走带验证码的网页领取；`points/v1/tasks` 的新手任务三态均为 `completed`（登录奖励已领过）。

## 倍率与活动

目录每行带 `billing_multiplier`（标价倍率）、`billing_effective_multiplier`（实付倍率）、
`billing_status` / `billing_status_note`（如 `limited_free` / 「活动限免」「限时折扣」）、`params.max_tokens`。
实测 13 个模型里 6 个带活动文案、11 个带 `vision` 标签。

## 模型目录与思考档位

官方目录形状（`categories[].type === 'chat'`）：

```json
{ "model_name": "glm-5", "description": "GLM-5", "visible": true,
  "params": { "context_window": 200000, "max_output_tokens": 32768,
              "raccoon_thinking": { "managed": true, "supported": true, "can_disable": true,
                                    "display_levels": [{ "value": "level_1" }, { "value": "level_2" }] } } }
```

映射规则：

- 只取 `type: "chat"`；`visible: false` 是否显示由 **高级设置 → 列出内部模型** 决定；
- `raccoon_thinking.managed === true && supported === true` 才暴露档位；`level_1..level_5` →
  `minimal / low / medium / high / xhigh`，`can_disable` 时额外给 `none`；
- DSH 档位 → 官方档位按 `reasoning.effortMap` 逆映射，**只发私有字段 `raccoon_thinking_level`**
  （官方会剥离标准 `reasoning_effort`）；
- 上下文与输出上限取 `params.context_window` / `params.max_output_tokens`，缺失时用配置默认值。

## 流式协议

- `delta.reasoning_content` → DSH `reasoning` 块；`delta.content` → `text` 块；
  `delta.tool_calls[]` → 每个 `index` 一个 `tool-call` 块，参数分片累加成完整 JSON；
- 类型切换时先闭合上一块，保证 `block-start / *-delta / block-end` 成对；
- `choices: []` 且带 `usage` 的尾帧 → `usage` 块（按不相交口径拆 `cached_tokens`）；
- `finish_reason`：`stop → stop`、`length → max-tokens`、`tool_calls → tool-calls`；
- 一个块都没产出 → `EMPTY_RESPONSE`；未收到 `[DONE]` 就断流 → `STREAM_CLOSED`；
- 上游 `200 + application/json` 的业务错误包（如 `200109` 限流）按业务码抛出，不误当流结束。

## 重试与换号

| 失败 | 行为 |
| --- | --- |
| 首帧前传输 / 5xx / 超时 | 按 `retry.maxAttempts` 指数退避，**沿用同一个账号** |
| 首帧前 429 / 402 / 鉴权 | 退避重试，并**换下一个可用账号** |
| 首帧前 401（令牌） | 强制刷新令牌一次再重试（不换号） |
| 流已开始之后 | 不重试，闭合已产出块并给 `error` 终态 |
| 用户取消 | `aborted` 终态 |

## 账号池与凭据

- 记录键：DSH `credentials` 的 `dsh-raccoon/pool`，形状 `{ kind: 'grant', payload: { accounts: [...] } }`；
- 回落到 `~/.dsh/raccoon-accounts.json`（0600，原子写：临时文件 + rename）；
- 每条账号记录含 `accessToken` / `refreshToken` / `expiresAt` / `device.*`（含 `trustedDeviceId`）/
  `lastUsedAt` / `lastError` / `quota`；
- 刷新单飞：同一账号并发刷新只打一次上游；
- IAM 令牌（`iam_` 前缀或 JWT `iss` 以 `/iam` 结尾）不自动刷新，直接提示重新登录。

## 面板路由

前缀 `/plugins/dsh-raccoon`，仅 owner principal：

| 方法 | 路径 | 作用 |
| --- | --- | --- |
| GET | `/state` | 账号 + 模型 + 合计 + 胶囊开关（`?quota=1` 顺带刷余额） |
| POST | `/login/start` | 起回调服务，返回授权地址与会话 id |
| GET | `/login/poll?sessionId=` | 查询登录进度 |
| POST | `/login/code` | 手动提交授权码（或整段回调 URL） |
| POST | `/login/cancel` | 取消当前登录会话 |
| POST | `/account/{id}` | `quota / refresh / heartbeat / disable / enable / remove / mobile-grant / models` |
| POST | `/refresh` | 清目录缓存并重取账号与余额 |
| POST | `/test` | 用流式接口打一次最小请求自检 |

响应不含任何令牌；日志里令牌与 `Bearer` 一律脱敏。

## 已知边界

- 图片：目录 `tags` 含 `vision` 的模型可直接发图（2026-12-28 实测 `sn-deepseek-v4-1-flash-1017` 识别 1x1 PNG 成功）；
  未标记 vision 的模型会按 text-only 处理。
- 每日签到与短信登录受阿里云验证码保护，插件不自动执行。
- 令牌临近过期时的 `refresh_token` 轮换行为上游未公开；插件按「到期前 N 分钟刷新 + 401 强制刷新」处理。
- 直连依赖官方对普通 HTTPS 客户端的接受度；若你的网络出口被风控，可在高级设置里配代理。
