# Changelog

格式遵循 Keep a Changelog；版本号遵循 SemVer。2.20.0 是功能点化重构后的首个版本（全新仓）；3.0.0 起品牌由 SteamKit 更名为 SteamPlus，主脚本源切换到组织上游仓库。

## [3.1.0] - 2026-12-31

### Added
- 新增「杉果平台增强」模块 `sonkwo`（功能点 `sonkwo.enhance`，默认开启）：特惠雷达逐款比对 Steam 国区史低、订单记录导出 CSV/JSON、消费与折扣分析、搜索页史低徽标；命中 `www.sonkwo.cn` / `www.sonkwo.hk`。
- 新增三个独立仓库外部脚本模块（各 1 个功能点，默认关闭）：PS Plus 会免叠加层 `psplus`、Steam 整理助手 `tidy`、KeyScanDumper `keyscan`；构建期由 `build/vendor-deps.mjs` 从各自 GitHub 仓库拉取并写入 `vendor-lock.json` 指纹（`via=external-repo`，来源清单含仓库地址）。`tidy` 与 `keyscan` 会写入 Steam 账户（批量忽略、移出库、批量激活 Key），标记 `risk: account-write`。
- 新增页面规则：`sonkwo`、`keyshop`（Fanatical / Humble Bundle / DailyIndieGame）、`givee`（Givee / GamesForFarm）、`community.group`（社区群组页）。
- 新增扩展内「帮助」页面（`src/ui/help.html`）：功能点总览、外部脚本库与仓库链接、开关与「需刷新」机制说明、账号写操作风险提示、许可与隐私、常见问题；设置中心与弹窗均加入口。
- 浏览器冒烟新增场景 8 / 9：杉果页默认注入 `m-sonkwo`；Steam 商店页与 Key 商店页默认 0 注入 `m-psplus` / `m-tidy` / `m-keyscan`，逐项开启后刷新即注入、再次关闭后回到 0 注入；帮助页渲染与设置页 / 弹窗入口接线（点击确实打开 `help.html`）。

### Changed
- 注册表规模：35 个模块 / 110 个功能点 / 32 类页面。
- `__SF_STATE__` 包状态改为按全部链的 pack 生成（原实现只覆盖旧 scripts-meta 的包 id，新脚本包的启停守卫读不到状态）。
- 后台 GM 跨域代理的凭据域从「仅 Steam 域」扩展到脚本实际使用的登录域（杉果、Givee / GamesForFarm），避免登录态请求被静默去凭据。
- 打包层静态注入（`gm-prime.js` 与内核 `content/boot.js`）的匹配域改为由链匹配规则派生，新域名无需再手工维护清单；`gm-prime.js` 覆盖新业务域，避免脚本写入页面 `localStorage` 的敏感键被页面脚本读取。

## [3.0.0] - 2026-12-31

### Added
- 上游接入层重写（`build/upstream-config.mjs` + `build/sync-upstream.mjs`）：主脚本源改为组织上游仓库 `steamplus-kit/steam-scriptcat-scripts`（按目录领域组织），旧 `SteamKit-Crx/ext` 仅提供已 vendored 的依赖库、资源包、GM 垫片与 loopback 兼容脚本；`@require` / `@resource` 按映射表解析到本地依赖，缺失依赖在构建期显式报错。
- 第三方 CDN 依赖本地缓存（`build/vendor-deps.mjs` + `upstream/vendor/`）：JSZip 3.9.1、heic2any 0.0.4 落盘并写入 `vendor-lock.json` 指纹，构建默认可离线复现。
- 新增 6 个 Steam 域脚本模块（各含 1 个功能点，链级注入、全关即 0 注入）：云存档下载 `cloud`、指南编辑器 `guide`、展柜上传器 `showcase`、收藏夹管理器 `collection`、笔记管理器 `notes`、库存增强（第三方归档）`inventory`；需自建 Hub 服务或写入账户的 4 项默认关闭。
- 新增页面规则：`store.cloud`（账户云存档）、`community.guide`（指南编辑）、`community.any`（社区兜底）。
- `upstream/sources.json` 改为由 `build/sources.mjs` 从实际解析结果生成（源文件指纹、版本、打包体积），消除手写清单漂移。
- 一条命令调试构建 `npm run debug`（`build/debug.mjs`）：依赖缓存 → 来源清单 → 注册表/i18n/NOTICE → 总校验 → 单测 → 调试包 + zip → Chrome / Edge 双通道 CDP 冒烟与截图报告。

### Changed
- 品牌层更名：扩展名、manifest、设置中心与弹窗文案、`_locales`、NOTICE、构建产物目录（`steamplus-crx-<版本>-debug`）统一为 **SteamPlus**；内部命名空间（`SK.*`、`sk.v2`、`--sk-*`、`__SK_*`）与既有功能点 id 保持不变，已安装用户的开关状态与更新链路不受影响。
- 上游脚本基线整体抬升到组织上游最新版：游戏库收藏分析 2.62.1、家庭库分析 2.44.0、购物车增强 1.10.0、社区市场增强 3.10.4、个人主页美化 1.24.0、个人日历 1.17.0、Steam AI Agent 2.2.0 等；全部功能点门控补丁在新版源码上重新命中校验。
- 注册表规模：31 个模块 / 106 个功能点 / 28 类页面。

## [2.20.0] - 2026-12-23

### Added
- 全新架构：按「页面 → 模块 → 功能点」三级组织，100 个功能点可独立开关（25 个模块 / 25 类页面）。
- HUD 功能计数浮标（只读）：显示本页已打开 / 已加载的功能点数，点开查看各功能点状态、「需刷新」标签与「立即刷新」入口；开关统一在设置中心 / 弹窗操作。
- 双轨生效分级与刷新提示：`effect-policy.js` 区分 `live`（即时显隐）与 `reload`（源头按需加载、刷新页面后完全生效）；针对 `reload` 差异提供页内右上角刷新提示卡（立即刷新 / 稍后）、HUD 琥珀胶囊与待刷新面板、设置页/弹窗琥珀横幅与「立即刷新当前页」按钮、工具栏角标琥珀色计数四重一致反馈。
- FAB Dock 浮动按钮编排器（`src/content/fab-dock.js`）：关联功能点的浮动按钮随开关即时显隐，剩余可见按钮自 HUD 上方紧凑重排，消除固定 bottom 空洞、重叠与遮挡 HUD。
- 设置中心：当前页面 / 按页面 / 关于 三页签，模块手风琴 + 模块三态总开关 + 本页全开/全关。
- 样式体系：`--sk-*` 设计令牌（SGLV 工业风为基线）+ store / community / tools 三套域 profile。
- 统一数据层 `SK.data`、事件总线 `SK.bus`、诊断 `SK.diag`、扩展包入口 `src/extensions/`。
- 多语言：`SK.t()` + zh-CN / en-US 语言文件；设置层与扩展文案多语言。
- 许可：全仓 MIT；`NOTICE` 逐模块标注作者与来源（含原 GPL-3.0 的 family 模块重授权记录）。
- 新接入 3 个脚本：steam-tag-filter、Steam-Registerkey-Enhancer、Steam-Wishlist-Enhancer。

### Changed
- 开关单位从「脚本包」改为「功能点」；原 `sf_script_state` 一次性迁移到 `sk.v2`。
- 注入门控升级为「链级动态注册 + 实时样式显隐桥 + 构建期入口函数级补丁 + 生效分级」：链级 `chrome.scripting` 按页面链增量注册；实时桥同步功能点开关与 `display: none !important` 样式表（live 项关闭即隐）；`build/feature-gates.mjs` 入口补丁 + `src/core/effect-policy.js` 生效分级（live / reload）+ `bootMap` 启动快照双向比对。
- 上游同步更新：好友动态社交中心升级至 `steam-activity-modern.user.js` **v4.44.0** 并同步 Social Center **3.13.1** 依赖库（幂等包装 `__SF_REQ__["social-center"]`）；徽章卡片视图升级至 `steam-badges-card-view.user.js` **v1.35.3**，为 `/badges` 页提供 `badges.grid` 关闭时跳过主脚本主体、刷新后回退 Steam 原生徽章列表的能力（原生行 `display` 恢复 `block`）。
- 视觉细节：设置页功能点名称与「需刷新」徽章同行不折行；徽章卡片待刷新显示琥珀描边；点击「需刷新」徽章不误触开关；FAB Dock 将徽章页快捷键提示条右移避让 HUD。
- 上游 24 包与 3 个新脚本全量接入：28 条业务链 + 2 条共享资源链由 `build/sync-upstream.mjs` 同步并保留 `gm-shim`、请求插件与资源表（仅剔除旧 `state-precheck.js`）；GM 跨域请求桥 `gm-proxy.js` 兼容 `msg.details` 载荷与中止信号。
- live 功能点关闭立即隐藏对应 UI 与关联浮动按钮、开启即时恢复；reload 功能点变更后进入「待刷新」状态，刷新后从启动源头按需加载，`stateOf` 结合启动快照与实时开关展示真实状态。
- 图标恢复旧版 Edge 商店上线蓝黑立体 S（`mark.svg` 母版生成 16/32/48/128 PNG），移除工具箱图标生成器。
- 弹窗按页面模块手风琴折叠：多模块页面默认收起为模块头（模块总开关一眼可见），下方「其他页面模块」折叠区默认收起内部模块；未命中任何页面规则时回落展示全部 25 模块 / 100 项开关。
- HUD 与弹窗计数对齐当前页真实注入范围（跨页生效项开关保留但不计入当前页已加载分母），设置页 UI 文案全部接入多语言包（消除 `ui.hud.*` 原文 key），视觉降噪：CSS 三角替代字体符号、移除行内重复作者徽章与 eager 标签（改为轻量 `· 作者` 文本署名）。
- 调试打包：`node build/debug-pack.mjs`（或 `npm run pack:debug`）一键同步上游、编译门控、打包上游 vendor 并输出 `dist/steamkit-crx-2.20.0-debug/` 与同名 `.zip`。

### Removed
- HUD 浮标内的功能点开关：旧 HUD `.sw` 只修改隔离世界 `flags` 内存标志，无法卸载上游已执行的业务脚本与入口函数，造成「开关不管用」的错觉。HUD 现改为只读状态面板，开关统一收口到设置中心 / 弹窗，配合 `live` 即时显隐与 `reload` 刷新提示做到所见即所得。
- 旧的按脚本开关界面与 `__SF_SCRIPTS__` 静态元数据（由 `features.index.json` 取代）。