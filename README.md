<p align="center">
  <img src="assets/logo.svg" width="112" alt="115Hyper" />
</p>

<h1 align="center">115Hyper</h1>
<p align="center"><b>Emby × 115 一站式解决方案</b></p>
<p align="center">发现 · 订阅 · 下载 · 整理 · 入库 · 播放，全流程打通</p>

---

## 功能

- **115 STRM 同步**：十万级媒体库分钟级全量、秒级增量；生活事件实时同步；支持单目录即时生成、接管其他项目生成的 STRM
- **Emby 302 直连**：反代 Emby，播放直接走 115 直链；可按 Emby 用户设置直连或中转
- **云盘整理**：识别、重命名、分类入库；洗版规则、AI 辅助识别、失败自动接管
- **资源发现与订阅**：TMDB 推荐与探索、盘搜 / TG 频道 / 观影 / 不太灵 / RE0 聚合搜索，订阅自动转存缺集
- **下载**：PT 站点聚合搜索与订阅，qBittorrent / Transmission / 115 离线
- **115 工具**：多账号（扫码 / Cookie / 开放平台授权）、分享转存或直接生成 STRM、跨号秒传、阿里云盘秒传、回收站与离线任务定时清理
- **联动清理**：Emby 删除联动删除网盘文件与 STRM
- **通知与机器人**：Telegram / 企业微信 / 飞书 / QQ(OneBot) / IYUU / Webhook，机器人里直接搜索、订阅
- **智能助手**：自然语言找片、下载、整理
- **更多**：海报墙与刮削、任务中心、实时日志、备份恢复、二步验证、隐私模式、页面一键更新、手机端适配

## 快速开始

1. 下载本仓库的 [`docker-compose.yml`](docker-compose.yml)，按注释修改 `PS_PUBLIC_BASE_URL`、账号密码和挂载目录
2. 启动：

   ```bash
   docker compose up -d
   ```

3. 浏览器打开 `http://<本机IP>:9527`，按控制台的「上手清单」依次完成：登录 115 账号 → 配置 TMDB → 创建 STRM 同步 → 接入 Emby

## 浏览器模块（可选）

RE0 资源、不太灵滑块验证需要浏览器模块（FlareSolverr + 反检测浏览器，约 1.5 GB），不用这两项可以不装。

- 挂载了 `/var/run/docker.sock`：在「扩展插件 → 扩展插件库 → 浏览器模块」点「一键添加」，自动拉镜像、部署、填好地址
- 手动部署：

  ```yaml
  services:
    flaresolverr:
      image: ghcr.io/flaresolverr/flaresolverr:latest
      container_name: 115hyper-flaresolverr
      restart: unless-stopped
    115hyper-browser:
      image: ghcr.io/loukyuu1120/115hyper-browser:latest
      container_name: 115hyper-browser
      restart: unless-stopped
      depends_on: [flaresolverr]
      shm_size: "1gb"
      environment:
        FLARESOLVERR_URL: http://115hyper-flaresolverr:8191/v1
      ports:
        - "8099:8099"
      volumes:
        - ./browser-data:/data
  ```

  也可以直接用仓库里的 [`docker-compose.browser.yml`](docker-compose.browser.yml)。启动后在页面填 `http://宿主机IP:8099`。只在内网使用，不要把 8099 暴露到公网。

## 授权激活

首次打开为只读模式（能浏览、播放）。获取授权码后，在右上角头像 → 授权 中填写激活；激活需联网一次，之后断网 15 天内照常使用。
更换机器请联系作者解绑后重新激活。

## 更新

- 挂载了 `/var/run/docker.sock` 时：右上角头像 → 检查更新 → 一键更新
- 或手动：

  ```bash
  docker compose pull && docker compose up -d
  ```

## 说明

- 镜像：`ghcr.io/loukyuu1120/115hyper`（`latest` 为最新版）
- 本项目不开源，仓库仅提供使用说明与部署示例；问题与建议请提 [Issue](../../issues)
- 仅供个人学习交流，请遵守 115 网盘及各站点的使用条款
