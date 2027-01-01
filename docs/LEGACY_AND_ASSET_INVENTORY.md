# FCIT Legacy & Public Asset Inventory

> **Read-only audit snapshot (Phase 7).** Nothing listed in this document was deleted, renamed, moved, compressed, or modified. Always verify against the full active dependency graph and obtain explicit approval before removing any preserved file.

---

## 1. Active vs. Inactive `src/` Summary

- **Active `src/` files** (reachable from `src/main.jsx` including lazy routes & CSS `@import`s): **`96` files**
- **Inactive / legacy `src/` files** (preserved for reference & restoration parity with original backup): **`24` files**

---

## 2. Inactive / Legacy `src/` Files (`24`)

| File | Size | Category | Known Active Replacement / Note |
|---|---:|---|---|
| `src/components/guilds/ElementalIdentity.jsx` | 13.6 KB | Legacy guild UI | Replaced by current guild detail worlds (`GuildDetailPage.jsx`) |
| `src/components/guilds/GuildAmbientBackground.jsx` | 2.1 KB | Legacy guild UI | Replaced by `GuildArtworkOverlay.jsx` / guild worlds |
| `src/components/guilds/ModernGuildNav.jsx` | 3.6 KB | Legacy guild nav | Replaced by compact `Navbar.jsx` Working Guilds dropdown |
| `src/components/guilds/overlays/AlgoCrewOverlay.jsx` | 8.0 KB | Legacy overlay | Preserved from original backup; not mounted |
| `src/components/guilds/overlays/DevsGuildOverlay.jsx` | 11.3 KB | Legacy overlay | Preserved from original backup; not mounted |
| `src/components/guilds/overlays/FusionXOverlay.jsx` | 9.1 KB | Legacy overlay | Preserved from original backup; not mounted |
| `src/components/guilds/overlays/IntelligenceGuildOverlay.jsx` | 10.0 KB | Legacy overlay | Preserved from original backup; not mounted |
| `src/components/HeroFloatingShapes.jsx` | 3.0 KB | Legacy home hero | Replaced by `AtmosphericHero.jsx` |
| `src/components/home/HomeAbout.jsx` | 5.6 KB | Legacy home section | Replaced by `HomeAboutIntro.jsx` (`1` root-relative path preserved) |
| `src/components/home/HomeAchievements.jsx` | 2.5 KB | Legacy home section | Preserved from original backup |
| `src/components/home/HomeAnnouncements.jsx` | 4.0 KB | Legacy home section | Replaced by `HomeAnnouncementsStrip.jsx` |
| `src/components/home/HomeClosing.jsx` | 1.9 KB | Legacy home section | Preserved from original backup (`1` root-relative path preserved) |
| `src/components/home/HomeEvents.jsx` | 7.9 KB | Legacy home section | Replaced by `HomeEventsMoments.jsx` |
| `src/components/home/HomeFacultyLeadership.jsx` | 4.2 KB | Legacy home section | Preserved from original backup (`2` root-relative paths preserved) |
| `src/components/home/HomeMoments.jsx` | 3.7 KB | Legacy home section | Replaced by `HomeEventsMoments.jsx` |
| `src/components/home/HomeWhatWeDo.jsx` | 5.3 KB | Legacy home section | Preserved from original backup |
| `src/components/MarqueeBand.jsx` | 1.1 KB | Legacy component | Preserved from original backup |
| `src/components/TeamMemberModal.jsx` | 0.1 KB | Legacy stub | Replaced by `src/components/team/MemberProfileModal.jsx` |
| `src/data/index.js` | 0.6 KB | Legacy barrel | Individual data files are imported directly |
| `src/data/teamData.js` | 7.3 KB | Legacy data | Replaced by `src/data/teamPageData.js` (`13` root-relative paths preserved) |
| `src/pages/JoinPage.jsx` | 18.7 KB | Preserved page | `/join` redirects to `/`; unused import removed in Phase 6 |
| `src/pages/WorkingGuildsPage.jsx` | 9.7 KB | Preserved page | `/working-guilds` redirects to `/guilds/dev`; unused import removed in Phase 6 |
| `src/styles/pages/teamCinematic.css` | 36.4 KB | Legacy stylesheet | Verify usage before any future cleanup |
| `src/styles.css` | 0.2 KB | Legacy stylesheet | Replaced by `src/styles/base/main.css` |

*(Additionally, `archive/` contains `14` previously archived files documented in `archive/README.md`.)*

---

## 3. Public Asset Usage Summary (`140` files, `23.69 MB`)

| Classification | File Count | Total Size | Share |
|---|---:|---:|---:|
| Referenced in active `src/` / `index.html` | `70` | `6.59 MB` | `27.8%` |
| Unreferenced (reference/backup/Blender/preview assets) | `70` | `17.10 MB` | `72.2%` |
| **Total `public/`** | **`140`** | **`23.69 MB`** | **`100%`** |

### Top 15 Largest Unreferenced Assets (Future Optimization Candidates)

1. `public/images/backgrounds/fcit-hero-atmosphere.png` — `2.40 MB` (unused hero image; active hero uses `fcit-cloudscape.png`)
2. `public/assets/dev-guild/images/devs-guild-full-page-concept-board.png` — `2.27 MB` (design concept board)
3. `public/images/editorial/reference/editorial-layout-reference.png` — `1.76 MB` (duplicate design reference)
4. `public/assets/editorial_kit/FCIT_Team_Editorial_Asset_Kit/reference/editorial-layout-reference.png` — `1.76 MB` (duplicate design reference)
5. `public/models/preview_devs_guild_refined_v4.png` — `1.55 MB` (3D preview render)
6. `public/models/devs-guild.glb` — `1.11 MB` (superseded GLB; active is `retro_computer.glb`)
7. `public/models/devs-guild-candidate-v4.glb` — `1.11 MB` (superseded GLB candidate)
8. `public/models/preview_devs_guild_refined.png` — `1.06 MB` (3D preview render)
9. `public/models/preview_devs_guild_refined_v3.png` — `1.05 MB` (3D preview render)
10. `public/models/preview_devs_guild.png` — `0.83 MB` (3D preview render)
11. `public/models/devs-guild-v3-backup.glb` — `0.67 MB` (backup GLB)
12. `public/images/backgrounds/fcit-cloudscape.jpg` — `0.28 MB` (unused JPG duplicate; CSS uses `.png`)
13. `public/models/devs-guild.blend1` — `0.21 MB` (Blender backup source)
14. `public/models/devs-guild.blend` — `0.20 MB` (Blender source)
15. `public/models/devs-guild-refined-final.blend` — `0.19 MB` (Blender source)

### Why Not Deleted Automatically

- Design reference PNGs, concept boards, `.blend` source files, and superseded `.glb` models are kept for historical restoration parity with `E:\qq - Copy\fcit_site`.
- Before removing any unreferenced asset from `public/`, confirm it is not linked externally or referenced dynamically by future features, and consider moving design/Blender sources to a non-public `design-assets/` folder outside `dist/` to shrink deployed artifacts without deleting them.
