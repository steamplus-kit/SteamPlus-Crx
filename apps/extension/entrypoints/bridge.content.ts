import '../src/content/bridge-init.ts';
import '../src/content/sk-bridge.js';

export default defineContentScript({
  matches: ['http://*/*', 'https://*/*'],
  runAt: 'document_start',
  allFrames: false,
  main() {
    const api = (globalThis as any).__SK_BRIDGE_API__;
    if (api && typeof api.reconcile === 'function') {
      api.reconcile();
    }
  },
});
