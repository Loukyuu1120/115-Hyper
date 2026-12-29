# Emby 反代与 302 播放

115Hyper 在 `7259` 端口提供 Emby 反代：客户端连接这个端口，元数据请求转发给 Emby，播放请求 302 到 115 直链，播放器直接从 115 拉流。

<Shot name="media" alt="Emby 反代与服务" light-only />

## 接入步骤

1. 在「Emby 反代与服务」添加上游 Emby 地址与 API Key，测试连通。
2. 把 STRM 输出目录加入 Emby 媒体库并扫描。
3. 客户端（Infuse、Emby、Fileball 等）把服务器地址改为 `http://NAS_IP:7259` 或它的外部 HTTPS 地址。
4. 播放一部片，确认能拿到媒体信息并开始播放。

## 路径映射

115Hyper 和 Emby 在不同容器里，看到的同一个文件夹路径往往不一样。在「添加 Emby 服务器」的「路径映射」里每行写一条，格式是 `115Hyper 里的路径#Emby 里看到的路径`：

```text
/strm#/Pan1Save/strm
/media#/Pan1Save/媒体库
```

配好后，STRM 生成或整理完成时只刷新对应的那个 Emby 媒体库。两边路径一样时留空即可。

## Emby 子账号与邀请

在侧栏「媒体直连 → Emby 子账号与邀请」：

- **邀请码**：设邀请码有效期、可用次数、子账号有效天数，也可以给这个邀请码单独指定媒体库；不指定就用默认媒体库。
- **注册**：对方打开 `/invite/邀请码`，先登录自己的 115（扫码，或粘贴 Cookie，可选 115 终端类型），再设 Emby 用户名和密码。系统会自动建好只开放指定媒体库的 Emby 用户，播放走他自己的 115（跨号秒传）。
- **管理**：可以给每个子账号加减媒体库、改到期日、续期、停用或删除；到期后自动在 Emby 里停用。

绑定了自己 115 的子账号只用自己的 115 播放。账号失效或秒传失败时会直接停止播放并提示原因，不会改用主账号的 115。

## Emby 增强

在「Emby 反代与服务 → Emby 增强」：

| 功能 | 说明 |
| --- | --- |
| 媒体库封面 | 用库里的海报生成封面，有多种样式，可做成动态，也能定时换一批海报 |
| 播放记录 | 查看各用户的播放情况 |
| 观影同步 | 多台 Emby 之间同步已看和进度，看完记到 Trakt、Simkl、豆瓣，见下文 |
| 缺集检查 | 找出库里缺集的剧，可以一键订阅补全；新集会放进这部剧所在的媒体库 |
| 自动合集 | 同一个 TMDB 合集有两部以上电影时，创建或补齐 Emby 合集，先预览再同步 |
| 合并多季 | 把分开的几季合并成一部剧 |
| 演职人员补全 | 定时补全演职人员信息 |
| 轨道探测 | 入库后自动获取音轨、字幕等媒体信息，默认关闭 |

### 观影同步

1. 点「生成接收地址」，在每台 Emby 后台的「通知 → 添加 Webhooks」里填对应的地址，勾选播放的暂停、停止，以及用户的标记为已播放、标记为未播放。没法配 Webhook 时，可以改用定时轮询。
2. **多台 Emby 互相同步**：按影片编号和用户名对应，以最后发生的为准。同一个人在两台上用户名不同时，在「用户名对应」里写 `名字A=名字B`。
3. **同步到外部平台**：先填「算我看的 Emby 用户」，家里其他人看的不会记到你的账号，再分别授权 Trakt、Simkl，或填豆瓣 Cookie。

::: warning 豆瓣有账号风险
豆瓣没有开放接口，这里是用你的 Cookie 模拟网页上点「看过」。网页一改就可能失效，操作太频繁还可能被豆瓣限制，介意就不要开。
:::

## 常用选项

| 选项 | 说明 |
| --- | --- |
| 302 直连 / 中转 | 默认 302 直连；可按 Emby 用户切换为服务器中转（会占用 NAS 上行带宽） |
| 防刷 | 限制每个用户每分钟取几次直链、同时播几个视频，分享给家人朋友时用，免得客户端全库预缓存耗光 115 的取链额度。建议每分钟 20 次、同时 2–3 个 |
| 外部播放器按钮 | 在 Emby 网页的详情页加按钮，用本机的 PotPlayer、VLC、IINA 等打开直链 |
| HTTP/HTTPS 同端口 | 同一个端口同时支持 HTTP 和 HTTPS，可挂载证书 |
| 海报 / 字幕缓存 | 本地磁盘缓存，减少重复请求 |
| UA 过滤 | 只允许指定客户端访问 |
| 拦截 Emby 已公开漏洞的攻击请求 | 默认开启，挡掉利用已公开漏洞的请求，例如通过字幕接口执行命令、冒充管理员登录。只对走反代端口的访问有效 |
| 中继限速 | 中转模式下限制带宽 |

::: warning 外网访问
外网经群晖等反向代理访问时，记得开启 WebSocket，并把「播放器对外地址」填成外部域名，否则部分客户端拿到的仍是内网地址。

对外只开放反代端口，不要把 Emby 自己的 `8096` 端口映射到公网：漏洞拦截管不到直接访问 Emby 的请求。同时建议把 Emby 升级到 4.10.3 以上。
:::

## Trakt integration privacy policy

115Hyper uses Trakt but is not endorsed or certified by Trakt.

### Data exchanged

When you link Trakt using a device code, your self-hosted 115Hyper server requests authorization from Trakt. For watch history sync, the server sends media identifiers, episode information where applicable, and viewing timestamps to Trakt. HyperStage may also send an IMDb identifier to Trakt to retrieve ratings. The server can request ratings without linking a personal Trakt account.

### Storage and controls

Your 115Hyper instance stores application credentials in its configuration and access and refresh tokens in its database. Tokens are kept until replaced or disconnected. Local viewing records and backups follow the retention settings of your instance. Only connect an instance whose administrator you trust. Disconnecting Trakt in 115Hyper removes the local authorization token record. Application credentials are separate and can be cleared in the configuration. You can also revoke access through Trakt. Disconnecting does not erase history already sent to Trakt or local viewing records.

Contact your instance administrator to request removal of local records or backups. Manage history stored by Trakt through your Trakt account. For software questions, use the [115Hyper project](https://github.com/Loukyuu1120/115-Hyper). Do not post credentials or private viewing records in public issues.
