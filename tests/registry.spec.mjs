// bun run test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, validate, validateSources, paths, LICENSES } from '../build/lib/registry-check.mjs';
import { renderRegistry } from '../build/registry.mjs';
import { buildI18n } from '../build/i18n.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = paths(ROOT);

test('registry: 110 features / 35 modules / 32 pages, no validation errors', () => {
  const reg = readJson(P.registry);
  const r = validate(reg);
  assert.deepEqual(r.errors, []);
  assert.equal(reg.features.length, 110);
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
  assert.equal(byId['wle.prices'].module, 'wishlistpage');
  assert.equal(byId['registerkey.batch'].module, 'registerkey');
  assert.equal(byId['license.classify'].module, 'account');
  assert.equal(byId['tagfilter.wishlist'].module, 'tagfilter');
});

test('generated registry is up to date', () => {
  const gen = renderRegistry(ROOT);
  assert.deepEqual(gen.errors, []);
  const disk = fs.readFileSync(P.generated, 'utf8');
  assert.equal(disk, gen.text);
  assert.ok(gen.data.features.length === 110);
});

test('sources: 37 entries, MIT, module coverage', () => {
  const reg = readJson(P.registry);
  const src = readJson(P.sources);
  assert.equal(src.sources.length, 37);
  const r = validateSources(reg, src);
  assert.deepEqual(r.errors, []);
});

test('i18n: zh-CN covers all generated keys; en-CN has ui keys', () => {
  const r = buildI18n(ROOT, { check: true });
  assert.equal(r.report.zhCovered, r.report.zhGenerated);
  assert.equal(r.report.zhGenerated, 287);
  assert.equal(r.report.enUiCovered, r.report.enUiTotal);
});

test('version is 3.1.0 across workspaces / registry / manifest / version.ts / changelog', () => {
  const pkg = readJson(P.pkg);
  const corePkg = readJson(P.corePkg);
  const extPkg = readJson(P.extPkg);
  const reg = readJson(P.registry);
  const man = readJson(P.manifest);
  const verTs = fs.readFileSync(P.versionFile, 'utf8');
  const ch = fs.readFileSync(P.changelog, 'utf8');
  assert.equal(pkg.version, '3.1.0');
  assert.equal(corePkg.version, pkg.version);
  assert.equal(extPkg.version, pkg.version);
  assert.equal(reg.version, pkg.version);
  assert.equal(man.version, pkg.version);
  assert.match(verTs, /export const VERSION\s*=\s*['"]3\.1\.0['"]/);
  assert.match(ch, /## \[3\.1\.0\]/);
});