/**
 * Resolve a root-relative public asset path against Vite's configured BASE_URL.
 * Ensures public assets work both in local dev ('/') and on subpath deployments
 * such as GitHub Pages ('/fcit-website/').
 */
export function assetUrl(path) {
  if (!path || typeof path !== 'string') return path;
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (path.startsWith(normalizedBase)) return path;
  return path.startsWith('/') ? `${normalizedBase}${path.slice(1)}` : `${normalizedBase}${path}`;
}

export default assetUrl;
