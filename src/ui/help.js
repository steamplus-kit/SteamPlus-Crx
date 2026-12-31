// 扩展内「帮助」页：功能点总览 / 生效机制 / 外部脚本库 / 风险提示 / 许可与隐私 / 常见问题
// 数据全部来自注册表与当前开关状态，模块名与功能点名走 i18n，避免与注册表漂移。
import { bootUi } from './ui-app.js';
import { h } from './ui-kit.js';

const app = await bootUi({ needUrl: false });
const doc = document;
const $ = (id) => doc.getElementById(id);

/** 独立仓库维护、由扩展在构建期拉取并锁定指纹的外部脚本模块 */
const EXTERNAL = ['psplus', 'tidy', 'keyscan'];

const TEXT = {
  zh: {
    page: '帮助',
    openSettings: '打开设置中心',
    overview: '功能点总览',
    scale: '当前规模',
    overviewLine: (r, on) => `${r.modules.length} 个模块 · ${r.features.length} 项功能点 · ${r.pages.length} 类页面 · 当前已开启 ${on} 项`,
    defaultOff: '默认关闭的模块',
    switches: '开关与生效机制',
    switchItems: [
      '每个功能点独立开关，模块头提供三态总开关；页内 HUD 只读，开关统一在设置中心或弹窗操作。',
      '脚本按「链」动态注册：某条链的功能点全部关闭时该链不注册，刷新页面后 0 字节注入。',
      '标「需刷新」的功能点会改动页面结构，开关后需刷新页面才完全生效；页内提示卡、HUD、设置页横幅与工具栏角标会同步提示。',
      '浏览器不允许卸载已注入页面的脚本，因此关闭时先即时隐藏 UI，刷新后彻底停用。',
    ],
    external: '外部脚本库（独立仓库）',
    externalIntro: '以下脚本由原作者 oXnMe 独立维护，扩展在构建期从各自仓库拉取并锁定指纹（内置版本随构建固定）；问题反馈与更新请前往对应仓库。',
    colScript: '脚本', colAuthor: '作者', colLicense: '许可', colRepo: '仓库', colDefault: '默认', colRisk: '风险',
    on: '开启', off: '关闭',
    riskWrite: '写入账户', riskNormal: '只读',
    externalNote: '「杉果平台增强」来自组织上游仓库 steam-scriptcat-scripts，默认开启；其余模块来源见「关于」页与仓库 NOTICE。',
    risk: '账号写操作与外部服务',
    riskIntro: '下列功能点会修改你的 Steam 账户数据，其中部分默认开启。请先确认脚本行为，并关闭不需要的项：',
    riskAsf: 'Steam 整理助手可连接本机 ASF IPC（形如 http://127.0.0.1:1242）挂时长与移出库，地址与密码由你自行填写。',
    riskHub: '收藏夹管理器与笔记管理器需要自建 Hub 服务才能读写 Steam 客户端本地数据。',
    privacy: '许可与隐私',
    privacyItems: [
      '全仓 MIT；每个功能点的作者与来源见「关于」页与仓库 NOTICE。',
      '跨域请求由扩展后台代理；仅在脚本需要的登录域（Steam、杉果、Givee / GamesForFarm）附带 Cookie。',
      '脚本写入的敏感配置（API Key、令牌、密码等）会在页面脚本运行前从页面 localStorage 移除，页面脚本读不到。',
      '扩展自身不收集、不上传用户数据；第三方脚本自身的数据请求以其仓库说明为准。',
    ],
    faq: '常见问题',
    faqItems: [
      ['改了开关但页面没变化？', '标「需刷新」的功能点需要刷新页面；链级功能关闭后刷新即 0 注入。'],
      ['外部脚本会随扩展自动更新吗？', '不会。扩展内置的是构建期锁定的版本，更新需升级扩展或等待下一次构建。'],
      ['为什么有些模块默认关闭？', '外部脚本、展柜上传器、需要自建服务或属于第三方归档的模块默认关闭，需手动开启。'],
      ['HUD 上的数字是什么？', '本页已开启的功能点数与已加载数；点击可查看各功能点状态。'],
    ],
    build: '版本与构建',
  },
  en: {
    page: 'Help',
    openSettings: 'Open settings',
    overview: 'Feature overview',
    scale: 'Current scale',
    overviewLine: (r, on) => `${r.modules.length} modules · ${r.features.length} features · ${r.pages.length} page rules · ${on} enabled now`,
    defaultOff: 'Modules off by default',
    switches: 'How switches work',
    switchItems: [
      'Every feature has its own switch and each module header offers a tri-state master switch. The in-page HUD is read-only; manage switches in Settings or the popup.',
      'Scripts are registered per chain: when all features of a chain are off, the chain is not registered and nothing is injected after a reload.',
      'Features tagged "Reload" restructure the page and fully apply after a reload; the in-page card, HUD, settings banner and toolbar badge all prompt for it.',
      'Browsers cannot unload already-injected scripts, so turning a feature off hides its UI immediately and stops it completely after a reload.',
    ],
    external: 'External script library (independent repos)',
    externalIntro: 'These scripts are maintained independently by oXnMe. The extension fetches them at build time and pins their fingerprint (the bundled version is fixed per build); report issues and updates in the respective repos.',
    colScript: 'Script', colAuthor: 'Author', colLicense: 'License', colRepo: 'Repository', colDefault: 'Default', colRisk: 'Risk',
    on: 'on', off: 'off',
    riskWrite: 'writes to account', riskNormal: 'read-only',
    externalNote: 'Sonkwo Platform Enhancer comes from the upstream scripts repository and is on by default; other sources are listed on the About tab and in NOTICE.',
    risk: 'Account writes & external services',
    riskIntro: 'The following features modify your Steam account data, and some are on by default. Review the script behaviour and turn off what you do not need:',
    riskAsf: 'Steam Tidy can talk to a local ASF IPC endpoint (e.g. http://127.0.0.1:1242) to idle demos and remove items; you provide the address and password.',
    riskHub: 'Collection Manager and Notes Manager need a self-hosted Hub service to read and write local Steam client data.',
    privacy: 'License & privacy',
    privacyItems: [
      'MIT across the board; per-feature authors and sources are listed on the About tab and in NOTICE.',
      'Cross-origin requests go through the extension background and only carry cookies for the login domains the scripts need (Steam, Sonkwo, Givee / GamesForFarm).',
      'Sensitive settings written by scripts (API keys, tokens, passwords) are removed from page localStorage before page scripts run.',
      'The extension itself neither collects nor uploads user data; third-party scripts follow their own repos.',
    ],
    faq: 'FAQ',
    faqItems: [
      ['I toggled a switch but nothing changed?', 'Features tagged "Reload" need a page reload; chain-level features stop injecting after a reload.'],
      ['Do external scripts auto-update with the extension?', 'No. The bundled version is pinned at build time; update the extension or wait for the next build.'],
      ['Why are some modules off by default?', 'External scripts, the showcase uploader, modules that need a self-hosted service and archived third-party scripts stay off until you enable them.'],
      ['What do the HUD numbers mean?', 'Enabled and loaded features on the current page; click the pill to inspect each feature.'],
    ],
    build: 'Version & build',
  },
};

function moduleName(id) {
  const m = app.registry.modules.find((x) => x.id === id);
  return m ? app.t(`module.${id}.name`) : id;
}

/** 仓库地址在表格里显示为「owner/repo」，完整地址仍是链接目标 */
function repoLabel(url) {
  const s = String(url || '');
  if (!s) return '—';
  return s.replace(/^https?:\/\/(www\.)?github\.com\//, '').replace(/\/+$/, '');
}

function card(title, ...children) {
  return h(doc, 'section', { class: 'about-card' }, h(doc, 'h3', { text: title }), ...children);
}

function bullets(items) {
  return h(doc, 'ul', {}, items.map((x) => h(doc, 'li', { text: x })));
}

function render() {
  const reg = app.registry;
  const L = app.i18n.lang === 'en-US' ? TEXT.en : TEXT.zh;
  doc.documentElement.lang = app.i18n.lang;
  $('title').textContent = `${app.t('ui.settings.title')} · ${L.page}`;
  $('extVer').textContent = `v${app.VERSION}`;

  const root = $('help');
  while (root.firstChild) root.removeChild(root.firstChild);

  const enabled = reg.features.filter((f) => app.flags.isOn(f.id)).length;
  const offModules = reg.modules.filter((m) => {
    const fs = reg.features.filter((f) => f.module === m.id);
    return fs.length && fs.every((f) => f.default === false);
  });
  root.appendChild(card(L.overview,
    h(doc, 'div', { class: 'kv' },
      h(doc, 'span', { text: L.scale }), h(doc, 'b', { text: L.overviewLine(reg, enabled) }),
      h(doc, 'span', { text: L.defaultOff }), h(doc, 'b', { text: offModules.map((m) => moduleName(m.id)).join('、') || '—' }),
    )));

  root.appendChild(card(L.switches, bullets(L.switchItems)));

  const extRows = EXTERNAL.map((id) => {
    const m = reg.modules.find((x) => x.id === id);
    if (!m) return null;
    const fs = reg.features.filter((f) => f.module === m.id);
    const writes = fs.some((f) => f.risk === 'account-write');
    const dflt = fs.length && fs.every((f) => f.default === false) ? L.off : L.on;
    return h(doc, 'tr', {},
      h(doc, 'td', { text: moduleName(id) }),
      h(doc, 'td', { text: (m.authors || []).join('、') }),
      h(doc, 'td', { text: m.license || 'MIT' }),
      h(doc, 'td', {}, h(doc, 'a', { href: m.sourceUrl, target: '_blank', rel: 'noreferrer noopener', text: repoLabel(m.sourceUrl) })),
      h(doc, 'td', { text: dflt }),
      h(doc, 'td', { text: writes ? L.riskWrite : L.riskNormal }),
    );
  }).filter(Boolean);
  root.appendChild(card(L.external,
    h(doc, 'p', { class: 'note', text: L.externalIntro }),
    h(doc, 'table', { class: 'authors' },
      h(doc, 'thead', {}, h(doc, 'tr', {},
        h(doc, 'th', { text: L.colScript }), h(doc, 'th', { text: L.colAuthor }), h(doc, 'th', { text: L.colLicense }),
        h(doc, 'th', { text: L.colRepo }), h(doc, 'th', { text: L.colDefault }), h(doc, 'th', { text: L.colRisk }))),
      h(doc, 'tbody', {}, extRows)),
    h(doc, 'p', { class: 'note', text: L.externalNote })));

  const risky = reg.features.filter((f) => f.risk === 'account-write');
  root.appendChild(card(L.risk,
    h(doc, 'p', { class: 'note', text: L.riskIntro }),
    bullets(risky.map((f) => `${moduleName(f.module)} · ${app.t(`feature.${f.id}.name`)}`)),
    h(doc, 'p', { class: 'note', text: L.riskAsf }),
    h(doc, 'p', { class: 'note', text: L.riskHub })));

  root.appendChild(card(L.privacy, bullets(L.privacyItems)));

  root.appendChild(card(L.faq, h(doc, 'div', {},
    L.faqItems.map(([q, a]) => h(doc, 'div', { class: 'kv' },
      h(doc, 'span', { text: q }), h(doc, 'b', { text: a }))))));

  const btn = h(doc, 'span', { class: 'btn ghost', role: 'button', text: L.openSettings });
  btn.addEventListener('click', () => app.openSettings());
  root.appendChild(card(L.build,
    h(doc, 'div', { class: 'kv' },
      h(doc, 'span', { text: L.build }),
      h(doc, 'b', { text: `v${app.VERSION} · schema ${reg.schema} · ${reg.modules.length} / ${reg.features.length} / ${reg.pages.length}` })),
    btn));
}

app.subscribe(render);
render();
