// 上游来源清单生成：upstream/sources.json（NOTICE 与 verify 的唯一来源清单）
//  用法：node build/sources.mjs [--check]
//  条目由 build/sync-upstream.mjs 的同一套解析逻辑生成（主脚本源、版本、指纹、打包后体积），
//  避免手写清单与实际构建漂移。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIRS, requireDirs } from './upstream-config.mjs';
import { ROOT, loadLegacyMeta, buildPackSpecs, collectSourceEntries } from './sync-upstream.mjs';

const FILE = path.join(ROOT, 'upstream', 'sources.json');

export function buildSources(dirs = requireDirs(DIRS)) {
  const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'features.index.json'), 'utf8'));
  const { scripts, shared } = loadLegacyMeta(dirs.legacyExt);
  const specs = buildPackSpecs(dirs, scripts, shared);
  const sources = collectSourceEntries(dirs, registry, specs);
  const warnings = [];
  for (const [pack, spec] of specs) for (const w of spec.warnings) warnings.push(`[${pack}] ${w}`);
  return {
    schema: 1,
    version: registry.version,
    note: '上游来源清单（由 build/sources.mjs 生成，勿手改）。via=upstream 取组织上游 steam-scriptcat-scripts；via=external-repo 取独立仓库维护的外部脚本（缓存于 upstream/vendor/，仓库见条目 repo）；via=legacy-userscripts 为新上游未收录的旧脚本；sha256 为纳入本次构建的源文件指纹。',
    sources,
    warnings,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const next = buildSources();
  const text = JSON.stringify(next, null, 2) + '\n';
  if (check) {
    const cur = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '';
    if (cur !== text) { console.error('[sources] upstream/sources.json 与上游不一致，请运行 node build/sources.mjs'); process.exitCode = 1; }
    else console.log(`[sources] ok · ${next.sources.length} 条`);
  } else {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, text, 'utf8');
    const up = next.sources.filter((s) => s.via === 'upstream').length;
    const ext = next.sources.filter((s) => s.via === 'external-repo').length;
    console.log(`[sources] wrote upstream/sources.json · ${next.sources.length} 条（上游 ${up} / 外部仓库 ${ext} / 旧脚本 ${next.sources.length - up - ext}）`);
    for (const w of next.warnings) console.log(`  ! ${w}`);
  }
}
