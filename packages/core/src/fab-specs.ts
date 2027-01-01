// Declarative registry of lower-right floating action buttons managed by FAB Dock.
import type { FabSpec } from './types.ts';

export const FAB_SPECS: readonly FabSpec[] = Object.freeze([
  { key: 'activity-social', sel: '#sf-social-btn', fids: ['activity.socialhub'], stack: true, order: 10 },
  { key: 'activity-waterfall', sel: '#sf-waterfall-btn', fids: ['activity.waterfall'], stack: true, order: 20 },
  { key: 'activity-library', sel: '#sf-library-btn', fids: ['activity.gamelib'], stack: true, order: 30 },
  { key: 'activity-layout', sel: '#sf-layout-btn', fids: ['activity.layout'], stack: true, order: 40 },
  { key: 'activity-bulk-like', sel: '#sf-bulk-like-btn', fids: ['activity.bulklike'], stack: true, order: 50 },
  { key: 'activity-top', sel: '#sf-top-btn', mod: 'activity', stack: true, order: 60 },
  { key: 'swe-fab', sel: '#swe-fab', mod: 'wishlist', stack: true, order: 70 },
  { key: 'sa-fab', sel: '#sa-fab', fids: ['ai.news', 'ai.chat'], stack: true, order: 80 },
  { key: 'spb-fab', sel: '.spb-fab', mod: 'profile', stack: true, order: 90 },
  { key: 'activity-edge', sel: '#sf-ssc-edge', fids: ['activity.socialhub'], stack: false },
]);
