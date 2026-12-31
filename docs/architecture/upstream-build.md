# Upstream build

Userscripts are developed in other repositories. This repository records where each one comes from, adds feature gates during the build and packages the result, so upstream updates do not require a fork.

## Sources

| Source | Role | Reproducibility |
| --- | --- | --- |
| `steam-scriptcat-scripts` | Main scripts | Fingerprints in `upstream/sources.json` |
| `steam-namespace` | Shared libraries maintained by the organization | Current checkout |
| `SteamKit-Crx/ext` | Older bundled libraries, data and the GM shim | Current checkout |
| `steam-userscripts` | Two scripts missing from the main repository | Fingerprints in `upstream/sources.json` |
| `upstream/vendor/` | CDN libraries and independently maintained scripts | Committed and locked by SHA-256 |

The build reads sibling checkouts as they are and does not fetch or pin them. Regenerating the source manifest records whatever revision is checked out, so review its diff before committing.

Vendored files are different: a fingerprint mismatch stops the build. To update one, change its version and address, then replace the file and lock entry together.

[README](../../README.md#development) lists the directory layout and override variables.

## Chains

A chain is the ordered set of files needed by one script: libraries first, then the main script and a loaded marker. It is the smallest unit that can be left out completely.

Script headers decide page matches, start time and JavaScript world. Libraries and resources named in a header must map to local files, because Manifest V3 does not allow remote code. An unmapped entry produces a build warning, so check the output after an update.

One module may own several chains, and one chain may serve several features. Split a script into separate chains when its features can run independently; otherwise gate them inside the chain.

## Patches

Features that share a script are gated in `build/feature-gates.mjs` in two ways:

- **Hidden elements** remove a feature's interface without destroying its state.
- **Code guards** stop an entry point from running while the feature is off.

Every code guard declares how many matches it expects. The build fails on any other count, which exposes upstream changes that would otherwise bypass a switch. Inspect the new upstream code before changing the count.

Selectors have no such check. After an upstream update, confirm in a browser that switching off a feature still hides it.

## Adding a script

1. Add its page rules, module and features to `features.index.json`. Mark anything that writes to an account or the market as a risk.
2. Add its source in `build/upstream-config.mjs`, or lock it in `build/vendor-deps.mjs` when it has its own repository.
3. Map any new libraries and add gates for features that share the script.
4. Extend the cookie host list if it sends signed-in requests to a new site.
5. Run `bun run debug` from the repository root and commit the regenerated files.
