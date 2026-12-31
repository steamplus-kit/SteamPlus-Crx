import { Button } from '@ui-sdk/solid/button';
import { Show, createMemo, useContext } from 'solid-js';
import { UiIcon } from '../icons.tsx';
import { ExtensionContext } from '../store.ts';

export function ReloadBanner() {
  const app = useContext(ExtensionContext);
  const ids = () => app.pendingIds();
  const names = createMemo(() => ids().map((id) => app.t(`feature.${id}.name`)));

  return (
    <Show when={ids().length > 0}>
      <div
        id="reloadBanner"
        class="flex items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3.5 py-2.5 shadow-sm"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/15 text-amber-500">
            <UiIcon name="refresh" size={15} />
          </span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-amber-600 [[data-theme=dark]_&]:text-amber-200">
              {app.t('ui.reload.banner', { n: ids().length })}
            </div>
            <div class="truncate text-[11px] text-amber-700/85 [[data-theme=dark]_&]:text-amber-300/85" title={names().join(' · ')}>
              {names().join(' · ')}
            </div>
          </div>
        </div>
        <Button
          class="h-7 shrink-0 rounded-lg border border-amber-400/50 bg-amber-500 px-3 text-xs font-semibold text-slate-950 shadow-xs hover:bg-amber-400"
          onClick={async () => {
            const ok = await app.reloadBusinessTab();
            if (!ok) await app.refreshTabStats();
          }}
        >
          <span>{app.t('ui.reload.refreshBtn')}</span>
        </Button>
      </div>
    </Show>
  );
}
