# Asset Cleanup Report — FCIT Website

- **Active Project Path:** `E:\qq - Copy\fcit_site`
- **Audit Date:** 2027-01-01
- **Safe Cleanup Method:** Inventory + SHA-256 → Baseline build & live browser test → Quarantine outside project (`E:\qq - Copy\scratch\quarantine_unused_assets`) → Post-cleanup build & live browser regression test → Permanent deletion of quarantine and newly empty directories.

## 1. Summary Metrics

| Metric | Value |
|---|---|
| Total media assets audited (incl. `.blend1`) | **133** |
| Confirmed-used assets retained | **74** |
| Confirmed-unused assets deleted | **56** |
| Uncertain assets deliberately retained | **3** |
| Total remaining media assets in `public/` | **77** |
| Total storage space recovered | **17,173,762 bytes (16.38 MB)** |

## 2. Uncertain Assets Deliberately Retained

Per the conservative retention policy, the following 3 unreferenced files were **kept** rather than deleted:

| Relative Path | Size (bytes) | SHA-256 Prefix | Reason Retained |
|---|---:|---|---|
| `public/models/devs-guild.blend` | 208870 | `0C29EFF2338A` | Blender source authoring file; may be needed for future 3D re-exports |
| `public/models/devs-guild-refined-final.blend` | 201377 | `1435436AE983` | Blender source authoring file; may be needed for future 3D re-exports |
| `public/images/fcit-logo.webp` | 38670 | `F565E56B8DF2` | Optimized logo display copy explicitly documented in `README.md` |

## 3. Confirmed-Unused Assets Deleted (56 files, 16.38 MB)

| Relative Path | Size (bytes) | SHA-256 Prefix | Reason for Deletion |
|---|---:|---|---|
| `public/assets/cursors/fcit-quill.png` | 18559 | `6D7AF8F8C30417EF` | Unreferenced legacy cursor PNG (runtime uses fcit-quill-body.png and fcit-quill-ribbon.png) |
| `public/assets/dev-guild/images/devs-guild-full-page-concept-board.png` | 2377875 | `1F179693D3E60417` | Unreferenced design concept board screenshot |
| `public/assets/dev-guild/textures/crt-scanlines.svg` | 194 | `6CC8410E2D40F420` | Unreferenced SVG texture; no CSS/JSX/runtime reference |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/crimson-ribbon-reference.webp` | 1700 | `3BAE319918CFF77E` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/crimson-sweep.svg` | 634 | `AB1BD76DA527B2CE` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/gold-dot-grid-reference.webp` | 2798 | `CB00188C34EC2431` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/gold-editorial-rule.svg` | 258 | `14697307E0D66E82` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/halftone-grid.svg` | 247 | `7D2892773C6D83EE` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/paper-card-shadow.svg` | 284 | `7CED59FCB20567C1` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays/portrait-frame.svg` | 329 | `777293686BFA1D5C` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/reference/editorial-layout-reference.png` | 1844383 | `F8A70111CA2B7C4F` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/textures/charcoal-grain.webp` | 2838 | `C03FE4207B42D8B4` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/textures/ivory-paper-grain.webp` | 378 | `6A0C4CBAAA739021` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/textures/speckled-paper.webp` | 1286 | `69DF1D19D314E6B4` | Unreferenced editorial asset kit copy (exact duplicate of unreferenced public/images/editorial/) |
| `public/assets/guilds/01-devs-guild.svg` | 3537 | `5EB74DF41C565596` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/01-devs-guild-architecture.svg` | 9816 | `5C075749A69BF2CE` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/02-intelligence-guild.svg` | 2702 | `C0548805724B0B06` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/02-intelligence-guild-neural.svg` | 15778 | `41320C21F079A666` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/03-algocrew.svg` | 2682 | `85D99C53CFD90E2D` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/03-algocrew-graph.svg` | 9277 | `8D961CD2F6300A9C` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/04-fusion-x.svg` | 3393 | `D1CE543DEB0963FE` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/guilds/04-fusion-x-orbits.svg` | 5908 | `D3D1DC04B46939C6` | Unreferenced guild SVG artwork (runtime uses public/images/guilds/*.webp) |
| `public/assets/svg/01-devs-guild.svg` | 3537 | `5EB74DF41C565596` | Duplicate unreferenced guild SVG artwork |
| `public/assets/svg/02-intelligence-guild.svg` | 2702 | `C0548805724B0B06` | Duplicate unreferenced guild SVG artwork |
| `public/assets/svg/03-algocrew.svg` | 2682 | `85D99C53CFD90E2D` | Duplicate unreferenced guild SVG artwork |
| `public/assets/svg/04-fusion-x.svg` | 3393 | `D1CE543DEB0963FE` | Duplicate unreferenced guild SVG artwork |
| `public/images/backgrounds/fcit-cloudscape.jpg` | 293398 | `E43EC05BCE994C07` | Exact SHA-256 duplicate of used public/images/backgrounds/fcit-cloudscape.png |
| `public/images/backgrounds/fcit-hero-atmosphere.png` | 2513909 | `B12AEFED3C4570FD` | Unreferenced background image; no CSS/JSX/runtime reference |
| `public/images/editorial/crimson-ribbon-reference.webp` | 1700 | `3BAE319918CFF77E` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/crimson-sweep.svg` | 634 | `AB1BD76DA527B2CE` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/gold-dot-grid-reference.webp` | 2798 | `CB00188C34EC2431` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/gold-editorial-rule.svg` | 258 | `14697307E0D66E82` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/halftone-grid.svg` | 247 | `7D2892773C6D83EE` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/crimson-ribbon-reference.webp` | 1700 | `3BAE319918CFF77E` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/crimson-sweep.svg` | 634 | `AB1BD76DA527B2CE` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/gold-dot-grid-reference.webp` | 2798 | `CB00188C34EC2431` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/gold-editorial-rule.svg` | 258 | `14697307E0D66E82` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/halftone-grid.svg` | 247 | `7D2892773C6D83EE` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/paper-card-shadow.svg` | 284 | `7CED59FCB20567C1` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/overlays/portrait-frame.svg` | 329 | `777293686BFA1D5C` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/paper-card-shadow.svg` | 284 | `7CED59FCB20567C1` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/portrait-frame.svg` | 329 | `777293686BFA1D5C` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/reference/editorial-layout-reference.png` | 1844383 | `F8A70111CA2B7C4F` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/textures/charcoal-grain.webp` | 2838 | `C03FE4207B42D8B4` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/textures/ivory-paper-grain.webp` | 378 | `6A0C4CBAAA739021` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/editorial/textures/speckled-paper.webp` | 1286 | `69DF1D19D314E6B4` | Unreferenced editorial asset kit / layout reference; no CSS/JSX/runtime reference |
| `public/images/guilds-coding-backdrop.jpg` | 30129 | `9BCB9CD5F910D8D2` | Unreferenced backdrop image; no CSS/JSX/runtime reference |
| `public/models/devs-guild.blend1` | 216817 | `0132393328739524` | Blender auto-backup file; not used by web application |
| `public/models/devs-guild.glb` | 1167396 | `F88AB805B3D773D9` | Unreferenced candidate/backup GLB (RetroComputer3D loads /assets/dev-guild/models/retro_computer.glb) |
| `public/models/devs-guild-candidate-v4.glb` | 1167396 | `F88AB805B3D773D9` | Unreferenced candidate/backup GLB (RetroComputer3D loads /assets/dev-guild/models/retro_computer.glb) |
| `public/models/devs-guild-refined-final.blend1` | 201371 | `12D368B639112562` | Blender auto-backup file; not used by web application |
| `public/models/devs-guild-v3-backup.glb` | 705780 | `63D7C38CC9A2E980` | Unreferenced candidate/backup GLB (RetroComputer3D loads /assets/dev-guild/models/retro_computer.glb) |
| `public/models/preview_devs_guild.png` | 869395 | `22F03D4A0FDD8E61` | Unreferenced 3D render preview screenshot |
| `public/models/preview_devs_guild_refined.png` | 1107312 | `246C23CB04EB8C56` | Unreferenced 3D render preview screenshot |
| `public/models/preview_devs_guild_refined_v3.png` | 1101441 | `66A7E5B26EB3161C` | Unreferenced 3D render preview screenshot |
| `public/models/preview_devs_guild_refined_v4.png` | 1620863 | `05C56150D7B994A4` | Unreferenced 3D render preview screenshot |

### Empty Directories Removed
- `public/assets/svg`
- `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/overlays`
- `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/reference`
- `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/textures`
- `public/images/editorial/overlays`
- `public/images/editorial/reference`
- `public/images/editorial/textures`

## 4. Production Build Comparison

| Metric | Baseline | Post-Cleanup | Delta |
|---|---:|---:|---:|
| Build status | Pass (1.10s) | Pass (1.71s) | No errors |
| `dist/` file count | 299 | 243 | −56 files |
| `dist/` total size | 28,748,003 bytes (27.42 MB) | 11,574,241 bytes (11.04 MB) | **−17,173,762 bytes (−16.38 MB / −59.7%)** |
| Main JS bundle (`index-DnHcYszu.js`) | 1,373.54 kB (gzip 382.82 kB) | 1,373.54 kB (gzip 382.82 kB) | Identical |
| Main CSS bundle (`index-DLE8LxNs.css`) | 310.72 kB (gzip 52.52 kB) | 310.72 kB (gzip 52.52 kB) | Identical |

## 5. Route & Runtime Testing Results

Tested against the live Vite dev server at `http://localhost:5173/`.

- **HTTP 200 verified** before and after cleanup across all 16 primary routes: `/`, `/about`, `/activities`, `/events`, `/projects`, `/achievements`, `/publications`, `/guilds/dev`, `/guilds/dev-lab`, `/guilds/intelligence`, `/guilds/algocrew`, `/guilds/fusion-x`, `/team`, `/gallery`, `/announcements`, `/contact`.
- **Baseline headless browser inspection** (`1280x800`, plus `390x844` mobile on `/` and `/guilds/dev`):
  - All 15 inspected routes rendered expected content with **0 console errors** and **0 failed network requests**.
  - `/guilds/dev-lab`: `retro_computer.glb` returned HTTP 200 and rendered cleanly inside the 538×440 WebGL canvas; terminal commands (`init systems`, `help`, `REBOOT CRT`) worked.
  - `/team`: all 67 non-empty-`src` member portraits/crests loaded with non-zero bounding boxes; member modal opened cleanly.
  - Mobile `390x844`: zero page-level horizontal overflow on `/` and `/guilds/dev`.
- **Post-cleanup headless browser regression check** (hard reload + full scroll on `/`, `/guilds/dev`, `/guilds/dev-lab`, `/guilds/intelligence`, `/guilds/algocrew`, `/guilds/fusion-x`, `/team`, `/announcements`):
  - **Zero regressions**, 0 console errors, 0 failed network requests, 0 broken images.

## 6. Issues Discovered (Unmodified)

See `docs/CODEBASE_INSPECTION_REPORT.md` for full details. Key pre-existing items:
1. **High:** Production `BASE_URL` (`/fcit-website/`) is not prefixed on most root-relative asset paths.
2. **Medium:** Missing fallback file `/images/avatar-placeholder.png` referenced by `DevLeadershipSection.jsx:48`.
3. **Medium:** Dev-only preload path `/node_modules/@fontsource/newsreader/...` in `index.html:13`.
4. **Medium:** Desktop "Working Guilds" dropdown visually persisted across routes during browser check.
5. **Medium:** Empty `<img src="" alt="">` rendered on inspected routes.
