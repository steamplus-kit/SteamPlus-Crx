// Generate Chrome Web Store and Microsoft Edge Add-ons graphic assets from real UI screenshots and brand marks.
// Usage: bun scripts/build-store-assets.mjs
// Output: dist/store-submission/images/{chrome,edge}/*.jpg|png
// All screenshots and promo tiles are exported as JPEG (no alpha channel, compliant with both stores).
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_ROOT = path.join(ROOT, 'dist', 'store-submission', 'images');
const CHROME_DIR = path.join(OUT_ROOT, 'chrome');
const EDGE_DIR = path.join(OUT_ROOT, 'edge');
fs.mkdirSync(CHROME_DIR, { recursive: true });
fs.mkdirSync(EDGE_DIR, { recursive: true });

const PUBLIC_DIR = path.join(ROOT, 'apps', 'extension', 'public');
const icon128 = 'data:image/png;base64,' + fs.readFileSync(path.join(PUBLIC_DIR, 'icons', 'icon128.png')).toString('base64');
const markSvg = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(PUBLIC_DIR, 'icons', 'mark.svg')).toString('base64');

const rawDir = path.join(ROOT, 'dist', 'store-submission', 'assets', 'raw');
const srcShots = {
  socialHub: path.join(ROOT, 'dist', 'debug-report', 'social-hub-live', 'shots', '02-social-hub-open.png'),
  settingsSocial: path.join(rawDir, 'raw-02-settings-social-authors.png'),
  wishlist: path.join(ROOT, 'dist', 'debug-report', 'wishlist-live', 'chrome', 'shots', '01-default-sidebar-chrome.png'),
  settingsPage: path.join(rawDir, 'raw-03-settings-current-page.png'),
  aboutLight: path.join(rawDir, 'raw-04-about-light-1280x800.png'),
};
for (const [k, p] of Object.entries(srcShots)) {
  if (!fs.existsSync(p)) throw new Error('Missing source screenshot for ' + k + ': ' + p + ' (run debug / verify-authors-live first)');
}
const imgUri = (p) => 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');

// Verify pixel dimensions and absence of alpha channel by reading JPEG SOF markers.
function readJpegInfo(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const h = buf.readUInt16BE(i + 5);
      const w = buf.readUInt16BE(i + 7);
      const comps = buf[i + 9]; // 3 = YCbCr/RGB (no alpha); 4 = CMYK/Adobe
      return { width: w, height: h, components: comps };
    }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  throw new Error('No JPEG SOF marker found');
}

function readPngSize(buf) {
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
].find((p) => fs.existsSync(p));
if (!CHROME) throw new Error('Chrome executable not found for rendering store assets');

const PORT = 22480 + Math.floor(Math.random() * 300);
const profile = path.join(os.tmpdir(), 'sp-store-img-' + Date.now());
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

async function getWsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const pages = await r.json();
      const page = pages.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('Timed out waiting for headless Chrome CDP');
}

let nextId = 0;
const pend = new Map();
let ws;

async function send(method, params = {}) {
  return new Promise((res, rej) => {
    const id = ++nextId;
    pend.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Microsoft YaHei', 'Segoe UI', system-ui, sans-serif; overflow: hidden; }
`;

function shotPage(bg, bodyHtml, extraCss = '') {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .page { width: 100vw; height: 100vh; background: ${bg}; position: relative; overflow: hidden; }
    ${extraCss}
  </style></head><body><div class="page">${bodyHtml}</div></body></html>`;
}

const DARK_BG = 'linear-gradient(135deg, #0a1c2e 0%, #0f3147 52%, #125566 100%)';
const LIGHT_BG = 'linear-gradient(135deg, #f3f8fb 0%, #eaf4f8 100%)';

// Screenshot card layout: header caption strip + framed real screenshot (JPG output, exact 1280x800)
function framedShot({ title, sub, src, mode = 'dark', pos = 'top left', imgFit = 'cover' }) {
  const dark = mode === 'dark';
  const bg = dark ? DARK_BG : LIGHT_BG;
  const titleCol = dark ? '#ffffff' : '#0e2235';
  const subCol = dark ? '#a7d8e5' : '#4a687c';
  const frameBorder = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,45,70,0.12)';
  const barShadow = dark ? '0 12px 34px rgba(0,0,0,0.35)' : '0 12px 34px rgba(15,45,70,0.10)';
  return shotPage(bg, `
    <div style="display:flex;align-items:center;gap:16px;padding:20px 40px 16px 40px;height:92px;">
      <img src="${icon128}" style="width:48px;height:48px;border-radius:11px;box-shadow:0 4px 14px rgba(0,0,0,0.22);">
      <div style="flex:1;">
        <div style="font-size:25px;font-weight:700;color:${titleCol};letter-spacing:0.3px;">${title}</div>
        <div style="font-size:14px;color:${subCol};margin-top:4px;">${sub}</div>
      </div>
      <div style="font-size:12px;font-weight:600;color:${dark ? '#6ee7d4' : '#0f8a78'};border:1px solid ${dark ? 'rgba(110,231,212,0.35)' : 'rgba(15,138,120,0.3)'};padding:6px 13px;border-radius:999px;background:${dark ? 'rgba(110,231,212,0.08)' : 'rgba(255,255,255,0.7)'};">SteamPlus · Chrome / Edge</div>
    </div>
    <div style="margin:0 40px;width:1200px;height:676px;border-radius:14px;overflow:hidden;border:1px solid ${frameBorder};background:#0e1722;box-shadow:${barShadow};">
      <div style="height:30px;background:#14212e;display:flex;align-items:center;gap:7px;padding:0 14px;">
        <span style="width:9px;height:9px;border-radius:50%;background:#ff5f56;display:inline-block;"></span>
        <span style="width:9px;height:9px;border-radius:50%;background:#ffbd2e;display:inline-block;"></span>
        <span style="width:9px;height:9px;border-radius:50%;background:#27c93f;display:inline-block;"></span>
        <span style="margin-left:10px;font-size:11px;color:#93a8b8;">${dark ? 'steamcommunity.com' : 'SteamPlus 设置中心'}</span>
      </div>
      <div style="width:1200px;height:646px;overflow:hidden;">
        <img src="${src}" style="width:100%;height:100%;object-fit:${imgFit};object-position:${pos};display:block;">
      </div>
    </div>
  `);
}

const jobs = [
  // 5 Chrome screenshots (also copied to Edge)
  {
    file: 'screenshot-1-1280x800.jpg', w: 1280, h: 800, type: 'jpeg',
    html: framedShot({
      title: '社区动态与社交中心 · 深度大盘与瀑布流',
      sub: '社交中心仪表、好友游戏库速览、瀑布流动态与批量筛选一站式聚合',
      src: imgUri(srcShots.socialHub), mode: 'dark', pos: 'top right',
    }),
  },
  {
    file: 'screenshot-2-1280x800.jpg', w: 1280, h: 800, type: 'jpeg',
    html: framedShot({
      title: '模块精细开关 · 多作者联合署名可追溯',
      sub: '8 个独立功能点逐项开关，写账户功能明确标识并默认关闭',
      src: imgUri(srcShots.settingsSocial), mode: 'light', pos: 'top left',
    }),
  },
  {
    file: 'screenshot-3-1280x800.jpg', w: 1280, h: 800, type: 'jpeg',
    html: framedShot({
      title: '愿望单侧栏 · 多区比价与史低决策',
      sub: '双正源愿望单脚本打造完整侧栏面板，支持标签筛选与区域价格对比',
      src: imgUri(srcShots.wishlist), mode: 'dark', pos: 'top left',
    }),
  },
  {
    file: 'screenshot-4-1280x800.jpg', w: 1280, h: 800, type: 'jpeg',
    html: framedShot({
      title: '按当前页面聚合控制 · 开关状态一目了然',
      sub: '按页面场景查看与启停增强功能，支持一行列表 / 卡片视图切换与实时状态反馈',
      src: imgUri(srcShots.settingsPage), mode: 'light', pos: 'top left',
    }),
  },
  {
    file: 'screenshot-5-1280x800.jpg', w: 1280, h: 800, type: 'jpeg',
    html: `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;}body{overflow:hidden;width:1280px;height:800px;}</style></head><body><img src="${imgUri(srcShots.aboutLight)}" style="width:1280px;height:800px;display:block;"></body></html>`,
  },
  // Promo tiles (Chrome)
  {
    file: 'chrome/promo-small-440x280.jpg', w: 440, h: 280, type: 'jpeg', dir: CHROME_DIR,
    html: shotPage(DARK_BG, `
      <div style="position:absolute;inset:0;padding:26px 28px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:14px;">
          <img src="${icon128}" style="width:56px;height:56px;border-radius:13px;box-shadow:0 8px 22px rgba(0,0,0,0.3);">
          <div>
            <div style="font-size:31px;font-weight:800;letter-spacing:0.5px;">SteamPlus</div>
            <div style="font-size:14px;color:#a7d8e5;margin-top:2px;">Steam 商店与社区增强工具箱</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="chip">113 项独立开关</span><span class="chip">社交中心</span><span class="chip">愿望单增强</span>
        </div>
      </div>
      <div style="position:absolute;right:-36px;top:-28px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(56,189,248,0.25),transparent 70%);"></div>
    `, `.chip{padding:5px 10px;border-radius:999px;background:rgba(110,231,212,0.14);border:1px solid rgba(110,231,212,0.32);color:#baf5ea;font-size:12px;font-weight:600;}`),
  },
  {
    file: 'chrome/promo-large-920x680.jpg', w: 920, h: 680, type: 'jpeg', dir: CHROME_DIR,
    html: shotPage(DARK_BG, `
      <div style="position:relative;padding:48px 52px;color:#fff;height:100%;">
        <div style="display:flex;align-items:center;gap:18px;">
          <img src="${icon128}" style="width:72px;height:72px;border-radius:18px;box-shadow:0 12px 30px rgba(0,0,0,0.35);">
          <div>
            <div style="font-size:44px;font-weight:800;letter-spacing:0.5px;">SteamPlus</div>
            <div style="font-size:19px;color:#9fd6e4;margin-top:4px;">为 Steam 商店与社区打造的模块化增强工具箱</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns: 1fr 1fr;gap:14px;margin-top:30px;width:816px;">
          ${['社区动态与社交中心：仪表、瀑布流与游戏库速览', '愿望单双正源侧栏：史低、比价与标签筛选', '徽章卡片视图与库存市场增强工具集', '113 项独立开关 · 多作者署名与许可证可追溯'].map(t => `<div style="padding:13px 16px;border-radius:12px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);font-size:14px;font-weight:600;color:#e7f6fa;">✦ ${t}</div>`).join('')}
        </div>
        <div style="margin-top:30px;width:816px;height:316px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.2);box-shadow:0 20px 45px rgba(0,0,0,0.4);background:#0e1722;">
          <img src="${imgUri(srcShots.wishlist)}" style="width:100%;height:100%;object-fit:cover;object-position:top left;display:block;">
        </div>
      </div>
    `),
  },
  {
    file: 'chrome/promo-marquee-1400x560.jpg', w: 1400, h: 560, type: 'jpeg', dir: CHROME_DIR,
    html: shotPage(DARK_BG, `
      <div style="display:flex;align-items:center;height:100%;padding:46px 60px;gap:52px;color:#fff;position:relative;">
        <div style="width:560px;flex-shrink:0;">
          <div style="display:flex;align-items:center;gap:20px;">
            <img src="${icon128}" style="width:86px;height:86px;border-radius:20px;box-shadow:0 14px 34px rgba(0,0,0,0.36);">
            <div style="font-size:60px;font-weight:800;letter-spacing:0.5px;">SteamPlus</div>
          </div>
          <div style="margin-top:26px;font-size:26px;font-weight:600;color:#d7f3f9;line-height:1.4;">为 Steam 商店与社区而生的<br>模块化增强工具箱</div>
          <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap;">
            ${['35 大模块', '113 项功能点', '社交中心', '愿望单比价', '开源可溯'].map(t => `<span style="padding:7px 14px;border-radius:999px;background:rgba(110,231,212,0.13);border:1px solid rgba(110,231,212,0.32);color:#baf5ea;font-size:14px;font-weight:600;">${t}</span>`).join('')}
          </div>
        </div>
        <div style="flex:1;position:relative;height:460px;">
          <div style="position:absolute;left:0;top:18px;width:590px;height:390px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.22);box-shadow:0 24px 50px rgba(0,0,0,0.45);">
            <img src="${imgUri(srcShots.socialHub)}" style="width:100%;height:100%;object-fit:cover;object-position:top right;display:block;">
          </div>
          <div style="position:absolute;right:-18px;bottom:-8px;width:450px;height:300px;border-radius:14px;overflow:hidden;border:2px solid rgba(110,231,212,0.45);box-shadow:0 24px 50px rgba(0,0,0,0.5);">
            <img src="${imgUri(srcShots.wishlist)}" style="width:100%;height:100%;object-fit:cover;object-position:top left;display:block;">
          </div>
        </div>
      </div>
    `),
  },
];

try {
  const wsUrl = await getWsUrl();
  ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) {
      const p = pend.get(m.id); pend.delete(m.id);
      if (m.error) p.rej(new Error(JSON.stringify(m.error))); else p.res(m.result);
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');

  const manifestOut = [];
  for (const job of jobs) {
    const dir = job.dir || CHROME_DIR;
    await send('Emulation.setDeviceMetricsOverride', { width: job.w, height: job.h, deviceScaleFactor: 1, mobile: false });
    await send('Page.setDocumentContent', { frameId: (await send('Page.getFrameTree')).frameTree.frame.id, html: job.html });
    await sleep(450);
    const format = job.type || 'jpeg';
    const res = await send('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 95 : undefined });
    const buf = Buffer.from(res.data, 'base64');
    const outPath = path.join(dir, path.basename(job.file));
    fs.writeFileSync(outPath, buf);
    if (format === 'jpeg') {
      const info = readJpegInfo(buf);
      if (info.width !== job.w || info.height !== job.h || info.components !== 3) throw new Error(`Bad JPEG spec for ${job.file}: ${JSON.stringify(info)}`);
    }
    manifestOut.push({ path: outPath, width: job.w, height: job.h, format, bytes: buf.length });
    console.log(`OK ${path.relative(OUT_ROOT, outPath)} (${job.w}x${job.h}, ${(buf.length / 1024).toFixed(1)} KB)`);
  }

  // Edge 256x256 PNG logo rendered from crisp vector brand mark on a deep-blue glass tile
  await send('Emulation.setDeviceMetricsOverride', { width: 256, height: 256, deviceScaleFactor: 1, mobile: false });
  const logoHtml = shotPage('linear-gradient(145deg, #0b2239 0%, #103e5b 60%, #136b78 100%)',
    `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;"><img src="${markSvg}" style="width:186px;height:186px;"></div>`);
  await send('Page.setDocumentContent', { frameId: (await send('Page.getFrameTree')).frameTree.frame.id, html: logoHtml });
  await sleep(350);
  const logoRes = await send('Page.captureScreenshot', { format: 'png' });
  const logoBuf = Buffer.from(logoRes.data, 'base64');
  const logoPath = path.join(EDGE_DIR, 'logo-256x256.png');
  fs.writeFileSync(logoPath, logoBuf);
  const ls = readPngSize(logoBuf);
  if (ls.width !== 256 || ls.height !== 256) throw new Error('Edge logo size mismatch: ' + JSON.stringify(ls));

  // Copy base icons and verified 5 screenshots to edge/
  fs.copyFileSync(path.join(PUBLIC_DIR, 'icons', 'icon128.png'), path.join(EDGE_DIR, 'icon-128x128.png'));
  fs.copyFileSync(path.join(PUBLIC_DIR, 'icons', 'icon128.png'), path.join(CHROME_DIR, 'icon-128x128.png'));
  fs.copyFileSync(path.join(EDGE_DIR, 'icon-128x128.png'), path.join(OUT_ROOT, 'logo-source-icon128.png'));
  for (let i = 1; i <= 5; i++) {
    const name = `screenshot-${i}-1280x800.jpg`;
    fs.copyFileSync(path.join(CHROME_DIR, name), path.join(EDGE_DIR, name));
  }
  // Also copy Edge logo 256 to chrome dir as large icon convenience
  fs.copyFileSync(logoPath, path.join(CHROME_DIR, 'logo-256x256.png'));

  fs.writeFileSync(path.join(OUT_ROOT, 'images-manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), assets: manifestOut }, null, 2) + '\n');
  console.log('ALL_STORE_ASSETS_OK', manifestOut.length, 'JPG assets + 256x256 PNG logo');
} finally {
  try { if (ws) ws.close(); } catch {}
  try { execFileSync('taskkill', ['/PID', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {}
}
