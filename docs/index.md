---
layout: home
hero:
  name: 115Hyper
  text: 把 115 网盘接进你的 Emby 媒体库
  tagline: 发现资源 → 订阅与下载 → 云盘整理 → STRM 入库 → 302 播放，一个控制台打通全流程；内置能直接动手的 AI 助手，一句话找片、下载、整理。
  image:
    src: /logo.svg
    alt: 115Hyper
  actions:
    - theme: brand
      text: 安装部署
      link: /guide/installation
    - theme: alt
      text: ✦ AI 助手
      link: /features/ai
    - theme: alt
      text: 快速了解
      link: /guide/
    - theme: alt
      text: GitHub
      link: https://github.com/Loukyuu1120/115-Hyper
features:
  - icon: ✦
    title: AI 助手，一句话办事
    details: 接入 DeepSeek、通义千问、OpenAI、Ollama 等任意兼容模型。「帮我找沙丘2 的 4K 种子」「处理整理失败的资源」——它会直接调用控制台功能完成，也能在 Telegram / 企业微信里对话，或通过 MCP 交给 Claude、Cursor 操作。
    link: /features/ai
  - title: 不占本地硬盘
    details: 影片留在 115，本地只放几 KB 的 STRM 和元数据，几十 TB 的片库也能放进一台小 NAS。
    link: /guide/strm
  - title: 302 直连播放
    details: 播放器直接从 115 拉流，NAS 只做调度；需要时可按用户切换到服务器中转。
    link: /guide/emby
  - title: HyperStage 放映台
    details: 自带的 Emby 协议服务端。不装 Emby，也能用 Infuse、VidHub 或浏览器直接看，播放同样直连 115；已有 Emby 的媒体库可以直接导入。
    link: /features/stage
  - title: 新片自动入库
    details: 监听 115 生活事件，网盘里有新文件几秒内生成 STRM 并通知 Emby 刷新。
    link: /guide/strm
  - title: 云盘智能整理
    details: TMDB 中文识别、二级分类、洗版替换、垃圾清理，整理前可先预览；搜不到时交给 AI 识别，失败的可由 AI 自动接管。
    link: /features/organize
  - title: 找片、订阅、追番
    details: 盘搜与 TG 聚合搜索、按集补缺的资源订阅、PT 订阅、新番放送与追番。
    link: /features/resources
  - title: WebDAV 与音乐服务
    details: 网盘目录用 WebDAV 挂给播放器，115 上的音乐用 Subsonic 客户端听，都不占本机带宽。
    link: /features/gateway
  - title: 插件按需启用
    details: 浏览器模块、短剧中心、PT 签到、天翼云盘、移动云盘、PikPak、AI 超分等，不用的不占资源。
    link: /plugins/
---
