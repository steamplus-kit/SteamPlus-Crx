import { Button } from '@ui-sdk/solid/button';
import { Show, createSignal, onSettled, useContext } from 'solid-js';
import { LOCAL_UPDATE_MSG, type LocalUpdateState } from '../../background/update.ts';
import { ExtensionContext } from '../store.ts';

function useLocalUpdate() {
  const app = useContext(ExtensionContext)!;
  const [state, setState] = createSignal<LocalUpdateState | null>(null);
  const [checking, setChecking] = createSignal(false);

  const refresh = (force: boolean) => {
    if (checking()) return;
    setChecking(true);
    app.runtime.sendMessage({ type: LOCAL_UPDATE_MSG.CHECK, force }).then(
      (r: any) => { if (r && r.state) setState(r.state); setChecking(false); },
      () => setChecking(false),
    );
  };

  onSettled(() => {
    const off = app.runtime.onMessage((msg) => {
      if (msg && msg.type === LOCAL_UPDATE_MSG.CHANGED && msg.state) setState(msg.state);
    });
    app.runtime.sendMessage({ type: LOCAL_UPDATE_MSG.GET }).then((r: any) => {
      if (r && r.state) setState(r.state);
    });
    refresh(false);
    return off;
  });

  const openUrl = (url: string) => { if (url) void app.tabs.openTab(url); };
  return { app, state, checking, refresh, openUrl };
}

export function UpdateBanner() {
  const { app, state, openUrl } = useLocalUpdate();
  const en = () => app.lang() === 'en-US';
  return (
    <Show when={state()?.supported && state()?.status === 'update'}>
      <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 [[data-theme=dark]_&]:text-emerald-200">
        <div class="flex items-center justify-between gap-2">
          <span class="font-medium">
            {en() ? `New version v${state()!.latest} available` : `发现新版本 v${state()!.latest}`}
          </span>
          <button
            type="button"
            class="shrink-0 cursor-pointer rounded-lg bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-400"
            onClick={() => openUrl(state()!.url)}
          >
            {en() ? 'Download' : '下载更新'}
          </button>
        </div>
        <p class="mt-1 mb-0 text-[10.5px] opacity-85">
          {en() ? 'Unzip over the current folder, then reload on the extensions page.' : '解压覆盖原目录后，在扩展管理页重新加载即可。'}
        </p>
      </div>
    </Show>
  );
}

export function UpdateCard() {
  const { app, state, checking, refresh, openUrl } = useLocalUpdate();
  const en = () => app.lang() === 'en-US';
  const statusText = () => {
    const s = state();
    if (!s || s.status === 'idle') return en() ? 'Ready to check for updates' : '尚未检查更新';
    if (s.status === 'update') return en() ? `v${s.latest} is available` : `发现新版本 v${s.latest}`;
    if (s.status === 'latest') return en() ? 'Up to date' : '当前已是最新版本';
    return en() ? `Check failed: ${s.error || 'network error'}` : `检查失败：${s.error || '网络错误'}`;
  };

  return (
    <Show when={state()?.supported}>
      <section class="mt-3 rounded-xl border border-[var(--sp-border)] bg-[var(--sp-card)] p-4 text-[var(--sp-text)]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="m-0 text-sm font-semibold">{en() ? 'Local package updates' : '本地包更新'}</h2>
            <p class="mt-1 mb-0 text-xs text-[var(--sp-text-muted)]">
              {en() ? `Current v${app.VERSION} · ${statusText()}` : `当前 v${app.VERSION} · ${statusText()}`}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <Button class="h-8 px-3 text-xs" onClick={() => refresh(true)}>
              <span>{checking() ? (en() ? 'Checking…' : '检查中…') : (en() ? 'Check now' : '检查更新')}</span>
            </Button>
            <Show when={state()?.status === 'update' && state()?.url}>
              <Button class="h-8 px-3 text-xs font-semibold" onClick={() => openUrl(state()!.url)}>
                <span>{en() ? 'Download update' : '下载更新包'}</span>
              </Button>
            </Show>
          </div>
        </div>
        <Show when={state()?.notes && state()?.status === 'update'}>
          <pre class="mt-2 mb-0 overflow-x-auto whitespace-pre-wrap rounded-lg bg-[var(--sp-subtle)] p-2.5 font-sans text-xs text-[var(--sp-text-muted)]">{state()!.notes}</pre>
        </Show>
        <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--sp-text-dim)]">
          <span>
            {state()?.checkedAt
              ? (en() ? `Last checked: ${new Date(state()!.checkedAt).toLocaleString()}` : `上次检查：${new Date(state()!.checkedAt).toLocaleString()}`)
              : (en() ? 'Checks automatically every 6 hours on this build.' : '本地包每 6 小时自动检查一次更新。')}
          </span>
          <Show when={state()?.help}>
            <button
              type="button"
              class="cursor-pointer border-0 bg-transparent p-0 text-[11px] text-sky-500 underline-offset-2 hover:underline"
              onClick={() => openUrl(state()!.help)}
            >
              {en() ? 'Local install & update guide' : '查看本地安装与更新教程'}
            </button>
          </Show>
        </div>
      </section>
    </Show>
  );
}
