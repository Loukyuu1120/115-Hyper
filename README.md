<p align="center"><img src="assets/logo.svg" width="104" alt="115Hyper" /></p>
<h1 align="center">115Hyper</h1>
<p align="center"><b>把 115 网盘，接进你的 Emby 媒体库。</b></p>
<p align="center">发现资源 → 订阅与下载 → 云盘整理 → STRM 入库 → 302 播放</p>
<p align="center"><a href="https://loukyuu1120.github.io/115-Hyper/"><b>📖 在线文档</b></a> · <a href="https://loukyuu1120.github.io/115-Hyper/guide/installation">安装部署</a> · <a href="https://afdian.com/item/6750e3e2ebb611f19e26525400c8052f">爱发电购买授权</a> · <a href="https://github.com/Loukyuu1120/115-Hyper/issues">反馈问题</a></p>

影片留在 115，本地只放 STRM 和媒体信息；Emby 通过 115Hyper 302 直连播放，不吃 NAS 上行带宽。找片、订阅、下载、整理、入库、播放和 AI 助手都在同一个控制台里。

> 本仓库只提供部署示例与使用说明，应用本身不开源。

![资源发现](assets/screenshots/discover.webp)

## 主要功能

- **302 直连播放**：播放器直接从 115 拉流，也可以按用户改为服务器中转。
- **新片自动入库**：监听 115 生活事件，几秒内生成 STRM 并通知 Emby 刷新。
- **订阅一路到媒体库**：资源订阅、PT 订阅、新番追番，创建时选好入哪个媒体库，自动整理改名。
- **HyperStage 放映台**：自带的 Emby 协议服务端，不装 Emby 也能用 Infuse、VidHub 或浏览器看片；已有 Emby / Jellyfin 的媒体库和用户可以直接导入。
- **云盘整理**：TMDB 中文识别、二级分类、洗版、垃圾清理，可合并为多季；还能网盘去重，把冷门资源归档到其他网盘。天翼云盘和 PikPak 也能按同一套规则整理。
- **AI 助手**：一句话找片、下载、订阅、整理；控制台的操作都能交给它，也能通过 MCP 或 API 交给 Claude、Cursor 等其他 AI。
- **Emby 子账号与邀请**：发邀请码，朋友用自己的 115 注册，按需开放媒体库、设到期时间。
- **观影同步**：多台 Emby 之间同步已看和进度，看完记到 Trakt、Simkl、豆瓣。
- **WebDAV 与音乐服务**：网盘目录用 WebDAV 挂给播放器；115 上的音乐用 Subsonic 客户端听。
- **短剧中心**：看红果榜单找短剧，订阅后自动下到 115，归档、生成 STRM、写简介和海报。
- **多账号与插件**：多个 115 账号跨号秒传；天翼云盘、移动云盘（含 CAS 秒传）、PikPak、PT 签到等插件按需启用。

## 快速部署

下载 [docker-compose.yml](docker-compose.yml)，改好 `PS_PASSWORD`，然后：

```bash
mkdir -p config strm
docker compose config --quiet
docker compose pull
docker compose up -d
```

用 NAS 的局域网 IP 打开 `http://本机IP:9527`（不要用 localhost），用户名 `admin`，密码是 Compose 里设置的，登录后跟着新手向导走完 4 步。需要浏览器模块时改用 [docker-compose.full.yml](docker-compose.full.yml)。

端口、群晖、HTTPS、更新与备份等详见 [在线文档](https://loukyuu1120.github.io/115-Hyper/)。

## 授权

首次打开为只读模式（能浏览、播放），激活后才能添加 115 账号。授权在 [爱发电](https://afdian.com/item/6750e3e2ebb611f19e26525400c8052f) 购买，一次性买断；付款后复制爱发电订单号，在新手向导第 1 步或右上角头像 → 授权里粘贴激活。激活需联网一次，之后断网 15 天内照常使用。更换机器请联系作者解绑。

## 反馈

问题和建议请提交 [Issue](https://github.com/Loukyuu1120/115-Hyper/issues)，附上镜像版本、部署方式、复现步骤和已脱敏的日志。请勿上传 Cookie、API Key、令牌、私有地址或个人媒体清单。

镜像默认从 Docker Hub 拉取，支持 amd64 和 arm64：[`loukyuu1120/115hyper`](https://hub.docker.com/r/loukyuu1120/115hyper)、[`loukyuu1120/115hyper-browser`](https://hub.docker.com/r/loukyuu1120/115hyper-browser)。拉不动时可以换成 `ghcr.io/loukyuu1120/...` 的同名镜像，内容一样。

请仅处理有权访问的内容，并遵守 115 网盘及各资源平台的使用条款。

## Trakt

115Hyper uses Trakt but is not endorsed or certified by Trakt.

[Trakt integration privacy policy](docs/guide/emby.md#trakt-integration-privacy-policy)
