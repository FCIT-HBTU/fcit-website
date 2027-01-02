# Codebase Inspection Report â€” FCIT Website

- **Active Project Path:** `<project-root>`
- **Inspection Date:** 2027-01-01
- **Source Code Changes Made:** None (audit and confirmed-unused asset cleanup only; no unrelated source files were modified).

## 1. Project Architecture Overview

The FCIT website is a client-side React 19 / Vite SPA (`fcit-editorial-website` v1.0.0) using ES modules (`"type": "module"`), `react-router-dom` v7 for client-side routing, `gsap` for motion, `three` (`GLTFLoader`) for an interactive 3D retro workstation in the Dev Lab, and self-hosted `@fontsource/*` webfont packages. There is no active backend server inside `<project-root>`.

## 2. Folder Structure (Top Level & Key Subdirectories)

- `index.html` â€” Document entry, SEO/OpenGraph metadata, favicon, font preload, inline intro script.
- `vite.config.js` â€” Vite React plugin configuration (`base: '/fcit-website/'` in production, `'/'` in development).
- `package.json` / `package-lock.json` â€” Dependencies and npm scripts (`dev`, `build`, `postbuild`, `preview`).
- `.github/workflows/deploy.yml` â€” GitHub Pages CI/CD deployment workflow (Node 20, `npm ci`, `npm run build`, uploads `./dist`).
- `public/` â€” Static assets copied verbatim to `dist/`:
  - `assets/cursors/` â€” Quill cursor layers (`fcit-quill-body.png`, `fcit-quill-ribbon.png`).
  - `assets/dev-guild/` â€” Dev Lab icons (`.svg`), textures (`.svg`), hero fallback image, base diffuse texture, and `models/retro_computer.glb`.
  - `assets/guilds/` â€” Subtle background textures (`texture-contour-lines.svg`, `texture-microgrid.svg`).
  - `documents/notices/` â€” 5 PDF notice documents (`FCIT-NOT-*.pdf`).
  - `images/` â€” Brand logos, campus/department images, cloud parallax layers, guild artwork (`.webp`), and team portraits (`images/team/fcit/**`).
  - `models/` â€” Retained Blender authoring source files (`.blend`, classified as Uncertain).
- `src/` â€” Application source code:
  - `main.jsx` â€” React root mount (`createRoot`), imports `App.jsx` and `styles.css`.
  - `App.jsx` â€” `BrowserRouter` and route definitions.
  - `layouts/RootLayout.jsx` â€” Shared application shell.
  - `pages/` â€” 17 page components (`HomePage`, `AboutPage`, `ActivitiesPage`, `EventsPage`, `EventDetailPage`, `ProjectsPage`, `ProjectDetailPage`, `AchievementsPage`, `PublicationsPage`, `TeamPage`, `WorkingGuildsPage`, `GuildDetailPage`, `DevGuildPage`, `GalleryPage`, `ContactPage`, `JoinPage`, `AnnouncementsPage`).
  - `components/` â€” Reusable UI, navigation, hero/atmospheric effects, `QuillCursor`, `GlobalButterfly`, `WelcomeIntro`, modals, and feature modules (`dev-guild/`, `guilds/`, `home/`, `team/`).
  - `data/` â€” Static JS data modules (`achievementsData`, `activitiesData`, `announcementsData`, `eventsData`, `galleryData`, `guildsDetailedData`, `projectsData`, `publicationsData`, `teamData`, `teamPageData`).
  - `styles/` â€” Modular CSS design system (tokens, fonts, animations, atmospheric background, guild worlds, dev guild, team, home redesign).
  - `animations/` â€” Motion helpers, scroll progress, reveal observer.
  - `textures/` â€” React SVG/decorative texture components (`HalftonePattern`, `PrintRegistrationMarks`, `Stamp`, `TextureOverlay`).
  - `utils/` â€” Intro state helper (`introState.js`).
- `scripts/` â€” 11 local verification/capture/generator scripts (`captureAtlasGuilds.mjs`, `generateNotices.js`, etc.).
- `docs/` â€” Inspection and asset cleanup reports (`ASSET_CLEANUP_REPORT.md`, `CODEBASE_INSPECTION_REPORT.md`).

## 3. Routing Architecture

Configured in `src/App.jsx` with `<BrowserRouter basename={import.meta.env.BASE_URL}>` and nested inside `RootLayout`:

| Route | Target | Status |
|---|---|---|
| `/` | `HomePage` | Active (tested) |
| `/about` | `AboutPage` | Active (tested) |
| `/activities` | `ActivitiesPage` | Active (HTTP 200) |
| `/events` | `EventsPage` | Active (tested) |
| `/events/:slug` | `EventDetailPage` | Active (dynamic) |
| `/projects` | `ProjectsPage` | Active (tested) |
| `/projects/:slug` | `ProjectDetailPage` | Active (dynamic) |
| `/achievements` | `AchievementsPage` | Active (tested) |
| `/publications` | `PublicationsPage` | Active (tested) |
| `/working-guilds` | Redirect â†’ `/guilds/dev` | Redirect (`WorkingGuildsPage` imported but unused) |
| `/guilds` | Redirect â†’ `/guilds/dev` | Redirect |
| `/guilds/dev`, `/guilds/devs-guild` | `GuildDetailPage` (`devs-guild`) | Active (tested) |
| `/guilds/dev-lab` | `DevGuildPage` | Active (tested; 3D scene verified) |
| `/guilds/intelligence` | `GuildDetailPage` (`intelligence-guild`) | Active (tested) |
| `/guilds/algocrew` | `GuildDetailPage` (`algocrew`) | Active (tested) |
| `/guilds/fusion-x` | `GuildDetailPage` (`fusion-x`) | Active (tested) |
| `/guilds/:slug` | `GuildDetailPage` | Active (dynamic) |
| `/team` | `TeamPage` | Active (tested) |
| `/people` | Redirect â†’ `/team` | Redirect |
| `/gallery` | `GalleryPage` | Active (tested) |
| `/announcements` | `AnnouncementsPage` | Active (tested) |
| `/contact` | `ContactPage` | Active (tested) |
| `/join` | Redirect â†’ `/` | Redirect (`JoinPage` imported but unused) |
| `*` | Redirect â†’ `/` | Fallback |

## 4. Asset Loading & 3D Rendering Architecture

- **Static assets** are served from `public/` and referenced primarily via root-relative strings (`/images/...`, `/assets/...`, `/documents/...`).
- **Dynamic base URL**: Only `src/components/QuillCursor.jsx` prefixes asset URLs with `import.meta.env.BASE_URL`.
- **3D Rendering (`src/components/dev-guild/RetroComputer3D.jsx`)**:
  - Uses Three.js (`THREE.WebGLRenderer`, `CanvasTexture`, `MeshStandardMaterial`) and `GLTFLoader`.
  - Loads `/assets/dev-guild/models/retro_computer.glb` and overlays a dynamic 2048Ã—2048 `CanvasTexture` combining `/assets/dev-guild/images/devs_diffuse.png` with live CRT terminal text.
  - Falls back to `/assets/dev-guild/images/retro-crt-computer-hero.png` if WebGL loading fails.
  - Verified live on `http://localhost:5173/guilds/dev-lab`: model loaded HTTP 200 and rendered cleanly inside a 538Ã—440 `<canvas>` with working interactive terminal commands.

## 5. Build & Dependency Overview

- **Build command:** `npm run build` (`vite build` + `postbuild` copying `dist/index.html` to `dist/404.html` and creating `dist/.nojekyll`).
- **Build result:** Succeeds cleanly (119 modules transformed; ~1.1sâ€“1.7s).
- **Bundle sizes:** `dist/assets/index-DnHcYszu.js` = 1,373.54 kB (gzip: 382.82 kB); `dist/assets/index-DLE8LxNs.css` = 310.72 kB (gzip: 52.52 kB).
- **Dependencies:** `@fontsource/alegreya-sans`, `@fontsource/bodoni-moda`, `@fontsource/cormorant-garamond`, `@fontsource/figtree`, `@fontsource/gfs-didot`, `@fontsource/ibm-plex-mono`, `@fontsource/ibm-plex-sans`, `@fontsource/newsreader`, `@fontsource/oswald`, `gsap`, `react`, `react-dom`, `react-router-dom`, `three`, plus `vite` and `@vitejs/plugin-react` in `dependencies` and `pdf-lib` in `devDependencies`.

## 6. Detected Issues by Severity

No **Critical** issues were found preventing local dev rendering or production builds.

### High
1. **Production subpath asset resolution (`BASE_URL` mismatch)** â€” `vite.config.js` sets `base: '/fcit-website/'` when `NODE_ENV === 'production'`, and GitHub Pages deploys to `/fcit-website/`. However, nearly all asset references across `src/` and `index.html` use root-relative paths (`/images/...`, `/assets/...`, `/documents/...`, `url("/images/backgrounds/fcit-cloudscape.png")`) instead of `import.meta.env.BASE_URL`. Only `QuillCursor.jsx` uses `import.meta.env.BASE_URL`. On a subpath deployment, root-relative asset URLs will 404.

### Medium
2. **Missing fallback asset (`/images/avatar-placeholder.png`)** â€” `src/components/dev-guild/DevLeadershipSection.jsx:48` sets `e.currentTarget.src = '/images/avatar-placeholder.png'` inside `onError`, but that file does not exist in `public/`.
3. **Dev-only preload path in `index.html`** â€” Line 13 has `<link rel="preload" href="/node_modules/@fontsource/newsreader/files/newsreader-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />`. `/node_modules/` does not exist in production builds, causing a 404 preload request in production.
4. **Desktop "Working Guilds" dropdown persistence** â€” During browser inspection at `1280x800`, the "Working Guilds" dropdown menu remained visually rendered over the top section across several routes even when focus/pointer was elsewhere.
5. **Large single JS bundle chunk** â€” `dist/assets/index-DnHcYszu.js` is 1,373.54 kB (gzip 382.82 kB), triggering Vite's chunk size warning (>500 kB). Route-level lazy loading / code splitting is not configured.
6. **Decorative empty `<img src="" alt="">`** â€” Every inspected route rendered 1 `<img>` element with an empty `src` attribute and null bounding box.

### Low
7. **Unused npm dependency** â€” `@fontsource/figtree` is listed in `package.json` dependencies but never imported anywhere in `src/`.
8. **Build tools in `dependencies` & floating `"latest"` versions** â€” `vite` and `@vitejs/plugin-react` are placed under `dependencies` instead of `devDependencies`, and `react`, `react-dom`, `vite`, and `@vitejs/plugin-react` use `"latest"` instead of pinned semver ranges.
9. **Unused route page imports in `src/App.jsx`** â€” `WorkingGuildsPage` and `JoinPage` are imported in `src/App.jsx` while `/working-guilds` and `/join` redirect via `<Navigate>`.
10. **Inline intro script ignores production base path** â€” `index.html:18` checks `p === '/' || p === '' || p === '/index.html'`, omitting `/fcit-website/`.
11. **Mobile breadcrumb wrapping on `/guilds/dev`** â€” At `390x844`, the `ALL WORKING GUILDS` breadcrumb wraps onto 3 lines beside the chapter pill; code tabs inside the interactive 2D environment scroll horizontally within their container (no page-level overflow).
12. **Stale starter documentation & orphaned metadata files** â€” `README.md` still describes an older starter without Three.js/GSAP. Unreferenced `ASSET-MANIFEST.json` and `README-INTEGRATION.txt` remain under `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/`, `public/images/editorial/`, and `public/images/guilds/`.

## 7. Changes Made During Cleanup

- Removed 56 conclusively unused media assets (17,173,762 bytes / 16.38 MB) via quarantine â†’ build & browser regression test â†’ permanent deletion. See `docs/ASSET_CLEANUP_REPORT.md` for the full list with SHA-256 hashes.
- Removed 7 empty directories left behind inside `public/` after approved asset deletion.
- Added `docs/ASSET_CLEANUP_REPORT.md` and `docs/CODEBASE_INSPECTION_REPORT.md`.
- Zero application source files, styles, routes, dependencies, or Git history were modified.
