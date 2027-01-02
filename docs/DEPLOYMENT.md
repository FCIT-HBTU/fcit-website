# Deployment Guide (GitHub Pages)

The FCIT website deploys automatically to **GitHub Pages** via GitHub Actions.

## Workflow Overview

Configuration file: `.github/workflows/deploy.yml`

1. Triggered on every push to `main` (or manually via `workflow_dispatch`).
2. Checks out the repository and sets up **Node.js 20** with npm caching.
3. Runs `npm ci` to install locked dependencies.
4. Runs `npm run build` (`vite build` + `postbuild`).
5. Uploads `./dist` as the Pages artifact and deploys it via `actions/deploy-pages@v4`.

## Base Path & SPA Routing

- `vite.config.js` configures:
  ```js
  base: process.env.NODE_ENV === 'production' ? '/fcit-website/' : '/'
  ```
- The `postbuild` script in `package.json` copies `dist/index.html` to `dist/404.html` and creates `dist/.nojekyll` so direct navigation to nested routes (e.g. `/fcit-website/team` or `/fcit-website/guilds/dev-lab`) loads the React app cleanly on GitHub Pages.
- All public assets in JS/JSX/data files must use `assetUrl()` from `src/utils/assetUrl.js` (see [`ASSET_GUIDE.md`](./ASSET_GUIDE.md)).

## Local Production Verification

Before pushing to `main`:

```bash
npm run build
npm run preview
```

Open `http://localhost:4173/fcit-website/` and verify navigation, images, team portraits, and the 3D workstation load cleanly.
