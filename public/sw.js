const CACHE_NAME = 'toolverse-slice1-v8';
const APP_SHELL_URLS = [
  '/',
  '/en/',
  '/ur/',
  '/en/word-counter/',
  '/ur/word-counter/',
  '/hero_banner.jpg',
  '/slice1-manifest.json',
];

function isDevOrDynamicPath(url) {
  const p = url.pathname;
  if (
    p.startsWith('/admin') ||
    p.startsWith('/api/') ||
    p.startsWith('/preview') ||
    p.startsWith('/@') ||
    p.startsWith('/src/') ||
    p.startsWith('/node_modules/') ||
    p.startsWith('/assets/aistudio/')
  ) {
    return true;
  }
  if (/\.(ts|tsx|jsx|map)$/i.test(p)) {
    return true;
  }
  if (
    url.searchParams.has('v') ||
    url.searchParams.has('t') ||
    url.searchParams.has('import') ||
    url.searchParams.has('direct') ||
    url.searchParams.has('html-proxy')
  ) {
    return true;
  }
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_URLS)).catch(() => undefined),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept or cache admin, API, preview, or Vite dev/source modules
  if (isDevOrDynamicPath(url)) {
    return;
  }

  // Navigation requests (public locale-prefixed routes): network-first with cached shell fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cachedExact = await caches.match(req);
          if (cachedExact) return cachedExact;
          if (url.pathname.startsWith('/ur')) {
            return (await caches.match('/ur/word-counter/')) || (await caches.match('/ur/')) || (await caches.match('/'));
          }
          return (await caches.match('/en/word-counter/')) || (await caches.match('/en/')) || (await caches.match('/'));
        }),
    );
    return;
  }

  // Static public assets & manifest: network-first so fresh builds always win while offline still works
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req)),
  );
});
