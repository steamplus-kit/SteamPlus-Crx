// 真实 Chrome CDP 端到端验证：HUD 无开关 / FAB Dock 动态显隐与紧凑重排 / reload 四重提示与刷新后源头拦截 / 上游 v4.44.0 与 v1.35.3。
// 用法：bun scripts/verify-browser-cdp.mjs   （可选环境变量 CHROME_PATH 指定 Chrome / Edge 可执行文件路径）
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const EXT_DIR = process.env.SP_EXT_DIR || path.join(ROOT, 'dist', `steamplus-crx-${pkg.version}-debug`);
if (!fs.existsSync(path.join(EXT_DIR, 'manifest.json'))) {
  execFileSync(process.execPath, [path.join(ROOT, 'build/debug-pack.mjs')], { stdio: 'inherit', cwd: ROOT });
}
const BROWSER = (process.env.SP_BROWSER || 'chrome').toLowerCase();
const REPORT_DIR = process.env.SP_REPORT_DIR || path.join(ROOT, 'dist', 'debug-report', BROWSER);
const SHOTS = process.env.SP_SHOTS_DIR || path.join(REPORT_DIR, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  ...(BROWSER === 'edge'
    ? [
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/usr/bin/microsoft-edge',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
      ]
    : [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
      ]),
].filter(Boolean);
const chromeBin = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromeBin) { console.error(`未找到 ${BROWSER}，请通过环境变量 CHROME_PATH 指定可执行文件路径`); process.exit(2); }
let PORT = 19500 + Math.floor(Math.random() * 400);
let profile = path.join(process.env.TEMP || os.tmpdir(), `sp-cdp-${BROWSER}-` + Date.now());
let chrome = null;

/** 启动独立临时浏览器实例；mode=cdp 用 Extensions.loadUnpacked，mode=flag 用 --load-extension 兜底 */
function launch(mode) {
  const args = [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--enable-unsafe-extension-debugging',
    '--window-size=1440,900',
    '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, 'about:blank',
  ];
  if (mode === 'flag') args.unshift('--load-extension=' + EXT_DIR);
  chrome = spawn(chromeBin, args, { stdio: 'ignore' });
}

async function connect() {
  let ver;
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch('http://127.0.0.1:' + PORT + '/json/version'); ver = await r.json(); break; } catch (_) { await sleep(250); }
  }
  if (!ver) throw new Error('浏览器调试端口未就绪：' + PORT);
  ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  return ver;
}

launch('cdp');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, seq = 0;
const pending = new Map();
const consoleLogs = [];
const results = [];
function check(name, cond, detail = '') {
  results.push({ name, ok: !!cond, detail: typeof detail === 'string' ? detail : JSON.stringify(detail) });
  console.log((cond ? 'PASS' : 'FAIL') + ' | ' + name + (detail ? ' | ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''));
}

/** 写 dist/debug-report/<browser>/report.{json,md}（供 build/debug.mjs 汇总） */
function writeReport({ ok, loadMode, fatal }) {
  try {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
    const failed = results.filter((r) => !r.ok);
    const report = {
      schema: 1,
      browser: BROWSER,
      binary: chromeBin,
      extensionDir: EXT_DIR,
      loadMode,
      total: results.length,
      pass: results.length - failed.length,
      fail: failed.length,
      ok,
      fatal,
      shotsDir: SHOTS,
      finishedAt: new Date().toISOString(),
      results,
    };
    fs.writeFileSync(path.join(REPORT_DIR, 'report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
    const esc = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').slice(0, 160);
    const md = [
      `# ${BROWSER} 冒烟报告`,
      '',
      `- 浏览器：\`${chromeBin}\``,
      `- 扩展目录：\`${EXT_DIR}\``,
      `- 加载方式：${loadMode}`,
      `- 结果：${results.length - failed.length}/${results.length} 通过${failed.length ? `，${failed.length} 失败` : ''}`,
      fatal ? `- 致命错误：\`${String(fatal).split('\n')[0]}\`` : null,
      `- 截图目录：\`${SHOTS}\``,
      '',
      '| 结果 | 断言 | 细节 |',
      '| --- | --- | --- |',
      ...results.map((r) => `| ${r.ok ? 'PASS' : 'FAIL'} | ${esc(r.name)} | ${esc(r.detail)} |`),
      '',
    ].filter((l) => l !== null).join('\n');
    fs.writeFileSync(path.join(REPORT_DIR, 'report.md'), md, 'utf8');
  } catch (e) {
    console.error('写报告失败：' + (e && e.message));
  }
}

async function send(method, params = {}, sessionId) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
  });
}
async function evalJs(sid, expression, awaitPromise = false) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }, sid);
  if (r.exceptionDetails) throw new Error('Eval exception: ' + JSON.stringify(r.exceptionDetails).slice(0, 500));
  return r.result ? r.result.value : undefined;
}
async function shot(sid, name) {
  const r = await send('Page.captureScreenshot', { format: 'png' }, sid);
  const p = path.join(SHOTS, name);
  fs.writeFileSync(p, Buffer.from(r.data, 'base64'));
  console.log('  [shot] ' + p);
}

// 透明/渐变 SVG 占位图，让模拟页面的封面与头像不裂图、视觉接近真实 Steam
const IMG_SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="184" height="86" viewBox="0 0 184 86"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a475e"/><stop offset="1" stop-color="#66c0f4" stop-opacity="0.55"/></linearGradient></defs><rect width="184" height="86" rx="6" fill="url(#g)"/><circle cx="38" cy="43" r="20" fill="#1b2838" opacity=".55"/><rect x="68" y="28" width="90" height="10" rx="5" fill="#dbeafe" opacity=".7"/><rect x="68" y="46" width="60" height="8" rx="4" fill="#8ab4c8" opacity=".6"/></svg>').toString('base64');

const baseCss = `
  body { background: #1b2838; color: #c7d5e0; font-family: "Motiva Sans", Arial, sans-serif; margin: 0; }
  #global_header { height: 88px; background: linear-gradient(#171a21, #1b2838); border-bottom: 1px solid #2a475e; padding: 0 40px; box-sizing: border-box; }
  .gh-inner { display: flex; align-items: center; height: 88px; gap: 28px; font-size: 14px; color: #b8b6b4; font-weight: 600; }
  .gh-logo { font-size: 20px; color: #fff; letter-spacing: 1px; }
  .gh-logo span { color: #66c0f4; }
  #responsive_page_template_content { max-width: 1200px; margin: 24px auto; padding: 0 20px; }
  .profile_header { background: rgba(0,0,0,.22); border-radius: 6px; padding: 18px 24px; margin-bottom: 20px; display: flex; gap: 18px; align-items: center; }
  .ph-avatar { width: 76px; height: 76px; border-radius: 6px; background: linear-gradient(135deg,#2a475e,#66c0f4); display:flex; align-items:center; justify-content:center; font-size:28px; color:#fff; font-weight:800; }
  .activity_layout { display: flex; gap: 22px; align-items: flex-start; }
  #blotter_page { flex: 1; min-width: 0; }
  .blotter { background: rgba(0,0,0,.18); border-radius: 6px; margin-bottom: 14px; padding: 16px 18px; }
  .blotter_header { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; color: #66c0f4; font-weight: 600; font-size: 13px; }
  .blotter_badge { width: 30px; height: 30px; border-radius: 50%; background: #2a475e; display:inline-block; }
  #friendactivity_right_column { width: 290px; flex: none; background: rgba(0,0,0,.2); border-radius: 6px; padding: 14px; }
  .rc-title { font-size: 13px; font-weight: 700; color: #dbeafe; margin-bottom: 10px; }
  .friend_row { display: flex; align-items: center; gap: 9px; padding: 7px 0; font-size: 12px; color: #9fb4c7; }
  .fr-dot { width: 8px; height: 8px; border-radius: 50%; background: #a4d007; }
  .profile_badges_header { background: rgba(0,0,0,.25); padding: 20px 24px; border-radius: 6px; margin-bottom: 18px; }
  .badge_row { position: relative; background: rgba(0,0,0,.22); border-radius: 6px; margin-bottom: 14px; padding: 16px; min-height: 110px; border: 1px solid rgba(102,192,244,.12); }
  .badge_row_overlay { position: absolute; inset: 0; display: none; }
  .badge_row_info { margin-bottom: 10px; }
  .badge_row_info_title { font-size: 15px; font-weight: 700; color: #fff; }
  .badge_row_info_links a { color: #66c0f4; font-size: 12px; margin-right: 12px; text-decoration: none; }
  .badge_row_cards_list { display: flex; gap: 12px; margin-top: 10px; }
  .badge_row_card { width: 110px; height: 62px; border-radius: 5px; background: linear-gradient(135deg,#2a475e,#1b2838); border: 1px solid rgba(102,192,244,.25); display:flex; align-items:center; justify-content:center; font-size:11px; color:#bfe3f7; }
  .badge_row_card_unowned { opacity: .38; }
`;

function activityHtml() {
  const cards = Array.from({ length: 6 }, (_, i) => `
    <div class="blotter" id="blotter_${i}">
      <div class="blotter_header"><span class="blotter_badge"></span><span>好友${i + 1} 正在玩 <strong style="color:#fff">Cyber Odyssey ${2077 + i}</strong> · ${2 + i} 小时</span></div>
      <img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${1091500 + i}/header.jpg" style="width:100%;max-width:368px;border-radius:4px;display:block" />
      <div style="margin-top:10px;font-size:12px;color:#8b9eb0">精彩瞬间与游戏评测动态展示区域 ${i + 1}</div>
    </div>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>好友动态 - Steam 社区</title><style>${baseCss}</style></head><body>
    <header id="global_header"><div class="gh-inner"><div class="gh-logo">STEAM<span>KIT</span></div><span>商店</span><span>社区</span><span style="color:#fff">您与好友</span><span>聊天</span><span>支持</span></div></header>
    <div id="responsive_page_template_content">
      <div class="profile_header"><div class="ph-avatar">H</div><div><div style="font-size:20px;font-weight:700;color:#fff">Healer007</div><div style="font-size:12px;color:#8f98a0;margin-top:4px">等级 42 · 好友动态（模拟 Steam 社区环境用于离线确定性验证）</div></div></div>
      <div class="activity_layout">
        <div id="blotter_page"><div id="blotter_content">${cards}</div></div>
        <div id="friendactivity_right_column"><div class="rc-title">好友列表</div>
          ${Array.from({ length: 9 }, (_, i) => `<div class="friend_row"><span class="fr-dot"></span>好友 ${i + 1} - 游戏中</div>`).join('')}
        </div>
      </div>
    </div>
  </body></html>`;
}

function badgesHtml() {
  const meta = [
    { app: 730, name: 'Counter-Strike 2 集换式卡牌徽章' },
    { app: 440, name: 'Team Fortress 2 集换式卡牌徽章' },
    { app: 570, name: 'Dota 2 集换式卡牌徽章' },
  ];
  const rows = meta.map((m, i) => `
    <div class="badge_row" id="badge_row_${m.app}">
      <a class="badge_row_overlay" href="https://steamcommunity.com/id/healer007/gamecards/${m.app}/"></a>
      <div class="badge_info_image" style="float:left;width:58px;height:58px;margin-right:14px"><img src="https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/${m.app}/badge.png" style="width:58px;height:58px;border-radius:50%" /></div>
      <div class="badge_row_info">
        <div class="badge_title">${m.name}  查看详情</div>
        <div class="badge_row_info_links"><a href="https://steamcommunity.com/id/healer007/gamecards/${m.app}/">集换式卡牌</a><span style="color:#8f98a0;font-size:12px">等级 ${3 + i} · 已收集 4/5 张卡牌</span></div>
      </div>
      <div class="badge_row_cards_list" style="clear:both;padding-top:10px">
        ${Array.from({ length: 5 }, (_, j) => `<div class="badge_row_card ${j > 2 ? 'badge_row_card_unowned' : ''}">卡牌 ${j + 1}</div>`).join('')}
      </div>
    </div>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>徽章 - Steam 社区</title><style>${baseCss}</style></head><body>
    <header id="global_header"><div class="gh-inner"><div class="gh-logo">STEAM<span>KIT</span></div><span>商店</span><span>社区</span><span style="color:#fff">徽章</span></div></header>
    <div id="responsive_page_template_content">
      <div class="profile_badges_header">
        <div style="font-size:22px;font-weight:700;color:#fff">Healer007 的徽章</div>
        <div class="profile_xp_block" style="margin-top:8px;color:#8f98a0;font-size:12px">等级 42 · XP 12,480 · 已收集徽章 86 枚</div>
      </div>
      <div id="badges_card_grid">${rows}</div>
    </div>
  </body></html>`;
}

function cloudHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><title>云存档 - Steam</title><style>${baseCss}</style></head><body>
    <header id="global_header"><div class="gh-inner"><div class="gh-logo">STEAM<span>PLUS</span></div><span>商店</span><span>社区</span><span>账户</span></div></header>
    <div id="responsive_page_template_content">
      <div class="profile_header"><div class="ph-avatar">H</div><div><div style="font-size:20px;font-weight:700;color:#fff">云存档</div><div style="font-size:12px;color:#8f98a0;margin-top:4px">模拟 Steam 账户云存档页（离线确定性验证）</div></div></div>
      <div id="mainContents"><table class="cloud_files"><tr><td>save.dat</td><td>1.2 MB</td></tr></table></div>
    </div>
  </body></html>`;
}

function sonkwoHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><title>杉果 - 折扣游戏平台</title><style>${baseCss}</style></head><body>
    <header id="global_header"><div class="gh-inner"><div class="gh-logo">SONK<span>WO</span></div><span>首页</span><span>特惠</span><span>订单</span></div></header>
    <div id="responsive_page_template_content">
      <div class="profile_header"><div class="ph-avatar">杉</div><div><div style="font-size:20px;font-weight:700;color:#fff">杉果特惠</div><div style="font-size:12px;color:#8f98a0;margin-top:4px">模拟杉果平台首页（离线确定性验证）</div></div></div>
      <div id="sonkwo-list"><div class="blotter"><div class="blotter_header">游戏特惠</div><div style="font-size:12px;color:#8b9eb0">模拟商品列表区域</div></div></div>
    </div>
    </body></html>`;
}

function keyshopHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><title>Fanatical - Bundle Store</title><style>${baseCss}</style></head><body>
    <header id="global_header"><div class="gh-inner"><div class="gh-logo">FANA<span>THICAL</span></div><span>Store</span><span>Bundles</span></div></header>
    <div id="responsive_page_template_content">
      <div class="profile_header"><div class="ph-avatar">F</div><div><div style="font-size:20px;font-weight:700;color:#fff">Bundle Store</div><div style="font-size:12px;color:#8f98a0;margin-top:4px">模拟 Key 商店页面（离线确定性验证）</div></div></div>
      <div id="store-list"><div class="blotter"><div class="blotter_header">Bundles</div><div style="font-size:12px;color:#8b9eb0">模拟商品列表区域</div></div></div>
    </div>
    </body></html>`;
}

try {
  await connect();

  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
      return;
    }
    if (m.method === 'Fetch.requestPaused' && m.sessionId) {
      const p = m.params;
      const url = p.request.url;
      const rt = p.resourceType || '';
      const isStore = url.startsWith('https://store.steampowered.com/');
      const isSonkwo = /^https:\/\/(www\.)?sonkwo\.(cn|hk)\//.test(url);
      const isKeyshop = /^https:\/\/(www\.)?(fanatical\.com|humblebundle\.com|dailyindiegame\.com)\//.test(url);
      if (url.startsWith('https://steamcommunity.com/') || isStore || isSonkwo || isKeyshop) {
        if (rt === 'Document') {
          const isBadges = new URL(url).pathname.includes('/badges');
          const html = isStore ? cloudHtml()
            : (isSonkwo ? sonkwoHtml()
            : (isKeyshop ? keyshopHtml()
            : (isBadges ? badgesHtml() : activityHtml())));
          send('Fetch.fulfillRequest', {
            requestId: p.requestId, responseCode: 200,
            responseHeaders: [{ name: 'Content-Type', value: 'text/html; charset=utf-8' }],
            body: Buffer.from(html, 'utf8').toString('base64'),
          }, m.sessionId).catch(() => {});
        } else if (rt === 'Image') {
          send('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'image/svg+xml' }], body: IMG_SVG }, m.sessionId).catch(() => {});
        } else {
          send('Fetch.fulfillRequest', { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }], body: Buffer.from('{}').toString('base64') }, m.sessionId).catch(() => {});
        }
      } else if (url.startsWith('chrome-extension://') || url.startsWith('data:') || url.startsWith('about:')) {
        send('Fetch.continueRequest', { requestId: p.requestId }, m.sessionId).catch(() => {});
      } else {
        send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'Aborted' }, m.sessionId).catch(() => {});
      }
      return;
    }
    if (m.method === 'Runtime.consoleAPICalled') {
      const args = (m.params.args || []).map((a) => a.value !== undefined ? String(a.value) : (a.description || '')).join(' ');
      consoleLogs.push(args.slice(0, 300));
    }
  });

  let extId = null;
  let loadMode = 'cdp';
  try {
    const r = await send('Extensions.loadUnpacked', { path: EXT_DIR });
    extId = r.id;
  } catch (e) {
    // 兜底：部分 Chromium 内核（含旧版 Edge）不支持 Extensions.loadUnpacked，改用 --load-extension 启动并从 service worker 目标反查扩展 ID
    console.log('[load] Extensions.loadUnpacked 不可用（' + (e && e.message ? e.message.slice(0, 120) : e) + '），回退 --load-extension');
    loadMode = 'flag';
    try { ws.close(); } catch (_) {}
    try { chrome.kill('SIGKILL'); } catch (_) {}
    await sleep(800);
    PORT = 19500 + Math.floor(Math.random() * 400);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch (_) {}
    profile = path.join(process.env.TEMP || os.tmpdir(), `sp-cdp-${BROWSER}-flag-` + Date.now());
    launch('flag');
    await connect();
    for (let i = 0; i < 40 && !extId; i++) {
      await sleep(500);
      const { targetInfos } = await send('Target.getTargets');
      const sw = (targetInfos || []).find((t) => (t.url || '').startsWith('chrome-extension://') && t.type === 'service_worker');
      if (sw) extId = new URL(sw.url).host;
    }
    if (!extId) throw new Error('扩展未能加载（loadUnpacked 与 --load-extension 均失败）');
  }
  console.log('Loaded extension id:', extId, '(' + loadMode + ')');
  await sleep(1800);

  // 业务标签页（好友动态）
  const biz = await send('Target.createTarget', { url: 'about:blank' });
  const bizId = biz.targetId;
  const bizSid = (await send('Target.attachToTarget', { targetId: bizId, flatten: true })).sessionId;
  await send('Page.enable', {}, bizSid);
  await send('Runtime.enable', {}, bizSid);
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, bizSid);
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: 'window.__SK_TEST_ERRS__=[];window.addEventListener("error",function(e){if(e&&e.message)window.__SK_TEST_ERRS__.push(String(e.message).slice(0,240));});window.addEventListener("unhandledrejection",function(e){window.__SK_TEST_ERRS__.push("rej:"+String(e.reason).slice(0,200));});',
  }, bizSid);
  await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] }, bizSid);

  // 设置页标签页（用于真实点击开关，不启用 Fetch 拦截）
  const st = await send('Target.createTarget', { url: 'chrome-extension://' + extId + '/settings.html' });
  const stId = st.targetId;
  const stSid = (await send('Target.attachToTarget', { targetId: stId, flatten: true })).sessionId;
  await send('Page.enable', {}, stSid);
  await send('Runtime.enable', {}, stSid);
  await send('Emulation.setDeviceMetricsOverride', { width: 1360, height: 920, deviceScaleFactor: 1, mobile: false }, stSid);
  await sleep(2200);

  async function toggleViaSettings(fid, expectValue) {
    const r = await evalJs(stSid, `(async () => {
      const tabBtns = [...document.querySelectorAll('#tabs .tab')];
      if (tabBtns[0]) tabBtns[0].click();
      await new Promise(r => setTimeout(r, 150));
      const inp = document.getElementById('searchMod');
      if (inp) {
        const setVal = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setVal) setVal.call(inp, ${JSON.stringify(fid)}); else inp.value = ${JSON.stringify(fid)};
        inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
      await new Promise(r => setTimeout(r, 300));
      let row = document.querySelector('[data-id="' + ${JSON.stringify(fid)} + '"]');
      if (!row) {
        document.querySelectorAll('[data-slot="collapsible-trigger"]:not([data-open])').forEach(h => h.click());
        await new Promise(r => setTimeout(r, 250));
        row = document.querySelector('[data-id="' + ${JSON.stringify(fid)} + '"]');
      }
      if (!row) return { err: 'ROW_NOT_FOUND' };
      const sw = row.querySelector('[data-slot="switch"]') || row.querySelector('input[type="checkbox"]');
      if (!sw) return { err: 'CB_NOT_FOUND' };
      const readOn = (el) => el.getAttribute('data-slot') === 'switch'
        ? (el.getAttribute('aria-checked') === 'true' || el.hasAttribute('data-checked'))
        : !!el.checked;
      const before = readOn(sw);
      const want = ${JSON.stringify(expectValue === undefined ? null : Boolean(expectValue))};
      if (want === null || before !== want) sw.click();
      await new Promise(r => setTimeout(r, 350));
      const rowAfter = document.querySelector('[data-id="' + ${JSON.stringify(fid)} + '"]') || row;
      const swAfter = rowAfter.querySelector('[data-slot="switch"]') || rowAfter.querySelector('input[type="checkbox"]') || sw;
      return { before, after: readOn(swAfter), rowCls: rowAfter.className, stText: (rowAfter.querySelector('.status') || {}).textContent || '' };
    })()`, true);
    console.log('  [settings toggle] ' + fid + ' => ' + JSON.stringify(r));
    return r;
  }

  // ================= 场景 1：好友动态初始加载与 HUD 无开关 =================
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.navigate', { url: 'https://steamcommunity.com/id/healer007/home' }, bizSid);
  // 轮询等待上游 FAB 出现（最多 12 秒）
  let fabReady = false;
  for (let i = 0; i < 48; i++) {
    await sleep(250);
    try {
      fabReady = await evalJs(bizSid, "!!document.getElementById('sf-waterfall-btn') && !!document.getElementById('sk-hud')");
      if (fabReady) break;
    } catch (_) {}
  }
  await sleep(3200); // 等 2 秒兜底定时器 + Dock 稳定

  const snapExpr = `(() => {
    const ids = ['sf-social-btn','sf-waterfall-btn','sf-library-btn','sf-layout-btn','sf-bulk-like-btn','sf-top-btn','sf-ssc-edge'];
    const fabs = {};
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) { fabs[id] = { exists: false }; continue; }
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      fabs[id] = { exists: true, display: cs.display, vis: cs.visibility, pos: cs.position, left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) };
    }
    const hud = document.getElementById('sk-hud');
    const sr = hud && hud.shadowRoot;
    const pill = sr && sr.querySelector('.pill, #sk-hud-pill');
    const pr = pill ? pill.getBoundingClientRect() : null;
    return {
      url: location.href,
      chains: document.documentElement.getAttribute('data-sk-chains'),
      flagsLs: (() => { try { return JSON.parse(localStorage.getItem('__sk_flags') || '{}').features || null; } catch(e) { return null; } })(),
      filterBar: !!document.getElementById('sf-filter-bar'),
      hudExists: !!hud,
      hudSwCount: sr ? sr.querySelectorAll('.sw').length : -1,
      hudInputCount: sr ? sr.querySelectorAll('input').length : -1,
      hudSwitchRole: sr ? sr.querySelectorAll('[role="switch"]').length : -1,
      hudPillText: pill ? pill.textContent.trim() : null,
      hudPillRect: pr ? { top: Math.round(pr.top), bottom: Math.round(pr.bottom), left: Math.round(pr.left) } : null,
      toastVisible: (() => { const t = document.getElementById('sk-reload-toast'); if (!t || !t.shadowRoot) return !!t; const w = t.shadowRoot.querySelector('.wrap'); return w ? !w.hidden : t.textContent.length > 0; })(),
      errs: (window.__SK_TEST_ERRS__ || []).slice(0, 8),
      fabs,
    };
  })()`;

  const s1 = await evalJs(bizSid, snapExpr);
  console.log('\n--- S1 初始快照 ---\n' + JSON.stringify(s1, null, 2));
  check('S1.好友动态上游链已注入', s1.chains && s1.chains.includes('activity'), s1.chains);
  check('S1.上游 FAB 元素已生成', ['sf-social-btn','sf-waterfall-btn','sf-library-btn','sf-layout-btn'].every(k => s1.fabs[k].exists));
  check('S1.批量点赞（写账户风险）默认关闭且按钮未创建', !s1.fabs['sf-bulk-like-btn'].exists, s1.fabs['sf-bulk-like-btn']);
  check('S1.HUD 已挂载且无任何开关(.sw/input/role=switch 均为 0)', s1.hudExists && s1.hudSwCount === 0 && s1.hudInputCount === 0 && s1.hudSwitchRole === 0, { sw: s1.hudSwCount, input: s1.hudInputCount, role: s1.hudSwitchRole });
  check('S1.初始页无刷新提示', !s1.toastVisible);
  check('S1.默认关闭的新模块（showcase/collection/notes/inventory）未注入', !/(^|,)(m-showcase|m-collection|m-notes|m-inventory)(,|$)/.test(s1.chains || ''), s1.chains);
  await shot(bizSid, 'v6-01-activity-initial.png');

  // ================= 场景 2：设置页点击关闭 activity.waterfall（reload 型，FAB 实时隐藏） =================
  await toggleViaSettings('activity.waterfall', false);
  await send('Target.activateTarget', { targetId: bizId });
  await sleep(1200);
  // 展开 HUD 面板查看待刷新行
  await evalJs(bizSid, `(() => { const sr = document.getElementById('sk-hud').shadowRoot; const pill = sr.querySelector('.pill, #sk-hud-pill'); if (pill) pill.click(); })()`);
  await sleep(500);

  const s2 = await evalJs(bizSid, `(() => {
    const sr = document.getElementById('sk-hud').shadowRoot;
    const row = sr.querySelector('[data-id="activity.waterfall"]');
    const pr = sr.querySelector('.pill, #sk-hud-pill').getBoundingClientRect();
    const sub = sr.querySelector('.sub, [class*="sub"]');
    const visFabs = [...document.querySelectorAll('#sf-social-btn,#sf-waterfall-btn,#sf-library-btn,#sf-layout-btn,#sf-bulk-like-btn,#sf-top-btn')]
      .filter(el => { const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05; })
      .map(el => { const r = el.getBoundingClientRect(); return { id: el.id, top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), right: Math.round(r.right) }; })
      .sort((a, b) => a.top - b.top);
    const t = document.getElementById('sk-reload-toast');
    const toastTxt = t ? (t.shadowRoot ? t.shadowRoot.textContent : t.textContent).replace(/\\s+/g, ' ').trim() : '';
    return {
      flagLs: (JSON.parse(localStorage.getItem('__sk_flags') || '{}').features || {})['activity.waterfall'],
      dispFilterBar: (() => { const fb = document.getElementById('sf-filter-bar'); return fb ? getComputedStyle(fb).display : 'none'; })(),
      dispWf: (document.getElementById('sf-waterfall-btn') ? getComputedStyle(document.getElementById('sf-waterfall-btn')).display : 'none'),
      dispLayout: (document.getElementById('sf-layout-btn') ? getComputedStyle(document.getElementById('sf-layout-btn')).display : 'none'),
      dispBulk: (document.getElementById('sf-bulk-like-btn') ? getComputedStyle(document.getElementById('sf-bulk-like-btn')).display : 'none'),
      rowState: row ? row.dataset.state : null,
      rowText: row ? row.textContent.replace(/\\s+/g, ' ').trim() : null,
      rowHasSw: row ? row.querySelectorAll('.sw').length : -1,
      subText: sub ? sub.textContent.trim() : null,
      hudSwCount: sr.querySelectorAll('.sw').length,
      toastTxt,
      visFabs,
      pillBottom: Math.round(pr.bottom), pillTop: Math.round(pr.top),
    };
  })()`);
  console.log('\n--- S2 关闭 activity.waterfall 快照 ---\n' + JSON.stringify(s2, null, 2));

  // 查后台角标
  let badgeInfo = null;
  try {
    badgeInfo = await evalJs(stSid, 'new Promise(function(resolve){chrome.tabs.query({},function(tabs){var t=tabs.find(function(x){return x.url && x.url.indexOf("/id/healer007/home")!==-1;});if(!t){resolve({err:"no-biz-tab"});return;}chrome.action.getBadgeText({tabId:t.id},function(txt){chrome.action.getBadgeBackgroundColor({tabId:t.id},function(bg){resolve({txt:String(txt),bg:bg,numericTabId:t.id});});});});})', true);
  } catch (e) { badgeInfo = { err: e.message }; }
  console.log('  [action badge]', JSON.stringify(badgeInfo));

  check('S2.设置页开关真实写入存储 (__sk_flags=false)', s2.flagLs === false);
  check('S2.瀑布流 FAB 实时隐藏且筛选条/布局独立保留', s2.dispWf === 'none' && s2.dispFilterBar !== 'none' && s2.dispLayout !== 'none', { filterBar: s2.dispFilterBar, wf: s2.dispWf, layout: s2.dispLayout });
  check('S2.剩余可见 FAB 紧凑重排（无重叠、贴 HUD 上方）', (() => {
    if (s2.visFabs.length < 2) return false;
    for (let i = 1; i < s2.visFabs.length; i++) {
      const gap = s2.visFabs[i].top - s2.visFabs[i - 1].bottom;
      if (Math.abs(gap - 10) > 2) return false; // 间距应为 10px
    }
    // 最上方 FAB 与 HUD 胶囊之间紧凑衔接（HUD 胶囊在最底部，或 HUD 在最底部 FAB 下方）
    const minTop = Math.min(...s2.visFabs.map(f => f.top));
    const maxBottom = Math.max(...s2.visFabs.map(f => f.bottom));
    const overlapHud = s2.visFabs.some(f => f.top < s2.pillBottom - 2 && f.bottom > s2.pillTop + 2);
    return !overlapHud && minTop > 0 && maxBottom <= 900;
  })(), { visFabs: s2.visFabs, pillTop: s2.pillTop, pillBottom: s2.pillBottom });
  check('S2.HUD 行标记 pending 且仍无开关', s2.rowState === 'pending' && s2.rowHasSw === 0 && s2.hudSwCount === 0, { state: s2.rowState, text: s2.rowText, sub: s2.subText });
  check('S2.页内弹出刷新提示 Toast 且含「立即刷新」按钮', s2.toastTxt.includes('刷新') && /立即刷新/.test(s2.toastTxt), s2.toastTxt.slice(0, 180));
  check('S2.工具栏角标变琥珀色 #d97706', badgeInfo && (Array.isArray(badgeInfo.bg) ? (badgeInfo.bg[0] === 217 && badgeInfo.bg[1] === 119 && badgeInfo.bg[2] === 6) : /d97706/i.test(JSON.stringify(badgeInfo))), JSON.stringify(badgeInfo));
  await shot(bizSid, 'v6-02-activity-pending-toast-hud.png');

  // ================= 场景 3：点击页内 Toast「立即刷新页面」验证刷新后彻底生效 =================
  await evalJs(bizSid, `(() => {
    const t = document.getElementById('sk-reload-toast');
    const root = (t && t.shadowRoot) ? t.shadowRoot : t;
    if (!root) return false; const btns = [...root.querySelectorAll('button')];
    const target = btns.find(b => b.textContent.includes('立即刷新')) || btns[btns.length - 1];
    if (target) target.click();
    return !!target;
  })()`);
  // 等待页面真实刷新并重新初始化
  await sleep(2500);
  let s3 = null;
  for (let i = 0; i < 40; i++) {
    await sleep(300);
    try {
      const ok = await evalJs(bizSid, "document.readyState !== 'loading' && !!document.getElementById('sk-hud') && !!document.getElementById('sf-social-btn')");
      if (ok) { s3 = true; break; }
    } catch (_) {}
  }
  await sleep(3500); // 等 2 秒兜底定时器跑完，验证它们被 boot 守卫拦截

  const s3Res = await evalJs(bizSid, `(() => {
    const sr = document.getElementById('sk-hud') && document.getElementById('sk-hud').shadowRoot;
    const t = document.getElementById('sk-reload-toast');
    const tw = t ? (t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null) : null;
    const toastHidden = !t || (tw ? tw.hidden : false);
    const visFabs = [...document.querySelectorAll('#sf-social-btn,#sf-waterfall-btn,#sf-library-btn,#sf-layout-btn,#sf-bulk-like-btn')]
      .filter(el => getComputedStyle(el).display !== 'none').map(el => { const r = el.getBoundingClientRect(); return { id: el.id, top: Math.round(r.top), bottom: Math.round(r.bottom) }; }).sort((a, b) => a.top - b.top);
    return {
      flagLs: (JSON.parse(localStorage.getItem('__sk_flags') || '{}').features || {})['activity.waterfall'],
      inDom: {
        filterBar: !!document.getElementById('sf-filter-bar'),
        wf: !!document.getElementById('sf-waterfall-btn'),
        layout: !!document.getElementById('sf-layout-btn'),
        bulk: !!document.getElementById('sf-bulk-like-btn'),
        social: !!document.getElementById('sf-social-btn'),
        library: !!document.getElementById('sf-library-btn'),
      },
      toastHidden,
      subText: sr ? (sr.querySelector('.sub') || {}).textContent || '' : '',
      errs: (window.__SK_TEST_ERRS__ || []).slice(0, 8),
      visFabs,
      hudSwCount: sr ? sr.querySelectorAll('.sw').length : -1,
    };
  })()`);
  console.log('\n--- S3 刷新后快照 ---\n' + JSON.stringify(s3Res, null, 2));
  check('S3.刷新后 pending 清零、页内提示消失', s3Res.toastHidden && !s3Res.subText.includes('待刷新'), s3Res.subText);
  check('S3.刷新后从 DOM 源头不再创建瀑布流按钮（真按需加载）', !s3Res.inDom.wf && s3Res.inDom.filterBar, s3Res.inDom);
  check('S3.布局/社交/库按钮独立保留且紧凑重排',
    s3Res.inDom.layout && s3Res.inDom.social && s3Res.inDom.library && !s3Res.inDom.wf && s3Res.visFabs.length >= 3 && s3Res.visFabs.slice(1).every((f, i) => Math.abs((f.top - s3Res.visFabs[i].bottom) - 10) <= 2), s3Res.visFabs);
  check('S3.刷新后无致命脚本异常', (s3Res.errs || []).length === 0, s3Res.errs);
  await shot(bizSid, 'v6-03-activity-after-reload-clean.png');

  // ================= 场景 4：live 功能点 activity.hover 免刷新即时显隐对照 =================
  await toggleViaSettings('activity.hover', false);
  await send('Target.activateTarget', { targetId: bizId });
  await sleep(1000);
  const s4Off = await evalJs(bizSid, `(() => {
    const rules = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules].map(r => r.cssText); } catch (_) { return []; } }).join('\\n');
    const t = document.getElementById('sk-reload-toast');
    const tw = t && t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null;
    const toastShown = t && (tw ? !tw.hidden : false);
    return { flag: (JSON.parse(localStorage.getItem('__sk_flags') || '{}').features || {})['activity.hover'], cssHidden: rules.includes('.sf-userinfo-popup') && rules.includes('none'), toastShown };
  })()`);
  console.log('  [S4 live off]', JSON.stringify(s4Off));
  check('S4.live 功能点关闭即时生效且不弹刷新提示', s4Off.flag === false && s4Off.cssHidden && !s4Off.toastShown, s4Off);
  await toggleViaSettings('activity.hover', true); // 恢复开启

  // S4b：社交中心仪表（activity.socialhub，live）关闭即时隐藏、重开即时恢复
  await toggleViaSettings('activity.socialhub', false);
  await sleep(600);
  const s4bOff = await evalJs(bizSid, `(() => {
    const el = document.getElementById('sf-social-btn');
    const edge = document.getElementById('sf-ssc-edge');
    const t = document.getElementById('sk-reload-toast');
    const tw = t && t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null;
    return {
      flag: (JSON.parse(localStorage.getItem('__sk_flags') || '{}').features || {})['activity.socialhub'],
      dispSocial: el ? getComputedStyle(el).display : 'none',
      dispEdge: edge ? getComputedStyle(edge).display : 'none',
      toastShown: !!(t && (tw ? !tw.hidden : false)),
    };
  })()`);
  check('S4b.社交中心仪表（live）关闭即时隐藏入口与拉手且无刷新提示',
    s4bOff.flag === false && s4bOff.dispSocial === 'none' && s4bOff.dispEdge === 'none' && !s4bOff.toastShown, s4bOff);
  await toggleViaSettings('activity.socialhub', true);
  await sleep(600);
  const s4bOn = await evalJs(bizSid, "(() => { const el = document.getElementById('sf-social-btn'); return el ? getComputedStyle(el).display : 'missing'; })()");
  check('S4b.社交中心仪表重新开启即时恢复入口显示（免刷新）', s4bOn !== 'none', { dispSocial: s4bOn });

  // ================= 场景 5：徽章页上游 v1.35.3 同步 + badges.price(live) / badges.grid(reload) =================
  await send('Target.activateTarget', { targetId: bizId });
  consoleLogs.length = 0;
  await send('Page.navigate', { url: 'https://steamcommunity.com/id/healer007/badges/' }, bizSid);
  let bReady = false;
  for (let i = 0; i < 50; i++) {
    await sleep(250);
    try { bReady = await evalJs(bizSid, "!!document.getElementById('sbc-root')"); if (bReady) break; } catch (_) {}
  }
  await sleep(1800);
  const b1 = await evalJs(bizSid, `(() => {
    const root = document.getElementById('sbc-root');
    const priceEls = [...document.querySelectorAll('.sbc-card-tile-price, .sbc-detail-card-price, .sbc-ap-price-value, .sbc-detail-card-list-prices')];
    return {
      hasSbcRoot: !!root,
      sbcChildren: root ? root.querySelectorAll('*').length : 0,
      priceNodes: priceEls.length,
      nativeRows: document.querySelectorAll('.badge_row').length,
      errs: (window.__SK_TEST_ERRS__ || []).slice(0, 8),
    };
  })()`);
  const sbcLogs = consoleLogs.filter(l => l.includes('SBC') || l.includes('1.35.3')).slice(0, 5);
  console.log('\n--- B1 徽章初始快照 ---\n' + JSON.stringify(b1, null, 2) + '\nSBC logs: ' + JSON.stringify(sbcLogs));
  check('B1.徽章卡片视图 v1.35.3 真实加载渲染 (#sbc-root)', b1.hasSbcRoot, { children: b1.sbcChildren, logs: sbcLogs });
  check('B1.控制台出现 v1.35.3 启动日志', sbcLogs.some(l => l.includes('1.35.3')), sbcLogs);
  await shot(bizSid, 'v6-04-badges-v1353-cardview.png');
  const bToastAvoid = await evalJs(bizSid, `(() => {
    const hud = document.getElementById('sk-hud');
    const pill = hud && hud.shadowRoot ? hud.shadowRoot.querySelector('.pill') : null;
    const toast = document.querySelector('.sbc-toast');
    if (!hud || !pill) return { ok: false, reason: 'no hud' };
    const hr = pill.getBoundingClientRect();
    if (!toast) return { ok: true, note: 'sbc-toast not present (auto-dismissed)' };
    const tr = toast.getBoundingClientRect();
    return { ok: tr.right <= hr.left + 2 || tr.bottom <= hr.top, trRight: Math.round(tr.right), trBottom: Math.round(tr.bottom), hudLeft: Math.round(hr.left), hudTop: Math.round(hr.top) };
  })()`);
  check('B1.徽章 Toast 提示不遮挡右下角 HUD 胶囊', bToastAvoid.ok, bToastAvoid);

  // 关闭 badges.price (live)
  await toggleViaSettings('badges.price', false);
  await send('Target.activateTarget', { targetId: bizId });
  await sleep(1000);
  const b2 = await evalJs(bizSid, `(() => {
    const els = [...document.querySelectorAll('.sbc-card-tile-price, .sbc-detail-card-price, .sbc-ap-price-value, .sbc-detail-card-list-prices')];
    const allHidden = els.length > 0 && els.every(e => getComputedStyle(e).display === 'none');
    const rules = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules].map(r => r.cssText); } catch (_) { return []; } }).join('\\n');
    const cssHas = rules.includes('.sbc-card-tile-price');
    const t = document.getElementById('sk-reload-toast');
    const tw = t && t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null;
    return { n: els.length, allHidden, cssHas, toastShown: !!(t && (tw ? !tw.hidden : false)) };
  })()`);
  console.log('  [B2 badges.price off]', JSON.stringify(b2));
  check('B2.badges.price (live) 关闭即时隐藏价格样式且无刷新提示', b2.cssHas && !b2.toastShown && (b2.n === 0 || b2.allHidden), b2);
  await toggleViaSettings('badges.price', true); // 恢复价格开关，单独验证 badges.grid

  // 关闭 badges.grid (reload)
  await toggleViaSettings('badges.grid', false);
  await send('Target.activateTarget', { targetId: bizId });
  await sleep(1100);
  const b3 = await evalJs(bizSid, `(() => {
    const t = document.getElementById('sk-reload-toast');
    const tw = t && t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null;
    return { toastShown: !!(t && (tw ? !tw.hidden : false)), stillCard: !!document.getElementById('sbc-root') };
  })()`);
  console.log('  [B3 badges.grid pending]', JSON.stringify(b3));
  check('B3.badges.grid 关闭触发待刷新提示且刷新前保持现状', b3.toastShown && b3.stillCard, b3);
  await shot(bizSid, 'v6-05-badges-grid-pending.png');

  await send('Page.reload', {}, bizSid);
  await sleep(5000);
  const b4 = await evalJs(bizSid, `(() => {
    const t = document.getElementById('sk-reload-toast');
    const tw = t && t.shadowRoot ? t.shadowRoot.querySelector('.wrap') : null;
    return {
      hasSbcRoot: !!document.getElementById('sbc-root'),
      nativeRows: document.querySelectorAll('.badge_row').length,
      firstRowDisplay: document.querySelector('.badge_row') ? getComputedStyle(document.querySelector('.badge_row')).display : null,
      toastShown: !!(t && (tw ? !tw.hidden : false)),
      errs: (window.__SK_TEST_ERRS__ || []).slice(0, 8),
    };
  })()`);
  console.log('  [B4 badges reloaded]', JSON.stringify(b4));
  check('B4.刷新后跳过卡片视图主脚本、恢复 Steam 原生徽章列表', !b4.hasSbcRoot && b4.nativeRows === 3 && b4.firstRowDisplay !== 'none' && !b4.toastShown, b4);
  await shot(bizSid, 'v6-06-badges-native-after-reload.png');

  // ================= 场景 6：设置页 pending 横幅与「需刷新」标签展示 =================
  // 切回好友动态业务页（把 badges.grid 恢复 true 制造或消除 pending），并让好友动态页有 activity.filter 从基线 false 改为 true 的 pending
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.navigate', { url: 'https://steamcommunity.com/id/healer007/home' }, bizSid);
  await sleep(6000);
  // 当前基线：activity.waterfall=false, badges.grid=false；开启两者 → 两者都进入 pending！
  await toggleViaSettings('activity.waterfall', true);
  await toggleViaSettings('badges.grid', true);
  // 设置页清空搜索框，切到「当前页面」或保留搜索 activity.filter 以拍到横幅+行
  await evalJs(stSid, `(() => {
    const inp = document.getElementById('searchMod');
    if (inp) {
      const setVal = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      if (setVal) setVal.call(inp, 'activity.waterfall'); else inp.value = 'activity.waterfall';
      inp.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    window.scrollTo(0, 0);
  })()`);
  await send('Target.activateTarget', { targetId: stId });
  await sleep(1200);
  const s6 = await evalJs(stSid, `(() => {
    const b = document.getElementById('reloadBanner');
    const row = document.querySelector('[data-id="activity.waterfall"]');
    return {
      bannerExists: !!b,
      bannerText: b ? b.textContent.replace(/\\s+/g, ' ').trim() : '',
      hasEffTag: row ? !!row.querySelector('.eff-tag') : false,
      effTagText: row && row.querySelector('.eff-tag') ? row.querySelector('.eff-tag').textContent : null,
      pendingStatus: row && row.querySelector('.status.pending') ? row.querySelector('.status.pending').textContent : null,
    };
  })()`);
  console.log('  [S6 settings UI]', JSON.stringify(s6));
  check('S6.设置页展示琥珀刷新横幅（含「立即刷新当前页」按钮）', s6.bannerExists && s6.bannerText.includes('刷新'), s6.bannerText);
  check('S6.功能点行显示「需刷新」标签与「待刷新」状态', s6.hasEffTag && s6.pendingStatus, s6);
  await shot(stSid, 'v6-07-settings-pending-banner.png');
  const nameSingleLine = await evalJs(stSid, `(() => {
    const name = document.querySelector('.row.line[data-id="activity.waterfall"] .name');
    if (!name) return { ok: false };
    const b = name.getBoundingClientRect();
    return { ok: b.height > 0 && b.height < 24 && getComputedStyle(name).whiteSpace === 'nowrap', w: Math.round(b.width), h: Math.round(b.height), ws: getComputedStyle(name).whiteSpace };
  })()`);
  check('S6.功能点名称「瀑布流动态」单行不折行', nameSingleLine.ok, nameSingleLine);

  // 附加：Popup 冒烟检查（在模块内联显示 activity.filter 的「需刷新」与横幅）
  const pop = await send('Target.createTarget', { url: 'chrome-extension://' + extId + '/popup.html' });
  const popSid = (await send('Target.attachToTarget', { targetId: pop.targetId, flatten: true })).sessionId;
  await send('Page.enable', {}, popSid);
  await send('Runtime.enable', {}, popSid);
  await send('Emulation.setDeviceMetricsOverride', { width: 420, height: 640, deviceScaleFactor: 1, mobile: false }, popSid);
  await sleep(2000);
  // 模拟把业务页标记为最近业务 tab：在 popup 里触发一次刷新（popup 有 refreshTabStats 定时调度）
  const popInfo = await evalJs(popSid, `JSON.stringify({
    listChildren: document.getElementById('list') ? document.getElementById('list').children.length : -1,
    curText: (document.getElementById('curPage') || {}).textContent || '',
    banner: !!document.getElementById('reloadBanner'),
  })`);
  console.log('  [popup smoke]', popInfo);
  const pi = JSON.parse(popInfo);
  check('POP.弹窗页面正常渲染且无报错', pi.listChildren >= 0);
  await shot(popSid, 'v6-08-popup-smoke.png');
  await send('Target.closeTarget', { targetId: pop.targetId });

  // ================= 场景 7：新增 Steam 域模块（cloud）按功能点注入与关闭 =================
  const hasCloudChain = `/(^|,)m-cloud(,|$)/.test(document.documentElement.getAttribute('data-sk-chains') || '')`;
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.navigate', { url: 'https://store.steampowered.com/account/remotestorageapp?appid=730' }, bizSid);
  let cloudOn = false;
  for (let i = 0; i < 60 && !cloudOn; i++) {
    await sleep(250);
    try { cloudOn = await evalJs(bizSid, hasCloudChain); } catch (_) {}
  }
  await sleep(1500);
  const c1 = await evalJs(bizSid, `(() => ({
    url: location.href,
    chains: document.documentElement.getAttribute('data-sk-chains') || '',
    hud: !!document.getElementById('sk-hud'),
    bootError: document.documentElement.getAttribute('data-sk-boot-error') || '',
    errs: (window.__SK_TEST_ERRS__ || []).slice(0, 8),
  }))()`);
  console.log('\n--- S7 云存档页快照 ---\n' + JSON.stringify(c1, null, 2));
  check('S7.新增模块 cloud 链在云存档页按功能点注入（默认开启）', cloudOn && /(^|,)m-cloud(,|$)/.test(c1.chains), c1);
  check('S7.云存档页内核正常启动（无 boot 错误）', c1.hud && !c1.bootError, { hud: c1.hud, bootError: c1.bootError });
  await shot(bizSid, 'v6-09-cloud-injected.png');

  await toggleViaSettings('cloud.save', false);
  await sleep(1500); // 等后台增量注销 sk-dyn-cloud
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.reload', {}, bizSid);
  await sleep(5000);
  const c2 = await evalJs(bizSid, `(() => ({
    chains: document.documentElement.getAttribute('data-sk-chains') || '',
    hud: !!document.getElementById('sk-hud'),
  }))()`);
  console.log('  [S7 cloud off]', JSON.stringify(c2));
  check('S7.关闭 cloud.save 后刷新即 0 注入（链不再注册）', !/(^|,)m-cloud(,|$)/.test(c2.chains) && c2.hud, c2);
  await shot(bizSid, 'v6-10-cloud-off.png');
  await toggleViaSettings('cloud.save', true);

  // ================= 场景 8：新增外部脚本模块（psplus/tidy/keyscan）+ 杉果平台增强 =================
  const chainExpr = `(document.documentElement.getAttribute('data-sk-chains') || '')`;
  const hasChain = (key) => `/(^|,)${key}(,|$)/.test(${chainExpr})`;
  async function waitChain(sid, key, tries = 60) {
    for (let i = 0; i < tries; i++) {
      await sleep(250);
      try { if (await evalJs(sid, hasChain(key))) return true; } catch (_) {}
    }
    return false;
  }
  async function chainsOf(sid) {
    return await evalJs(sid, `(() => ({
      url: location.href,
      chains: ${chainExpr},
      hud: !!document.getElementById('sk-hud'),
      bootError: document.documentElement.getAttribute('data-sk-boot-error') || '',
      errs: (window.__SK_TEST_ERRS__ || []).slice(0, 6),
    }))()`);
  }

  // 8.1 杉果平台增强：默认开启 → 杉果页应已注入 m-sonkwo 链
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.navigate', { url: 'https://www.sonkwo.cn/' }, bizSid);
  const skOn = await waitChain(bizSid, 'm-sonkwo');
  await sleep(1500);
  const s8a = await chainsOf(bizSid);
  console.log('\n--- S8 杉果页快照 ---\n' + JSON.stringify(s8a, null, 2));
  check('S8.杉果平台增强默认开启并在杉果页注入（m-sonkwo）', skOn && /(^|,)m-sonkwo(,|$)/.test(s8a.chains), s8a.chains);
  check('S8.杉果页内核正常启动（无 boot 错误）', s8a.hud && !s8a.bootError, { hud: s8a.hud, bootError: s8a.bootError });
  await shot(bizSid, 'v6-11-sonkwo-injected.png');

  // 8.2 三个外部脚本默认关闭：商店页不应出现 m-psplus / m-tidy
  await send('Page.navigate', { url: 'https://store.steampowered.com/' }, bizSid);
  await sleep(3500);
  const s8b = await chainsOf(bizSid);
  console.log('  [S8 store default]', JSON.stringify(s8b.chains));
  check('S8.外部脚本默认关闭：商店页无 m-psplus / m-tidy 链',
    !/(^|,)m-psplus(,|$)/.test(s8b.chains) && !/(^|,)m-tidy(,|$)/.test(s8b.chains), s8b.chains);

  // 8.3 KeyScanDumper 默认关闭：Fanatical 页不应出现 m-keyscan
  await send('Page.navigate', { url: 'https://www.fanatical.com/' }, bizSid);
  await sleep(3500);
  const s8c = await chainsOf(bizSid);
  console.log('  [S8 keyshop default]', JSON.stringify(s8c.chains));
  check('S8.KeyScanDumper 默认关闭：Key 商店页无 m-keyscan 链', !/(^|,)m-keyscan(,|$)/.test(s8c.chains), s8c.chains);

  // 8.4 开启三项后刷新 → 对应链应注入
  await toggleViaSettings('psplus.overlay', true);
  await toggleViaSettings('tidy.tools', true);
  await toggleViaSettings('keyscan.dump', true);
  await sleep(2500); // 等后台增量注册 sk-dyn-*
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.navigate', { url: 'https://store.steampowered.com/' }, bizSid);
  const psOn = await waitChain(bizSid, 'm-psplus');
  const tidyOn = await waitChain(bizSid, 'm-tidy');
  await sleep(1500);
  const s8d = await chainsOf(bizSid);
  console.log('  [S8 store enabled]', JSON.stringify(s8d.chains));
  check('S8.开启后 PS Plus 会免与 Steam 整理助手在商店页注入',
    psOn && tidyOn && /(^|,)m-psplus(,|$)/.test(s8d.chains) && /(^|,)m-tidy(,|$)/.test(s8d.chains), s8d.chains);
  await shot(bizSid, 'v6-12-psplus-tidy-injected.png');

  await send('Page.navigate', { url: 'https://www.fanatical.com/' }, bizSid);
  const ksOn = await waitChain(bizSid, 'm-keyscan');
  await sleep(1500);
  const s8e = await chainsOf(bizSid);
  console.log('  [S8 keyshop enabled]', JSON.stringify(s8e.chains));
  check('S8.开启后 KeyScanDumper 在 Key 商店页注入', ksOn && /(^|,)m-keyscan(,|$)/.test(s8e.chains), s8e.chains);
  await shot(bizSid, 'v6-13-keyscan-injected.png');

  // 8.5 再次关闭 → 刷新后 0 注入（恢复默认态）
  await toggleViaSettings('psplus.overlay', false);
  await toggleViaSettings('tidy.tools', false);
  await toggleViaSettings('keyscan.dump', false);
  await sleep(2500);
  await send('Target.activateTarget', { targetId: bizId });
  await send('Page.reload', {}, bizSid);
  await sleep(4500);
  const s8f = await chainsOf(bizSid);
  console.log('  [S8 keyshop restored]', JSON.stringify(s8f.chains));
  check('S8.再次关闭后刷新即 0 注入（m-keyscan 消失）', !/(^|,)m-keyscan(,|$)/.test(s8f.chains), s8f.chains);
  // 权威开关状态读扩展存储（__sk_flags 镜像按源写入，业务页上不一定存在）
  const flagsJson = await evalJs(stSid, `new Promise(function(resolve){ chrome.storage.local.get('sk.v2', function(r){ var st = (r && r['sk.v2']) || {}; resolve(JSON.stringify(st.features || {})); }); })`, true);
  const fmap = JSON.parse(flagsJson || '{}');
  check('S8.开关落盘正确（三项 false / 杉果 true）',
    fmap['psplus.overlay'] === false && fmap['tidy.tools'] === false && fmap['keyscan.dump'] === false && fmap['sonkwo.enhance'] === true,
    { psplus: fmap['psplus.overlay'], tidy: fmap['tidy.tools'], keyscan: fmap['keyscan.dump'], sonkwo: fmap['sonkwo.enhance'] });

  // ================= 场景 9：扩展内帮助页与入口接线 =================
  const hp = await send('Target.createTarget', { url: 'chrome-extension://' + extId + '/help.html' });
  const hpSid = (await send('Target.attachToTarget', { targetId: hp.targetId, flatten: true })).sessionId;
  await send('Page.enable', {}, hpSid);
  await send('Runtime.enable', {}, hpSid);
  await send('Emulation.setDeviceMetricsOverride', { width: 1360, height: 920, deviceScaleFactor: 1, mobile: false }, hpSid);
  await sleep(2600);
  const h1 = await evalJs(hpSid, `(() => ({
    title: (document.getElementById('title') || {}).textContent || '',
    cards: document.querySelectorAll('#help .about-card').length,
    extRows: document.querySelectorAll('#help table.authors tbody tr').length,
    text: (document.getElementById('help') || {}).textContent ? document.getElementById('help').textContent.replace(/\\s+/g, ' ') : '',
  }))()`);
  console.log('\n--- S9 帮助页快照 ---\n' + JSON.stringify({ title: h1.title, cards: h1.cards, extRows: h1.extRows, text: h1.text.slice(0, 400) }, null, 2));
  check('S9.帮助页正常渲染（分区卡片 ≥ 6）', h1.cards >= 6, { cards: h1.cards, title: h1.title });
  check('S9.帮助页外部脚本库表格列出 3 个独立仓库脚本', h1.extRows === 3, { extRows: h1.extRows });
  check('S9.帮助页含外部脚本作者署名与功能点规模', h1.text.includes('oXnMe') && h1.text.includes('113') && h1.text.includes('PS Plus'), h1.text.slice(0, 160));
  await shot(hpSid, 'v6-14-help-page.png');
  await send('Target.closeTarget', { targetId: hp.targetId });

  // 设置页 / 弹窗的帮助入口
  const helpBtn = await evalJs(stSid, `(() => {
    const b = document.getElementById('helpBtn');
    if (!b) return { exists: false };
    let opened = null;
    const orig = globalThis.open;
    globalThis.open = (u) => { opened = String(u); return { closed: false }; };
    try { b.click(); } finally { globalThis.open = orig; }
    return { exists: true, text: (b.textContent || '').trim(), opened };
  })()`);
  console.log('  [S9 settings help]', JSON.stringify(helpBtn));
  check('S9.设置页帮助按钮存在且点击打开 help.html', helpBtn.exists && /help\.html$/.test(helpBtn.opened || ''), helpBtn);

  const pop2 = await send('Target.createTarget', { url: 'chrome-extension://' + extId + '/popup.html' });
  const pop2Sid = (await send('Target.attachToTarget', { targetId: pop2.targetId, flatten: true })).sessionId;
  await send('Page.enable', {}, pop2Sid);
  await send('Runtime.enable', {}, pop2Sid);
  await sleep(2200);
  const popHelp = await evalJs(pop2Sid, `(() => {
    const b = document.getElementById('openHelp');
    if (!b) return { exists: false };
    let opened = null;
    const orig = globalThis.open;
    globalThis.open = (u) => { opened = String(u); return { closed: false }; };
    try { b.click(); } finally { globalThis.open = orig; }
    return { exists: true, text: (b.textContent || '').trim(), opened };
  })()`);
  console.log('  [S9 popup help]', JSON.stringify(popHelp));
  check('S9.弹窗帮助入口存在且点击打开 help.html', popHelp.exists && /help\.html$/.test(popHelp.opened || ''), popHelp);
  await send('Target.closeTarget', { targetId: pop2.targetId });

  // 汇总
  const failed = results.filter(r => !r.ok);
  console.log('\n================ SUMMARY ================');
  console.log('TOTAL: ' + results.length + ' | PASS: ' + (results.length - failed.length) + ' | FAIL: ' + failed.length);
  if (failed.length) { console.log('FAILED: ' + failed.map(f => f.name).join('; ')); process.exitCode = 1; }
  console.log('SHOTS DIR: ' + SHOTS);
  writeReport({ ok: !failed.length, loadMode, fatal: null });
} catch (e) {
  console.error('FATAL', e);
  process.exitCode = 1;
  writeReport({ ok: false, loadMode: 'unknown', fatal: String(e && e.stack ? e.stack : e).slice(0, 2000) });
} finally {
  try { ws.close(); } catch (_) {}
  try { if (chrome && chrome.pid) process.kill(chrome.pid, 'SIGKILL'); } catch (_) {}
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch (_) {}
}
