# Repository Organisation Report — FCIT Website

- **Date:** 2027-01-02
- **Objective:** Improve maintainability and junior discoverability, remove machine-specific absolute paths from scripts/reports, and preserve all approved public FCIT member/project information and existing website behavior.

## 1. Original Structure (Changes Highlighted)
- `scripts/` — flat directory containing 11 mixed testing, screenshot, and generator scripts (10 with hardcoded Windows user/artifact paths).
- `docs/` — contained 2 top-level audit reports (`ASSET_CLEANUP_REPORT.md`, `CODEBASE_INSPECTION_REPORT.md`) with local absolute directory strings.
- `README.md` — outdated starter README that still claimed "no WebGL, Three.js, or animation libraries".

## 2. Final Folder Structure
- `scripts/testing/` — `checkBrowserError.mjs`, `testGlobalButterfly.mjs`, `testGuildRedesign.mjs`, `testIntroAndBanner.mjs`, `verifyBannerAndAutoplay.mjs`, `verifyBothPagesGuilds.mjs`, `verifyButterflyCursor.mjs`
- `scripts/screenshots/` — `captureAtlasGuilds.mjs`, `captureCentered.mjs`, `captureGuildAnimations.mjs`
- `scripts/generators/` — `generateNotices.js`
- `docs/README.md`, `docs/PROJECT_STRUCTURE.md`, `docs/DEVELOPMENT_GUIDE.md`, `docs/ASSET_GUIDE.md`, `docs/DEPLOYMENT.md`, `docs/REPOSITORY_ORGANISATION_REPORT.md`
- `docs/reports/` — `ASSET_CLEANUP_REPORT.md`, `CODEBASE_INSPECTION_REPORT.md`
- `src/` and `public/` — preserved unchanged (already logically organised).

## 3. References & Machine-Specific Paths Updated
- `scripts/generators/generateNotices.js`: updated `noticesDir` from `../public/documents/notices` to `../../public/documents/notices`.
- All 10 `.mjs` scripts in `scripts/testing/` and `scripts/screenshots/`:
  - Replaced hardcoded user-specific artifact directories with `path.join(os.tmpdir(), 'fcit-website-artifacts')` + `fs.mkdirSync(..., { recursive: true })`.
  - Replaced `(process.env.TEMP || 'C:/temp')` with `os.tmpdir()`.
  - Made `CHROME` executable lookup cross-platform via `process.env.CHROME_PATH` with platform defaults (`win32`, `darwin`, Linux).
- `docs/reports/ASSET_CLEANUP_REPORT.md` & `docs/reports/CODEBASE_INSPECTION_REPORT.md`: replaced local workspace/quarantine directory paths with `<project-root>` and `<external-quarantine-dir>`.

## 4. Public Information Preserved
- Vansh Baraswal's public profile, branch, academic year, portrait, and FCIT Development Lead role remain untouched (`src/data/teamPageData.js`, `src/data/guildsDetailedData.js`).
- All public FCIT member names, photos, emails, socials, and official contact info remain intact. *(Note: GridSage AI project content was subsequently removed in the final cleanup; see `docs/FINAL_CLEANUP_REPORT.md`.)*

## 5. Files Intentionally Left Unchanged
- All files in `src/`, `public/`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, and `.github/workflows/deploy.yml`.

## 6. Verification
- Residual local machine path scan & `npm run build` executed cleanly (results summarised in final output).
- Zero Git commits, pushes, merges, or deployments performed as instructed.
