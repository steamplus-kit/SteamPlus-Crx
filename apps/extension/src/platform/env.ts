// Environment detection helpers for runtime adapters.

export function isExtensionEnv(api: any = (globalThis as any).chrome): boolean {
  return Boolean(api && api.runtime && api.runtime.id);
}

export function isServiceWorkerEnv(): boolean {
  const ctor = (globalThis as any).ServiceWorkerGlobalScope;
  return typeof ctor === 'function' && globalThis instanceof ctor;
}
