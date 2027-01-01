# FCIT GitHub Handoff Report (Phase 8 — COMPLETED)

> **Verified Live Results:** The repository has been transferred to **`FCIT-HBTU/fcit-website`**, public visibility has been restored, all three organization teams have been created with the intended repository permissions, and **two-reviewer `main` branch protection** is active and verified live. GitHub Pages remains on `legacy` / `gh-pages` and canonical/OG/sitemap/robots URLs remain untouched per instructions.

---

## A. Organization & Repository (Verified Live)

| Item | Verified Value |
|---|---|
| Authenticated account | `VanshBaraswal22` (`Vansh Baraswal`) — `role: "admin"`, `state: "active"` in `FCIT-HBTU` |
| Organization URL | `https://github.com/FCIT-HBTU` |
| New repository URL | `https://github.com/FCIT-HBTU/fcit-website` |
| Owner | `FCIT-HBTU` (transferred from `VanshBaraswal22`, preserving full history/branches/tags/issues/PRs) |
| Visibility | **`public`** (`private: false` — restored after transfer briefly flipped it to `private`) |
| Default branch | `main` |
| Local `origin` remote | `https://github.com/FCIT-HBTU/fcit-website.git` |

---

## B. Teams & Permissions (Created & Verified Live)

| Team | URL | Repo Permission on `fcit-website` | Notes |
|---|---|---|---|
| `fcit-reviewers` | `https://github.com/orgs/FCIT-HBTU/teams/fcit-reviewers` | **`push` (Write)** | Reviews & approves PRs for the 2-reviewer rule |
| `fcit-contributors` | `https://github.com/orgs/FCIT-HBTU/teams/fcit-contributors` | **`push` (Write)** | Feature branches & PRs; cannot bypass `main` protection |
| `fcit-moderators` | `https://github.com/orgs/FCIT-HBTU/teams/fcit-moderators` | **None** (no code access) | **Manual step remaining:** assign Organization **Moderator** role in Org Settings → Moderation → Moderators |

---

## C. Branch Protection on `main` (Verified Live)

Reapplied cleanly to `FCIT-HBTU/fcit-website` after restoring public visibility:

| Setting | Verified Value |
|---|---|
| Pull requests required before merging | **Enabled** |
| Required approving reviews | **`2`** distinct reviews |
| Dismiss stale approvals on new commits | **`true`** |
| Require approval of latest reviewable push | **`true`** |
| Force pushes allowed | **`false`** (disabled) |
| Branch deletion allowed | **`false`** (disabled) |
| Enforce on admins (`enforce_admins`) | **`false`** (owner not locked out) |

---

## D. GitHub Pages & Actions Status (Intentionally Unchanged)

| Item | Verified Value |
|---|---|
| Pages URL | **`https://fcit-hbtu.github.io/fcit-website/`** |
| Pages `build_type` | **`legacy`** (`source: { branch: "gh-pages", path: "/" }`) |
| Pages `status` | `building` (rebuilding automatically after visibility changed to `public`) |
| Latest `pages-build-deployment` (`gh-pages`) | `success` (`run 43060224193`) |
| Latest `Deploy to GitHub Pages` (`main`) | `failure` (`run 43060018093` — expected while Pages is set to `legacy` / `gh-pages`) |
| Canonical / OG / `robots.txt` / `sitemap.xml` | **Unchanged** per instructions |

---

## E. Remaining Optional / Manual Tasks

1. **Assign Organization Moderator role** to the `fcit-moderators` team in `https://github.com/organizations/FCIT-HBTU/settings/interaction_limits` / Moderation → Moderators (GitHub REST API does not expose team moderator-role assignment with this token).
2. **Add real members** to `fcit-reviewers`, `fcit-contributors`, and `fcit-moderators` (and consider adding a second trusted Organization Owner for continuity).
3. **When ready to deploy local Phase 2A–8 changes:** update canonical/OG/Twitter/`robots.txt`/`sitemap.xml` URLs from `vanshbaraswal22.github.io` to `fcit-hbtu.github.io`, switch Pages Source from `gh-pages` to **GitHub Actions** (if desired), and commit/push via a Pull Request workflow.

---

## F. Preservation Confirmation

- Original backup `E:\qq - Copy\fcit_site`: **Untouched (strictly read-only)**
- Website source code, CSS, animations, assets, dependencies: **Untouched**
- Git history, branches, tags, working-tree changes: **Preserved (zero commits, zero pushes, zero resets)**
- Credentials / tokens: **Never printed or requested in chat**
