const CACHE_NAME = 'nunu-talk-v7';
const BASE_PATH = new URL('./', self.registration.scope).pathname;
const scoped = path => new URL(path, self.registration.scope).pathname;
const APP_SHELL = scoped('index.html');
const OFFLINE_PAGE = scoped('offline.html');
const CORE_ASSETS = [
  BASE_PATH,
  APP_SHELL,
  scoped('styles.css'),
  scoped('app.js'),
  scoped('manifest.webmanifest'),
  scoped('icons/nunu-icon.svg'),
  scoped('icons/nunu-icon-192.png'),
  scoped('icons/nunu-icon-512.png'),
  OFFLINE_PAGE,
  scoped('legal.css'),
  scoped('privacy.html'),
  scoped('parents.html'),
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith(`${BASE_PATH}api/`)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(APP_SHELL, copy));
          return response;
        })
        .catch(async () => (await caches.match(APP_SHELL)) || caches.match(OFFLINE_PAGE))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
