export type DomainId = 'store' | 'community' | 'tools';
export type RunAt = 'document_start' | 'document_end' | 'document_idle';
export type ScriptWorld = 'ISOLATED' | 'MAIN';
export type FeatureRisk = 'normal' | 'account-write' | 'market-write';
export type FeatureLoad = 'eager' | 'idle' | 'lazy';
export type FeatureSplit = 'A' | 'B' | 'L';
export type FeatureEffect = 'live' | 'reload';
export type FeatureRuntimeState = 'off' | 'armed' | 'loaded' | 'error' | 'timeout' | 'pending';
export type ModuleSwitchState = 'on' | 'off' | 'partial';

export interface PageRule {
  id: string;
  domain: DomainId;
  match: (string | RegExp)[];
  patterns: string[];
  fallback?: boolean;
  builtin?: boolean;
}

export interface PublicPageView {
  id: string;
  domain: DomainId;
  patterns: string[];
  fallback: boolean;
  builtin: boolean;
}

export interface ModuleEntry {
  id: string;
  name: string;
  group: string;
  runAt: RunAt;
  world: ScriptWorld;
  authors: string[];
  license: string;
  source: string;
  sourceUrl: string;
}

export interface FeatureEntry {
  id: string;
  name: string;
  module: string;
  group: string;
  desc: string;
  pages: string[];
  domains: DomainId[];
  default: boolean;
  phase: number;
  split: FeatureSplit;
  load: FeatureLoad;
  effects: string[];
  risk: FeatureRisk;
  authors: string[];
  license: string;
}

export interface Registry {
  version: string;
  schema: number;
  pages: PageRule[];
  modules: ModuleEntry[];
  features: FeatureEntry[];
}

export interface ChainSpec {
  key: string;
  regId: string;
  module: string;
  pack: string;
  features: string[];
  matches: string[];
  excludeMatches: string[];
  runAt: 'document_start' | 'document_idle';
  world: ScriptWorld;
  js: string[];
  mark: string;
}

export interface SharedChainSpec {
  key: string;
  regId: string;
  file: string;
  files: string[];
  chains: string[];
  features: string[];
  runAt: 'document_start' | 'document_idle';
  world: ScriptWorld;
}

export interface FabSpec {
  key: string;
  sel: string;
  fids?: readonly string[];
  mod?: string;
  stack: boolean;
  order?: number;
}

export interface UiState {
  collapsed: string[];
  theme: string;
  hud: boolean;
  lang: string;
  [key: string]: unknown;
}

export interface StoredState {
  schema: number;
  version: string;
  features: Record<string, boolean>;
  options: Record<string, Record<string, unknown>>;
  lastOn: Record<string, string[]>;
  ui: UiState;
  migratedFrom: string | null;
  updatedAt: number;
}

export interface StorageAdapter {
  available?: boolean;
  get(key: string): Promise<any>;
  set(key: string, val: any): Promise<void>;
  remove?(key: string): Promise<void>;
}

export interface MirrorAdapter {
  write(key: string, val: unknown): void;
  read?(key: string, fallback?: any): any;
}

export interface FeatureRowView {
  id: string;
  name: string;
  desc: string;
  module: string;
  authors: string[];
  license: string;
  load: FeatureLoad;
  split: FeatureSplit;
  risk: FeatureRisk;
  reload: boolean;
  effect: FeatureEffect;
  on: boolean;
  state: FeatureRuntimeState;
  error: string;
}

export interface ModuleGroupView {
  id: string;
  name: string;
  group: string;
  authors: string[];
  source?: string;
  sourceUrl?: string;
  state: ModuleSwitchState;
  onCount: number;
  total: number;
  matchCount?: number;
  features: FeatureRowView[];
}

export interface PageView {
  page: { id: string; domain: DomainId; name: string } | null;
  pageName: string;
  groups: ModuleGroupView[];
  enabled: number;
  loaded: number;
  total: number;
  unmatched: boolean;
}

export interface PageOverviewItem {
  id: string;
  name: string;
  domain: DomainId;
  enabled: number;
  total: number;
  modules: string[];
}

export interface AuthorSummary {
  author: string;
  features: number;
  modules: string[];
  license: string;
}
