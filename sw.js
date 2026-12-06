/* Lightweight cache for the static GitHub Pages app. */
const CACHE_NAME = 'crimea-path-v3';
const APP_ROOT = self.registration.scope;
const EMBLEM_URL = new URL('assets/coat.svg', APP_ROOT).href;
const MAP_URL = new URL('assets/crimea-map.png', APP_ROOT).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([APP_ROOT, EMBLEM_URL, MAP_URL]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request, { cache: 'no-store' }).then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_ROOT, response.clone());
        }
        return response;
      }).catch(async () => (await caches.match(request)) || (await caches.match(APP_ROOT)))
    );
    return;
  }

  if (request.url === EMBLEM_URL || request.url === MAP_URL) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      })
    );
  }
});
