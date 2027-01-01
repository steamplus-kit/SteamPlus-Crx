// bun run test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, validate, validateSources, paths, LICENSES } from '../build/lib/registry-check.mjs';
import { renderRegistry } from '../build/registry.mjs';
import { buildI18n } from '../build/i18n.mjs';
import { formatAuthors } from '../packages/core/src/module-meta.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = paths(ROOT);

test('registry: 113 features / 35 modules / 32 pages, no validation errors', () => {
  const reg = readJson(P.registry);
  const r = validate(reg);
  assert.deepEqual(r.errors, []);
  assert.equal(reg.features.length, 113);
  assert.equal(reg.modules.length, 35);
  assert.equal(reg.pageRules.length, 32);
});

test('registry: features carry an allowed license and have authors', () => {
  const reg = readJson(P.registry);
  for (const f of reg.features) {
    assert.ok(LICENSES.includes(f.license), `${f.id}: ${f.license}`);
    assert.ok(f.authors.length > 0, f.id);
  }
  const fam = reg.features.filter((f) => f.module === 'family');
  assert.equal(fam.length, 6);
  assert.ok(fam.every((f) => f.license === 'GPL-3.0'), 'family 随上游脚本以 GPL-3.0 分发');
  const famMod = reg.modules.find((m) => m.id === 'family');
  assert.equal(famMod.license, 'GPL-3.0');
  assert.ok(reg.features.filter((f) => f.module !== 'family').every((f) => f.license === 'MIT'));
});

test('registry: id prefix matches module', () => {
  const reg = readJson(P.registry);
  const byId = Object.fromEntries(reg.features.map((f) => [f.id, f]));
  assert.equal(byId['sglv.ptw'].module, 'libview');
  assert.equal(byId['wishlisthelper.filter'].module, 'wishlisthelper');
  assert.equal(byId['wle.prices'], undefined);
  assert.ok(!reg.modules.some((m) => m.id === 'wishlistpage'));
  assert.equal(byId['registerkey.batch'].module, 'registerkey');
  assert.equal(byId['license.classify'].module, 'account');
  assert.equal(byId['tagfilter.wishlist'].module, 'tagfilter');
});

test('registry: steam-card-view 伪作者已归并到 SmallRob 且三个模块来源链接完整', () => {
  const reg = readJson(P.registry);
  assert.ok(reg.modules.every((m) => !m.authors.includes('steam-card-view')));
  assert.ok(reg.features.every((f) => !f.authors.includes('steam-card-view')));
  for (const mid of ['wishlist', 'cart', 'calendar']) {
    const m = reg.modules.find((x) => x.id === mid);
    assert.deepEqual(m.authors, ['SmallRob'], mid + ' module authors');
    assert.match(m.sourceUrl, /^https:\/\/github\.com\/steamplus-kit\/steam-scriptcat-scripts\/tree\/main\//, mid + ' sourceUrl');
    const fs = reg.features.filter((f) => f.module === mid);
    assert.ok(fs.length > 0 && fs.every((f) => f.authors.length === 1 && f.authors[0] === 'SmallRob'), mid + ' feature authors');
  }
});

test('generated registry is up to date', () => {
  const gen = renderRegistry(ROOT);
  assert.deepEqual(gen.errors, []);
  const disk = fs.readFileSync(P.generated, 'utf8');
  assert.equal(disk, gen.text);
  assert.ok(gen.data.features.length === 113);
});

test('sources: 37 entries, MIT, module coverage', () => {
  const reg = readJson(P.registry);
  const src = readJson(P.sources);
  assert.equal(src.sources.length, 37);
  const wishlistSources = src.sources.filter((s) => s.id === 'wishlist' || s.id === 'wishlisthelper' || s.id === 'wishlistpage');
  assert.deepEqual(wishlistSources.map((s) => s.upstreamPath).sort(), [
    '../steam-scriptcat-scripts/steam-wishlist-exporter/Steam-Wishlist-Sidebar.user.js',
    '../steam-scriptcat-scripts/steam-wishlist-helper/steam-wishlist-helper.user.js',
  ]);
  assert.ok(src.sources.every((s) => s.via !== 'legacy-userscripts'));
  const r = validateSources(reg, src);
  assert.deepEqual(r.errors, []);
});

test('i18n: zh-CN covers all generated keys; en-CN has ui keys', () => {
  const r = buildI18n(ROOT, { check: true });
  assert.equal(r.report.zhCovered, r.report.zhGenerated);
  assert.equal(r.report.zhGenerated, 293);
  assert.equal(r.report.enUiCovered, r.report.enUiTotal);
});

test('version is consistent across workspaces / registry / manifest / version.ts / changelog', () => {
  const pkg = readJson(P.pkg);
  const corePkg = readJson(P.corePkg);
  const extPkg = readJson(P.extPkg);
  const reg = readJson(P.registry);
  const man = readJson(P.manifest);
  const verTs = fs.readFileSync(P.versionFile, 'utf8');
  const ch = fs.readFileSync(P.changelog, 'utf8');
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.equal(corePkg.version, pkg.version);
  assert.equal(extPkg.version, pkg.version);
  assert.equal(reg.version, pkg.version);
  assert.equal(man.version, pkg.version);
  assert.ok(verTs.includes(`export const VERSION = '${pkg.version}';`), 'version.ts matches package.json');
  assert.ok(ch.includes(`## [${pkg.version}]`), 'CHANGELOG includes current package version');
});
test('activity: 社区动态与社交中心唯一正源为 steam-social-nexus 且功能点独立', () => {
  const root = path.resolve(import.meta.dir, '..');
  const reg = JSON.parse(fs.readFileSync(path.join(root, 'features.index.json'), 'utf8'));
  const src = JSON.parse(fs.readFileSync(path.join(root, 'upstream', 'sources.json'), 'utf8'));
  const mod = reg.modules.find((m) => m.id === 'activity');
  assert.ok(mod && mod.name === '社区动态与社交中心');
  assert.ok(mod.source.includes('steam-social-nexus'));
  assert.ok(mod.sourceUrl.endsWith('/steam-social-nexus/steam-social-nexus.user.js'));
  assert.equal(mod.namespace, 'https://github.com/steamplus-kit/steam-social-nexus');
  const entries = src.sources.filter((s) => s.module === 'activity');
  assert.equal(entries.length, 1);
  assert.ok(entries[0].upstreamPath.replace(/\\/g, '/').endsWith('steam-social-nexus/steam-social-nexus.user.js'));
  assert.ok(entries[0].via === 'upstream');
  const ids = reg.features.filter((f) => f.module === 'activity').map((f) => f.id);
  for (const id of ['activity.filter', 'activity.waterfall', 'activity.socialhub', 'activity.gamelib', 'activity.layout', 'activity.bulklike', 'activity.lightbox', 'activity.hover']) {
    assert.ok(ids.includes(id), 'missing feature ' + id);
  }
  assert.equal(ids.length, 8);
  const bulk = reg.features.find((f) => f.id === 'activity.bulklike');
  assert.equal(bulk.risk, 'account-write');
  assert.equal(bulk.default, false);
});

test('activity 作者归属按正源标注且多作者联合展示', () => {
  const root = path.resolve(import.meta.dir, '..');
  const fi = JSON.parse(fs.readFileSync(path.join(root, 'features.index.json'), 'utf8'));
  const mod = fi.modules.find((m) => m.id === 'activity');
  assert.deepEqual(mod.authors, ['SmallRob', 'SmallFork']);
  const byId = Object.fromEntries(fi.features.filter((f) => f.module === 'activity').map((f) => [f.id, f.authors]));
  assert.deepEqual(byId['activity.filter'], ['SmallFork']);
  assert.deepEqual(byId['activity.lightbox'], ['SmallFork']);
  assert.deepEqual(byId['activity.hover'], ['SmallFork']);
  for (const id of ['activity.waterfall', 'activity.socialhub', 'activity.gamelib', 'activity.layout', 'activity.bulklike']) {
    assert.deepEqual(byId[id], ['SmallRob']);
  }
  assert.equal(formatAuthors(['SmallFork']), '@SmallFork');
  assert.equal(formatAuthors(['SmallFork', 'SmallRob']), '@SmallFork · @SmallRob');
  assert.equal(formatAuthors([]), '');
});
