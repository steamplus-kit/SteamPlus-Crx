// 版本与存储键单一源（build/verify 断言 VERSION 与 package.json 一致）
export const VERSION = '2.20.0';
export const SCHEMA = 2;

/** chrome.storage.local 主键：{ schema, features, options, lastOn, ui, migratedFrom } */
export const STORAGE_KEY = 'sk.v2';
/** 旧扩展的状态键（只读，用于一次性迁移） */
export const LEGACY_STATE_KEY = 'sf_script_state';
/** localStorage 同步镜像键：内容脚本在异步 storage 回来前先读它 */
export const MIRROR_KEY = '__sk_flags';
/** chrome.runtime 消息类型 */
export const MSG = Object.freeze({
  FLAGS_SYNC: 'SK_FLAGS_SYNC',
  FLAGS_GET: 'SK_FLAGS_GET',
  LAZY_LOAD: 'SK_LAZY_LOAD',
  HUD_COUNT: 'SK_HUD_COUNT',
  DIAG_PING: 'SK_DIAG_PING',
});

export const DEFAULT_UI = Object.freeze({
  collapsed: [],
  theme: 'dark',
  hud: true,
  lang: 'auto',
});