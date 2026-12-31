// 右下角浮动入口（FAB）声明式注册表（纯数据，桥接 document_start 与 FAB Dock 共用）。
// 字段说明：
//  - key:   唯一标识（调试用）
//  - sel:   CSS 选择器（用于显隐控制与位置编排）
//  - fids:  绑定的功能点 id 列表（任一开启即显示；全关则隐藏入口）
//  - mod:   或绑定到模块 id（模块内任一功能点开启即显示；模块全关则隐藏入口）
//  - stack: 是否参与右下角垂直栈自动紧凑重排（false 仅控制显隐，不改坐标）
//  - order: 栈内顺序（数字越小越靠近底部 HUD）
// 扩展新脚本的浮动按钮只需在此追加一条记录，无需改动重排算法。

export const FAB_SPECS = Object.freeze([
  // 好友动态社交中心的 6 枚右下角圆形按钮（上游 CSS_FAB 固定在 right:30px，原先会压住 HUD）
  { key: 'activity-social', sel: '#sf-social-btn', mod: 'activity', stack: true, order: 10 },
  { key: 'activity-waterfall', sel: '#sf-waterfall-btn', fids: ['activity.filter'], stack: true, order: 20 },
  { key: 'activity-library', sel: '#sf-library-btn', mod: 'activity', stack: true, order: 30 },
  { key: 'activity-layout', sel: '#sf-layout-btn', fids: ['activity.filter'], stack: true, order: 40 },
  { key: 'activity-bulk-like', sel: '#sf-bulk-like-btn', fids: ['activity.filter'], stack: true, order: 50 },
  { key: 'activity-top', sel: '#sf-top-btn', mod: 'activity', stack: true, order: 60 },

  // 其它模块已知的浮动悬浮入口（仅当计算样式 position === 'fixed' 时才纳入底部栈重排）
  { key: 'swe-fab', sel: '#swe-fab', mod: 'wishlist', stack: true, order: 70 },
  { key: 'sa-fab', sel: '#sa-fab', fids: ['ai.news', 'ai.chat'], stack: true, order: 80 },
  { key: 'spb-fab', sel: '.spb-fab', mod: 'profile', stack: true, order: 90 },

  // 右侧边缘拉手（垂直居中定位）：只按模块开关隐藏，不拉入底部栈以免破坏位置
  { key: 'activity-edge', sel: '#sf-ssc-edge', mod: 'activity', stack: false },
]);
