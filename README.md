# SteamPlus CRX

按**功能点**开关的 Steam 商店 / 社区增强扩展，兼容 Chrome 与 Edge（Manifest V3）。**3.0.0** 起品牌由 SteamKit 更名为 **SteamPlus**（官网 <https://steamplus.cn>），主脚本源切换到组织上游仓库 [`steamplus-kit/steam-scriptcat-scripts`](https://github.com/steamplus-kit/steam-scriptcat-scripts)：35 个模块 / 110 个功能点 / 32 类页面，每个功能点可单独开关，页面上用 HUD 浮标显示「本页已打开 N 项 · 已加载 M 项」。**3.1.0** 起新增「杉果平台增强」与三个独立仓库外部脚本（PS Plus 会免 / Steam 整理助手 / KeyScanDumper），并在扩展内提供帮助页面。

- 许可证：**MIT**（见 `LICENSE`；逐模块作者与来源见 `NOTICE`）
- 注册表（唯一数据源）：`features.index.json`
- 设计文档：`docs/`（分析稿 / 实现方案 / 落点规划 / 架构加固与扩展点）

## 特性

- **功能点级开关**：设置中心按「页面 → 模块手风琴 → 功能点」组织；模块有三态总开关，功能点可单独开关，另有「本页全开 / 本页全关」。
- **按页面注入**：只注册当前页面命中且已启用的功能点；`lazy` 功能点点击后才注入，`idle` 功能点首屏后空闲注入。
- **HUD 只读状态浮标**：右下角胶囊显示本页已打开 / 已加载的功能点数（有待刷新项时变琥珀色并显示「待刷新 n」），点开查看各功能点状态与「需刷新」标记；**不在 HUD 内提供开关**，开关统一在设置中心 / 工具栏弹窗调整。
- **双轨生效分级（live / reload）**：`live` 关闭即时隐藏关联 DOM / FAB / 样式；`reload`（涉及上游页面骨架重构，如 `activity.filter`、`activity.lightbox`、`badges.grid`）在启动快照 `bootMap` 上做双向差异比对，差异即标记「待刷新」，刷新后从源码入口直接跳过对应函数或脚本主体。
- **FAB Dock 浮动按钮编排**：好友动态右下角浮动圆钮随功能点开关即时显隐，剩余可见按钮自 HUD 胶囊上方紧凑重排，消除上游固定定位产生的空洞、重叠与遮挡。
- **上游最新基线**：主脚本直接取组织上游仓库最新 `.user.js`（游戏库收藏分析 2.62.1、家庭库分析 2.44.0、购物车增强 1.10.0、社区市场增强 3.10.4、好友动态社交中心 4.44.0、徽章分析增强 1.35.3 等），构建期按脚本头 `@match` / `@run-at` / `@require` / `@resource` 解析依赖。
- **样式统一**：`--sk-*` 设计令牌 + `store / community / tools` 三套域 profile。
- **可扩展**：`SK.define / SK.data / SK.pages / SK.bus / SK.theme / SK.diag`；新功能可整包放进 `src/extensions/<pack>/`。
- **多语言**：`SK.t()` + `src/i18n/zh-CN.json`、`en-US.json`。
- **扩展内帮助页面**：设置中心与弹窗均可打开（`src/ui/help.html`），列出功能点总览、外部脚本库与仓库链接、开关与「需刷新」机制、账号写操作风险提示、许可与隐私、常见问题。

> 内部命名空间（`SK.*`、`sk.v2` 存储键、`--sk-*` 令牌、`__SK_*` 全局、既有功能点 id）在 3.0.0 保持不变，已安装用户的开关状态与更新链路不受影响；仅品牌层（扩展名、manifest、UI 文案、`_locales`、NOTICE、构建产物目录）更名为 SteamPlus。

## 目录

```
features.index.json     功能点注册表（110 项 / 35 模块 / 32 页面规则）
src/core/               注册表(生成) · flags · gate · bus · diag · i18n · pages
src/platform/           chrome.* 适配（唯一接触 chrome API 的层）
src/theme/              tokens.css + profiles/{store,community,tools}.css
src/ui/                 popup / settings / about / help
src/i18n/               zh-CN.json · en-US.json
src/background/         后台 ESM（chains.js 为构建生成）
upstream/               sources.json（构建生成）· vendor/（第三方 CDN 依赖缓存 + 指纹锁）
build/                  upstream-config · sync-upstream · sources · registry · i18n · notice · verify · debug-pack · debug
scripts/                verify-browser-cdp.mjs（真实浏览器端到端冒烟）
tests/                  node --test 用例
```

## 上游来源

| 用途 | 来源 | 说明 |
| --- | --- | --- |
| 主脚本 | `steamplus-kit/steam-scriptcat-scripts`（本地 `../steam-scriptcat-scripts`） | 按目录领域组织，脚本头即元数据 |
| 依赖库 / 资源包 / GM 垫片 / loopback | 旧扩展产物树 `../SteamKit-Crx/ext` | 只读；已 vendored 的 `data/req-*.js`、`data/res-*.js`、`gm-shim.js` 等 |
| 自家共享库 | `steamplus-kit/steam-namespace`（本地 `../steam-namespace`） | `libs/*.lib.js` 构建期重新做幂等包装 |
| 新上游未收录脚本 | 旧用户脚本仓 `../steam-userscripts` | 仅 `tagfilter`、`wishlistpage` 两个模块 |
| 第三方 CDN 库 | `upstream/vendor/`（`build/vendor-deps.mjs` 落盘 + 指纹锁） | JSZip 3.9.1、heic2any 0.0.4 |
| 独立仓库外部脚本 | `steamplus-kit/steam-psplus-overlay`、`steamplus-kit/steam-tidy`、`steamplus-kit/steam-keyscan-dumper` | 作者 oXnMe；构建期拉取并写入指纹锁，来源清单标 `via=external-repo` |

目录均可用环境变量覆盖：`SP_UPSTREAM_DIR` / `SP_LEGACY_EXT_DIR` / `SP_LEGACY_US_DIR` / `SP_NAMESPACE_DIR`。

## 外部脚本库（独立仓库）

三个由原作者 oXnMe 独立维护的脚本，构建期从各自 GitHub 仓库拉取并锁定 sha256 指纹（内置版本随构建固定，不随扩展自动更新）：

| 模块 | 功能点 | 命中页面 | 默认 | 风险 |
| --- | --- | --- | --- | --- |
| PS Plus 会免叠加层 `psplus` | `psplus.overlay` | Steam 商店 | 关闭 | 只读 |
| Steam 整理助手 `tidy` | `tidy.tools` | Steam 商店 / 社区群组 / Givee / GamesForFarm | 关闭 | 写入账户 |
| KeyScanDumper `keyscan` | `keyscan.dump` | Fanatical / Humble Bundle / DailyIndieGame | 关闭 | 写入账户 |

三者均为「一个脚本 = 一个模块 = 一个功能点」的链级注入：该功能点关闭时整条链不注册，刷新页面后 0 字节注入。`tidy` 与 `keyscan` 涉及批量忽略、移出库、批量激活 Key 等账户写操作，默认关闭并标记 `risk: account-write`；`tidy` 还可连接本机 ASF IPC（形如 `http://127.0.0.1:1242`），地址与密码由使用者自行填写。

「杉果平台增强」`sonkwo`（功能点 `sonkwo.enhance`）来自组织上游仓库，默认开启，命中 `www.sonkwo.cn` / `www.sonkwo.hk`。

## 开发

```bash
npm run debug            # 一条命令：依赖缓存 → 来源清单 → 生成物 → 校验 → 单测 → 调试包 + zip → Chrome/Edge 冒烟与截图报告
npm run debug:offline    # 同上，但禁止联网（第三方依赖必须已在 upstream/vendor/）
npm run debug:no-browser # 只到调试包 + zip，不起浏览器

node build/vendor-deps.mjs   # 缺失时下载第三方 CDN 依赖并写入 vendor-lock.json
node build/sources.mjs       # 由实际解析结果生成 upstream/sources.json
node build/registry.mjs      # 生成 src/core/registry.generated.js
node build/i18n.mjs          # 生成 i18n 文案 + _locales
node build/notice.mjs        # 生成 NOTICE
node build/verify.mjs        # 总校验（注册表/来源/生成物/NOTICE/i18n/主题/许可/分层）
npm test                     # node --test
npm run pack:debug           # 只出 dist/steamplus-crx-<版本>-debug/ 与同名 .zip
```

要求 Node ≥ 20；构建脚本只用 `node:` 内置模块，不引入第三方依赖。

调试包可直接解压到 Chrome / Edge「加载已解压的扩展程序」，或用 `npm run debug` 自动拉起独立临时浏览器实例跑端到端冒烟（截图与报告输出到 `dist/debug-report/`）。

## 许可

MIT。上游来源与作者见 `NOTICE`（由 `build/notice.mjs` 从 `features.index.json` + `upstream/sources.json` 生成，勿手改）。
其中 `family` 模块原为 GPL-3.0，作者 SmallRob 于 2026-12-23 改为 MIT 统一授权。
三个外部仓库脚本（`psplus` / `tidy` / `keyscan`）由 oXnMe 维护、同样以 MIT 授权随构建内置，原始仓库地址见 `NOTICE` 与扩展内帮助页。
