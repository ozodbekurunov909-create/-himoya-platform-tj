export type PwaInstallAvailability =
  | 'installed'
  | 'prompt-available'
  | 'ios-manual'
  | 'chrome-manual';

const SENSITIVE_PATH_PATTERNS: readonly RegExp[] = [
  /\/api\//i,
  /\/auth\b/i,
  /\/token\b/i,
  /\/session\b/i,
  /\/passport/i,
  /\/confidential/i,
  /\/cases?\b/i,
  /\/upload/i,
];

const SENSITIVE_QUERY_KEYS: readonly string[] = [
  'token',
  'auth',
  'pin',
  'passport',
  'secret',
  'password',
  'session',
];

/**
 * Ensures passport data, confidential reports, auth tokens, and API calls
 * are strictly excluded from Service Worker CacheStorage.
 */
export function shouldNeverCacheUrl(rawUrl: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl, 'https://himoya.local');
  } catch {
    return true;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return true;
  }

  if (SENSITIVE_PATH_PATTERNS.some((rx) => rx.test(parsed.pathname))) {
    return true;
  }

  for (const key of parsed.searchParams.keys()) {
    const normalized = key.toLowerCase();
    if (SENSITIVE_QUERY_KEYS.some((sensitive) => normalized.includes(sensitive))) {
      return true;
    }
  }

  return false;
}

/**
 * Normalizes a base path so manifest start_url/scope/id align cleanly
 * across `/` (dev) and `/-himoya-platform/` (GitHub Pages production).
 */
export function normalizeBasePath(basePath: string): string {
  const trimmed = basePath.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Determines whether a navigation pathname targets the SPA entry shell
 * versus an explicit offline page or another non-shell URL.
 */
export function classifyNavigationTarget(
  pathname: string,
  basePath: string
): 'shell' | 'offline' | 'other' {
  const normalizedBase = normalizeBasePath(basePath);
  const offlinePath = `${normalizedBase}offline.html`;
  if (pathname === offlinePath || pathname === '/offline.html') {
    return 'offline';
  }

  const indexPath = `${normalizedBase}index.html`;
  const baseNoTrailing =
    normalizedBase.length > 1 ? normalizedBase.slice(0, -1) : '/';

  if (
    pathname === normalizedBase ||
    pathname === baseNoTrailing ||
    pathname === indexPath ||
    pathname === '/' ||
    pathname === '/index.html'
  ) {
    return 'shell';
  }

  return 'other';
}

export function resolveInstallAvailability(params: {
  isInstalled: boolean;
  hasDeferredPrompt: boolean;
  isIOS: boolean;
}): PwaInstallAvailability {
  if (params.isInstalled) {
    return 'installed';
  }
  if (params.hasDeferredPrompt) {
    return 'prompt-available';
  }
  if (params.isIOS) {
    return 'ios-manual';
  }
  return 'chrome-manual';
}

/**
 * Determines whether the client currently reports online connectivity,
 * defaulting to true when navigator is unavailable outside browser contexts.
 */
export function resolveOnlineGuardState(
  navigatorOnline: boolean | undefined
): boolean {
  if (typeof navigatorOnline !== 'boolean') {
    return true;
  }
  return navigatorOnline;
}
