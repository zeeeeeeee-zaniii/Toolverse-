const CACHE_NAME = 'toolkorahub-v25';
const APP_SHELL_URLS = [
  '/',
  '/en/',
  '/ur/',
  '/en/word-counter/',
  '/ur/word-counter/',
  '/logo.webp',
  '/boot.js',
  '/gtag-init.js',
  '/site.webmanifest',
  '/site-ur.webmanifest',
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

// The SPA fallback answers missing asset URLs with index.html (200), e.g. a
// stale page asking for a previous build's CSS. Caching that HTML under a
// .css/.js URL leaves the site unstyled, so only cache matching types.
function hasExpectedType(url, res) {
  const type = res.headers.get('content-type') || '';
  if (/\.css$/i.test(url.pathname)) return type.includes('text/css');
  if (/\.(js|mjs)$/i.test(url.pathname)) return type.includes('javascript');
  if (/\.(json|webmanifest)$/i.test(url.pathname)) return type.includes('json');
  return !type.includes('text/html');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    // DEC-140 (F-66): precache resiliently — one missing URL must not
    // discard the whole shell (cache.addAll is atomic).
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(APP_SHELL_URLS.map((u) => cache.add(u))),
    ),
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
          // DEC-140: offline fallback is the language homepage, never a
          // different tool pretending to be the requested page.
          if (url.pathname.startsWith('/ur')) {
            return (await caches.match('/ur/')) || (await caches.match('/'));
          }
          return (await caches.match('/en/')) || (await caches.match('/'));
        }),
    );
    return;
  }

  // Static public assets & manifest: network-first so fresh builds always win while offline still works.
  // Hashed /assets/ files bypass the HTTP cache so a poisoned immutable entry
  // from a deploy race can never be served again.
  const isHashedAsset = url.pathname.startsWith('/assets/');
  if (isHashedAsset) {
    // DEC-140: hashed filenames are immutable; cache-first is correct
    // and makes repeat/offline loads fast. Type check still guards
    // against caching SPA-fallback HTML under an asset URL.
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached && hasExpectedType(url, cached)) return cached;
        return fetch(req).then(async (res) => {
          if (res.ok && hasExpectedType(url, res)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      }),
    );
    return;
  }
  event.respondWith(
    fetch(req)
      .then(async (res) => {
        if (res.ok && hasExpectedType(url, res)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return res;
        }
        // Wrong type (SPA fallback HTML for a missing asset): never cache it,
        // drop any poisoned entry, and fall back to a good cached copy if any.
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(req);
        if (cached && hasExpectedType(url, cached)) return cached;
        await cache.delete(req);
        return res;
      })
      .catch(() => caches.match(req)),
  );
});
