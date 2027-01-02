# Development Guide

Follow this workflow when contributing to the FCIT website.

## 1. Clone the Repository

```bash
git clone https://github.com/FCIT-HBTU/fcit-website.git
cd fcit-website
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Start the Local Development Server

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173/` with hot module replacement (HMR).

## 4. Find the Relevant Component or Data File

Use [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) to locate the page, component, stylesheet, or data file you want to edit. Content updates (events, projects, notices, team profiles) usually only require editing files in `src/data/`.

## 5. Make Your Changes

- Keep CSS tokens consistent with `src/styles/tokens.css`.
- Always wrap public asset paths in `src/utils/assetUrl.js` (`assetUrl('/images/...')`) so they work on GitHub Pages (`/fcit-website/`).
- Respect `prefers-reduced-motion: reduce` when adding animations.

## 6. Test Your Changes

- Check desktop and mobile viewports (including `390×844` and `1440×900`).
- Verify there are no console errors or failed image/model requests.
- Optional headless browser scripts live in `scripts/testing/` and `scripts/screenshots/`. They write temporary artifacts to your OS temp directory (`os.tmpdir()`) so they work on any machine.

## 7. Run a Production Build

```bash
npm run build
npm run preview
```

Confirm the build succeeds cleanly and check the app under `http://localhost:4173/fcit-website/` before opening a Pull Request.
