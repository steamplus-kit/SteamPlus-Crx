// UI DOM 组件（弹窗 / 设置页共用）：手风琴模块卡片、功能点行、旧样式开关。
// 仅操作传入的 document（兼容极简假 DOM：不使用 createElementNS / innerHTML），不直接访问 chrome.*。
import { moduleStateKey, stateKey } from '../core/list-view.js';
import { moduleIconBox } from './icons.js';
import { iconBoxStyle } from './module-meta.js';

export function h(doc, tag, attrs = {}, ...children) {
  const el = doc.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children.flat()) {
    if (c === undefined || c === null || c === false) continue;
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? doc.createTextNode(String(c)) : c);
  }
  return el;
}

/** 纯 CSS 三角箭头（跨平台字体无关，不会渲染成方块乱码） */
export function makeCaret(doc, open, extraClass = '') {
  return h(doc, 'span', { class: `caret-wrap${open ? ' is-open' : ''}${extraClass ? ' ' + extraClass : ''}` },
    h(doc, 'span', { class: 'caret-ico' }));
}

/** 旧样式开关：<label class="switch"><input type="checkbox"><span class="slider"></span></label>
 *  indeterminate=true 用于模块「部分开启」三态。 */
export function makeSwitch(doc, { checked = false, indeterminate = false, title = '', onChange } = {}) {
  const input = h(doc, 'input', { type: 'checkbox' });
  input.checked = !!checked;
  input.indeterminate = !!indeterminate;
  if (title) input.title = title;
  input.addEventListener('change', () => { if (typeof onChange === 'function') onChange(input.checked); });
  const label = h(doc, 'label', { class: 'switch' }, input, h(doc, 'span', { class: 'slider' }));
  return { el: label, input };
}

/** 单个功能点行：默认紧凑双行（弹窗/单测）；layout='line' 时为设置页「一行一个功能点」宽表行 */
export function makeFeatureRow(doc, row, { t, onToggle, layout } = {}) {
  const isPending = row.state === 'pending';
  const stateCls = isPending ? 'pending' : (row.state || 'off');
  const showState = isPending || (row.on && ['loaded', 'armed', 'error', 'timeout'].includes(row.state));
  const reloadTag = row.reload
    ? h(doc, 'span', { class: 'eff-tag', text: t('ui.eff.reloadShort'), title: t('ui.eff.reloadTip') })
    : null;
  const sw = makeSwitch(doc, {
    checked: row.on, title: row.name,
    onChange: (v) => onToggle(row.id, v),
  });
  if (layout === 'line') {
    const left = h(doc, 'div', { class: 'rl-left' },
      h(doc, 'div', { class: 'line1' },
        h(doc, 'span', { class: 'name', text: row.name }),
        reloadTag,
        row.load === 'lazy' ? h(doc, 'span', { class: 'ver', text: t('ui.load.lazy') }) : null,
      ),
    );
    const mid = h(doc, 'div', { class: 'rl-mid' },
      row.desc ? h(doc, 'div', { class: 'desc', text: row.desc, title: row.desc }) : null,
      row.authors && row.authors.length
        ? h(doc, 'span', { class: 'by', text: row.authors.join(' / '), title: `作者：${row.authors.join(' / ')} · ${row.license || 'MIT'}` })
        : null,
    );
    const stKind = isPending ? 'pending' : (row.on ? (showState ? stateCls : 'armed') : 'off');
    const st = h(doc, 'span', { class: 'status ' + stKind, text: t(stateKey(stKind)), title: isPending ? t('ui.eff.reloadTip') : '' });
    const side = h(doc, 'div', { class: 'rl-side' }, st, sw.el);
    return h(doc, 'div', {
      class: 'row line' + (row.on ? '' : ' is-off') + (isPending ? ' is-pending' : ''), dataset: { id: row.id },
      onClick: (ev) => {
        const target = ev && ev.target;
        const tag = target && String(target.tag || target.tagName || '').toLowerCase();
        const cls = target && String(target.className || '');
        if (tag === 'input' || tag === 'label' || cls.includes('slider') || cls.includes('eff-tag')) return;
        onToggle(row.id, !row.on);
      },
    }, left, mid, side);
  }
  const line1 = h(doc, 'div', { class: 'line1' },
    h(doc, 'span', { class: 'name', text: row.name }),
    reloadTag,
    row.load === 'lazy' ? h(doc, 'span', { class: 'ver', text: t('ui.load.lazy') }) : null,
    showState ? h(doc, 'span', { class: 'status ' + stateCls, text: t(stateKey(row.state)) }) : null,
  );
  const descLine = h(doc, 'div', { class: 'desc-line' },
    row.desc ? h(doc, 'div', { class: 'desc', text: row.desc, title: row.desc }) : null,
    row.authors && row.authors.length
      ? h(doc, 'span', { class: 'by', text: row.authors.join(' / '), title: `作者：${row.authors.join(' / ')} · ${row.license || 'MIT'}` })
      : null,
  );
  const info = h(doc, 'div', { class: 'info' }, line1, descLine);
  return h(doc, 'div', { class: 'row' + (row.on ? '' : ' is-off') + (isPending ? ' is-pending' : ''), dataset: { id: row.id } }, info, sw.el);
}

/** 模块手风琴：默认紧凑头（弹窗/单测共用）；rich=true 为设置页全宽富模块头（名称+英文+简介 | 计数+三态+大开关，整行点击折叠） */
export function makeAccordion(doc, group, opts) {
  const { t, collapsed, onToggleCollapse, onToggleModule, onToggleFeature, featView, rowLayout, rich, brief, enText } = opts;
  const open = !collapsed;
  const stateText = t(moduleStateKey(group.state));
  const tri = makeSwitch(doc, {
    checked: group.state !== 'off', indeterminate: group.state === 'partial',
    title: `${group.name} · ${stateText}`,
    onChange: (v) => onToggleModule(group.id, group.state === 'partial' ? true : v),
  });
  const toggleOpen = () => onToggleCollapse(group.id);
  const isCards = featView === 'cards';
  const inner = isCards
    ? [h(doc, 'div', { class: 'feat-cards' }, group.features.map((f) => makeFeatureCard(doc, f, { t, onToggle: onToggleFeature })))]
    : group.features.map((f) => makeFeatureRow(doc, f, { t, onToggle: onToggleFeature, layout: rowLayout }));
  const body = h(doc, 'div', { class: `mod-body${isCards ? ' has-cards' : ''}` }, ...inner);

  if (rich) {
    tri.el.setAttribute('class', 'switch lg');
    const countText = group.matchCount !== undefined ? `${group.matchCount} / ${group.total}` : `${group.onCount} / ${group.total}`;
    const head = h(doc, 'div', {
      class: 'mod-head mod-head-rich',
      onClick: (ev) => {
        const target = ev && ev.target;
        const tag = target && String(target.tag || target.tagName || '').toLowerCase();
        const cls = target && String(target.className || '');
        if (tag === 'input' || tag === 'label' || cls.includes('slider') || cls.includes('mod-head-right')) return;
        toggleOpen();
      },
    },
      h(doc, 'button', { class: 'caret', type: 'button', tabindex: '-1', title: open ? '折叠' : '展开' }, makeCaret(doc, open)),
      moduleIconBox(doc, group.id, 38, 22, iconBoxStyle(group.id, 38)),
      h(doc, 'div', { class: 'mod-head-info' },
        h(doc, 'div', { class: 'mod-head-line' },
          h(doc, 'span', { class: 'mod-name', text: group.name }),
          enText && enText !== group.name ? h(doc, 'span', { class: 'mod-en', text: enText }) : null,
        ),
        brief ? h(doc, 'div', { class: 'mod-brief', text: brief, title: brief }) : null,
      ),
      h(doc, 'div', {
        class: 'mod-head-right',
        onClick: (ev) => { if (ev && ev.stopPropagation) ev.stopPropagation(); },
      },
        h(doc, 'span', { class: 'mod-count-pill', text: countText, title: `${t('ui.modFeatures', { n: group.total })}` }),
        h(doc, 'span', { class: `mod-state ${group.state}`, text: stateText, title: stateText }),
        h(doc, 'div', { class: 'mod-sw' }, tri.el),
      ),
    );
    return h(doc, 'section', { class: `mod mod-rich${open ? ' open' : ''}`, dataset: { module: group.id } }, head, body);
  }

  const ico = moduleIconBox(doc, group.id, 28, 17, iconBoxStyle(group.id, 28));
  ico.addEventListener('click', toggleOpen);
  const head = h(doc, 'div', { class: 'mod-head' },
    h(doc, 'button', { class: 'caret', type: 'button', title: open ? '折叠' : '展开', onClick: toggleOpen }, makeCaret(doc, open)),
    ico,
    h(doc, 'div', { class: 'mod-title', onClick: toggleOpen },
      h(doc, 'div', { class: 'mod-name', text: group.name }),
      h(doc, 'div', { class: 'mod-meta' }, `${group.onCount} / ${group.total}`),
    ),
    h(doc, 'span', { class: `mod-state ${group.state}`, text: stateText, title: stateText }),
    tri.el,
  );
  return h(doc, 'section', { class: `mod${open ? ' open' : ''}`, dataset: { module: group.id } }, head, body);
}

/** 渲染一组模块卡片到容器（清空后重建） */
export function renderGroups(doc, container, groups, opts) {
  while (container.firstChild) container.removeChild(container.firstChild);
  if (!groups.length) {
    container.appendChild(h(doc, 'div', { class: 'empty', text: opts.t('ui.hud.empty') }));
    return;
  }
  const frag = doc.createDocumentFragment();
  for (const g of groups) frag.appendChild(makeAccordion(doc, g, { ...opts, collapsed: opts.isCollapsed(g.id) }));
  container.appendChild(frag);
}

/** 精美功能点卡片：顶部名称+按需与状态/大号开关，中部完整描述，底部作者胶囊与许可证；点卡片空白可切换 */
export function makeFeatureCard(doc, row, { t, onToggle }) {
  const isPending = row.state === 'pending';
  const title = h(doc, 'div', { class: 'fc-title' },
    h(doc, 'span', { class: 'fc-name', text: row.name }),
    row.reload ? h(doc, 'span', { class: 'eff-tag', text: t('ui.eff.reloadShort'), title: t('ui.eff.reloadTip') }) : null,
    row.load === 'lazy' ? h(doc, 'span', { class: 'ver', text: t('ui.load.lazy') }) : null,
  );
  const showState = isPending || (row.on && ['loaded', 'armed', 'error', 'timeout'].includes(row.state));
  const stCls = isPending ? 'pending' : (row.on ? (showState ? row.state : 'armed') : 'off');
  const sw = makeSwitch(doc, { checked: row.on, title: row.name, onChange: (v) => onToggle(row.id, v) });
  sw.el.setAttribute('class', 'switch lg');
  const side = h(doc, 'div', { class: 'fc-side' },
    h(doc, 'span', { class: `status ${stCls}`, text: t(stateKey(stCls)) }),
    sw.el,
  );
  const authors = (row.authors && row.authors.length ? row.authors : []).map((a) =>
    h(doc, 'span', { class: 'fc-author', text: a, title: `${t('ui.modAuthors')}: ${a} · ${row.license || 'MIT'}` }));
  const foot = h(doc, 'div', { class: 'fc-foot' },
    h(doc, 'div', { class: 'fc-authors' }, ...authors),
    h(doc, 'span', { class: 'fc-lic', text: row.license || 'MIT' }),
  );
  return h(doc, 'div', {
    class: `fcard${row.on ? '' : ' is-off'}${isPending ? ' is-pending' : ''}`, dataset: { id: row.id }, role: 'button', tabindex: '0',
    onClick: (ev) => {
      const target = ev && ev.target;
      const tag = target && String(target.tag || target.tagName || '').toLowerCase();
      const cls = target && String(target.className || '');
      if (tag === 'input' || tag === 'label' || cls.includes('slider') || cls.includes('eff-tag')) return;
      onToggle(row.id, !row.on);
    },
  }, h(doc, 'div', { class: 'fc-top' }, title, side),
    row.desc ? h(doc, 'div', { class: 'fc-desc', text: row.desc }) : null, foot);
}

/** 通用「刷新后生效」提示横幅（设置页 / 弹窗共用） */
export function makeReloadBanner(doc, { count = 0, names = [], onReload, t } = {}) {
  if (!count) return null;
  const btn = h(doc, 'button', { type: 'button', class: 'rb-btn' }, h(doc, 'span', { class: 'rb-btn-ico', text: '↻' }), h(doc, 'span', { text: t('ui.reload.refreshBtn') }));
  btn.addEventListener('click', (ev) => {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (typeof onReload === 'function') onReload();
  });
  return h(doc, 'div', { class: 'reload-banner', role: 'status', id: 'reloadBanner' },
    h(doc, 'span', { class: 'rb-badge', text: '↻' }),
    h(doc, 'div', { class: 'rb-text' },
      h(doc, 'div', { class: 'rb-title', text: t('ui.reload.banner', { n: count }) }),
      names.length ? h(doc, 'div', { class: 'rb-names', text: names.slice(0, 4).join('、') + (names.length > 4 ? ` +${names.length - 4}` : '') }) : null,
    ),
    btn,
  );
}
