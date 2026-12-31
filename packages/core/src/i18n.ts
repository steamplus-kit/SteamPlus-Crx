// Flat dot-keyed internationalization kernel with zh-CN fallback and interpolation.

export const FALLBACK_LANG = 'zh-CN';

export function resolveLang(pref: string | undefined | null, navLang: string | undefined | null, available = [FALLBACK_LANG]): string {
  const has = (l: string) => available.includes(l);
  if (pref && pref !== 'auto' && has(pref)) return pref;
  const nav = String(navLang || '').toLowerCase();
  if (nav.startsWith('zh')) return has('zh-CN') ? 'zh-CN' : FALLBACK_LANG;
  if (nav.startsWith('en') && has('en-US')) return 'en-US';
  if (pref && pref !== 'auto') {
    const base = (String(pref).split('-')[0] || '').toLowerCase();
    const hit = available.find((l) => (l.toLowerCase().split('-')[0] || '') === base);
    if (hit) return hit;
  }
  return has(FALLBACK_LANG) ? FALLBACK_LANG : available[0] || FALLBACK_LANG;
}

export function interpolate(tpl: string | null | undefined, vars?: Record<string, unknown>): string {
  if (tpl == null) return '';
  if (!vars) return String(tpl);
  return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m));
}

export interface I18nInstance {
  t(key: string, vars?: Record<string, unknown>): string;
  has(key: string): boolean;
  setLang(next: string): boolean;
  readonly lang: string;
  readonly available: string[];
  readonly missing: string[];
}

export function createI18n({
  locales = {},
  defaultLang = FALLBACK_LANG,
  lang = defaultLang,
  onMissing,
}: {
  locales?: Record<string, Record<string, string>>;
  defaultLang?: string;
  lang?: string;
  onMissing?: (key: string, lang: string) => void;
} = {}): I18nInstance {
  const dicts = locales;
  const available = Object.keys(dicts);
  let current: string = dicts[lang] ? lang : (dicts[defaultLang] ? defaultLang : (available[0] || defaultLang));
  const missing = new Set<string>();

  function t(key: string, vars?: Record<string, unknown>): string {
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

  function has(key: string): boolean {
    return dicts[current]?.[key] !== undefined || dicts[defaultLang]?.[key] !== undefined;
  }

  function setLang(next: string): boolean {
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

export function coverage(dict: Record<string, string> | null | undefined, keys?: string[]) {
  const list = keys || Object.keys(dict || {});
  const hit = list.filter((k) => Boolean(dict && Object.prototype.hasOwnProperty.call(dict, k) && dict[k] !== ''));
  return { covered: hit.length, total: list.length, missing: list.filter((k) => !hit.includes(k)) };
}
