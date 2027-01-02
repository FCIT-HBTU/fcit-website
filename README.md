# FCIT — Fraternity of Computer Science & IT Website

Official frontend web platform for the **Fraternity of Computer Science & IT (FCIT)** at **Harcourt Butler Technical University (HBTU), Kanpur**.

The site features an editorial visual identity, dedicated Working Guild pages (Dev's Guild, Intelligence Guild, AlgoCrew, Fusion X), an interactive 3D Dev Lab workstation, team directory, projects, events, announcements, publications, achievements, and gallery.

## Technologies Used

- **React** + **Vite** (ES modules)
- **React Router DOM v7** (client-side SPA routing)
- **GSAP + ScrollTrigger** (editorial scroll reveals and hero/section choreography)
- **Three.js** (`GLTFLoader` interactive 3D retro CRT workstation in `/guilds/dev-lab`)
- **Self-hosted `@fontsource/*` fonts** (no external Google Fonts runtime dependency)
- **GitHub Pages** CI/CD deployment (`.github/workflows/deploy.yml`)

## Prerequisites

- **Node.js** 18+ (20 recommended)
- **npm** 9+

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Production Build & Preview

```bash
# Build production bundle into dist/
npm run build

# Preview production build locally under /fcit-website/
npm run preview
```

The `postbuild` script automatically copies `dist/index.html` to `dist/404.html` and creates `dist/.nojekyll` so SPA routing works on GitHub Pages.

## Deployment

Pushing to the `main` branch automatically triggers **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`), which builds `./dist` with Vite's production base path (`/fcit-website/`) and deploys it to GitHub Pages.

## Documentation

Start with [`docs/README.md`](./docs/README.md) for guides tailored to new FCIT contributors:

- [`docs/PROJECT_STRUCTURE.md`](./docs/PROJECT_STRUCTURE.md) — folder guide & where to edit common sections
- [`docs/DEVELOPMENT_GUIDE.md`](./docs/DEVELOPMENT_GUIDE.md) — step-by-step local workflow
- [`docs/ASSET_GUIDE.md`](./docs/ASSET_GUIDE.md) — storing and referencing images, models, cursors & notices
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — GitHub Pages setup and base path notes
- [`docs/reports/`](./docs/reports/) — audit, cleanup, and inspection reports
