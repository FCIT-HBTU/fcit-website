# Archive — Preserved Legacy Components & Styles

This directory holds **preserved earlier implementations** of FCIT website components, pages, and stylesheets.

> **Do not delete, move, rename, or activate these files without explicit approval.**

---

## Why These Files Are Here

During the project's evolution, several UI concepts were superseded by newer designs (for example, the Working Guilds overview page became a navbar dropdown, the butterfly cursor was replaced by the antique-gold quill cursor, and the elemental guild navigation cards were retired). Rather than losing original work, these files are kept here for historical reference.

---

## Archived Inventory (`14` files)

| Archived File | Category | Active Replacement (where known) |
|---|---|---|
| `AtmosphericBackground.jsx` + `atmosphericBackground.css` | Background / Intro | Replaced by `src/components/home/AtmosphericHero.jsx` |
| `WelcomeIntro.jsx` + `welcomeExperience.css` | Intro Sequence | Replaced by `src/components/home/AtmosphericHero.jsx` |
| `ShieldLogoIntro.jsx` | Intro Logo Animation | Not currently active |
| `GlobalButterfly.jsx` + `globalButterfly.css` | Ambient Floating Animation | Not currently active (distinct from the removed butterfly cursor) |
| `CompactGuildNavCards.jsx` + `compactGuildCards.css` | Guild Navigation | Replaced by Working Guilds dropdown in `src/components/layout/Navbar.jsx` |
| `ElementalActionCards.jsx` + `elementalActionCards.css` | Guild Navigation | Replaced by Working Guilds dropdown in `src/components/layout/Navbar.jsx` |
| `GuildDetailDrawer.jsx` | Guild Drawer UI | Replaced by dedicated `/guilds/*` routes (`GuildDetailPage.jsx`) |
| `WorkingGuildsPage.jsx` | Legacy Page | Restored copy also exists at `src/pages/WorkingGuildsPage.jsx`; route `/working-guilds` redirects to `/guilds/dev` |
| `JoinPage.jsx` | Legacy Page | Restored copy also exists at `src/pages/JoinPage.jsx`; route `/join` redirects to `/` |

---

## How to Tell Active vs Archived Code

- **Active code** is reachable from `src/main.jsx` → `src/App.jsx` → `src/layouts/RootLayout.jsx` → active route components.
- **Archived code** inside `archive/legacy-components/` is **not** imported by active routes and is excluded from the production bundle.
- Before editing a component, check `docs/FOLDER_GUIDE.md` to confirm you are editing the active file.
