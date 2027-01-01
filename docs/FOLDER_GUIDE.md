# Folder Guide (Contributor Cheat Sheet)

Use this guide to locate files quickly when updating content, styles, or UI components.

## Top-Level Directories

- `src/` — All React source code, hooks, data, styles, and utilities.
- `public/` — Static files served verbatim (images, cursor PNGs, GLB model, notice PDFs).
- `scripts/` — Utility scripts (`generateNotices.js` rebuilds notice PDFs; `.mjs` files are browser verification scripts).
- `archive/legacy-components/` — Preserved earlier implementations kept for reference (do not delete).
- `docs/` — Architecture, folder, animation, and deployment documentation.

## Inside `src/`

| Folder | What Lives Here |
|---|---|
| `src/pages/` | One file per route (`HomePage.jsx`, `TeamPage.jsx`, `GuildDetailPage.jsx`, etc.). |
| `src/layouts/` | `RootLayout.jsx` — wraps all routes with shared navigation, cursor, footer, and lightbox. |
| `src/constants/` | `navigation.js` — centralized header links and Working Guilds dropdown entries. |
| `src/components/common/` | Reusable UI primitives: `Breadcrumbs`, `CountUp`, `GalleryLightbox`, `ImageWithFallback`, `QuillCursor`, `SectionLabel`. |
| `src/components/layout/` | Site chrome: `Navbar.jsx`, `Footer.jsx`. |
| `src/components/cards/` | Domain cards: `EventPosterCard.jsx`, `ProjectCard.jsx`. |
| `src/components/textures/` | Decorative React SVG overlays: `HalftonePattern`, `PrintRegistrationMarks`, `Stamp`, `TextureOverlay`. |
| `src/components/home/` | Homepage sections: `AtmosphericHero`, `HomeAnnouncementsStrip`, `HomeAboutIntro`, `HomeGuilds`, `HomeFeaturedProjects`, `HomeEventsMoments`. |
| `src/components/guilds/` | Guild detail sections, `worlds/` (4 interactive 2D Canvas/SVG guild stages), and `overlays/` (4 SVG overlays). |
| `src/components/dev-guild/` | Components for the `/guilds/dev-lab` Three.js retro computer route. |
| `src/components/team/` | `TeamMemberCard.jsx`, `MemberProfileModal.jsx`, `MemberSocialLinks.jsx`. |
| `src/data/` | Structured content modules (`achievementsData.js`, `activitiesData.js`, `announcementsData.js`, `eventsData.js`, `galleryData.js`, `guildsDetailedData.js`, `projectsData.js`, `publicationsData.js`, `teamPageData.js`). |
| `src/hooks/` | Custom React hooks: `useRevealObserver.js`, `useScrollProgress.js`. |
| `src/animations/` | `motion.js` — central GSAP + ScrollTrigger registration. |
| `src/utils/` | `assetUrl.js` (BASE_URL-safe public asset paths) and `introState.js` (intro completion pub/sub). |
| `src/styles/` | Organized into `base/`, `animations/`, `components/`, and `pages/`. |

## Common Tasks

- **Add or edit a team member:** Edit `src/data/teamPageData.js` and add the portrait under `public/images/team/fcit/<group>/` wrapped in `assetUrl(...)`.
- **Add a project or event:** Edit `src/data/projectsData.js` or `src/data/eventsData.js` (using `assetUrl(...)` for images).
- **Update navbar links or Working Guilds dropdown:** Edit `src/constants/navigation.js`.
- **Add an announcement PDF:** Place the PDF under `public/documents/notices/` (or regenerate via `node scripts/generateNotices.js`) and add an entry in `src/data/announcementsData.js`.
- **Edit global brand colors or fonts:** Edit `src/styles/base/tokens.css` and `src/styles/base/fonts.css`.
- **Keep CSS cascade order intact:** `src/styles/base/main.css` loads `fonts.css` → `tokens.css` → `textures.css` → `../animations/animations.css` → `../animations/navbarEntrance.css`. `src/styles/pages/homeRedesign.css` loads `./home/homeSections.css` → `./announcements.css` → `./home/homeMasterSections.css`.

## Legacy vs Active Files (Avoid Editing the Wrong File!)

Some earlier original files remain preserved inside `src/` for completeness. Always edit the **Active Implementation** column:

| Legacy File (Preserved Reference) | Active Implementation |
|---|---|
| `src/components/home/HomeAbout.jsx` | `src/components/home/HomeAboutIntro.jsx` |
| `src/components/home/HomeEvents.jsx` | `src/components/home/HomeEventsMoments.jsx` |
| `src/components/home/HomeMoments.jsx` | `src/components/home/HomeEventsMoments.jsx` |
| `src/data/teamData.js` | `src/data/teamPageData.js` |
| `src/components/TeamMemberModal.jsx` | `src/components/team/MemberProfileModal.jsx` |
| `src/components/guilds/ElementalIdentity.jsx`, `ModernGuildNav.jsx`, `GuildAmbientBackground.jsx` | `src/pages/GuildDetailPage.jsx` + `src/components/guilds/worlds/*.jsx` |
| `archive/legacy-components/*` | See `archive/README.md` |

## Key Safety Rules

- **Mount `QuillCursor` once only:** Already mounted in `src/layouts/RootLayout.jsx`. Never mount a second instance inside a page.
- **Always use `assetUrl()`:** Wrap every local `public/` path in `assetUrl('/images/...')` or `assetUrl('/documents/...')` (from `src/utils/assetUrl.js`) for GitHub Pages `BASE_URL` compatibility.
- **Centralize GSAP imports:** Import `{ gsap, ScrollTrigger }` from `src/animations/motion.js` and wrap tweens in `gsap.context()` with `ctx.revert()` cleanup.
- **Where to create new files:** Pages → `src/pages/`; reusable UI → `src/components/common/`; cards → `src/components/cards/`; datasets → `src/data/`; nav links → `src/constants/navigation.js`.
