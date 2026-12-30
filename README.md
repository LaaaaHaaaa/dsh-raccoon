# dsh-raccoon

商汤小浣熊（SenseTime Raccoon）的 DeepSeek Harness 模型提供方：**登录在插件里完成，账号存在插件里，直连官方接口**，
不依赖任何网关。

```
DSH ──> dsh-raccoon（登录 / 账号池 / 目录 / 对话）──> xiaohuanxiong.com 官方接口
```

## 和网关方案的区别

之前那版要你先部署 workbuddy2api 网关、在网关里登录、插件再反代网关。现在改成和
[dsh-qwenwork](https://github.com/LaaaaHaaaa/dsh-qwenwork) 一样的做法：

| | 网关方案（旧） | 插件内登录（现在） |
|---|---|---|
| 登录 | 在网关面板登录 | **在插件设置里点「开始登录」，浏览器授权后自动保存** |
| 凭据 | 存在网关 | **存在 DSH credentials（或 `~/.dsh/raccoon-accounts.json`）** |
| 调用 | 插件 → 网关 → 官方 | **插件 → 官方** |
| 部署 | 需要先跑网关 | 装插件即可 |

## 功能

**登录（三条路，都不需要填 API Key）**

- **浏览器授权**：插件在本机起一次性回调服务，打开官方授权页（`desktop_callback=loopback`），
  登录完成后自动换令牌、取用户信息、绑可信设备、领桌面端登录积分（幂等，首登 +3000）；
  服务器部署可「手动粘贴授权码」（贴 code 或整段回调 URL，`state` 逐字校验）
- **微信扫码**：向 IAM 要服务端签发的二维码（`/api/iam/v1/auth/mp/qrcode`），面板里直接画出来，
  轮询到 `success` 自动收号（大概率拿不到 refresh token，过期重扫）
- **从桌面端导入**：读 `~/.box-agent/config/auth.json`（`BOX_AGENT_CONFIG_DIR` / `RACCOON_AUTH_FILE` 可覆盖），
  安装并登录过小浣熊客户端就能一键收进池子
- **导入/导出账号 JSON**：兼容 workbuddy2api 的 `platform-accounts`（含 IAM 令牌）、本插件导出格式与单个 `{access_token}`

**账号池**

- 每个账号一个「参与账号池」开关；**没勾选的不会被自动挑走**（「本机有登录」不等于「要拿它花积分」）
- 池开关关着 → 永远用「当前选用」；开着 → 按 **可用优先（不可用不参与） → 3 天内临期积分先花 → 积分高（仅 10 分钟内新鲜读数，纯读缓存） → 凭据更晚过期** 排序挑号
- 请求级换号：401/403、429、积分耗尽、5xx/网络错误会换下一个号；**400/404 不换号**（换谁都是错）；
  **流已开始不换号**（否则会拼出两条回复）
- **令牌保活（关键能力）**：启动后立刻跑一轮，之后每 `keepAliveMinutes`（默认 30 分钟）一轮；
  每轮对每个账号做「到期前刷新（非 IAM）→ 设备心跳 → `user_info` 验活，401 且有 refresh 时刷新后重试」，
  结果写回 `lastAliveAt / lastAliveOk / lastAliveMessage`，面板可见「上次保活 / 成功失败数 / 失败原因」，
  也可随时点「立即保活」。能否续期只看凭证里有没有 `refresh_token`（不看令牌 iss）：没有就只做心跳 + 验活并明确提示重新登录
- **「自动保活」总开关（`accounts.autoKeepAlive`）**：两台电脑共用同一批账号时，只让一台开保活，另一台关掉。
  关掉后本机**不做任何保活、心跳，也不在任何情况下刷新令牌**（启动/到期前/401 重试/拉模型目录/手动按钮全部拦截），
  避免刷新 `refresh_token` 时把正在保活的那台电脑踢下线。凭证过期后请从保活的那台重新「导出 / 导入」，或在本机重新登录。
- 批量停用/启用/入池/查积分

**活动与积分**

- 每日签到状态（官方 `setting_info.daily_point_claim`：`claimable` / 300 分）、新手任务三态
  （注册礼包 / 桌面端登录 / 移动端登录）、邀请码与名额、积分账单
- **一键完成任务**（活动页按钮）：幂等跑桌面端登录奖励 +3000、移动端登录奖励 +3000、刷新签到资格，
  并尝试领每日签到；返回逐账号报告
- 每日签到走官方 `POST /api/web/points/v2/daily-claim/prepare` → `POST /api/web/points/v2/daily-claim`，
  但第二步必须带**阿里云滑块验证码**产出的 `captcha_param`（实测空值 / `{}` / 移动端通道都回
  `1000201 captcha_invalid`）。所以插件把结果如实标成 `need-captcha`，并支持传入验证码参数；
  邀请奖励要真人注册，同样只展示邀请码与名额

**模型接入**

- provider `raccoon`，模型 id 用官方 `model_name`（如 `glm-5`、`vl-2`、`raccoon-090dd3`）
- 目录读官方 `model_catalog` 的 `categories[type=chat]`，可按需列出 `visible:false` 的内部模型
- 思考档位来自模型 `params.raccoon_thinking`（`managed` / `supported` / `can_disable` / `display_levels`）：
  **在 DSH 顶部模型选择器里选择**，显示名直接采用上游 `display_levels[].label`（如 `Minimal / Medium / Max` 或 `Low / High / Max`），
  发送时按该模型映射回上游 `value` 写入 `raccoon_thinking_level`（`off` / `level_1`…`level_5`）；旧会话遗留档位自动就近兼容。
- 上下文窗口与最大输出**默认取上游目录下发的最大值**（`context_window` / `max_tokens`），不提供自定义覆盖。
- 流式对话：文本、思考链、工具调用分片拼装、`usage`
- 图片输入三档（跟随目录 / 强制开 / 关闭）；目录 `tags` 含 `vision` 的模型默认按视觉通道发图
  （2026-12-28 实测：1x1 PNG 发给 `sn-deepseek-v4-1-flash-1017` 正常识别，旧版「官方拒绝图片」的说法已过时）；
  关闭时对 DSH 声明 text-only，由 harness 自己投影成占位文本
- 模型目录带 **倍率 / 实付倍率 / 活动文案**（`billing_multiplier`、`billing_effective_multiplier`、
  `billing_status_note` 如「限时折扣」「活动限免」），面板按标签显示

**面板**（三标签精简布局 + 输入框积分胶囊）

- **账号**（合并原「账号」与「签到打卡」）：
  - 顶部一行开关：自动选号、自动保活、自动打卡、自动签到；下方汇总与批量操作（全选、刷新、导出、领积分、打卡未打卡、添加账号）。
  - 一张账号表：勾选参与轮换、备注/手机号、积分与令牌剩余天数、可用状态与今日打卡/签到状态同表展示；
    行内按需出现重登 / 打卡 / 领积分 / 测试 / 详情，统一进度卡片展示社区打卡实时进度。
  - 详情弹窗：积分与分项、账单、保活、领登录奖励（未领过的号）、手动填码补领（`captcha_param`）、导出凭据、固定使用此号 / 停用 / 删除。
  - 添加账号统一弹窗：浏览器授权（含折叠的手动粘贴授权码）、微信扫码、导入 JSON、桌面端导入。
- **模型**：启停开关（写入 `catalog.disabledModels`）、图片输入、显示内部模型；上下文与最大输出只读展示上游最大值，思考强度在 DSH 模型选择器中选择。
- **高级设置**：选号策略、保活间隔、网络与重试、积分胶囊；低频参数（打卡并发、回调端口、图片预算、超时、节流、调试日志）收进折叠区。
- **令牌续期清洗**：自动过滤上游 IAM 登录回填的 `refresh_token === access_token` 假续期字段，避免误标「可持久保活」。
- 输入框积分胶囊：**只在当前会话选中 小浣熊 模型时出现**，读宿主 `modelSelection` 投影。

**健壮性**

- 只在首帧之前失败才重试；流已开始就按 `error` 终态上抛，避免重复内容
- 错误归类：401 区分「没登录」与「令牌无效」、402→`QUOTA`、429→`RATE_LIMIT`（带 `Retry-After`）、
  5xx→`SERVER`、返回 HTML（被风控/代理拦截）→`INVALID_RESPONSE`、缺 `[DONE]`→`STREAM_CLOSED`
- 服务端 5xx 沿用同一个号重试；鉴权 / 配额 / 限流才换号
- 面板路由仅 owner 可调；令牌只在 Host 侧，响应与日志全部脱敏

## 安装

见 [INSTALL.md](./INSTALL.md)。装完在 **插件** 页启用 `dsh-raccoon`，
**设置 → 商汤小浣熊 → 开始登录**，浏览器里登录一次即可。

## 结构

| 路径 | 作用 |
| --- | --- |
| `src/index.js` | Host 入口：注册 provider、目录、面板路由、保活与后台刷新 |
| `src/http.js` | 上游 HTTP：超时、错误归类、SSE 解析、脱敏、代理 |
| `src/upstream.js` | 官方接口形状：路径、请求头（控制面 / 推理面 / 设备 / 移动端）、设备画像、会话 id、JWT |
| `src/auth.js` | 插件内登录：本机回调服务、换令牌、绑设备、领积分、手动贴码 |
| `src/accounts.js` | 账号池：DSH 凭据服务 + 本机文件回落、选号、刷新单飞、保活、余额 |
| `src/catalog.js` | 模型目录：官方 `model_catalog` → DSH 模型视图与思考档位 |
| `src/translate.js` | DSH ⇄ OpenAI 双向翻译 + 流式块投影器 |
| `src/adapter.js` | `RaccoonAdapter extends LlmAdapter`：选号、组请求、发流、重试 |
| `src/routes.js` | `/plugins/dsh-raccoon/*`：状态、登录、账号操作、刷新、自检 |
| `src/client/index.jsx` | 客户端设置面板与积分胶囊（React + dsh-provider-ui） |
| `client.js` | 由 `tools/build-client.mjs` 生成的客户端 bundle |
| `test/` | 纯离线测试：假官方站点用 `node:http`，不碰真实账号 |

## 开发

```bash
npm install
node tools/build-client.mjs
npm test
```

## 致谢与许可

- 协议口径（官方客户端请求头 / 端点 / 思考档位 / 业务码）参考
  **workbuddy2api-panel**（<https://github.com/yreidev/workbuddy2api-panel>）。
  本项目**未复制其任何源码**（该仓库 AGPL-3.0-only + 署名条款），只按其公开的协议分析口径独立实现直连，
  也没有任何网关依赖。
- 账号池的「显式勾选 + 池开关 + 排序键 + 换号边界」、桌面端 `auth.json` 导入、微信扫码（IAM 端点）等做法
  参考 **dsh-connect-raccoon**（<https://github.com/xinstart-1/dsh-connect-raccoon>，MIT），按其文档与端点独立实现。
- 界面结构与交互口径借用 **dsh-qwenwork**（<https://github.com/LaaaaHaaaa/dsh-qwenwork>，MIT）；
  UI 组件来自 **dsh-provider-ui**（<https://github.com/AlaIchhe/dsh-provider-ui>，MIT）。
- 详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。本插件自身以 MIT 授权。
