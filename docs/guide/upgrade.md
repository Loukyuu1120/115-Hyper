# 更新与备份

## 更新提示

- 右上角头像菜单的版本卡片会显示「有新版本」，可手动「检查更新」。
- 挂载了 Docker socket 时可以「一键更新」。
- 页面开着时容器升级，顶部会提示刷新页面。
- 升级后第一次打开控制台会弹出本次更新内容；版本卡片里随时可以「查看更新日志」。

## 手动更新

```bash
docker compose pull
docker compose up -d
```

使用 `docker-compose.full.yml` 时：

```bash
docker compose -f docker-compose.full.yml pull
docker compose -f docker-compose.full.yml up -d
```

::: tip 新增端口要自己加
更新镜像不会改你的 Compose 文件。要用后来新增的功能，比如 [放映台](../features/stage) 的 `8098` 端口，需要自己在 `ports` 里补上，再运行 `docker compose up -d`。
:::

内置插件随镜像更新，升级后自动替换程序与界面文件，插件的配置和记录会保留。

## 备份

- 需要保留：Compose 文件、`config`、`strm`，以及使用浏览器模块时的 `browser-data`。
- 数据库请在停止服务后复制，或用应用内的备份功能；不要只复制正在写入的 SQLite 主文件。
- 更新前记下当前镜像 digest，出问题时可以用原镜像和备份回滚。

::: danger
`docker compose down -v` 会删除命名卷，不要作为日常更新步骤。
:::
