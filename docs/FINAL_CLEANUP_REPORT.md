# Final Repository Cleanup Report — FCIT Website

- **Date:** 2027-01-02
- **Target Branch:** `main` (no commit, push, merge, or deploy performed)

## 1. Objective A — Complete GridSage AI Removal

### Content Removed
- `src/data/projectsData.js`: Removed `gridsage-ai` project entry (leaving all other projects intact).
- `src/data/galleryData.js`: Removed `gal-05` (*GridSage AI: Neural Load Curves & Edge Benchmarks*).
- `src/components/dev-guild/GuildBuildsSection.jsx`: Removed `gridsage-ai` build card.
- `src/data/guildsDetailedData.js`: Removed `GridSage AI` entry from Intelligence Guild projects.

### Shared Placeholder References Updated (Preserving Unrelated Entries)
These non-GridSage entries previously reused `project-gridsage.svg` as a placeholder image; they were redirected to existing shared SVGs so the GridSage-branded asset could be safely deleted without removing unrelated content:
- `src/data/achievementsData.js` (1st Prize Hackathon) → `assetUrl('/images/open-source.svg')`
- `src/data/eventsData.js` (Neural Frontiers salon) → `assetUrl('/images/workshop-lab.svg')`
- `src/data/teamData.js` (Technical Coordinator) → `assetUrl('/images/open-source.svg')`
- `src/data/teamData.js` (Alumni Advisor · Distributed Infrastructure) → `assetUrl('/images/campus-architecture.svg')`

### GridSage-Only Asset Deleted
- `public/images/project-gridsage.svg` (SVG contained literal text `PROJECT / GRID SAGE AI`; confirmed zero remaining references).

### Documentation Updated
- `docs/PROJECT_STRUCTURE.md`: Removed `(e.g. GridSage AI)` example.
- `docs/REPOSITORY_ORGANISATION_REPORT.md`: Noted subsequent removal of GridSage AI and replaced generic placeholder path text.

### Ambiguous Assets Preserved
- None. All shared SVGs (`open-source.svg`, `workshop-lab.svg`, `campus-architecture.svg`) and all other project/team assets remain intact.

## 2. Objective B — Complete Machine-Specific Path Cleanup

### Hardcoded Chrome Paths Eliminated
All 10 `.mjs` scripts in `scripts/testing/` (7) and `scripts/screenshots/` (3) still contained a hardcoded Windows Chrome path. They now import and call **`findChrome()`** from the new portable helper:

- **New helper:** `scripts/utils/findChrome.mjs`
  1. Checks `process.env.CHROME_PATH` first (throws a clear error if set to a nonexistent file).
  2. Checks platform-aware Chrome, Chromium, and Edge locations via `process.platform` and environment variables (`ProgramFiles`, `ProgramFiles(x86)`, `LOCALAPPDATA`, `/Applications/...`, `/usr/bin/...`).
  3. Falls back to `PATH` lookup (`where` on Windows, `which` on POSIX).
  4. Throws a clear error explaining how to set `CHROME_PATH` if no executable is found.

### Updated Scripts
- `scripts/testing/`: `checkBrowserError.mjs`, `testGlobalButterfly.mjs`, `testGuildRedesign.mjs`, `testIntroAndBanner.mjs`, `verifyBannerAndAutoplay.mjs`, `verifyBothPagesGuilds.mjs`, `verifyButterflyCursor.mjs`
- `scripts/screenshots/`: `captureAtlasGuilds.mjs`, `captureCentered.mjs`, `captureGuildAnimations.mjs`

### Temporary Artifacts
- All screenshot/test scripts already use `path.join(os.tmpdir(), 'fcit-website-artifacts')` with `fs.mkdirSync(..., { recursive: true })` and `os.tmpdir()`.

## 3. Verification Results

| Check | Result |
|---|---|
| Residual GridSage refs in `src/` & `public/` | **0** |
| Residual hardcoded machine-specific paths | **0** |
| Script syntax check (`node --check`) | **0 errors** (all 12 scripts in `scripts/`) |
| Live `findChrome()` resolution | **Pass** — dynamically resolved Chrome executable |
| Production build (`npm run build`) | **Pass** (`628ms`; JS `1,375.00 kB`, CSS `312.04 kB`) |
| HTTP route check (`localhost:5173`) | **9 / 9 HTTP 200** (`/`, `/projects`, `/gallery`, `/guilds/dev`, `/guilds/dev-lab`, `/guilds/intelligence`, `/team`, `/achievements`, `/events`) |

## 4. Before / After Summary
- **GridSage AI:** Removed from all public-facing pages, data modules, guild showcases, gallery plates, and assets (`public/images/project-gridsage.svg` deleted).
- **Local Machine Paths:** Zero hardcoded user directories or Chrome installation paths remain in operational scripts or docs.
- **Preserved:** All other FCIT projects, guilds, events, achievements, gallery items, CSS/animations/cursor/3D, and Vansh Baraswal's approved public profile & contact info remain untouched.
- **Git Safety:** Local modifications only — no commit, push, merge, or deployment performed.
