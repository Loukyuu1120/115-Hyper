<p align="center"><img src="assets/logo.svg" width="104" alt="115Hyper" /></p>
<h1 align="center">115Hyper</h1>
<p align="center"><b>把 115 网盘，接进你的 Emby 媒体库。</b></p>
<p align="center">发现资源 → 订阅与下载 → 云盘整理 → STRM 入库 → 302 播放</p>
<p align="center"><a href="https://loukyuu1120.github.io/115-Hyper/"><b>📖 在线文档</b></a> · <a href="#快速部署">开始部署</a> · <a href="#界面预览">界面预览</a> · <a href="#首次配置">首次配置</a> · <a href="https://github.com/Loukyuu1120/115-Hyper/issues">反馈问题</a></p>

115Hyper 面向使用 115 网盘与 Emby 的家庭媒体库，把资源发现、云盘管理、STRM 同步和播放反代放在同一个控制台。媒体保留在网盘，本地保存 STRM 与媒体信息；支持 302 直连，也可以按需要选择服务器中转。

> 本仓库提供部署示例与使用说明，应用本身不开源。授权要求见下文，部署前请先阅读。

## 为什么选 115Hyper

- **一个控制台管全流程**：找片、订阅、下载、整理、STRM 入库、Emby 播放，不用在 MoviePilot、CloudDrive、反代脚本和一堆面板之间来回切换。
- **不占本地硬盘**：影片留在 115，本地只放几 KB 的 STRM 和元数据，几十 TB 的片库也能放进一台小 NAS。
- **302 直连播放，不吃上行带宽**：播放器直接从 115 拉流，NAS 只做调度；外网看片不受家宽上行限制。需要时也能按用户切到服务器中转。
- **新片自动入库**：监听 115 生活事件，网盘里有新文件几秒内生成 STRM 并通知 Emby 刷新；无需定时全盘扫描，也不怕触发风控。
- **追剧追番省心**：TMDB 推荐与探索、聚合资源搜索、订阅、新番追更（按字幕组、分辨率挑选）、PT 订阅，一路自动跑到媒体库。
- **多账号、多网盘**：多个 115 账号统一管理，跨号秒传、分享转存、离线下载；通过插件还能接入天翼云盘。
- **随时掌握动态**：Telegram、企业微信、飞书、Webhook 推送入库和任务结果，还能用机器人远程下指令。
- **手机上也好用**：界面适配手机与平板，深色模式、自定义背景，躺在沙发上也能加订阅、看进度。
- **内置 AI 助手**：用自然语言问配置、查状态、找资源。
- **插件扩展**：PT 签到保号、天翼云盘、AI 图片超分、动态企业微信可信 IP 等插件按需启用，不用的不占资源。
- **省心更新**：新版本页面直接提示，一键更新；升级后自动弹出本次更新内容，改了什么一目了然。
- **一行 Compose 部署**：单个镜像、单个配置目录，群晖、威联通、Unraid 和普通 Linux 都能跑。

## 界面预览

以下为实际运行界面的裁剪截图，私有配置与 18+ 相关内容已遮挡或移除。截图中的设置仅展示功能，不代表推荐配置；界面随版本更新。

### 从发现到订阅

在推荐页浏览 TMDB 电影、剧集与动漫内容，再结合探索、资源搜索和订阅建立自己的追片流程。

![资源发现：流行趋势与正在热映](assets/screenshots/discover.webp)

### STRM 同步与联动

集中管理同步配置，支持增量同步、生活事件监听、执行历史和诊断。可配置生成后通知 Emby 刷新，并接管已有 STRM。先从小目录验证，再扩大同步范围。

![STRM 同步与高级联动设置，私有配置已遮挡](assets/screenshots/strm.webp)

### Emby 播放网关

独立反代端口集中管理 302 播放、TLS、UA 过滤、海报/字幕缓存、中继限速与子路径代理。已有群晖反向代理也可继续使用。

![Emby 网关与安全策略，服务器地址已遮挡](assets/screenshots/media.webp)

## 能做什么

| 场景 | 功能 |
| --- | --- |
| 管理网盘 | 多账号接入、扫码 / Cookie / 开放平台授权、分享转存、离线任务与跨号秒传 |
| 自动入库 | STRM 全量与增量同步、生活事件监听、云盘识别与重命名、分类整理、接管已有 STRM |
| 找片与追更 | TMDB 推荐与探索、聚合资源搜索、资源订阅、新番追番、PT 搜索与订阅 |
| 下载协作 | qBittorrent、Transmission、115 离线；配合挂载目录管理下载与入库 |
| 播放 | Emby 302 反代、按用户选择直连或中转、WebSocket 转发、缓存与限速 |
| 日常运维 | 任务中心、实时日志、通知与机器人、备份恢复、插件、版本检查与一键更新、更新通知与更新日志 |

302 直连时，播放器直接连接媒体地址；中转模式会使用服务器带宽。实际同步速度与播放效果取决于目录规模、115 接口、账号状态、网络和客户端，不保证固定速度或所有资源均可直连。

## 快速部署

准备能运行 Linux 容器的 Docker / Docker Compose 环境，并让 Emby 和播放器能访问这台机器。镜像是否支持你的 CPU 架构，请以仓库镜像清单及实际拉取结果为准。

1. 下载本仓库的 [docker-compose.yml](docker-compose.yml)，放入一个专用目录。
2. 修改 `PS_PASSWORD`，将 `PS_PUBLIC_BASE_URL` 改为 Emby 和播放器都能访问的控制台地址，例如 `http://192.168.1.10:9527`。
3. 在 Compose 所在目录执行：

```bash
mkdir -p config strm
docker compose pull
docker compose up -d
```

浏览器打开 `http://本机IP:9527`。默认用户名为 `admin`，密码为你在 Compose 中设置的值。

### 端口与目录

| 配置 | 用途 |
| --- | --- |
| `9527:9527` | Web 控制台、API、STRM 播放回调入口 |
| `7259:7259` | Emby 反代入口，播放器应连接此端口或它的外部反代地址 |
| `./config:/config` | 数据库、账号配置及应用数据，更新时必须保留 |
| `./strm:/strm` | 本地生成的 STRM，需让 Emby 能读取 |
| `PS_PUBLIC_BASE_URL` | 写入 STRM 的播放回调地址，通常指向 9527，不是 Emby 8096 |
| 下载 / 媒体目录挂载 | 按实际目录添加；多个容器访问相同文件时，建议使用一致的容器路径 |

同一台 NAS 上已有 Emby 时，上游地址应填写宿主机局域网 IP 与 Emby 端口，例如 `http://192.168.1.10:8096`；容器内的 `localhost` 通常指容器自身。

## 一份文件部署主服务与浏览器

希望同时安装共享浏览器时，直接下载 [docker-compose.full.yml](docker-compose.full.yml)。它包含两个服务，不需要与其他 Compose 文件叠加。

先修改文件中的 `PS_PASSWORD` 和 `PS_PUBLIC_BASE_URL`，然后执行：

```bash
mkdir -p config strm browser-data
docker compose -f docker-compose.full.yml pull
docker compose -f docker-compose.full.yml up -d
```

打开 `http://本机IP:9527`，在共享浏览器求解器配置中填写 **`http://115hyper-browser:5072`**，检测成功后点击连接并启用。两个服务自动加入同一项目网络，浏览器端口不发布到宿主机；原有宿主机 5072 端口可继续供其他求解器使用。主服务仍发布 9527 和 7259。

群晖 Container Manager 创建项目时，使用这份完整文件作为项目 Compose 配置即可。已有同名容器时，在原项目中更新配置，避免另建项目造成容器名或端口冲突。保留原有媒体目录、证书等自定义挂载。

以后继续使用同一个文件更新：

```bash
docker compose -f docker-compose.full.yml pull
docker compose -f docker-compose.full.yml up -d
```

`config`、`strm`、`browser-data` 都是持久化目录，更新时保留。此文件负责部署浏览器容器，应用页面仍需连接并启用求解器。

## 首次配置

1. **登录并确认授权状态**：查看控制台上手清单和下方授权说明。
2. **添加 115 账号**：在账号中枢完成登录，确认账号可用。
3. **配置媒体信息源**：按页面提示填写 TMDB 等必要设置。
4. **创建 STRM 同步**：选择云端目录与本地输出目录，先以小目录验证文件和播放回调地址。
5. **接入 Emby**：添加上游地址与 API Key，测试连通；把 STRM 目录加入 Emby 媒体库。
6. **验证播放**：播放器连接 7259 或外部反代地址，检查能否获取媒体信息并实际播放，再开启订阅和自动化。

删除联动、孤儿清理及自动整理会修改文件；启用前核对目录映射和预览结果。

## 群晖 Container Manager 与 HTTPS

在 **Container Manager → 项目 → 新增** 中选择存放 Compose 的目录，使用已有配置创建项目。后续从这个项目启动、停止或重新构建，避免重复创建同名容器。更新时保留 `config`、`strm` 和浏览器数据目录。

群晖自带反代可按以下方式接入：

| 位置 | 示例 |
| --- | --- |
| 来源 | `HTTPS`，域名 `emby.example.com`，端口 `8920` |
| 目的地 | `HTTP`，主机名 `localhost`，端口 `7259` |
| 自定义标题 | 添加 WebSocket 预设 |
| 证书 | 在群晖中为外部域名配置有效证书 |
| 115Hyper 播放器对外地址 | `https://emby.example.com:8920` |

TLS 由群晖终止时，115Hyper 可继续监听 HTTP 7259，无需让容器占用宿主机 8920。若使用应用自带 HTTPS，则按页面要求挂载证书并填写容器内证书路径，避免与群晖争用同一端口。

## 共享浏览器求解器（可选）

部分资源检索、签到和站点验证需要共享 Chrome；普通 STRM 同步与 Emby 接入不必因此额外部署。最新浏览器镜像使用 **5072** 端口，旧版 8099 示例已不适用。

已有可用求解器时，优先在页面填入它的地址。同一 Docker 网络可用服务名，例如 `http://sonarr-turnstile-solver:5072`；名称必须在该网络中可解析。

需要独立部署时，使用本仓库 [docker-compose.browser.yml](docker-compose.browser.yml) 作为主项目的覆盖文件：

```bash
mkdir -p browser-data
docker compose -f docker-compose.yml -f docker-compose.browser.yml up -d
```

然后在页面的共享浏览器求解器配置中填入 `http://115hyper-browser:5072`，检测成功后连接并启用。此示例只在项目内部网络开放 5072，不占宿主机端口，不与其他求解器争用端口。

`./browser-data` 保存浏览器数据，更新时保留。跨项目连接时应加入共享 Docker 网络；如确需发布宿主机端口，仅绑定可信内网或回环地址。设置了 `BRIDGE_TOKEN` 时，应用端也需填写相同令牌。

## 授权激活

首次打开为只读模式（能浏览、播放）。获取授权码后，在右上角头像 → 授权 中填写激活；激活需联网一次，之后断网 15 天内照常使用。
更换机器请联系作者解绑后重新激活。

## 更新与回滚

### 更新通知与更新内容

- **有新版本**：右上角头像菜单的版本卡片会显示「有新版本」，可点「检查更新」手动确认；挂载了 Docker socket 时可直接「一键更新」。
- **页面开着时升级**：页面顶部会提示「115Hyper 已更新，点此刷新页面」，刷新后再继续操作，避免旧页面调用新接口出错。
- **本次更新内容**：升级后第一次打开控制台，会弹窗列出自上次打开以来的全部更新；点「知道了」后不再弹出。首次安装不弹窗。
- **更新日志**：版本卡片里点「查看更新日志」，可随时查看最近的更新记录。

### 手动更新

主服务：

```bash
docker compose pull
docker compose up -d
```

使用了浏览器覆盖文件时，每次更新继续带上两个文件：

```bash
docker compose -f docker-compose.yml -f docker-compose.browser.yml pull
docker compose -f docker-compose.yml -f docker-compose.browser.yml up -d
```

更新前备份 Compose、数据库及浏览器数据。数据库请在停止服务后复制，或使用应用备份功能；不要仅复制正在写入的 SQLite 主文件。建议记录更新前的镜像 digest，验证失败时用原镜像和相应数据备份恢复。

更新后检查容器状态、`GET /healthz`、登录、求解器检测，以及一次真实播放，再清理不用的旧镜像。`docker compose down -v` 可能删除命名卷，不应作为常规更新步骤。

挂载 Docker socket 后，支持的页面管理功能可操作 Docker；该挂载拥有较高宿主机权限。只在需要页面一键管理且信任应用时启用，也可一直使用 Container Manager / Compose 管理。

## 常见问题

| 现象 | 检查方向 |
| --- | --- |
| 容器启动提示 bind mount 不存在 | 先创建 `config`、`strm` 或 `browser-data` 等宿主机目录 |
| 求解器端口已占用 | 复用已有求解器，或使用内部网络服务名；不要重复发布同一个宿主机端口 |
| 容器正常但无法播放 | 检查 STRM 地址、媒体路径映射、上游 Emby 连通性、115 账号状态和客户端网络 |
| 浏览器能打开，播放器连不上 | 确认连接的是 7259 / 外部反代入口，并检查域名、证书、WebSocket 与防火墙 |
| 更换地址后旧 STRM 仍指向旧地址 | 核对 `PS_PUBLIC_BASE_URL`，再按同步页面提供的方式更新 / 接管已有 STRM |

## 反馈与说明

问题和建议请提交 [Issue](https://github.com/Loukyuu1120/115-Hyper/issues)，附上镜像版本、部署方式、复现步骤和已脱敏日志。请勿上传 Cookie、API Key、令牌、私有地址或个人媒体清单。

- 主镜像：`ghcr.io/loukyuu1120/115hyper:latest`
- 浏览器镜像：`ghcr.io/loukyuu1120/115hyper-browser:latest`
- 本仓库仅提供说明、图片与部署示例，不包含应用源码。
- 请仅处理有权访问的内容，并遵守 115 网盘及各资源平台的使用条款。
