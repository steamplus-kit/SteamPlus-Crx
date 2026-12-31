// 多语言内核：SK.t(key, vars)。扁平点分键，缺失回落 zh-CN，二者都缺则返回 key 并记一条。
// 语言文件结构：{ "ui.xxx": "…", "feature.sglv.ptw.name": "…" }（勿嵌对象，便于 diff）。

export const FALLBACK_LANG = 'zh-CN';

/** 由偏好 + 浏览器语言解析出实际语言：'auto' → 跟随 navLang；不支持的语言回落 zh-CN */
export function resolveLang(pref, navLang, available = [FALLBACK_LANG]) {
  const has = (l) => available.includes(l);
  if (pref && pref !== 'auto' && has(pref)) return pref;
  const nav = String(navLang || '').toLowerCase();
  if (nav.startsWith('zh')) return has('zh-CN') ? 'zh-CN' : FALLBACK_LANG;
  if (nav.startsWith('en') && has('en-US')) return 'en-US';
  if (pref && pref !== 'auto') {
    // 语言码前缀匹配（如 zh → zh-CN、en-GB → en-US）
    const base = String(pref).split('-')[0].toLowerCase();
    const hit = available.find((l) => l.toLowerCase().split('-')[0] === base);
    if (hit) return hit;
  }
  return has(FALLBACK_LANG) ? FALLBACK_LANG : available[0] || FALLBACK_LANG;
}

/** 占位符替换：t('ui.hud.loaded', { n: 4 }) → '已加载 4' */
export function interpolate(tpl, vars) {
  if (tpl == null) return '';
  if (!vars) return String(tpl);
  return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m));
}

export function createI18n({ locales = {}, defaultLang = FALLBACK_LANG, lang = defaultLang, onMissing } = {}) {
  const dicts = locales;
  const available = Object.keys(dicts);
  let current = dicts[lang] ? lang : (dicts[defaultLang] ? defaultLang : available[0] || defaultLang);
  const missing = new Set();

  function t(key, vars) {
    if (key == null) return '';
    const cur = dicts[current];
    let v = cur ? cur[key] : undefined;
    if (v === undefined) {
      const fb = dicts[defaultLang];
      v = fb ? fb[key] : undefined;
      if (v === undefined) {
        if (!missing.has(key)) {
          missing.add(key);
          onMissing?.(key, current);
          if (typeof console !== 'undefined') console.warn(`[SK:i18n] missing key: ${key}`);
        }
        return key;
      }
    }
    return interpolate(v, vars);
  }

  function has(key) {
    return (dicts[current] && dicts[current][key] !== undefined) || (dicts[defaultLang] && dicts[defaultLang][key] !== undefined);
  }

  function setLang(next) {
    const resolved = dicts[next] ? next : resolveLang(next, '', available);
    if (resolved === current) return false;
    current = resolved;
    return true;
  }

  return {
    t,
    has,
    setLang,
    get lang() { return current; },
    get available() { return available.slice(); },
    get missing() { return [...missing]; },
  };
}

/** 覆盖率统计（构建脚本与 verify 共用同一口径） */
export function coverage(dict, keys) {
  const list = keys || Object.keys(dict || {});
  const hit = list.filter((k) => dict && Object.prototype.hasOwnProperty.call(dict, k) && dict[k] !== '');
  return { covered: hit.length, total: list.length, missing: list.filter((k) => !hit.includes(k)) };
}