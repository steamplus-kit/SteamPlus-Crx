// 功能点热插拔分级策略（纯数据 + 纯函数，零 DOM / chrome 依赖）。
// 内容内核 / HUD / 扩展 UI / 构建期桥接共用同一份分类，避免多处口径漂移。
// 浏览器不允许卸载已注入页面的 JS，因此把功能点诚实分为两类：
//  - live（即时生效）：关闭立即用精确 CSS 隐藏独立 UI 并拦截动作守卫，开启立即恢复或免刷新补注入；
//  - reload（刷新后完全生效）：对页面结构做一次性重构（信息流重排、卡片网格替换原生列表等），
//    开关与「本次页面启动时的开关基线 bootMap」不一致时进入 pending（待刷新），刷新后由启动快照干净启停。
// 扩展方式：后续模块若确认属于不可热卸载重构型，把功能点 id 加入 RELOAD_FEATURES 并配好 HIDE/启动守卫即可。

export const EFFECT_LIVE = 'live';
export const EFFECT_RELOAD = 'reload';

export const RELOAD_FEATURES = Object.freeze([
  'activity.filter',   // 动态筛选：重排动态流、隐藏原生条目并切换布局模式
  'activity.lightbox', // 截图查看：绑定全局截图点击代理与增强查看器
  'badges.grid',       // 徽章卡片网格：隐藏原生 .badge_row 并以卡片网格重构徽章页
]);

const RELOAD_SET = new Set(RELOAD_FEATURES);

export function isReloadFeature(id) { return RELOAD_SET.has(id); }
export function effectOf(id) { return RELOAD_SET.has(id) ? EFFECT_RELOAD : EFFECT_LIVE; }

// 导出为普通映射（构建器序列化进 bridgeMeta / chains 元数据）
export const FEATURE_EFFECT = Object.freeze(
  RELOAD_FEATURES.reduce((m, id) => { m[id] = EFFECT_RELOAD; return m; }, {}),
);

/**
 * 计算某个功能点的展示状态。
 * @param {string} id 功能点 id
 * @param {boolean} on 实时开关状态
 * @param {string} baseState 底层门控状态（loaded/armed/off/error/timeout）
 * @param {object} [bootMap] 本次页面启动时的开关快照（键为功能点 id）
 * @returns {'off'|'loaded'|'armed'|'error'|'timeout'|'pending'}
 */
export function rowEffectState(id, on, baseState, bootMap) {
  if (isReloadFeature(id) && bootMap && typeof bootMap === 'object' && Object.prototype.hasOwnProperty.call(bootMap, id)) {
    const bootOn = bootMap[id] !== false;
    if (Boolean(on) !== bootOn) return 'pending';
  }
  return on ? (baseState || 'armed') : 'off';
}

/**
 * 给定候选 id 集合，返回其中当前处于「待刷新」状态的 id 列表。
 * @param {string[]} ids 候选功能点 id
 * @param {(id: string) => boolean} isOn 读取实时开关的函数
 * @param {object|null} bootMap 页面启动开关快照
 */
export function pendingIdsOf(ids, isOn, bootMap) {
  if (!bootMap || typeof bootMap !== 'object' || typeof isOn !== 'function') return [];
  const out = [];
  for (const id of ids || []) {
    if (!isReloadFeature(id)) continue;
    if (!Object.prototype.hasOwnProperty.call(bootMap, id)) continue;
    if (Boolean(isOn(id)) !== (bootMap[id] !== false)) out.push(id);
  }
  return out;
}
