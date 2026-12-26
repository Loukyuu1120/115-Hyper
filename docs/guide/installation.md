# 安装部署

准备能运行 Linux 容器的 Docker / Docker Compose 环境，并确保 Emby 和播放器都能访问这台机器。

## 只装主服务

1. 下载仓库里的 [docker-compose.yml](https://github.com/Loukyuu1120/115-Hyper/blob/main/docker-compose.yml)，放进一个专用目录。
2. 修改 `PS_PASSWORD`。播放地址和 Emby 反代端口不在这里配，启动后在页面里填。
3. 先检查 Compose 文件写得对不对（没有输出就是没问题），再启动：

```bash
mkdir -p config strm
docker compose config --quiet
docker compose pull
docker compose up -d
```

用 NAS 的局域网 IP 打开 `http://本机IP:9527`，用户名默认 `admin`，密码为 Compose 里设置的值，以后可以在页面里改，见 [修改登录账号密码](./first-run#修改登录账号密码)。不要用 `localhost` 打开：播放地址默认就取你打开控制台的地址，Emby 和电视也要能访问它。登录后会进入新手向导，见 [首次配置](./first-run)。

<Shot name="login" alt="登录页" light-only />

## 镜像地址

镜像默认从 Docker Hub 拉取，支持 `amd64` 和 `arm64`：

| 镜像 | Docker Hub（默认） | GHCR（备用） |
| --- | --- | --- |
| 主服务 | `loukyuu1120/115hyper` | `ghcr.io/loukyuu1120/115hyper` |
| 浏览器模块（可选） | `loukyuu1120/115hyper-browser` | `ghcr.io/loukyuu1120/115hyper-browser` |

- 两边的镜像内容相同，拉不动时换另一边即可。
- `latest` 是最新正式版。想固定主服务的版本，把 `latest` 换成版本号，例如 `loukyuu1120/115hyper:2.1.6`（前面不带 `v`）。

以前用 `ghcr.io` 部署的，见 [换成 Docker Hub 镜像](./upgrade#换成-docker-hub-镜像)。

## 主服务 + 浏览器模块（一份文件）

RE0 资源、不太灵人机验证、番号订阅的 LTX 片库验证等功能需要浏览器模块。需要时直接用 [docker-compose.full.yml](https://github.com/Loukyuu1120/115-Hyper/blob/main/docker-compose.full.yml)：

```bash
mkdir -p config strm browser-data
docker compose -f docker-compose.full.yml config --quiet
docker compose -f docker-compose.full.yml pull
docker compose -f docker-compose.full.yml up -d
```

两个容器在同一个 Compose 里，启动后会自动接入，不用填地址。没接上时，到「扩展插件库 → 浏览器模块」点「手动部署」，填 `http://115hyper-browser:5072` 连接。

也可以不用这份文件，挂载 Docker socket 后在页面上「一键添加」，由 115Hyper 自动部署和更新浏览器容器。

## 端口与目录

| 配置 | 用途 |
| --- | --- |
| `9527` | Web 控制台、API、STRM 播放回调 |
| `7259` | Emby 反代入口，播放器应连接这个端口（或它的外部反代地址） |
| `8098` | [HyperStage 放映台](../features/stage)，默认关闭；不用可以不映射 |
| `./config:/config` | 数据库、账号与插件数据，更新时必须保留 |
| `./strm:/strm` | 生成的 STRM，需要让 Emby 能读到 |
| `/var/run/docker.sock`（可选） | 页面一键更新、自动部署浏览器模块需要；权限较高，按需挂载 |

::: warning 同机 Emby 的地址
Emby 和 115Hyper 在同一台 NAS 上时，上游地址填宿主机局域网 IP，例如 `http://192.168.1.10:8096`。容器里的 `localhost` 指的是容器自己。
:::

## 群晖 Container Manager

在「Container Manager → 项目 → 新增」里选择存放 Compose 的目录创建项目，之后都从这个项目启动、停止和重建，避免重复创建同名容器。

用群晖自带反向代理提供 HTTPS 时：

| 位置 | 示例 |
| --- | --- |
| 来源 | `HTTPS`，域名 `emby.example.com`，端口 `8920` |
| 目的地 | `HTTP`，主机 `localhost`，端口 `7259` |
| 自定义标题 | 添加 WebSocket 预设 |
| 115Hyper 播放器对外地址 | `https://emby.example.com:8920` |

## 授权

首次打开为**只读模式**：可以浏览和播放，不能添加 115 账号、新建任务、订阅、整理或改设置。授权在 [爱发电](https://afdian.com/item/6750e3e2ebb611f19e26525400c8052f) 购买，一次性买断。

付款后在爱发电「我的订单」里复制订单号，到新手向导第 1 步，或右上角头像 → 授权里粘贴激活（填授权码也可以）；激活需要联网一次。
