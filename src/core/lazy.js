// 懒加载规划：哪些功能点首屏注入（eager）、空闲注入（idle）、点击后注入（lazy）。
// 纯逻辑；真正 executeScript 由 background/relay 或 platform/scripting 执行。
import { TOPICS } from './bus.js';

/** 按页面 + 当前开关，算出本页三类加载计划（只含已开启的功能点） */
export function planPage(registry, flags, pageId) {
  const out = { eager: [], idle: [], lazy: [], lazyModules: [], eagerModules: [], idleModules: [] };
  const seen = new Set();
  for (const f of registry.features) {
    if (!f.pages.includes(pageId) || !flags.isOn(f.id) || seen.has(f.id)) continue;
    seen.add(f.id);
    if (f.load === 'lazy') { out.lazy.push(f.id); if (!out.lazyModules.includes(f.module)) out.lazyModules.push(f.module); }
    else if (f.load === 'idle') { out.idle.push(f.id); if (!out.idleModules.includes(f.module)) out.idleModules.push(f.module); }
    else { out.eager.push(f.id); if (!out.eagerModules.includes(f.module)) out.eagerModules.push(f.module); }
  }
  return out;
}

/** 某模块是否已全部关闭（全关的模块不注册启动器，零注入） */
export function moduleEnabled(flags, moduleId) {
  return flags.moduleState(moduleId) !== 'off';
}

/** 懒加载入口：点击 → 发 lazy:request（payload {module, feature}），返回是否受理 */
export function createLazy({ bus, flags, diag }) {
  const requested = new Set();
  function request(moduleId, featureId) {
    if (!flags.isOn(featureId)) {
      diag?.warn(`lazy request for disabled feature ${featureId}`, { feature: featureId });
      return false;
    }
    const key = `${moduleId}:${featureId}`;
    if (requested.has(key)) return false;
    requested.add(key);
    bus?.emit(TOPICS.LAZY_REQUEST, { module: moduleId, feature: featureId });
    return true;
  }
  function consume(moduleId, featureId) { requested.delete(`${moduleId}:${featureId}`); }
  function isRequested(moduleId, featureId) { return requested.has(`${moduleId}:${featureId}`); }
  return { request, consume, isRequested, get pending() { return [...requested]; } };
}