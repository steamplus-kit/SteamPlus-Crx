# SteamKit CRX

按**功能点**开关的 Steam 商店 / 社区增强扩展，兼容 Chrome 与 Edge（Manifest V3）。从 **2.20.0** 起为全新架构：100 个功能点 / 25 个模块 / 25 类页面，每个功能点可单独开关，并在页面上用 HUD 浮标显示「本页已打开 N 项 · 已加载 M 项」。

- 许可证：**MIT**（见 `LICENSE`；逐模块作者与来源见 `NOTICE`）
- 注册表（唯一数据源）：`features.index.json`
- 设计文档：`docs/`（分析稿 / 实现方案 / 落点规划 / 架构加固与扩展点）

## 特性

- **功能点级开关**：设置中心按「页面 → 模块手风琴 → 功能点」组织；模块有三态总开关，功能点可单独开关，另有「本页全开 / 本页全关」。
- **按页面注入**：只注册当前页面命中且已启用的功能点；`lazy` 功能点点击后才注入，`idle` 功能点首屏后空闲注入。
- **HUD 只读状态浮标**：右下角胶囊显示本页已打开 / 已加载的功能点数（有待刷新项时变琥珀色并显示「待刷新 n」），点开查看各功能点状态与「需刷新」标记；**不在 HUD 内提供开关**，开关统一在设置中心 / 工具栏弹窗调整（单一事实源，避免双入口状态撕裂）。
- **双轨生效分级（live / reload）**：
  - `live` 功能点：关闭即时隐藏关联 DOM / FAB / 样式，开启即时恢复，无需刷新。
  - `reload` 功能点（涉及上游页面骨架重构，如 `activity.filter` 动态筛选、`activity.lightbox` 截图灯箱、`badges.grid` 徽章卡片视图基座）：在启动快照 `bootMap` 上做双向差异比对，差异即标记「待刷新」。页内右上角弹出琥珀色刷新提示卡（「稍后」/「立即刷新页面」），设置页与弹窗同步出现「需刷新后生效」横幅与「立即刷新当前页」按钮，工具栏角标同步变为琥珀色 `#d97706` 并显示待刷新数量；刷新后从源码入口直接跳过对应函数或脚本主体，保证关闭后 DOM 中不再创建相关节点。
- **浮动按钮 Dock 动态编排（FAB Dock）**：好友动态右下角 6 枚浮动圆钮（以及愿望单、AI 等浮动入口）随功能点开关即时显隐，剩余可见按钮自 HUD 胶囊上方 `10px` 起向上紧凑累加重排（间距 60px = 50px 按钮 + 10px 间距，右对齐 `right: 18px`），消除上游固定 `bottom: 30/90/150/...px !important` 产生的空洞、重叠与遮挡 HUD 问题；自动避让滑出屏幕的抽屉把手与徽章页底部快捷键提示条。
- **上游最新基线**：好友动态社交中心 `steam-activity-modern.user.js` **v4.44.0**（SmallFork / SmallRob）+ Social Center **3.13.1** 依赖库 + Steam Social Core；徽章卡片视图 `steam-badges-card-view.user.js` **v1.35.3**（SmallRob）。
- **样式统一**：`--sk-*` 设计令牌（SGLV 工业风基线）+ `store / community / tools` 三套域 profile，圆角与组件刻度全局唯一。
- **可扩展**：`SK.define / SK.data / SK.pages / SK.bus / SK.theme / SK.diag`；新功能可整包放进 `src/extensions/<pack>/`。
- **多语言**：`SK.t()` + `src/i18n/zh-CN.json`、`en-US.json`。设置层与扩展自身文案多语言；上游脚本内文案不在 2.20 范围（后续逐模块迁移）。

## 目录

```
features.index.json     功能点注册表（100 项 / 25 模块 / 25 页面规则）
src/core/               注册表(生成) · flags · gate · bus · diag · i18n · pages
src/platform/           chrome.* 适配（唯一接触 chrome API 的层）
src/features/           模块适配层（门控 + ready 上报）
src/theme/              tokens.css + profiles/{store,community,tools}.css
src/ui/                 popup / settings / about
src/i18n/               zh-CN.json · en-US.json
src/modules/            上游产物（构建生成，git 忽略）
upstream/               sources.json（28 条来源）· patches · anchors
build/                  registry / i18n / notice / verify / …（零第三方依赖）
tests/                  node --test 用例
```

## 开发

```bash
node build/registry.mjs   # 生成 src/core/registry.generated.js
node build/i18n.mjs       # 生成 i18n 文案 + _locales
node build/notice.mjs     # 生成 NOTICE
node build/verify.mjs     # 总校验（注册表/来源/生成物/NOTICE/i18n/主题/许可/分层）
npm test                  # node --test
```

要求 Node ≥ 20；构建脚本只用 `node:` 内置模块，不引入第三方依赖。

## 许可

MIT。上游来源与作者见 `NOTICE`（由 `build/notice.mjs` 从 `features.index.json` + `upstream/sources.json` 生成，勿手改）。
其中 `family` 模块原为 GPL-3.0，作者 SmallRob 于 2026-12-23 改为 MIT 统一授权。