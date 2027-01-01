# Architecture Guide

## Application Flow

```text
index.html
  └── src/main.jsx
        ├── imports src/styles/base/main.css  (base CSS cascade)
        └── renders <App /> (src/App.jsx)
              └── <BrowserRouter basename={import.meta.env.BASE_URL}>
                    └── <Route path="/" element={<RootLayout />}>
                          ├── <QuillCursor />          (global desktop cursor + silk ribbon)
                          ├── <TextureOverlay />       (paper grain overlay)
                          ├── <Navbar />               (sticky header + Working Guilds dropdown)
                          ├── <Outlet />               (active page from src/pages/)
                          ├── <Footer />               (site footer + legal modal)
                          └── <GalleryLightbox />      (context-controlled image lightbox)
```

## Routing Map (`src/App.jsx`)

| Route | Component / Action | Notes |
|---|---|---|
| `/` | `HomePage` | 6-section master editorial homepage |
| `/about` | `AboutPage` | Fraternity overview & HBTU context |
| `/activities` | `ActivitiesPage` | Workshops, sessions, and recurring initiatives |
| `/events` | `EventsPage` | Event archive & posters |
| `/events/:slug` | `EventDetailPage` | Individual event detail view |
| `/projects` | `ProjectsPage` | Student project showcase |
| `/projects/:slug` | `ProjectDetailPage` | Project case study |
| `/achievements` | `AchievementsPage` | Awards, milestones, and `CountUp` stats |
| `/publications` | `PublicationsPage` | Technical articles & publications |
| `/working-guilds` | Redirect → `/guilds/dev` | Working Guilds is now a navbar dropdown |
| `/guilds` | Redirect → `/guilds/dev` | Default guild route |
| `/guilds/dev` | `GuildDetailPage` (`devs-guild`) | 2D interactive guild world |
| `/guilds/devs-guild` | `GuildDetailPage` (`devs-guild`) | Alias for Dev's Guild |
| `/guilds/dev-lab` | `DevGuildPage` | Interactive 3D retro computer lab (`Three.js`) |
| `/guilds/intelligence` | `GuildDetailPage` (`intelligence-guild`) | Intelligence Guild page |
| `/guilds/algocrew` | `GuildDetailPage` (`algocrew`) | AlgoCrew page |
| `/guilds/fusion-x` | `GuildDetailPage` (`fusion-x`) | Fusion X page |
| `/guilds/:slug` | `GuildDetailPage` | Fallback dynamic guild lookup |
| `/team` | `TeamPage` | Equal-size portrait grid + `MemberProfileModal` |
| `/people` | Redirect → `/team` | Alias redirect |
| `/gallery` | `GalleryPage` | Photography archive with lightbox context |
| `/announcements` | `AnnouncementsPage` | Searchable/sortable notice & PDF repository |
| `/contact` | `ContactPage` | Contact info & inquiry page |
| `/join` | Redirect → `/` | Legacy join route redirected home |
| `*` | Redirect → `/` | Catch-all fallback |

## Shared State & Context

- **Gallery Lightbox:** `LightboxContext` exported from `src/layouts/RootLayout.jsx` (`useLightbox()`). Any page can call `openLightbox(item)` to display the shared modal.
- **Hero Intro Coordination:** `src/utils/introState.js` exposes a tiny pub/sub flag (`isHeroIntroCompleted`, `setHeroIntroCompleted`, `subscribeHeroIntro`) so `AtmosphericHero` and `Navbar` coordinate entrance timing cleanly.
- **Navigation Config:** `src/constants/navigation.js` centralizes `WORKING_GUILDS_OPTIONS`, `PRIMARY_LINKS_BEFORE`, `PRIMARY_LINKS_AFTER`, and `MORE_LINKS` (also re-exported from `Navbar.jsx` for backwards compatibility).
- **Asset URL Helper:** `src/utils/assetUrl.js` resolves `public/` paths against `import.meta.env.BASE_URL` so images and PDFs work identically on `localhost` (`/`) and GitHub Pages (`/fcit-website/`).
