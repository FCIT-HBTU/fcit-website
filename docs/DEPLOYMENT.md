# Deployment & Tooling Guide

## Local Development

```bash
npm install
npm run dev      # Starts Vite dev server at http://localhost:5173/
```

## Production Build

```bash
npm run build
```

Running `npm run build` automatically executes:
1. `vite build` — bundles the app into `dist/` with `base: '/fcit-website/'` (see `vite.config.js`).
2. `postbuild` script (`package.json`) — copies `dist/index.html` to `dist/404.html` and creates `dist/.nojekyll` so SPA direct links (e.g. `/team`, `/guilds/dev`, `/about`) resolve properly on GitHub Pages.

To test the production bundle locally:

```bash
npm run preview
```

## GitHub Pages Configuration

- **`vite.config.js`:**
  ```js
  base: process.env.NODE_ENV === 'production' ? '/fcit-website/' : '/'
  ```
- **`src/App.jsx`:**
  Uses `<BrowserRouter basename={import.meta.env.BASE_URL}>` so all React Router links match both local dev (`/`) and production (`/fcit-website/`).
- **`src/utils/assetUrl.js`:**
  Resolves `public/` paths against `import.meta.env.BASE_URL`. Always wrap local asset strings in `assetUrl('/images/...')` or `assetUrl('/documents/...')`.
- **CI/CD Workflow:** `.github/workflows/deploy.yml` installs dependencies (`npm ci`), builds `./dist`, uploads the Pages artifact, and deploys automatically on every push to `main`.

## Generating Notice PDFs

The official notice PDFs stored in `public/documents/notices/` are generated using `pdf-lib`:

```bash
node scripts/generateNotices.js
```

## Verification Scripts

`scripts/` also contains browser/screenshot verification scripts (`*.mjs`). They are preserved for manual regression checks against a running dev server.

## Security & Error Handling Notes

- **Safe local dev server:** Run `npm run dev` (binds to `localhost` by default — avoid exposing Vite dev servers on untrusted LANs with `--host 0.0.0.0`).
- **Dependency audit:** Run `npm audit` periodically and apply targeted patch upgrades rather than `npm audit fix --force`.
- **`RouteFallback` vs `RouteErrorBoundary`:**
  - `RouteFallback` (`src/App.jsx`) is a `<Suspense>` placeholder shown while lazy-loaded route chunks download.
  - `RouteErrorBoundary` (`src/components/common/RouteErrorBoundary.jsx`, mounted around `<Outlet />` in `src/layouts/RootLayout.jsx`) catches runtime rendering errors without tearing down the navbar, footer, or single-mount `QuillCursor`.
- **Keyboard accessibility:** Interactive non-button elements (e.g. `AlgoCrewWorld` sort bars, `RetroComputer3D` wrapper) must include `role="button"`, `tabIndex={0}`, descriptive `aria-label`, and `Enter`/`Space` `onKeyDown` handlers.
