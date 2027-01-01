<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/banner/en-dark.webp">
    <img src=".github/banner/en-light.webp" alt="SteamPlus: feature-level Steam store & community enhancements for Chrome and Edge" width="100%">
  </picture>
</p>

<p align="center">
  <strong>English</strong> |
  <a href="docs/readme/README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://steamplus.cn"><img alt="Website" src="https://img.shields.io/badge/Website-steamplus.cn-66c0f4"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-MIT%20%2F%20GPL-3.0-blue"></a>
</p>

<p align="center">
  A Chrome and Edge extension that enhances the Steam store and community, with a separate switch for every feature.
</p>

## Features

- **Store**: analyze your library and wishlist, compare prices in the cart, and review licenses and spending.
- **Community**: group market listings, view badges as cards, manage friends, and improve activity and profile pages.
- **Other sites**: enhance SteamDB, Nexus Mods, Epic, EA and Sonkwo.
- **Individual switches**: turn single features, whole modules or everything on the current page on or off.
- **Page status**: see which features are enabled and loaded, and which need a page reload.
- **Optional external scripts**: add a PS Plus overlay, Steam Tidy or KeyScanDumper when you need them.

## Install

Download the [local package](https://steamplus.cn/) (`SteamPlus-local.zip`, see the [install guide](https://steamplus.cn/help/)) or build it with `bun run pack:local`, then load the unpacked folder:

1. Unzip the package into a folder you keep (unzipping again over the same folder applies later updates).
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge. Version 111 or later is required.
3. Turn on developer mode and choose to load an unpacked extension.
4. Select the unpacked folder (or `dist/local/steamplus-<version>-local` from a local build).

Local packages check the self-hosted update feed automatically and remind you when a new version is available. Chrome and Edge Web Store builds remain separate and are coming soon. To build manually instead, run `bun run build` and load `apps/extension/.output/chrome-mv3`.

Do not run the same scripts in a userscript manager at the same time, or they will be injected twice.

## Getting started

1. Open a Steam page. The pill in the lower-right corner shows the enabled and loaded features.
2. Click the toolbar icon to switch features for the current page, or open the settings page for all of them.
3. Reload the page when a feature is marked as needing it.
4. Open **Help** and review the features that write to your account.

Some features that act on your account or market listings are on by default, including batch key activation, bulk free-license claiming and relisting. Turn off the ones you do not want.

## Development

You need [Bun](https://bun.sh) 1.4 or later. Run all commands from the repository root.

These work with this repository alone:

```sh
bun install
bun run dev
bun run build
bun run typecheck
bun test
```

Packaging and the full test suite also read these directories, placed next to this repository:

| Directory | Provides | Override |
| --- | --- | --- |
| [`steam-scriptcat-scripts`](https://github.com/steamplus-kit/steam-scriptcat-scripts) | Main userscripts (wishlist: Sidebar and Helper only) | `SP_UPSTREAM_DIR` |
| [`steam-namespace`](https://github.com/steamplus-kit/steam-namespace) | Shared libraries | `SP_NAMESPACE_DIR` |
| [`SteamKit-Crx/ext`](https://github.com/steamplus-kit/SteamKit-Crx) | Bundled libraries, data and the GM shim | `SP_LEGACY_EXT_DIR` |

All three repositories are public, so any developer can clone them next to this repository and build the full package.

```sh
bun run pack:debug
bun run debug
```

`SP_UPDATE_FEED_URL=<https feed>` (plus optional `SP_UPDATE_DOWNLOAD_URL`, `SP_UPDATE_HELP_URL`, `SP_UPDATE_SITE_URL`) `bun run pack:local` builds the local manual-install zip (`dist/local/SteamPlus-local.zip`) with `local-update.json` auto-update config injected from environment variables (no feed URL is hardcoded in source; Bun also loads an untracked `.env.local`); `bun run pack:store` builds store zips without update checks. `bun run debug` regenerates files, runs the checks and tests, builds the folder and ZIP in `dist/`, then tests them in Chrome and Edge. Use `bun run debug:no-browser` to skip the browsers or `bun run debug:offline` to stay offline.

`bun run dev` starts WXT and opens Chrome or Edge automatically with the dev extension loaded. Set `CHROME_PATH` (or `EDGE_PATH`) to override the browser executable, or `SP_DEV_NO_BROWSER=1` to skip auto-launching.

The browser test also looks for Chrome and Edge in standard locations on Windows, macOS and Linux, and respects `CHROME_PATH`.

Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing code and [AGENTS.md](AGENTS.md) for the working rules. Report bugs and ideas in [GitHub Issues](https://github.com/steamplus-kit/SteamPlus-Crx/issues).

## License

The project's own code is under the [MIT License](LICENSE). [NOTICE](NOTICE) lists the author, source and license of every bundled script.

The family library module keeps the license of its upstream script, [GPL-3.0](LICENSE-GPL-3.0), so the packaged extension is offered under GPL-3.0 as a whole. The PS Plus overlay, Steam Tidy and KeyScanDumper are maintained by oXnMe under MIT.
