export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === './' || raw === '.') {
    return '/';
  }
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(assetPath: string): string {
  if (/^(https?:|data:|blob:)/i.test(assetPath)) {
    return assetPath;
  }
  const cleanAsset = assetPath.replace(/^\/+/, '');
  const rawBase = import.meta.env.BASE_URL || '/';
  if (rawBase === './' || rawBase === '.') {
    return `./${cleanAsset}`;
  }
  return `${getBasePath()}${cleanAsset}`;
}
