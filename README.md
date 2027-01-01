# FCIT — Fraternity of Computer Science & IT Website

Official frontend web application for the **Fraternity of Computer Science & IT (FCIT)**, Department of Computer Science and Engineering, Harcourt Butler Technical University (HBTU), Kanpur.

This repository hosts the complete editorial website, interactive working-guild experiences, team directory, projects, events, announcements, gallery, achievements, publications, and contact pages.

---

## Technology Stack

Verified directly from `package.json`:

| Layer | Technology | Purpose |
|---|---|---|
| UI Framework | React + React DOM | Component-based single-page application (SPA) |
| Routing | React Router DOM v7 (`^7.18.5`) | Client-side routes, lazy loading, redirects, and `BASE_URL` basename |
| Build Tool | Vite (`8.3.8`, `devDependency`) + `@vitejs/plugin-react` (`devDependency`) | Local HMR dev server and production bundling |
| Styling | Modular CSS (`src/styles/`) | Editorial design system, responsive layouts, and keyframes |
| Animations | GSAP + ScrollTrigger (`^3.15.1`) | Hero sequence, scroll-triggered reveals, and section choreography |
| Custom Cursor | `QuillCursor` + HTML5 Canvas 2D | Antique-gold quill cursor (`33×42px`) with spring-physics burgundy ribbon |
| 3D Lab Route | Three.js (`^0.187.0`) + `GLTFLoader` | Interactive retro CRT workstation on `/guilds/dev-lab` |
| Typography | `@fontsource/*` | Self-hosted Bodoni Moda, GFS Didot, Newsreader, Cormorant Garamond, IBM Plex Sans/Mono, Alegreya Sans, Oswald, Figtree |
| PDF Generation | `pdf-lib` (`^1.17.1`, `devDependency`) | Used by `scripts/generateNotices.js` to generate notice PDFs |
| Hosting | GitHub Pages + GitHub Actions | Automated builds and deployments from `main` via `.github/workflows/deploy.yml` |

---

## Installation

**Requirements:** Node.js 20+ recommended (matches `.github/workflows/deploy.yml`) and npm. Verified locally on Node `v26.8.1` / npm `11.19.0`.

```bash
git clone https://github.com/FCIT-HBTU/fcit-website.git
cd fcit-website
npm install
npm run dev
```

*(Replace `<FCIT-ORGANIZATION>` with the active FCIT GitHub Organization slug once transferred/published.)*

The development server starts on **`http://localhost:5173/`** and binds to `localhost` only (do not expose the dev server on untrusted public networks).

---

## Available Commands

All scripts defined in `package.json`:

```bash
npm run dev      # Start local Vite dev server at http://localhost:5173/
npm run build    # Build production bundle into dist/ + generate 404.html & .nojekyll
npm run preview  # Serve dist/ locally to test the production subpath (/fcit-website/)
```

---

## Folder Structure

```text
fcit_site/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── archive/                       # Preserved legacy components & CSS (not active)
├── docs/                          # Maintainer guides & inventories
├── public/                        # Static images, cursors, 3D models, PDFs, robots.txt, sitemap.xml
├── scripts/                       # PDF generator & verification scripts
├── index.html                     # HTML shell, SEO/OG metadata, intro detection script
├── package.json                   # Project metadata, scripts, and dependencies
├── package-lock.json              # Locked dependency tree (commit when dependencies change)
├── vite.config.js                 # Vite config (base: '/fcit-website/' in production)
├── README.md                      # This onboarding guide
├── CONTRIBUTING.md                # Branching, coding, and Pull Request rules
└── src/
    ├── main.jsx                   # React entry point (loads src/styles/base/main.css)
    ├── App.jsx                    # BrowserRouter, route table, and lazy-loaded pages
    ├── animations/motion.js       # Central GSAP + ScrollTrigger registration
    ├── components/                # Reusable & feature-specific UI components
    │   ├── cards/                 # Project & event cards
    │   ├── common/                # Shared UI (QuillCursor, RouteErrorBoundary, Lightbox, etc.)
    │   ├── dev-guild/             # 3D retro computer lab sections
    │   ├── guilds/                # Guild detail worlds, overlays, and leadership
    │   ├── home/                  # Homepage sections (AtmosphericHero, HomeGuilds, etc.)
    │   ├── layout/                # Navbar and Footer
    │   ├── team/                  # Team member cards and profile modal
    │   └── textures/              # Print marks, grain overlays, stamps
    ├── constants/navigation.js    # Navbar links & Working Guilds dropdown entries
    ├── data/                      # Structured content modules (*Data.js)
    ├── hooks/                     # useRevealObserver, useScrollProgress
    ├── layouts/RootLayout.jsx     # Shared page shell wrapping <Outlet /> in RouteErrorBoundary
    ├── pages/                     # Route-level page components
    ├── styles/                    # base/, animations/, components/, pages/
    └── utils/                     # assetUrl.js, introState.js
```

---

## Important Files

- **`src/main.jsx`** — Mounts the React app with `StrictMode` and loads `src/styles/base/main.css`.
- **`src/App.jsx`** — Defines all 15 active routes, redirects (`/working-guilds`, `/guilds`, `/people`, `/join`), `BrowserRouter basename={import.meta.env.BASE_URL}`, and `React.lazy()` code splitting.
- **`src/layouts/RootLayout.jsx`** — Shared shell mounting `Navbar`, `QuillCursor` (single mount), `TextureOverlay`, `RouteErrorBoundary` around `<Outlet />`, `Footer`, and `GalleryLightbox`.
- **`src/components/common/RouteErrorBoundary.jsx`** — Catches rendering errors inside route views without hiding navigation or exposing stack traces.
- **`src/animations/motion.js`** — Central GSAP + ScrollTrigger entrypoint. Always import `gsap` and `ScrollTrigger` from here.
- **`src/utils/assetUrl.js`** — Resolves `public/` paths against `import.meta.env.BASE_URL` so images, SVGs, and 3D models load identically on `/` (dev) and `/fcit-website/` (GitHub Pages).
- **`src/constants/navigation.js`** — Single source of truth for navbar links and the Working Guilds dropdown.
- **`src/data/`** — Editable structured data for team members, events, projects, achievements, announcements, gallery, and guilds.
- **`src/styles/`** — Modular stylesheets imported in cascade order from `src/styles/base/main.css`.

---

## How to Modify the Website

1. **Find an existing page:** Open `src/App.jsx` to see which component renders a route, then open that file in `src/pages/`.
2. **Modify a component:** Locate the component under `src/components/<section>/` (e.g. `src/components/home/`, `src/components/layout/Navbar.jsx`, `src/components/team/`).
3. **Create a reusable component:** Add it to `src/components/common/` (or `src/components/cards/` for card layouts) and import it where needed.
4. **Create a new page:** Add `<PageName>Page.jsx` inside `src/pages/`. Reuse `SectionLabel`, `Breadcrumbs`, and existing CSS variables so it matches the FCIT visual identity.
5. **Register a new route:** Add a `<Route path="your-path" element={...} />` inside `src/App.jsx` under `<Route path="/" element={<RootLayout />}>`. Use `React.lazy()` + `<Suspense fallback={<RouteFallback />}>` for larger pages.
6. **Add an image:** Place static images inside `public/images/` (or the appropriate subfolder such as `public/images/events/` or `public/images/team/`).
7. **Reference an image safely for GitHub Pages:** Always wrap local `public/` paths in `assetUrl()`:
   ```jsx
   import { assetUrl } from '../utils/assetUrl';

   <img src={assetUrl('/images/example.png')} alt="Descriptive alt text" />
   ```
8. **Locate page-specific CSS:** Check `src/styles/pages/` (e.g. `devGuild.css`, `guildStory.css`, `homeRedesign.css`) or `src/styles/components/` (e.g. `atmosphericHero.css`, `guildDropdown.css`). Preserve import order in `src/styles/base/main.css`.
9. **Locate existing animation logic:** Import GSAP from `src/animations/motion.js` and wrap timelines in `gsap.context()` or `gsap.matchMedia()` with cleanup (`revert()`). Cursor physics live exclusively in `src/components/common/QuillCursor.jsx`.

---

## Deployment (GitHub Pages)

- **Workflow file:** `.github/workflows/deploy.yml`
- **Trigger:** Every push to `main` (or manual `workflow_dispatch`)
- **Build steps:** `npm ci` → `npm run build` (runs `vite build` + `postbuild` copying `dist/index.html` to `dist/404.html` and writing `dist/.nojekyll`) → uploads `./dist` → deploys to GitHub Pages.
- **Vite base path:** `vite.config.js` uses `base: process.env.NODE_ENV === 'production' ? '/fcit-website/' : '/'`. Keep the repository named `fcit-website` so this base path matches.
- **SEO files:** `public/robots.txt` and `public/sitemap.xml` are copied into `dist/` automatically.

---

## Further Documentation

- **[CONTRIBUTING.md](./CONTRIBUTING.md)** — Branch naming, PR workflow, and two-reviewer approval process for junior developers.
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** — Route map, layout shell, and data separation.
- **[docs/FOLDER_GUIDE.md](./docs/FOLDER_GUIDE.md)** — Detailed directory rules and Legacy vs Active table.
- **[docs/ANIMATIONS_AND_CURSOR.md](./docs/ANIMATIONS_AND_CURSOR.md)** — GSAP, ScrollTrigger, and `QuillCursor` ribbon physics.
- **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** — Local dev security, `RouteFallback` vs `RouteErrorBoundary`, and GitHub Pages details.
- **[docs/LEGACY_AND_ASSET_INVENTORY.md](./docs/LEGACY_AND_ASSET_INVENTORY.md)** — Inventory of active/legacy `src/` files and `public/` assets.
- **[archive/README.md](./archive/README.md)** — Why archived files are preserved and which active components replaced them.
