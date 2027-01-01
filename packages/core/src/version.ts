// Single source of truth for version and storage keys (checked by build/verify.mjs).
import type { UiState } from './types.ts';

export const VERSION = '3.2.0';
export const SCHEMA = 2;

export const STORAGE_KEY = 'sk.v2';
export const LEGACY_STATE_KEY = 'sf_script_state';
export const MIRROR_KEY = '__sk_flags';

export const MSG = Object.freeze({
  FLAGS_SYNC: 'SK_FLAGS_SYNC',
  FLAGS_GET: 'SK_FLAGS_GET',
  LAZY_LOAD: 'SK_LAZY_LOAD',
  HUD_COUNT: 'SK_HUD_COUNT',
  DIAG_PING: 'SK_DIAG_PING',
} as const);

export const DEFAULT_UI: Readonly<UiState> = Object.freeze({
  collapsed: [],
  theme: 'dark',
  hud: true,
  lang: 'auto',
});
