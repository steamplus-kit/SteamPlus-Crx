import { render } from '@solidjs/web';
import { Button } from '@ui-sdk/solid/button';
import { useContext } from 'solid-js';
import { AboutView } from '../../src/ui/components/AboutView.tsx';
import { UiIcon } from '../../src/ui/icons.tsx';
import { ExtensionContext, createExtensionApp } from '../../src/ui/store.ts';
import '../../src/ui/styles.css';

function AboutPageInner() {
  const app = useContext(ExtensionContext);
  return (
    <div class="min-h-screen bg-[var(--sp-bg)] text-[var(--sp-text)]">
      <div class="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6">
        <header class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--sp-border)] bg-[var(--sp-card)] px-5 py-4">
          <div class="flex items-center gap-3">
            <img src="/icons/mark.svg" alt="SteamPlus" class="size-8 rounded-lg" />
            <div class="flex items-center gap-2">
              <h1 id="title" class="m-0 text-lg font-bold tracking-tight">
                {app.t('ui.settings.title')} · {app.t('ui.tab.about')}
              </h1>
              <span id="extVer" class="rounded-md border border-[var(--sp-border)] bg-[var(--sp-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--sp-text-muted)]">
                v{app.VERSION}
              </span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <Button class="h-8 px-2.5 text-xs" onClick={() => app.toggleTheme()}>
              <UiIcon name={app.theme() === 'light' ? 'moon' : 'sun'} size={15} />
            </Button>
            <Button class="h-8 px-3 text-xs" onClick={() => app.toggleLang()}>
              <span>{app.lang() === 'en-US' ? '中文' : 'English'}</span>
            </Button>
            <Button class="h-8 px-3 text-xs font-medium" onClick={() => app.openSettings()}>
              <span>{app.t('ui.common.settings')}</span>
            </Button>
          </div>
        </header>
        <AboutView />
      </div>
    </div>
  );
}

function AboutRoot() {
  const app = createExtensionApp({ needUrl: false });
  return (
    <ExtensionContext value={app}>
      <AboutPageInner />
    </ExtensionContext>
  );
}

render(() => <AboutRoot />, document.getElementById('root')!);
