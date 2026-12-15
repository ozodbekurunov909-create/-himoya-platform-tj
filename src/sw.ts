import {classifyNavigationTarget, shouldNeverCacheUrl} from './pwa/pwaLogic';

interface ManifestEntry {
  url: string;
  revision: string | null;
}

interface SwExtendableEvent extends Event {
  waitUntil(promise: Promise<unknown>): void;
}

interface SwFetchEvent extends SwExtendableEvent {
  readonly request: Request;
  respondWith(response: Promise<Response> | Response): void;
}

interface SwPushEvent extends SwExtendableEvent {
  readonly data: {
    json?: () => unknown;
    text?: () => string;
  } | null;
}

interface SwNotificationClickEvent extends SwExtendableEvent {
  readonly notification: {
    close(): void;
    data?: {url?: string};
  };
}

interface SwWindowClient {
  url: string;
  focus(): Promise<unknown>;
  navigate?(url: string): Promise<unknown>;
}

interface SwScope {
  __WB_MANIFEST: Array<ManifestEntry | string>;
  location: Location;
  registration: {
    scope: string;
    showNotification(
      title: string,
      options?: {
        body?: string;
        icon?: string;
        badge?: string;
        tag?: string;
        data?: {url?: string};
      }
    ): Promise<void>;
  };
  skipWaiting(): Promise<void>;
  clients: {
    claim(): Promise<void>;
    matchAll(options?: {
      type?: 'window';
      includeUncontrolled?: boolean;
    }): Promise<SwWindowClient[]>;
    openWindow(url: string): Promise<SwWindowClient | null>;
  };
  addEventListener(
    type: 'install' | 'activate',
    listener: (event: SwExtendableEvent) => void
  ): void;
  addEventListener(
    type: 'fetch',
    listener: (event: SwFetchEvent) => void
  ): void;
  addEventListener(
    type: 'message',
    listener: (event: MessageEvent) => void
  ): void;
  addEventListener(
    type: 'push',
    listener: (event: SwPushEvent) => void
  ): void;
  addEventListener(
    type: 'notificationclick',
    listener: (event: SwNotificationClickEvent) => void
  ): void;
}

declare global {
  interface Window {
    __WB_MANIFEST?: Array<ManifestEntry | string>;
  }
}

const sw = self as unknown as SwScope;

const CACHE_VERSION = 'v1';
const PRECACHE_NAME = `himoya-precache-${CACHE_VERSION}`;
const RUNTIME_STATIC_CACHE = `himoya-static-${CACHE_VERSION}`;
const RUNTIME_FONTS_CACHE = `himoya-fonts-${CACHE_VERSION}`;

const MANIFEST_ENTRIES = self.__WB_MANIFEST || [];

function getBasePathname(): string {
  try {
    return new URL(sw.registration.scope).pathname;
  } catch {
    return '/';
  }
}

function getShellUrl(): string {
  return `${getBasePathname()}index.html`;
}

function getOfflineUrl(): string {
  return `${getBasePathname()}offline.html`;
}

function resolvePrecacheUrls(): string[] {
  const base = getBasePathname();
  const urls = new Set<string>([
    getOfflineUrl(),
    `${base}pwa-192x192.png`,
    `${base}assets/aistudio/1797097239253_e80ab1d5.jpg`,
  ]);

  for (const entry of MANIFEST_ENTRIES) {
    const rawUrl = typeof entry === 'string' ? entry : entry.url;
    const normalized = rawUrl.startsWith('/') ? rawUrl : `${base}${rawUrl}`;
    if (!shouldNeverCacheUrl(normalized)) {
      urls.add(normalized);
    }
  }

  return Array.from(urls);
}

function isStaticAssetRequest(url: URL): boolean {
  return /\.(?:js|css|png|jpg|jpeg|svg|webp|ico|woff|woff2|webmanifest)$/i.test(
    url.pathname
  );
}

function isFontHost(url: URL): boolean {
  return (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  );
}

async function matchOfflinePage(): Promise<Response> {
  const cached = await caches.match(getOfflineUrl(), {ignoreSearch: true});
  if (cached) {
    return cached;
  }
  return new Response(
    '<!doctype html><html lang="tg"><meta charset="utf-8"><title>ҲИМОЯ — Офлайн</title><body style="font-family:sans-serif;padding:24px;background:#f7f9f8;color:#11241d"><h1>ҲИМОЯ — Офлайн</h1><p>Пайваст ба интернет дастрас нест. Лутфан баъдтар кӯшиш кунед.</p></body></html>',
    {
      status: 503,
      headers: {'Content-Type': 'text/html; charset=utf-8'},
    }
  );
}

sw.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE_NAME);
      const urls = resolvePrecacheUrls();
      await Promise.all(
        urls.map(async (url) => {
          try {
            const response = await fetch(new Request(url, {cache: 'reload'}));
            if (response.ok) {
              await cache.put(url, response);
            }
          } catch {
            // Individual non-critical miss during install should not abort offline fallback setup
          }
        })
      );
    })()
  );
});

sw.addEventListener('activate', (event) => {
  const activeCaches = new Set([
    PRECACHE_NAME,
    RUNTIME_STATIC_CACHE,
    RUNTIME_FONTS_CACHE,
  ]);

  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          if (key.startsWith('himoya-') && !activeCaches.has(key)) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      );
      await sw.clients.claim();
    })()
  );
});

sw.addEventListener('message', (event) => {
  if (
    event.data &&
    typeof event.data === 'object' &&
    (event.data as {type?: string}).type === 'SKIP_WAITING'
  ) {
    void sw.skipWaiting();
  }
});

sw.addEventListener('fetch', (event) => {
  const {request} = event;

  // Never cache non-GET requests or requests carrying authorization headers
  if (request.method !== 'GET' || request.headers.has('Authorization')) {
    return;
  }

  // Never cache sensitive endpoints, tokens, passport/confidential routes
  if (shouldNeverCacheUrl(request.url)) {
    return;
  }

  const requestUrl = new URL(request.url);

  // Navigation requests: network-first for fresh updates, shell/offline fallback
  if (request.mode === 'navigate') {
    const target = classifyNavigationTarget(
      requestUrl.pathname,
      getBasePathname()
    );

    event.respondWith(
      (async () => {
        if (target === 'offline') {
          try {
            const netOffline = await fetch(request);
            if (netOffline.ok) return netOffline;
          } catch {
            // Fall back to cached offline.html
          }
          return matchOfflinePage();
        }

        try {
          const networkResponse = await fetch(request);
          if (
            networkResponse.ok &&
            networkResponse.type === 'basic' &&
            target === 'shell'
          ) {
            const cache = await caches.open(PRECACHE_NAME);
            void cache.put(getShellUrl(), networkResponse.clone());
          }
          return networkResponse;
        } catch {
          if (target === 'shell') {
            const cachedShell =
              (await caches.match(getShellUrl(), {ignoreSearch: true})) ||
              (await caches.match(getBasePathname(), {ignoreSearch: true}));
            if (cachedShell) {
              return cachedShell;
            }
          }
          return matchOfflinePage();
        }
      })()
    );
    return;
  }

  // Google Fonts: Cache-first into bounded font cache
  if (isFontHost(requestUrl)) {
    event.respondWith(
      (async () => {
        const cachedFont = await caches.match(request);
        if (cachedFont) {
          return cachedFont;
        }
        const response = await fetch(request);
        if (response.ok || response.type === 'opaque') {
          const cache = await caches.open(RUNTIME_FONTS_CACHE);
          void cache.put(request, response.clone());
        }
        return response;
      })()
    );
    return;
  }

  // Same-origin static assets: Cache-first from precache/static runtime cache
  if (
    requestUrl.origin === sw.location.origin &&
    isStaticAssetRequest(requestUrl)
  ) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) {
          return cached;
        }
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') {
          const cache = await caches.open(RUNTIME_STATIC_CACHE);
          void cache.put(request, response.clone());
        }
        return response;
      })()
    );
  }
});

sw.addEventListener('push', (event) => {
  const base = getBasePathname();
  let title = 'ҲИМОЯ — Огоҳиномаи расмӣ';
  let body = 'Маводи нави тасдиқшуда дар платформаи «ҲИМОЯ» нашр шуд.';
  let tag = 'himoya-push-alert';
  let targetUrl = `${base}#/awareness`;

  if (event.data) {
    try {
      const parsed = event.data.json?.() as {
        notification?: {title?: string; body?: string; tag?: string};
        data?: {url?: string};
        title?: string;
        body?: string;
        tag?: string;
      };
      title = parsed?.notification?.title || parsed?.title || title;
      body = parsed?.notification?.body || parsed?.body || body;
      tag = parsed?.notification?.tag || parsed?.tag || tag;
      if (parsed?.data?.url) {
        targetUrl = parsed.data.url;
      }
    } catch {
      const rawText = event.data.text?.();
      if (rawText && rawText.trim()) {
        body = rawText.trim();
      }
    }
  }

  event.waitUntil(
    sw.registration.showNotification(title, {
      body,
      icon: `${base}pwa-192x192.png`,
      badge: `${base}pwa-192x192.png`,
      tag,
      data: {url: targetUrl},
    })
  );
});

sw.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const base = getBasePathname();
  const destination = event.notification.data?.url || `${base}#/awareness`;

  event.waitUntil(
    (async () => {
      const windowClients = await sw.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });
      for (const client of windowClients) {
        if ('focus' in client) {
          await client.focus();
          if (typeof client.navigate === 'function') {
            await client.navigate(destination).catch(() => {});
          }
          return;
        }
      }
      await sw.clients.openWindow(destination);
    })()
  );
});
