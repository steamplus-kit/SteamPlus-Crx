// 注册规划：按「页面规则 + 当前开关」决定要注入哪些模块（供 background/register.js 用）。
// 纯函数：不依赖 chrome.scripting，返回注册描述，由 platform/scripting 落成 registerContentScripts 调用。

export function modulesForPage(registry, flags, pageId) {
  const mods = [];
  for (const f of registry.features) {
    if (!f.pages.includes(pageId) || !flags.isOn(f.id)) continue;
    if (!mods.includes(f.module)) mods.push(f.module);
  }
  return mods;
}

export function planRegistrations(registry, flags, { coreJs = [], moduleJs = (id) => `modules/${id}/bundle.js` } = {}) {
  const out = [];
  for (const p of registry.pages) {
    const modules = modulesForPage(registry, flags, p.id);
    // 本页没有已开启的功能点 → 不注册任何脚本（零注入；HUD 也不出现）
    if (!modules.length) continue;
    const files = [...coreJs];
    for (const m of modules) { const f = moduleJs(m); if (Array.isArray(f)) files.push(...f); else if (f) files.push(f); }
    out.push({
      id: `sk-page-${p.id}`,
      page: p.id,
      domain: p.domain,
      patterns: p.patterns && p.patterns.length ? p.patterns : [],
      js: files,
      modules,
    });
  }
  return out;
}

/** 某 URL 命中的注册描述（用于 tabs.onUpdated 时判断是否需要补注册） */
export function planForUrl(registry, flags, url, opts) {
  const rule = registry.pages.find((p) => (p.match || []).some((s) => { try { return new RegExp(s).test(url); } catch (_) { return false; } }));
  if (!rule) return null;
  return planRegistrations(registry, flags, opts).find((x) => x.page === rule.id) || null;
}