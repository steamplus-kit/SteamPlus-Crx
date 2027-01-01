<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../.github/banner/zh-dark.webp">
    <img src="../../.github/banner/zh-light.webp" alt="SteamPlus：增强 Steam 商店与社区的模块化 Chrome / Edge 扩展" width="100%">
  </picture>
</p>

<p align="center">
  <a href="../../README.md">English</a> |
  <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://steamplus.cn"><img alt="官网" src="https://img.shields.io/badge/%E5%AE%98%E7%BD%91-steamplus.cn-66c0f4"></a>
  <a href="../../LICENSE"><img alt="许可证" src="https://img.shields.io/badge/license-MIT%20%2F%20GPL-3.0-blue"></a>
</p>

<p align="center">
  增强 Steam 商店与社区的 Chrome / Edge 扩展，每项功能都可以单独开关。
</p>

## 功能

- **商店**：分析游戏库和愿望单，在购物车里比价，查看入库与消费记录。
- **社区**：聚合市场挂单，用卡片查看徽章，管理好友，改进动态页和个人主页。
- **其他站点**：增强 SteamDB、Nexus Mods、Epic、EA 和杉果。
- **单独开关**：可以开关单项功能、整个模块，或当前页面的全部功能。
- **页面状态**：查看哪些功能已开启、已加载，哪些需要刷新页面。
- **可选外部脚本**：按需开启 PS Plus 会免叠加层、Steam 整理助手或 KeyScanDumper。

## 安装

从[官网](https://steamplus.cn/)下载本地包（`SteamPlus-local.zip`，安装教程见[帮助中心](https://steamplus.cn/help/)）或用 `bun run pack:local` 自行构建，再加载解压目录：

1. 把压缩包解压到一个固定文件夹（后续更新重复解压覆盖同一目录即可）。
2. 在 Chrome 打开 `chrome://extensions`，或在 Edge 打开 `edge://extensions`。浏览器版本需为 111 或更高。
3. 打开开发者模式，选择加载已解压的扩展程序。
4. 选择解压目录（本地构建产物为 `dist/local/steamplus-<version>-local`）。

本地包会自动检查自建更新源并提醒新版本；Chrome 和 Edge 应用商店版本另行上架，敬请期待。手动构建外壳可运行 `bun run build` 后加载 `apps/extension/.output/chrome-mv3`。

不要同时在用户脚本管理器里运行相同的脚本，否则会重复注入。

## 开始使用

1. 打开一个 Steam 页面。右下角的胶囊会显示已开启和已加载的功能数。
2. 点击工具栏图标，开关当前页面的功能；也可以打开设置中心管理全部功能。
3. 功能标有「需刷新」时，刷新页面。
4. 打开**帮助**，查看哪些功能会写入你的账户。

部分会操作账户或市场挂单的功能默认开启，包括批量激活 Key、批量领取免费许可和重新上架。请关闭不需要的功能。

## 开发

需要 [Bun](https://bun.sh) 1.4 或更高版本。所有命令都在存储库根目录运行。

以下命令只需要本存储库：

```sh
bun install
bun run dev
bun run build
bun run typecheck
bun test
```

打包和完整测试还会读取以下目录，请把它们放在本存储库旁边：

| 目录 | 提供的内容 | 覆盖变量 |
| --- | --- | --- |
| [`steam-scriptcat-scripts`](https://github.com/steamplus-kit/steam-scriptcat-scripts) | 主要用户脚本（愿望单仅用 Sidebar 和 Helper 两个正源） | `SP_UPSTREAM_DIR` |
| [`steam-namespace`](https://github.com/steamplus-kit/steam-namespace) | 共享库 | `SP_NAMESPACE_DIR` |
| [`SteamKit-Crx/ext`](https://github.com/steamplus-kit/SteamKit-Crx) | 内置依赖库、数据和 GM 垫片 | `SP_LEGACY_EXT_DIR` |

三个依赖仓库均已公开，任何开发者克隆到本存储库旁即可构建完整的扩展包。

```sh
bun run pack:debug
bun run debug
```

通过环境变量 `SP_UPDATE_FEED_URL=<https 清单地址>`（以及可选的 `SP_UPDATE_DOWNLOAD_URL`、`SP_UPDATE_HELP_URL`、`SP_UPDATE_SITE_URL`）运行 `bun run pack:local`，生成带 `local-update.json` 自动更新配置的本地包 `dist/local/SteamPlus-local.zip`（源码不内置更新源地址，也可放在不提交的 `.env.local` 中由 Bun 自动读取）；`bun run pack:store` 生成不含自动更新检查的应用商店包。`bun run debug` 会重新生成文件、运行校验和测试、在 `dist/` 中生成文件夹与 ZIP，再用 Chrome 和 Edge 测试。用 `bun run debug:no-browser` 可跳过浏览器，用 `bun run debug:offline` 可禁止联网。

`bun run dev` 会启动 WXT 并自动打开已加载开发版扩展的 Chrome 或 Edge。如需指定浏览器路径，可设置 `CHROME_PATH`（或 `EDGE_PATH`）；设置 `SP_DEV_NO_BROWSER=1` 可跳过自动启动。

浏览器测试同样会在 Windows、macOS 和 Linux 的常见安装位置查找 Chrome 和 Edge，并支持通过 `CHROME_PATH` 覆盖。

修改代码前请阅读 [ARCHITECTURE.md](../../ARCHITECTURE.md)，协作规则见 [AGENTS.md](../../AGENTS.md)。问题和建议请提交到 [GitHub Issues](https://github.com/steamplus-kit/SteamPlus-Crx/issues)。

## 许可证

本仓自有代码使用 [MIT 许可证](../../LICENSE)。[NOTICE](../../NOTICE) 列出了每个内置脚本的作者、来源和许可证。

家庭库模块保留其上游脚本的原始许可 [GPL-3.0](../../LICENSE-GPL-3.0)，因此整个扩展包以 GPL-3.0 提供。PS Plus 会免叠加层、Steam 整理助手和 KeyScanDumper 由 oXnMe 维护，使用 MIT 许可证。
