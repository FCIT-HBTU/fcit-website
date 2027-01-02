# Asset Guide

All static runtime assets live inside `public/`. Vite copies them verbatim into `dist/` during `npm run build`.

## Where to Store Assets

| Asset Type | Directory |
|---|---|
| Team portraits (`.webp`) | `public/images/team/fcit/<group>/` |
| Guild cards/banners (`.webp`) | `public/images/guilds/` |
| Brand logos & campus images | `public/images/` |
| Hero & cloud parallax layers | `public/images/backgrounds/`, `public/images/clouds/` |
| Custom cursor layers | `public/assets/cursors/` |
| Dev Lab 3D model, diffuse texture, icons & fallbacks | `public/assets/dev-guild/` (`models/`, `images/`, `icons/`, `textures/`) |
| Shared guild background textures | `public/assets/guilds/` |
| Official PDF notices | `public/documents/notices/` |
| Authoring source files (`.blend`) | `public/models/` (not loaded at runtime) |

## How to Reference Assets in Code

Because production deploys to the GitHub Pages subpath **`/fcit-website/`**, do **not** use bare root-relative strings like `src="/images/..."` in JS/JSX or data files.

Use the shared helper `src/utils/assetUrl.js`:

```jsx
import { assetUrl } from '../utils/assetUrl';

<img src={assetUrl('/images/fcit-logo-circle.png')} alt="FCIT Logo" />
```

- In local development (`BASE_URL = '/'`), this resolves to `/images/fcit-logo-circle.png`.
- In production (`BASE_URL = '/fcit-website/'`), this resolves to `/fcit-website/images/fcit-logo-circle.png`.
- External URLs (`https://...`, `mailto:...`, `data:...`) pass through unchanged.
- In CSS files, Vite automatically rewrites `url("/images/...")` and `url("/assets/...")` using the configured `base` path.

## Generating Notice PDFs

To regenerate the sample official notice PDFs in `public/documents/notices/`:

```bash
node scripts/generators/generateNotices.js
```
