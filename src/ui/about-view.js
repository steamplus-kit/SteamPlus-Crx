// 「关于」视图：版本 / 许可证 / 作者与来源表 / 诊断导出（弹窗设置页与 about.html 共用）
import { h } from './ui-kit.js';

export function aggregateAuthors(registry) {
  const map = new Map();
  for (const f of registry.features) {
    for (const a of f.authors || []) {
      if (!map.has(a)) map.set(a, { author: a, features: 0, modules: new Set(), license: f.license });
      const rec = map.get(a);
      rec.features += 1;
      rec.modules.add(f.module);
    }
  }
  return [...map.values()].map((r) => ({ author: r.author, features: r.features, modules: [...r.modules], license: r.license })).sort((a, b) => b.features - a.features);
}

export function renderAbout(doc, container, app) {
  const t = app.t;
  const reg = app.registry;
  while (container.firstChild) container.removeChild(container.firstChild);

  container.appendChild(h(doc, 'section', { class: 'brand-showcase' },
    h(doc, 'div', { class: 'bs-left' },
      h(doc, 'div', { class: 'bs-eyebrow', text: `STEAMPLUS CRX · v${app.VERSION}` }),
      h(doc, 'div', { class: 'bs-title' }, h(doc, 'span', { class: 'tw-brand', text: 'SteamPlus' }), h(doc, 'span', { class: 'bs-title-sub', text: 'CRX' })),
      h(doc, 'p', { class: 'bs-slogan', text: t('ui.brand.slogan') }),
      h(doc, 'div', { class: 'bs-tags' },
        h(doc, 'span', { class: 'bs-tag', text: t('ui.brand.tag1') }),
        h(doc, 'span', { class: 'bs-tag', text: t('ui.brand.tag2') }),
        h(doc, 'span', { class: 'bs-tag mit', text: t('ui.brand.tag3') }),
      ),
      h(doc, 'div', { class: 'bs-credit', text: t('ui.brand.credit') }),
    ),
    h(doc, 'div', { class: 'bs-poster' }, h(doc, 'img', { src: '../icons/brand-full-v5.jpg', alt: 'SteamPlus' })),
  ));

  const kv = h(doc, 'div', { class: 'kv' },
    h(doc, 'span', { text: t('ui.about.version') }), h(doc, 'b', { text: `v${app.VERSION} · schema ${reg.schema}` }),
    h(doc, 'span', { text: t('ui.about.license') }), h(doc, 'b', { text: 'MIT' }),
    h(doc, 'span', { text: 'Registry' }),
    h(doc, 'b', { text: `${reg.features.length} features / ${reg.modules.length} modules / ${reg.pages.length} pages` }),
  );
  container.appendChild(h(doc, 'section', { class: 'about-card' }, h(doc, 'h3', { text: 'SteamPlus CRX' }), kv));

  const authors = aggregateAuthors(reg);
  const modNames = (ids) => ids.map((id) => { const m = (reg.modules || []).find((x) => x.id === id); return m ? m.name : id; }).join('、');
  const tbl = h(doc, 'table', { class: 'authors' },
    h(doc, 'thead', {}, h(doc, 'tr', {}, h(doc, 'th', { text: t('ui.modAuthors') }), h(doc, 'th', { text: t('ui.about.colCount') }), h(doc, 'th', { text: t('ui.about.colModules') }), h(doc, 'th', { text: t('ui.about.license') }))),
    h(doc, 'tbody', {}, authors.map((a) => h(doc, 'tr', {},
      h(doc, 'td', { text: a.author }), h(doc, 'td', { text: String(a.features) }),
      h(doc, 'td', { text: modNames(a.modules) }), h(doc, 'td', { text: a.license || 'MIT' }),
    ))),
  );
  container.appendChild(h(doc, 'section', { class: 'about-card' }, h(doc, 'h3', { text: t('ui.about.authors') }), tbl,
    h(doc, 'p', { class: 'note', text: t('ui.about.licenseNote') })));

  const diagPre = h(doc, 'pre', { class: 'diag', text: JSON.stringify(app.diag.dump(), null, 2) });
  const copyBtn = h(doc, 'span', { class: 'btn ghost', text: t('ui.about.diagnostics'), role: 'button' });
  copyBtn.addEventListener('click', async () => {
    const text = JSON.stringify({ ...app.diag.dump(), version: app.VERSION, page: app.page ? app.page.id : null }, null, 2);
    try { await navigator.clipboard.writeText(text); copyBtn.textContent = '✓'; setTimeout(() => { copyBtn.textContent = t('ui.about.diagnostics'); }, 1200); } catch (_) { /* 剪贴板不可用 */ }
  });
  container.appendChild(h(doc, 'section', { class: 'about-card' },
    h(doc, 'h3', { text: t('ui.about.diagnostics') }), copyBtn, diagPre));
}