// tshoki! service worker — caches the app shell so it opens instantly
// (including offline) after the first visit. Bump CACHE_NAME on releases
// to force clients to pick up new files.

const CACHE_NAME = 'tshoki-v3';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './camera.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle simple GET navigations/assets; let everything else
  // (e.g. camera getUserMedia, which isn't a fetch anyway) pass through.
  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          // Cache a copy of successfully fetched same-origin assets
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          // Fallback to the app shell page if offline and it's a navigation
          if (request.mode === 'navigate') return caches.match('./index.html');
        });
    })
  );
});
