/**
 * Resolves a public asset path cleanly against Vite's configured BASE_URL.
 */
export function getPublicAssetUrl(assetPath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${normalizedBase}${normalizedPath}`;
}
