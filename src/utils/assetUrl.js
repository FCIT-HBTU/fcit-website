/**
 * Resolves a public/ asset path against Vite's BASE_URL so assets load
 * identically on localhost ('/') and GitHub Pages ('/fcit-website/').
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${normalizedBase}${normalizedPath}`;
}

export default assetUrl;
