# Animations & Custom Cursor Guide

## Overview

The FCIT website uses a layered motion architecture that respects `prefers-reduced-motion: reduce`:

1. **GSAP + ScrollTrigger (`src/animations/motion.js`)**
   - Centralizes `gsap.registerPlugin(ScrollTrigger)`.
   - Used by `HomePage.jsx` (pinned hero curtain reveal, about photo clip reveal, section headers), `HomeAboutIntro.jsx`, `HomeAnnouncementsStrip.jsx`, `HomeEventsMoments.jsx`, `HomeGuilds.jsx`, `HomeFeaturedProjects.jsx`, and `AtmosphericHero.jsx`.
   - New GSAP animations should import `{ gsap, ScrollTrigger }` from `src/animations/motion.js` and use `gsap.context()` with `ctx.revert()` in cleanup.

2. **Custom Scroll Hooks (`src/hooks/`)**
   - `useRevealObserver.js` — Uses `IntersectionObserver` to add reveal classes as sections enter the viewport. Re-runs cleanly on route change via `location.pathname`.
   - `useScrollProgress.js` — Updates the thin top scroll progress indicator using `requestAnimationFrame` + passive scroll listeners.

3. **CSS Keyframes & Transitions (`src/styles/animations/`)**
   - `animations.css` — Shared reveal rules, editorial transitions, quill cursor styling, and `prefers-reduced-motion` overrides.
   - `navbarEntrance.css` — One-time editorial entrance sequence coordinated with `introState.js`.
   - `homeEventsMomentsAnimation.css` — Homepage events & moments entrance/hover choreography.
   - `src/styles/components/guildDropdown.css` — Smooth Working Guilds dropdown (`320ms` open / `240ms` close, `cubic-bezier(0.22, 1, 0.36, 1)`, `45ms` item stagger).

4. **Interactive Guild Stages (`src/components/guilds/worlds/`)**
   - Pure 2D SVG/Canvas interactive environments for each guild (`DevGuildWorld`, `IntelligenceGuildWorld`, `AlgoCrewWorld`, `FusionXWorld`).

5. **Antique-Gold Quill Cursor (`src/components/common/QuillCursor.jsx`)**
   - Mounted once globally inside `RootLayout.jsx`.
   - Activates **only** on fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`) after the body image loads; falls back gracefully to the system cursor on touch devices or load failure.
   - **Separated layers:**
     - `public/assets/cursors/fcit-quill-body.png` (`112×144`, displayed at **`33×42px`**, `z-index: 2`) — static antique-gold nib, collar rings, and stem.
     - `public/assets/cursors/fcit-quill-ribbon.png` (`115×58`, rendered on a supersampled `<canvas>` at `z-index: 1`) — exact original burgundy silk ribbon emerging seamlessly from behind the collar/stem.
   - **Exact tip hotspot:** `(0.4px, 0.2px)` used for both `translate3d` positioning and `transform-origin` so hover scale (`1.07×`) and click compression (`0.93×`) never shift the tip.
   - **Spring-physics silk animation:** 10-node spring-damper chain interpolated across 22 overlapping vertical slices, combining delayed mouse-velocity drag with subtle multi-harmonic breeze ripples. Pinned rigidly at the collar (`u = 0`).
   - **Performance & accessibility:** Zero React state updates on `pointermove`, pauses when the tab is hidden or hovering editable text inputs (`cursor: text` preserved), and renders statically under `prefers-reduced-motion: reduce`.
