# Store Listing Copy (Simplified Chinese)

Ready-to-paste Chinese store form text for Chrome Web Store and Microsoft Edge Add-ons. Official sites: `https://steamplus.cn` and `https://steamkit.cn`.

## Name / 名称

- Chrome / Edge: `SteamPlus - Steam 商店与社区增强工具箱`（若商店提示重名或超长，可退用 `SteamPlus`；扩展包内 `manifest.name` 为 `SteamPlus`）

## Short description / 简短说明

Chrome Web Store short description (limit 132 chars):

```text
为 Steam 商店与社区打造的模块化增强工具箱：社区动态与社交中心、愿望单比价侧栏、徽章卡片增强等 113 项功能自由开关。
```

Microsoft Edge Add-ons short description (limit 256 chars):

```text
为 Steam 商店与社区打造的模块化增强工具箱：社区动态与社交中心（社交仪表、瀑布流动态）、双正源愿望单比价侧栏、徽章卡片增强等 35 大模块、113 项功能点自由开关，作者与许可证可追溯。
```

## Detailed description — Chrome Web Store (limit 16,000 chars)

```text
SteamPlus 是为 Steam 商店与社区打造的模块化浏览器扩展工具箱，将开源社区优质用户脚本按功能点封装为独立可开关的增强模块。当前版本包含 35 个模块、113 项功能点、32 类页面规则，每一项增强都可单独控制、清晰署名、来源可溯。

■ 核心亮点

【社区动态与社交中心】
基于正源脚本 steam-social-nexus（上游社区版本）集成，提供：
· 社交中心仪表：好友圈深度大盘、玩家画像、我的成就、好友数据、好友排行、成就排行等多维分析面板
· 瀑布流动态：瀑布流模式浏览好友动态，支持纯图视图与原图导出
· 动态筛选：按类型筛选好友动态，快速过滤不感兴趣的内容
· 游戏库速览：我的游戏与好友游戏库双列浏览，支持搜索、排序与核心标签筛选
· 布局切换：动态流单双列布局快速切换
· 截图查看：动态截图灯箱查看
· 好友悬浮面板：鼠标悬停快速查看好友信息
· 批量点赞：按类型批量点赞好友动态（涉及写入 Steam 账户操作，扩展内明确标注并以「默认关闭」提供，完全由用户自行决定开启）

【愿望单侧栏（仅依赖两个正源脚本）】
· 愿望单侧栏主脚本（Steam-Wishlist-Sidebar）默认开启：提供愿望单概览、打折/史低过滤、标签筛选、区域比价、价格趋势、排行榜、动态与批量管理面板
· 愿望单列表筛选助手（steam-wishlist-helper）作为独立模块提供，默认关闭，用户可按需开启

【更多领域模块（共 35 大模块）】
· 游戏库增强：游戏库分析、游戏库增强、家庭库分析等
· 入库与消费：入库与消费统计、激活码批量激活与数据导出（写账户功能明确标注）、退款辅助等
· 市场与商店：购物车增强、徽章卡片视图增强、点数商店增强、社区市场增强等
· 个人与社交：个人主页增强、好友管理器、好友社交工具、年度回顾、评测编辑器、收藏夹与笔记管理等
· 工具与扩展：云存档批量下载、指南编辑器、展柜上传器、个人日历等
· 第三方平台增强：SteamDB、其乐（Keylol）、杉果（Sonkwo）、Epic、EA、Givee、GamesForFarm、Fanatical、Humble Bundle、Nexus Mods 等支持站点增强
· AI 助手：支持配置自有模型接口的游戏辅助功能（用户自行提供 API Key，接口地址由用户决定）

■ 精细开关体验
· 功能模块页：按领域分组展示模块与功能点，支持一行列表 / 卡片视图切换、搜索、全部展开/收起、模块三态开关与单功能开关
· 当前页面：自动识别当前浏览器标签页对应的 Steam 页面场景，集中展示该页面下已加载与可用的增强功能，一键本页全开 / 全关
· 按页面聚合：按 32 类页面规则浏览与启停功能，改完开关可查看「待刷新」提示并一键刷新相关标签页

■ 安全、透明与开源
· 写账户 / 市场类操作均以红色标签明确标识，并在帮助页集中列出风险说明；涉及账户或市场写入的功能默认关闭
· 关于页展示完整「作者与来源」贡献者表：联合署名按各功能点真实贡献者展示，标注上游 GitHub 源码仓库地址与许可证（MIT / GPL-3.0）
· 所有用户脚本与依赖库均在扩展构建时本地打包进扩展包内，运行时不会远程下载执行脚本代码

■ 隐私说明
· 不运营收集用户数据的服务器，不投放广告、不做跨站追踪
· 功能开关、界面主题、语言与本地脚本偏好仅保存在您浏览器本地的扩展存储中（chrome.storage.local）
· 数据请求由浏览器直接发往 Steam 官方服务（商店、社区、Steam Web API）或您启用功能所需的比价/数据接口，以及您自行配置的 AI 接口地址；不会发送给扩展作者

官方网站：
· SteamPlus 官网：https://steamplus.cn
· SteamKit 官网：https://steamkit.cn
· 上游脚本仓库：https://github.com/steamplus-kit/steam-scriptcat-scripts

免责声明：
SteamPlus 是独立的社区开源项目，与 Valve Corporation 或 Steam 官方没有隶属、赞助或背书关系。Steam 及相关商标归其各自所有者所有。
```

## Detailed description — Microsoft Edge Add-ons (limit 3,000 chars)

```text
SteamPlus 是为 Steam 商店与社区打造的模块化浏览器扩展工具箱，把开源社区优质脚本封装为可独立开关的功能模块。当前包含 35 个模块、113 项功能点，来源与作者透明可追溯。

【核心功能】
1. 社区动态与社交中心（唯一正源 steam-social-nexus）：社交中心仪表（深度大盘、玩家画像、成就与好友排行）、瀑布流动态、动态筛选、游戏库速览、布局切换、截图灯箱、好友悬浮面板；批量点赞功能明确标注会写入账户并默认关闭。
2. 愿望单侧栏（仅依赖 Steam-Wishlist-Sidebar 与 steam-wishlist-helper 两个正源）：愿望单侧栏默认开启，支持打折/史低筛选、区域比价、趋势、标签视图与批量管理；筛选助手作为独立模块默认关闭按需开启。
3. 游戏库与商店增强：游戏库分析、徽章卡片视图、购物车增强、点数商店、入库与消费统计、年度回顾、云存档、指南编辑器等。
4. 第三方平台增强：支持 SteamDB、其乐、杉果、Epic、EA、Givee、Humble Bundle、Fanatical、Nexus Mods 等站点的增强功能。

【使用体验与安全】
· 精细开关：支持功能模块、当前页面、按页面聚合三种视图；模块三态开关与单功能开关互不影响，改完可一键刷新相关标签页。
· 风险可控：写账户/市场类功能以红标提示并集中说明，默认关闭。
· 来源透明：关于页逐项列出作者、上游仓库与开源许可证（MIT / GPL-3.0），多作者联合展示。
· 本地运行：所有脚本与依赖均在构建时打包在扩展内，运行时不远程加载执行脚本代码；不收集、不上传个人数据到开发者服务器，开关偏好仅保存在本地。

官网：https://steamplus.cn ｜ https://steamkit.cn

免责声明：SteamPlus 为独立社区开源项目，与 Valve Corporation 或 Steam 官方无隶属、赞助或背书关系。
```

## Category, language and tags / 分类与关键词

- Category (Chrome): `工具`（Productivity / Tools；备选 `娱乐` Entertainment）
- Category (Edge): `效率`（Productivity）或 `购物`（Shopping）/ `娱乐`
- Default language: `中文（简体）`，附加语言 `English`
- Suggested search keywords / tags (comma-separated, keep each tag short):
  `Steam, 愿望单, 比价, 社交中心, 好友动态, 徽章, 游戏库, Steam增强, 史低, Keylol`
- Support URL / 支持网址: `https://steamplus.cn`（或 GitHub Issues `https://github.com/steamplus-kit/steam-scriptcat-scripts/issues`）
- Homepage URL / 首页网址: `https://steamplus.cn`
