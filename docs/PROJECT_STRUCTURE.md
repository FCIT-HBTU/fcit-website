# Project Structure Guide

```text
fcit-website/
├── .github/workflows/       # GitHub Pages CI/CD deployment workflow
├── public/                  # Static files copied verbatim to dist/
│   ├── assets/
│   │   ├── cursors/         # Custom QuillCursor PNG layers
│   │   ├── dev-guild/       # Dev Lab icons, images, textures, and retro_computer.glb
│   │   └── guilds/          # Shared SVG background textures
│   ├── documents/notices/   # Official FCIT PDF notices
│   └── images/              # Brand logos, campus photos, clouds, guild art, team portraits
├── src/                     # Application source code
│   ├── animations/          # GSAP registration, scroll progress, reveal observer, editorial reveals
│   ├── components/          # Shared UI (Navbar, Footer, QuillCursor, modals)
│   │   ├── dev-guild/       # Dev Lab 3D workstation, terminal HUD, pipeline & leadership sections
│   │   ├── guilds/          # Guild cards, detail views, and worlds/ (4 guild environments)
│   │   ├── home/            # Homepage section components
│   │   └── team/            # Team card, modal, and social links
│   ├── data/                # Static JS data modules for teams, guilds, projects, events, notices
│   ├── layouts/             # RootLayout.jsx (shared header/footer/hooks shell)
│   ├── pages/               # Route-level page components
│   ├── styles/              # Modular CSS design system (tokens, animations, guild/team/home styles)
│   ├── textures/            # Decorative React SVG texture components
│   ├── utils/               # assetUrl.js (BASE_URL helper) and introState.js
│   ├── App.jsx              # Client-side route definitions
│   ├── main.jsx             # React entry point
│   └── styles.css           # Global CSS entry point
├── scripts/
│   ├── testing/             # Portable browser verification / regression scripts
│   ├── screenshots/         # Portable screenshot capture scripts
│   └── generators/          # PDF notice generator (generateNotices.js)
├── docs/                    # Contributor guides and reports/
├── index.html               # HTML shell & metadata
├── package.json             # Dependencies & npm scripts
└── vite.config.js           # Vite React config & production base path
```

## Where Should I Go To…?

| Task | File / Folder |
|---|---|
| Add or edit a route | `src/App.jsx` and `src/pages/` |
| Change homepage sections | `src/pages/HomePage.jsx` and `src/components/home/` |
| Modify a Working Guild page | `src/data/guildsDetailedData.js`, `src/components/guilds/`, `src/pages/GuildDetailPage.jsx` |
| Edit the 3D Dev Lab | `src/pages/DevGuildPage.jsx` and `src/components/dev-guild/RetroComputer3D.jsx` |
| Update team members or portraits | `src/data/teamPageData.js` and `public/images/team/fcit/` |
| Update projects (e.g. GridSage AI) | `src/data/projectsData.js` |
| Update events or announcements | `src/data/eventsData.js`, `src/data/announcementsData.js`, `public/documents/notices/` |
| Change colours, fonts, or tokens | `src/styles/tokens.css` (and relevant stylesheet in `src/styles/`) |
| Work with scroll animations | `src/animations/motion.js`, `src/animations/useEditorialScrollReveal.js`, `src/styles/animations.css` |
| Add or replace static assets | `public/` (see `docs/ASSET_GUIDE.md`) |
