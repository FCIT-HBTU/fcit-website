# Contributing to the FCIT Website

Welcome to the **FCIT (Fraternity of Computer Science & IT)** website repository. Follow this guide to make safe, reviewable changes without breaking existing design, routes, or animations.

---

## A. Before Starting

1. Confirm you have access to the FCIT GitHub Organization repository (`fcit-website`).
2. Clone the repository:
   ```bash
   git clone https://github.com/FCIT-HBTU/fcit-website.git
   cd fcit-website
   ```
3. Install dependencies and start the local dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173/` and review [README.md](./README.md) and [docs/FOLDER_GUIDE.md](./docs/FOLDER_GUIDE.md) to locate the files for your task.

---

## B. Branch Naming

Never commit directly to `main`. Always create a new branch from the latest `main`:

```text
feature/feature-name
fix/bug-description
docs/documentation-update
```

Example:

```bash
git checkout main
git pull origin main
git checkout -b feature/new-event-section
```

---

## C. Development Guidelines

- **Pages:** Put route-level components in `src/pages/` and register routes in `src/App.jsx`.
- **Components:** Put reusable components in `src/components/common/` or `src/components/cards/`, and section-specific components in their matching folder (`home/`, `layout/`, `guilds/`, `dev-guild/`, `team/`, `textures/`).
- **Styles:** Keep CSS organized under `src/styles/{base,animations,components,pages}/`. Avoid editing global styles unnecessarily.
- **Data:** Keep structured content (events, projects, team members, announcements) inside `src/data/`.
- **Assets:** Put static images, SVGs, models, and PDFs inside `public/` and **always** wrap local paths with `assetUrl()` from `src/utils/assetUrl.js` so they work under `/fcit-website/` on GitHub Pages.
- **Animations:** Always import `gsap` and `ScrollTrigger` from `src/animations/motion.js` and clean up with `gsap.context()` / `gsap.matchMedia()` (`revert()`). Respect `prefers-reduced-motion`.
- **Shared systems:** Do not modify `QuillCursor.jsx`, `RouteErrorBoundary.jsx`, `RootLayout.jsx`, or `archive/` unless your task specifically requires it.
- **Accessibility:** Provide meaningful `alt` text on images, `rel="noopener noreferrer"` on external `target="_blank"` links, and keyboard support (`role`, `tabIndex`, `Enter`/`Space`) on any custom interactive control.
- **Dependencies:** Do not add, remove, or upgrade packages without reviewer approval.

---

## D. Before Submitting

Always run a production build and verify your working tree contains only intended changes:

```bash
npm run build
git status
```

Fix any build errors or unintended file changes before pushing.

---

## E. Pull Request Workflow

1. Stage and commit only the files relevant to your task:
   ```bash
   git add <files>
   git commit -m "Add: describe your change"
   git push origin feature/your-feature-name
   ```
2. Open a **Pull Request** targeting `main` on GitHub.
3. In the PR description, include:
   - What you changed and why.
   - Which routes or screen sizes you tested.
   - Screenshots if you changed anything visible.
4. Request review from members of the **`fcit-reviewers`** team.
5. Respond to reviewer comments and push follow-up commits to the same branch.
6. Merge **only after two distinct reviewer approvals** are granted (authors cannot approve their own PRs).
7. Once merged into `main`, GitHub Actions (`.github/workflows/deploy.yml`) automatically builds and deploys the updated website to GitHub Pages.

> **Direct pushes to `main` are blocked by the repository workflow.** All changes go through Pull Requests.
