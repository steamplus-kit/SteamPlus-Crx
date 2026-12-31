// 后台注册器：
//  - 兼容纯函数 buildPlan（旧按页面规划模型，供内核实测与参考）
//  - 生产路径：按「28 条业务链 + 共享大资源链 + 当前功能点开关」做增量 registerContentScripts（sk-dyn-*）
//  关闭的链不注册（刷新后 0 字节注入）；开关变化只对签名有差异的链做注销/重注册，避免全量 churn。
import { planRegistrations } from '../core/register-plan.js';
import { createFlags } from '../core/flags.js';
import { CHAINS, SHARED_CHAINS } from './chains.js';
import { urlMatches } from '../core/match-pattern.js';

export const REG_PREFIX = 'sk-page-';
export const DYN_PREFIX = 'sk-dyn-';
export const CORE_FILES = ['content/boot.js'];
export const moduleFiles = (id) => CHAINS.filter((c) => c.module === id).flatMap((c) => c.js);

/** 纯规划（旧模型保留给单测/规划工具）：state → sk-page-* 计划 */
export function buildPlan(registry, state, opts = {}) {
  const flags = createFlags({ registry, state });
  const plan = planRegistrations(registry, flags, { coreJs: opts.coreJs || CORE_FILES, moduleJs: opts.moduleJs || moduleFiles });
  return plan.map((p) => ({
    id: REG_PREFIX + p.page, matches: p.patterns, js: p.js,
    runAt: opts.runAt || 'document_start', world: 'ISOLATED', persistAcrossSessions: true,
    page: p.page, modules: p.modules,
  }));
}

/** 某条业务链是否有至少一个功能点开启 */
export function isChainEnabled(chain, featuresMap) {
  const fm = featuresMap || {};
  return (chain.features || []).some((fid) => fm[fid] !== false);
}

/** 纯函数：根据开关生成应动态注册的 content_scripts 列表（共享数据链在前，业务链在后） */
export function planChainRegistrations(chains = CHAINS, sharedChains = SHARED_CHAINS, featuresMap = {}) {
  const out = [];
  const enabledKeys = new Set(chains.filter((c) => isChainEnabled(c, featuresMap)).map((c) => c.key));

  for (const sh of sharedChains || []) {
    const activeChains = chains.filter((c) => (sh.chains || []).includes(c.key) && enabledKeys.has(c.key));
    if (!activeChains.length) continue;
    const matches = [];
    for (const c of activeChains) for (const m of (c.matches || [])) if (!matches.includes(m)) matches.push(m);
    if (!matches.length) continue;
    out.push({
      id: sh.regId, matches, js: sh.files.slice(), runAt: sh.runAt || 'document_start',
      world: 'ISOLATED', persistAcrossSessions: true,
    });
  }

  for (const c of chains) {
    if (!enabledKeys.has(c.key) || !c.matches || !c.matches.length) continue;
    const reg = {
      id: c.regId, matches: c.matches.slice(), js: c.js.slice(),
      runAt: c.runAt || 'document_idle', world: c.world || 'ISOLATED', persistAcrossSessions: true,
    };
    if (c.excludeMatches && c.excludeMatches.length) reg.excludeMatches = c.excludeMatches.slice();
    out.push(reg);
  }
  return out;
}

/** 注册项规范化签名（比较核心注入字段，忽略 Chrome 回填的默认值差异） */
export function regSignature(r) {
  return [
    r.id, r.runAt || 'document_idle', r.world || 'ISOLATED',
    (r.matches || []).slice().sort().join(','),
    (r.excludeMatches || []).slice().sort().join(','),
    (r.js || []).join(','),
    r.allFrames ? 1 : 0,
  ].join('|');
}

/** 纯函数：增量同步计划（只注销多余/变化的，只注册缺失/变化的） */
export function planIncrementalSync(existing = [], want = []) {
  const existingMap = new Map(existing.map((r) => [r.id, r]));
  const wantIds = new Set(want.map((r) => r.id));
  const unregisterIds = [];
  const registerItems = [];
  for (const r of existing) {
    if (!wantIds.has(r.id) || regSignature(r) !== regSignature(want.find((w) => w.id === r.id))) unregisterIds.push(r.id);
  }
  for (const w of want) {
    const old = existingMap.get(w.id);
    if (!old || regSignature(old) !== regSignature(w)) registerItems.push(w);
  }
  return { unregisterIds, registerItems };
}

/** 读取后台权威开关 map */
async function loadFeatureMap(adapter) {
  try {
    const raw = await adapter.get('sk.v2');
    return (raw && raw.features) || {};
  } catch (_) { return {}; }
}

let inflight = null;
/** 实际执行增量同步（并发去重 + 串行排队，避免重复 churn） */
export function syncChainRegistrations({ adapter, scripting, chains = CHAINS, sharedChains = SHARED_CHAINS, featuresMap } = {}) {
  const run = async () => {
    if (!scripting || !scripting.hasRegister) return { ok: false, reason: 'registerContentScripts unavailable' };
    const fm = featuresMap || await loadFeatureMap(adapter);
    const want = planChainRegistrations(chains, sharedChains, fm);
    const existingAll = await scripting.list();
    const existing = (existingAll || []).filter((r) => r.id && r.id.startsWith(DYN_PREFIX));
    const { unregisterIds, registerItems } = planIncrementalSync(existing, want);
    if (unregisterIds.length) await scripting.unregister(unregisterIds);
    if (registerItems.length) {
      const r = await scripting.register(registerItems);
      if (!r.ok) return { ok: false, reason: r.reason, registered: want.length - registerItems.length };
    }
    return { ok: true, registered: want.length, changed: unregisterIds.length + registerItems.length };
  };
  if (inflight) return inflight.then(run, run);
  inflight = run().finally(() => { inflight = null; });
  return inflight;
}

/** 纯函数：给定 URL 与开关，计算当前应在此页面执行的业务链集合与所需共享资源文件 */
export function computeTabChainTargets(url, featuresMap = {}, chains = CHAINS, sharedChains = SHARED_CHAINS) {
  const matched = chains.filter((c) => isChainEnabled(c, featuresMap) && urlMatches(url, c.matches, c.excludeMatches));
  const targetKeys = new Set(matched.map((c) => c.key));
  const sharedFiles = [];
  for (const sh of sharedChains || []) {
    const need = (sh.chains || []).some((k) => targetKeys.has(k));
    if (need) for (const f of sh.files || []) if (!sharedFiles.includes(f)) sharedFiles.push(f);
  }
  return { chains: matched, chainKeys: [...targetKeys], sharedFiles };
}
