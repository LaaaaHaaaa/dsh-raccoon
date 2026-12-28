# 安装

## 前置：一个 workbuddy2api 网关

本插件不自己登录小浣熊，它反代 **workbuddy2api-panel**（<https://github.com/yreidev/workbuddy2api-panel>）。
先准备一个可用网关：

1. 起服务（本机或服务器都行），默认监听 `127.0.0.1:7863`；
2. 在网关面板「平台账号」里登录 / 导入 **商汤小浣熊（raccoon:cn）** 账号；
3. 在「客户端密钥」里建一个 `api_key`（同时用于 `/v1/*` 与 `/panel/api/*`）；
4. 想让 `/v1/models` 出现小浣熊模型，密钥要放行 `raccoon:cn` 通道（面板里勾选目标/分组）。

服务器上的网关走公网时，推荐像这样只暴露到本机：

```bash
ssh -N -L 127.0.0.1:7863:127.0.0.1:7863 user@your-server
```

## 装插件

```bash
git clone https://github.com/LaaaaHaaaa/dsh-raccoon.git
cd dsh-raccoon
npm install
node tools/build-client.mjs        # 已随仓库发布 client.js，改动源码后再跑
dsh plugin --profile web add "$(pwd)"
```

然后在 **插件** 页启用 `dsh-raccoon`（行 id `llm-raccoon`）。

## 配好三条就可用

1. **设置 → 商汤小浣熊 → 连接**
   - 网关地址：`http://127.0.0.1:7863`（或你的公网入口）
   - 网关密钥：上面建的 `api_key`
   - 接入通道：`raccoon:cn`
   - 点「发送测试请求」，看到 `测试通过 · raccoon:cn:xxx · xxms` 即连通
2. **模型** 标签确认目录里有小浣熊模型；把不要的关掉（写 `modelBlocklist`）
3. 回对话，在模型选择器里选 **商汤小浣熊** 分组下的模型

## 图片输入

官方小浣熊接口首期对图片返回 `unsupported_content`。因此：

- 网关**没打图片补丁** → 「模型 → 图片输入」选 **关闭**（默认 auto 也能工作，
  只是发图时会被网关干净拒绝）；
- 网关**已打补丁**（`supports_images` 已下发）→ 保持 **跟随**；
- 想强行发图验证 → 选 **强制开**。

## 从公网访问网关失败时

| 现象 | 处理 |
| --- | --- |
| `网关不可达` | 隧道/端口没起；先 `curl -H "Authorization: Bearer <key>" http://127.0.0.1:7863/v1/models` |
| `网关返回了非 JSON 响应` | 地址指到了 nginx / 前端页面，需要指到网关根（不带 `/panel`） |
| `HTTP 401 invalid_api_key` | 密钥不对或已在网关停用 |
| `出口代理不可用` | 网关侧的代理池断了（与本插件无关，先在网关面板恢复） |
| 目录里没有小浣熊模型 | 密钥未放行 `raccoon:cn` 通道，或网关里该通道没有可用账号 |

## 卸载

```bash
dsh plugin --profile web remove dsh-raccoon
```

## 数据与凭据

- 不落盘任何小浣熊账号凭据；账号令牌只存在于网关侧。
- 本插件只写 DSH 插件配置（网关地址与 `api_key`）；面板路由为只读 + 显式操作，且仅 owner 可调。
