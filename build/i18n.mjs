// i18n 生成与校验
// - 从注册表生成 module.* / feature.* / page.* 文案，写入 src/i18n/zh-CN.json（生成段覆盖，手写段保留）
// - en-US.json：手写维护，缺键回落 zh-CN；verify 只要求 ui.* 覆盖率 ≥ 阈值
// - 生成 _locales/zh_CN|en_US/messages.json（扩展名 / 描述）
// 用法: bun build/i18n.mjs [--root <dir>] [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, paths } from './lib/registry-check.mjs';
import { FEATURE_DESC_EN } from './feature-desc-en.mjs';

const ROOT = process.argv.includes('--root')
  ? process.argv[process.argv.indexOf('--root') + 1]
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

export const PAGE_NAMES_ZH = {
  'store.home': '商店首页', 'store.app': '游戏详情', 'store.wishlist': '愿望单',
  'store.licenses': '账户许可', 'store.history': '消费历史', 'store.registerkey': '激活产品',
  'store.cart': '购物车', 'store.checkout': '结算', 'store.points': '点数商店',
  'store.calendar': '个人日历', 'store.replay': '年度回顾', 'store.cloud': '云存档',
  market: '社区市场', 'market.listings': '挂单详情', inventory: '库存', tradeoffer: '交易报价',
  badges: '徽章', friends: '好友', activity: '好友动态', workshop: '创意工坊', profile: '个人主页',
  'community.guide': '指南编辑', 'community.group': '群组页', 'community.any': '社区其他页面',
  steamdb: 'SteamDB', nexusmods: 'Nexus Mods', epic: 'Epic', ea: 'EA', keylol: 'Keylol',
  sonkwo: '杉果', keyshop: 'Key 商店', givee: 'Givee / GamesForFarm',
};

const MODULE_NAMES_EN = {
  libview: 'Library Analytics', family: 'Family Library', wishlist: 'Wishlist Sidebar',
  wishlisthelper: 'Wishlist Helper', tagfilter: 'Tag Filter', account: 'Licenses & Spending',
  registerkey: 'Key Activation', cart: 'Cart Enhanced', market: 'Market Enhanced',
  listings: 'Listings Group', badges: 'Badge Card View', profile: 'Profile Beautifier',
  friend: 'Friend Manager', activity: 'Activity & Social Hub', workshop: 'Workshop Enhanced',
  points: 'Points Shop', calendar: 'Personal Calendar', replay: 'Replay Dashboard',
  review: 'Review Editor', freelib: 'Free Library Helper', ai: 'Steam AI Agent',
  steamdb: 'SteamDB Enhanced', nexusmods: 'Nexus Mods Enhanced', epic: 'Epic Enhanced', ea: 'EA Enhanced',
  cloud: 'Cloud Save Downloader', guide: 'Guide Editor', showcase: 'Showcase Uploader',
  collection: 'Collection Manager', notes: 'Notes Manager', inventory: 'Inventory Enhance (3rd-party)',
  sonkwo: 'Sonkwo Enhanced', psplus: 'PS Plus Overlay', tidy: 'Steam Tidy', keyscan: 'KeyScanDumper',
};

export const UI_ZH = {
  'ui.common.on': '已开启', 'ui.common.off': '已关闭', 'ui.common.allOn': '全部开启', 'ui.common.allOff': '全部关闭',
  'ui.common.refresh': '刷新页面', 'ui.common.settings': '设置', 'ui.common.search': '搜索功能点…', 'ui.common.version': '版本',
  'ui.hud.pill': '{n} 项增强', 'ui.hud.loaded': '已加载 {n}', 'ui.hud.empty': '本页没有已打开的功能点',
  'ui.hud.refreshHint': '刷新生效', 'ui.hud.openSettings': '设置',
  'ui.state.loaded': '已加载', 'ui.state.armed': '待命', 'ui.state.off': '已关闭', 'ui.state.error': '出错', 'ui.state.timeout': '超时未就绪',
  'ui.state.pending': '待刷新',
  'ui.hud.pendingSub': '待刷新 {n}', 'ui.hud.settingsCenter': '设置中心', 'ui.hud.refreshPage': '刷新页面',
  'ui.hud.reloadPending': '立即刷新 ({n})', 'ui.hud.pendingHint': '有 {n} 项功能点更改将在刷新页面后生效',
  'ui.hud.manageHint': '开关统一在设置中心调整；重构型功能刷新页面后完全生效',
  'ui.hud.readonlyTip': '点击查看功能点状态；调整开关请前往设置中心',
  'ui.eff.reloadShort': '需刷新', 'ui.eff.reloadTip': '重构型功能：开启或关闭后需刷新页面才能完全生效',
  'ui.rt.title': '更改将在刷新后生效', 'ui.rt.body': '以下功能涉及页面结构重构，刷新页面后完全启用或停用：',
  'ui.rt.turnOn': '开启', 'ui.rt.turnOff': '关闭', 'ui.rt.more': '…另有 {n} 项更改',
  'ui.rt.later': '稍后', 'ui.rt.reloadNow': '立即刷新页面', 'ui.rt.mini': '待刷新 {n} 项',
  'ui.reload.banner': '当前页面有 {n} 项更改需刷新后生效', 'ui.reload.refreshBtn': '立即刷新当前页',
  'ui.tab.current': '当前页面', 'ui.tab.byPage': '按页面', 'ui.tab.about': '关于',
  'ui.help.open': '帮助',
  'ui.popup.pageAllOn': '本页全开', 'ui.popup.pageAllOff': '本页全关', 'ui.popup.currentPage': '当前页面',
  'ui.popup.count': '{n} 项 · 已加载 {m}', 'ui.popup.refreshNote': '开关即时保存，刷新对应页面后生效。',
  'ui.popup.unmatched': '未匹配到已知页面 · 显示全部 {n} 项功能点', 'ui.popup.allFeatures': '全部功能点',
  'ui.settings.title': 'SteamPlus 设置', 'ui.settings.subtitle': '脚本管理器',
  'ui.domain.store': '商店', 'ui.domain.community': '社区', 'ui.domain.tools': '第三方站点',
  'ui.module.totalOn': '全开', 'ui.module.totalOff': '全关', 'ui.module.partial': '部分开启', 'ui.module.pageCount': '本页 {n}/{m}',
  'ui.about.version': '版本', 'ui.about.license': '许可证', 'ui.about.authors': '作者与来源', 'ui.about.changelog': '更新记录', 'ui.about.diagnostics': '诊断',
  'ui.err.unknownFeature': '未知功能点：{id}', 'ui.err.missingKey': '缺失文案：{key}',
  // —— 设置中心 v2.20 视觉与布局扩展 ——
  'ui.tab.modules': '功能模块', 'ui.langSwitch': 'English',
  'ui.settings.heroSub': 'Steam 功能点增强工具箱 · {m} 个模块 / {f} 项功能点自由组合',
  'ui.settings.currentTab': '当前标签页', 'ui.settings.noPage': '非匹配页面',
  'ui.ov.modules': '功能模块', 'ui.ov.groupsUnit': '个功能领域', 'ui.ov.enabled': '已开启功能点',
  'ui.ov.rate': '开启率 {n}%', 'ui.ov.loaded': '当前页已加载', 'ui.ov.authors': '上游开源作者', 'ui.ov.mit': 'MIT · GPL-3.0 开源许可',
  'ui.view.split': '分栏浏览', 'ui.view.grid': '卡片总览', 'ui.expandAll': '全部展开', 'ui.collapseAll': '全部收起',
  'ui.filter.all': '全部', 'ui.searchModules': '搜索模块、功能点、作者或描述…',
  'ui.modAuthors': '作者', 'ui.modSource': '来源', 'ui.modScope': '生效页面',
  'ui.modFeatures': '功能点（{n} 项）', 'ui.clickRowHint': '点击卡片空白处快速开关',
  'ui.searchResults': '搜索命中 {n} 项功能点', 'ui.searchModCount': '来自 {n} 个模块', 'ui.empty.search': '没有找到匹配的功能点或模块',
  'ui.group.library': '游戏库', 'ui.group.market': '市场与商店', 'ui.group.account': '入库与消费',
  'ui.group.social': '社区与社交', 'ui.group.ai': 'AI 助手', 'ui.group.thirdparty': '第三方站点', 'ui.group.other': '其他',
  'ui.about.licenseNote': 'family 模块保留上游脚本的原始许可 GPL-3.0，因此整个扩展包以 GPL-3.0 提供；其余模块为 MIT。逐项来源见仓库 NOTICE。',
  'ui.about.colCount': '功能点数', 'ui.about.colModules': '所属模块',
    'ui.about.officialSites': '官方网站', 'ui.about.siteSteamPlus': 'SteamPlus 官网', 'ui.about.siteSteamKit': 'SteamKit 官网',
  'ui.feat.list': '一行列表', 'ui.feat.cards': '卡片视图',
  'ui.brand.slogan': '为 Steam 商店与社区打造的模块化增强工具箱：{f} 项功能点按领域聚合，独立三态开关、即关即隐、逐项署名上游作者。',
  'ui.brand.tag1': 'Chrome / Edge 通用', 'ui.brand.tag2': '{m} 模块 · {f} 功能点', 'ui.brand.tag3': '开源许可可追溯',
  'ui.brand.credit': '品牌徽标承自 SteamKit v5 立体玻璃工具箱设计 · SteamPlus 持续开源共建',
  'ui.copyrightNote': '感谢所有上游开源作者的无私贡献 · 每个功能点均可独立追溯作者与许可',
  'ui.mdesc.libview': 'SGLV 基线：顶栏游戏库浮窗、库内标记、全局搜索、橱窗/展柜、统计仪表、收藏与跨区比价。',
  'ui.mdesc.family': '家庭组共享库扫描与价值分析、成员洞察、增长趋势、家庭愿望单与共享预测。',
  'ui.mdesc.wishlist': '愿望单侧边栏分析面板：仪表盘、标签视图、史低决策卡、快捷外链、区域比价与批量管理。',
  'ui.mdesc.wishlisthelper': '愿望单关键词/添加日期筛选与批量移除（仅使用上游 steam-wishlist-helper 正源，含账号写操作默认关闭）。',
  'ui.mdesc.tagfilter': '在个人游戏库列表与愿望单中按社区标签多选筛选游戏（支持任一/同时匹配）。',
  'ui.mdesc.account': '许可分类与绝版检查、CDKey 批量激活，以及消费分类统计、多币种分析与退款倒计时汇总。',
  'ui.mdesc.registerkey': '激活产品页批量提交 Key、SubID 查询、失败原因归类与 CSV/JSON 导出。',
  'ui.mdesc.cart': '购物车人民币换算、折扣剩余倒计时、跨区比价与商品暂存箱。',
  'ui.mdesc.market': '社区市场上架汇总、一键重上架、买卖订单深度图、批量买卖与币种换算。',
  'ui.mdesc.listings': '市场挂单详情按日期或价格聚合分组，支持批量下架与重新上架。',
  'ui.mdesc.badges': '徽章页卡片网格视图、集换卡与徽章市场价格、整套价值与合卡收益分析。',
  'ui.mdesc.profile': '个人主页美化：Hero 头部、最近游玩、好友 Top20、游戏/徽章/成就展柜与好友对比。',
  'ui.mdesc.friend': '好友管理增强：成为好友天数、VAC/封禁标记、动态监控与社交统计仪表盘。',
  'ui.mdesc.activity': '基于 steam-social-nexus 正源：社交中心深度大盘、瀑布流动态、动态筛选、游戏库速览、批量点赞与截图/悬浮面板。',
  'ui.mdesc.workshop': '创意工坊批量订阅/取消订阅、图片浏览增强与我的工坊文件批量管理。',
  'ui.mdesc.points': '点数商店浏览与筛选增强、商品信息强化以及中文/拼音商品检索。',
  'ui.mdesc.calendar': '个人游戏日历与时间线视图，点击日期查看当日游戏详情增强。',
  'ui.mdesc.replay': 'Steam 年度回顾数据仪表板（总时长、月度曲线、排行、连玩）与 JSON 数据导出。',
  'ui.mdesc.review': '游戏评测 BBCode 工具栏编辑器、实时预览、Markdown 互转与草稿自动保存。',
  'ui.mdesc.freelib': '免费包/限免清单增量同步、SubID 批量领取入库与多账号进度核验。',
  'ui.mdesc.ai': '游戏头条热点聚合、可自配 API Key 的 AI 问答助手，以及与库/愿望单数据的上下文协同。',
  'ui.mdesc.steamdb': 'SteamDB freepackages 免费包排序筛选、入库队列预览与价格表中文货币显示。',
  'ui.mdesc.nexusmods': 'Nexus Mods（N 网）界面与描述中文化、列表无限滚动与合集依赖批量下载。',
  'ui.mdesc.epic': 'Epic 商城每周免费游戏雷达提醒、库存分析与领取时间线账本。',
  'ui.mdesc.ea': 'EA 游戏库总览分析、游玩时长排行与入库时间线及订阅状态。',
  'ui.mdesc.cloud': '账户云存档页并发下载、失败重试与 ZIP + CSV 清单导出。',
  'ui.mdesc.guide': '指南章节 BBCode 工具栏、实时预览、传图与草稿恢复。',
  'ui.mdesc.showcase': '经 Steam Chat 客户端通道批量上传展柜素材（免 F12，默认关闭）。',
  'ui.mdesc.collection': '读取与写入 Steam 官方收藏夹（需自建 Hub 服务，默认关闭）。',
  'ui.mdesc.notes': '游戏笔记的读取、检索与编辑（需自建 Hub 服务，默认关闭）。',
  'ui.mdesc.inventory': '第三方归档脚本 Better_SEE_Inventory：库存页布局、筛选与市场信息重做（默认关闭）。',
  'ui.mdesc.sonkwo': '杉果特惠雷达逐款比对 Steam 国区史低、订单记录导出 CSV/JSON、消费与折扣分析、搜索页史低徽标。',
  'ui.mdesc.psplus': '独立仓库脚本（oXnMe）：Steam 商店页展示 PS Plus 各档位会免/入库状态、当期动态速览与临期倒计时（默认关闭）。',
  'ui.mdesc.tidy': '独立仓库脚本（oXnMe）：批量忽略、愿望单与关注清理、Givee / GamesForFarm 任务补做、ASF 挂时长与移出库、存档保护（默认关闭，含账号写操作）。',
  'ui.mdesc.keyscan': '独立仓库脚本（oXnMe）：Fanatical / Humble Bundle / DailyIndieGame 扫描、批量刮 Key、订单汇总与 Steam 批量激活（默认关闭，含账号写操作）。',
};

const PAGE_NAMES_EN = {
  'store.home': 'Store Home', 'store.app': 'Game Details', 'store.wishlist': 'Wishlist',
  'store.licenses': 'Account Licenses', 'store.history': 'Purchase History', 'store.registerkey': 'Activate Product',
  'store.cart': 'Shopping Cart', 'store.checkout': 'Checkout', 'store.points': 'Points Shop',
  'store.calendar': 'Personal Calendar', 'store.replay': 'Year in Review', 'store.cloud': 'Cloud Saves',
  market: 'Community Market', 'market.listings': 'Market Listings', inventory: 'Inventory', tradeoffer: 'Trade Offers',
  badges: 'Badges', friends: 'Friends', activity: 'Friend Activity', workshop: 'Workshop', profile: 'Profile',
  'community.guide': 'Guide Editor', 'community.group': 'Groups', 'community.any': 'Other Community Pages',
  steamdb: 'SteamDB', nexusmods: 'Nexus Mods', epic: 'Epic Games', ea: 'EA App', keylol: 'Keylol',
  sonkwo: 'Sonkwo', keyshop: 'Key Shops', givee: 'Givee / GamesForFarm',
};

export const UI_EN = {
  'ui.common.on': 'On', 'ui.common.off': 'Off', 'ui.common.allOn': 'All on', 'ui.common.allOff': 'All off',
  'ui.common.refresh': 'Reload page', 'ui.common.settings': 'Settings', 'ui.common.search': 'Search features…', 'ui.common.version': 'Version',
  'ui.hud.pill': '{n} features', 'ui.hud.loaded': '{n} loaded', 'ui.hud.empty': 'No feature enabled on this page',
  'ui.hud.refreshHint': 'Reload to apply', 'ui.hud.openSettings': 'Settings',
  'ui.state.loaded': 'Loaded', 'ui.state.armed': 'Armed', 'ui.state.off': 'Off', 'ui.state.error': 'Error', 'ui.state.timeout': 'Timed out',
  'ui.state.pending': 'Reload needed',
  'ui.hud.pendingSub': '{n} pending reload', 'ui.hud.settingsCenter': 'Settings', 'ui.hud.refreshPage': 'Reload page',
  'ui.hud.reloadPending': 'Reload now ({n})', 'ui.hud.pendingHint': '{n} feature change(s) take effect after page reload',
  'ui.hud.manageHint': 'Manage switches in Settings; structural features fully apply on page reload',
  'ui.hud.readonlyTip': 'Click for feature status; manage switches in Settings',
  'ui.eff.reloadShort': 'Reload', 'ui.eff.reloadTip': 'Structural feature: toggling fully applies after reloading the page',
  'ui.rt.title': 'Reload page to apply changes', 'ui.rt.body': 'These features restructure page DOM and fully apply after reload:',
  'ui.rt.turnOn': 'Turn on', 'ui.rt.turnOff': 'Turn off', 'ui.rt.more': '…and {n} more change(s)',
  'ui.rt.later': 'Later', 'ui.rt.reloadNow': 'Reload page now', 'ui.rt.mini': '{n} pending reload',
  'ui.reload.banner': '{n} change(s) on the current page need a reload', 'ui.reload.refreshBtn': 'Reload current tab',
  'ui.tab.current': 'This page', 'ui.tab.byPage': 'By page', 'ui.tab.about': 'About',
  'ui.help.open': 'Help',
  'ui.popup.pageAllOn': 'All on (page)', 'ui.popup.pageAllOff': 'All off (page)', 'ui.popup.currentPage': 'Current page',
  'ui.popup.count': '{n} features · {m} loaded', 'ui.popup.refreshNote': 'Changes are saved instantly. Reload the page to apply.',
  'ui.popup.unmatched': 'No matched page · showing all {n} features', 'ui.popup.allFeatures': 'All features',
  'ui.settings.title': 'SteamPlus Settings', 'ui.settings.subtitle': 'Script Manager',
  'ui.domain.store': 'Store', 'ui.domain.community': 'Community', 'ui.domain.tools': 'Third-party',
  'ui.module.totalOn': 'All on', 'ui.module.totalOff': 'All off', 'ui.module.partial': 'Partial', 'ui.module.pageCount': '{n}/{m} on this page',
  'ui.about.version': 'Version', 'ui.about.license': 'License', 'ui.about.authors': 'Authors & Sources', 'ui.about.changelog': 'Changelog', 'ui.about.diagnostics': 'Diagnostics',
  'ui.err.unknownFeature': 'Unknown feature: {id}', 'ui.err.missingKey': 'Missing text: {key}',
  'ui.tab.modules': 'Modules', 'ui.langSwitch': '中文',
  'ui.settings.heroSub': 'Feature-level Steam enhancement toolkit · {m} modules, {f} toggleable features',
  'ui.settings.currentTab': 'Current tab', 'ui.settings.noPage': 'Unmatched page',
  'ui.ov.modules': 'Modules', 'ui.ov.groupsUnit': 'groups', 'ui.ov.enabled': 'Features enabled',
  'ui.ov.rate': '{n}% enabled', 'ui.ov.loaded': 'Loaded on page', 'ui.ov.authors': 'Upstream authors', 'ui.ov.mit': 'MIT & GPL-3.0 licensed',
  'ui.view.split': 'Split view', 'ui.view.grid': 'Grid view', 'ui.expandAll': 'Expand all', 'ui.collapseAll': 'Collapse all',
  'ui.filter.all': 'All', 'ui.searchModules': 'Search modules, features, authors…',
  'ui.modAuthors': 'Authors', 'ui.modSource': 'Source', 'ui.modScope': 'Applies on',
  'ui.modFeatures': 'Features ({n})', 'ui.clickRowHint': 'Click a card to toggle',
  'ui.searchResults': '{n} matching features', 'ui.searchModCount': 'across {n} modules', 'ui.empty.search': 'No matching modules or features',
  'ui.group.library': 'Library', 'ui.group.market': 'Market & Store', 'ui.group.account': 'Licenses & Spending',
  'ui.group.social': 'Community & Social', 'ui.group.ai': 'AI Assistant', 'ui.group.thirdparty': 'Third-party Sites', 'ui.group.other': 'Other',
  'ui.about.licenseNote': 'The family module keeps the GPL-3.0 license of its upstream script, so the packaged extension is offered under GPL-3.0; the other modules are MIT. See NOTICE for per-item sources.',
  'ui.about.colCount': 'Features', 'ui.about.colModules': 'Modules',
    'ui.about.officialSites': 'Official websites', 'ui.about.siteSteamPlus': 'SteamPlus Official Site', 'ui.about.siteSteamKit': 'SteamKit Official Site',
  'ui.feat.list': 'Row list', 'ui.feat.cards': 'Cards',
  'ui.brand.slogan': 'A modular enhancement toolkit for Steam Store & Community: {f} features grouped by domain, independent tri-state switches, instant toggle and full upstream attribution.',
  'ui.brand.tag1': 'For Chrome & Edge', 'ui.brand.tag2': '{m} modules · {f} features', 'ui.brand.tag3': 'Open licenses tracked',
  'ui.brand.credit': 'Emblem inherited from the SteamKit v5 3D glass toolbox design · SteamPlus is built with the open-source community',
  'ui.copyrightNote': 'Thanks to all upstream open-source authors · Every feature credits its author and license',
  'ui.mdesc.libview': 'SGLV baseline: library overlay, ownership marks, global search, showcases, stats, collections & price compare.',
  'ui.mdesc.family': 'Family group library scan & valuation, member insights, growth trends, shared wishlist & sharing forecast.',
  'ui.mdesc.wishlist': 'Wishlist sidebar analytics: dashboard, tag views, deal decision cards, quick links, price compare & bulk tools.',
  'ui.mdesc.wishlisthelper': 'Filter wishlist items by keyword and added date, and batch remove selected entries (canonical steam-wishlist-helper script; off by default).',
  'ui.mdesc.tagfilter': 'Filter personal game lists and wishlists by Steam community tags (any / all matching modes).',
  'ui.mdesc.account': 'License classification & delisted check, bulk CDKey activation, spending analytics and refund timers.',
  'ui.mdesc.registerkey': 'Batch CDKey activation, SubID lookup, failure reason breakdown and CSV/JSON export.',
  'ui.mdesc.cart': 'Cart CNY conversion, discount countdowns, regional price compare and item stash box.',
  'ui.mdesc.market': 'Market listing summary, one-click relist, order book depth charts, bulk actions and currency convert.',
  'ui.mdesc.listings': 'Group market listings by date or price with bulk delist and relist actions.',
  'ui.mdesc.badges': 'Badge card grid, trading card & badge market prices, set value and crafting profit analysis.',
  'ui.mdesc.profile': 'Profile beautifier: hero header, recent games, top 20 friends, showcases and friend comparison.',
  'ui.mdesc.friend': 'Friend manager: friendship days, VAC/ban markers, activity monitor and social dashboard.',
  'ui.mdesc.activity': 'Built on canonical steam-social-nexus: social hub dashboard, waterfall feed, activity filters, game library quick view, bulk likes and image/hover tools.',
  'ui.mdesc.workshop': 'Bulk workshop subscribe/unsubscribe, image viewer and workshop item management.',
  'ui.mdesc.points': 'Points shop browsing & filter enhancements, item info boost and pinyin search.',
  'ui.mdesc.calendar': 'Personal game calendar & timeline views with enhanced per-day game details.',
  'ui.mdesc.replay': 'Steam Replay-style year in review dashboard (playtime, monthly curves, rankings) and JSON export.',
  'ui.mdesc.review': 'BBCode toolbar review editor, live preview, Markdown conversion and autosaved drafts.',
  'ui.mdesc.freelib': 'Free package list sync, bulk SubID library add and multi-account progress tracking.',
  'ui.mdesc.ai': 'Gaming headlines, AI Q&A assistant (custom API key) and context sharing with library/wishlist data.',
  'ui.mdesc.steamdb': 'SteamDB freepackages sorting, add-to-account queue preview and localized currency labels.',
  'ui.mdesc.nexusmods': 'Nexus Mods UI & description translation, infinite scrolling and collection bulk downloads.',
  'ui.mdesc.epic': 'Weekly Epic free games radar, library insights and claim history ledger.',
  'ui.mdesc.ea': 'EA library overview, playtime rankings, acquisition timeline and subscription status.',
  'ui.mdesc.cloud': 'Concurrent cloud save downloads with retries and ZIP + CSV manifest export.',
  'ui.mdesc.guide': 'Guide section BBCode toolbar, live preview, image upload and draft recovery.',
  'ui.mdesc.showcase': 'Bulk showcase asset upload through the Steam Chat channel (off by default).',
  'ui.mdesc.collection': 'Read and write official Steam collections (self-hosted Hub service required, off by default).',
  'ui.mdesc.notes': 'Read, search and edit game notes (self-hosted Hub service required, off by default).',
  'ui.mdesc.inventory': 'Archived third-party script Better_SEE_Inventory: inventory layout, filters and market info (off by default).',
  'ui.mdesc.sonkwo': 'Sonkwo deal radar comparing every discounted game against its Steam CN historical low, order CSV/JSON export, spending analytics and Steam-low badges on search cards.',
  'ui.mdesc.psplus': 'External repo script (oXnMe): shows PS Plus tier status, current lineup and expiry countdowns on Steam store pages (off by default).',
  'ui.mdesc.tidy': 'External repo script (oXnMe): bulk ignore by publisher/developer, wishlist & follow cleanup, Givee / GamesForFarm task catch-up, ASF idling and library removal, save protection (off by default, writes to your account).',
  'ui.mdesc.keyscan': 'External repo script (oXnMe): scan Fanatical / Humble Bundle / DailyIndieGame, bulk key reveal, per-order summaries and bulk Steam activation (off by default, writes to your account).',
};

const GEN_PREFIX = /^(module|feature|page)\./;

function sortKeys(obj) {
  return Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));
}

export function buildI18n(root = ROOT, { check = CHECK } = {}) {
  const P = paths(root);
  const reg = readJson(P.registry);
  const zhFile = path.join(P.i18nDir, 'zh-CN.json');
  const enFile = path.join(P.i18nDir, 'en-US.json');
  const zhOld = fs.existsSync(zhFile) ? readJson(zhFile) : {};
  const enOld = fs.existsSync(enFile) ? readJson(enFile) : {};

  // 手写段与默认段合并：UI_ZH / UI_EN 的新增默认键自动补齐，已有手写文案优先保留
  const manualZh = Object.fromEntries(Object.entries(zhOld).filter(([k]) => !GEN_PREFIX.test(k)));
  const manualEn = Object.fromEntries(Object.entries(enOld).filter(([k]) => !GEN_PREFIX.test(k)));
  const zh = { ...UI_ZH, ...manualZh };
  for (const m of reg.modules) zh[`module.${m.id}.name`] = m.name;
  for (const f of reg.features) { zh[`feature.${f.id}.name`] = f.name; zh[`feature.${f.id}.desc`] = f.desc; }
  for (const p of reg.pageRules) zh[`page.${p.id}.name`] = PAGE_NAMES_ZH[p.id] || p.id;

  // en-US：ui 段全英文默认兜底，模块/页面/功能点保留已有英文译文，缺失时回落中文
  const en = { ...UI_EN, ...manualEn };
  for (const m of reg.modules) {
    const old = enOld[`module.${m.id}.name`];
    en[`module.${m.id}.name`] = old && !/[一-龥]/.test(old) ? old : (MODULE_NAMES_EN[m.id] || m.name);
  }
  for (const f of reg.features) {
    const old = enOld[`feature.${f.id}.name`];
    en[`feature.${f.id}.name`] = old && !/[一-龥]/.test(old) ? old : f.name;
    const oldDesc = enOld[`feature.${f.id}.desc`];
    en[`feature.${f.id}.desc`] = FEATURE_DESC_EN[f.id] || (oldDesc && !/[一-龥]/.test(oldDesc) ? oldDesc : '') || f.desc;
  }
  for (const p of reg.pageRules) en[`page.${p.id}.name`] = PAGE_NAMES_EN[p.id] || PAGE_NAMES_ZH[p.id] || p.id;

  const zhOut = sortKeys(zh);
  const enOut = sortKeys(en);
  if (!check) {
    fs.mkdirSync(P.i18nDir, { recursive: true });
    fs.writeFileSync(zhFile, JSON.stringify(zhOut, null, 2) + '\n', 'utf8');
    fs.writeFileSync(enFile, JSON.stringify(enOut, null, 2) + '\n', 'utf8');
    // Inline locale catalog used synchronously by the in-page HUD and extension UI
    fs.writeFileSync(path.join(P.i18nDir, 'locales-data.ts'),
      '// GENERATED by build/i18n.mjs — inline locale catalog (DO NOT EDIT)\nexport const LOCALES: Record<string, Record<string, string>> = ' + JSON.stringify({ 'zh-CN': zhOut, 'en-US': enOut }) + ';\n', 'utf8');
    // _locales（浏览器菜单/商店展示用）
    for (const [locale, name, desc] of [
      ['zh_CN', 'SteamPlus — 按功能点开启的 Steam 增强套件', 'Steam 商店与社区增强工具箱，113 项功能按功能点独立开关。'],
      ['en_US', 'SteamPlus — feature-level Steam enhancements', 'Modular Steam Store and Community toolkit with 113 per-feature switches and a Social Hub.'],
    ]) {
      const dir = path.join(P.localesDir, locale);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'messages.json'), JSON.stringify({
        extName: { message: name }, extDesc: { message: desc },
      }, null, 2) + '\n', 'utf8');
    }
  }

  // 覆盖率统计
  const stat = (obj, keys) => keys.filter((k) => typeof obj[k] === 'string' && obj[k].length).length;
  const zhKeys = ['module', 'feature', 'page'].flatMap((t) => Object.keys(zhOut).filter((k) => k.startsWith(t + '.')));
  const enUi = Object.keys(UI_EN);
  const report = {
    zhGenerated: zhKeys.length, zhCovered: stat(zhOut, zhKeys),
    enUiTotal: enUi.length, enUiCovered: stat(enOut, enUi),
    enFeatureNames: stat(enOut, reg.features.map((f) => `feature.${f.id}.name`)),
    enFeatureTotal: reg.features.length,
  };
  return { zh: zhOut, en: enOut, report };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = buildI18n();
  console.log(`[i18n] zh 生成键覆盖 ${r.report.zhCovered}/${r.report.zhGenerated} · en ui ${r.report.enUiCovered}/${r.report.enUiTotal} · en feature ${r.report.enFeatureNames}/${r.report.enFeatureTotal}`);
}