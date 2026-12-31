import solid from '@solidjs/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'wxt';
import baseManifest from './manifest.base.json';

export default defineConfig({
  browser: 'chrome',
  manifestVersion: 3,
  manifest: {
    name: baseManifest.name,
    short_name: baseManifest.short_name,
    version: baseManifest.version,
    description: baseManifest.description,
    default_locale: baseManifest.default_locale,
    minimum_chrome_version: baseManifest.minimum_chrome_version,
    icons: baseManifest.icons,
    permissions: baseManifest.permissions as any,
    host_permissions: baseManifest.host_permissions,
    action: {
      default_title: 'SteamPlus',
      default_popup: 'popup.html',
      default_icon: baseManifest.icons,
    },
    options_page: 'settings.html',
    web_accessible_resources: [
      {
        resources: ['icons/*', 'settings.html', 'help.html', 'about.html', 'ui/*'],
        matches: ['<all_urls>'],
      },
    ],
  },
  // @wxt-dev/module-solid pins SolidJS 1; wire SolidJS 2 directly through @solidjs/vite-plugin.
  vite: () => ({
    plugins: [solid(), tailwindcss()],
    optimizeDeps: {
      exclude: ['@ui-sdk/core'],
    },
  }),
});
