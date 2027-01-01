# Store Publishing Reference (Chrome & Edge)

Reference documents for publishing SteamPlus to the Chrome Web Store and Microsoft Edge Add-ons. Generated upload packages and rendered graphics are written under `dist/store-submission/` (gitignored build output).

- Store listing copy (Chinese): [listing.zh-CN.md](listing.zh-CN.md)
- Store listing copy (English): [listing.en.md](listing.en.md)
- Permission justifications & remote code declaration: [permissions-justification.md](permissions-justification.md)
- Privacy practices form answers: [privacy-data-disclosure.md](privacy-data-disclosure.md)
- Privacy policy page (ready to deploy): [privacy-policy.html](privacy-policy.html)
- Publishing runbook (console steps, DSA trader declaration, Publish API credentials): [publish-runbook.md](publish-runbook.md)

## Build commands

- `bun run pack:store` → builds Chrome and Edge production zips from SEPARATE per-target directories with target-localized `zh_CN`/`en_US` descriptions (`extDesc` contains no cross-browser terms; Edge mentions only Microsoft Edge), removes `key`, asserts 5 permissions (no `offscreen`) and no `local-update.json`:
  - `dist/store/steamplus-<version>-chrome-store.zip`
  - `dist/store/steamplus-<version>-edge-store.zip`
- `bun run pack:store:edge` → builds only the Edge package (also `bun build/store-pack.mjs --only=edge`).

- `bun scripts/build-store-assets.mjs` → renders exact-size store screenshots (1280×800 JPG), Chrome promo tiles (440×280, 920×680, 1400×560 JPG) and Edge 256×256 PNG logo from real extension screenshots and brand assets.
