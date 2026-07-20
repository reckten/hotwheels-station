// Minimal offline shell caching. Bump CACHE_NAME on any precached-file change
// to force clients to pick up the new version.
var CACHE_NAME = 'otm-cache-v2';

var PRECACHE_URLS = [
  './',
  './index.html',
  './stations.html',
  './station.html',
  './submit.html',
  './about.html',
  './404.html',
  './css/style.css',
  './js/main.js',
  './js/stations.js',
  './js/station-detail.js',
  './js/submit.js',
  './data/stations.json',
  './manifest.json',
  './icons/icon.svg',
  './icons/logo.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE_URLS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) { return key !== CACHE_NAME; })
          .map(function (key) { return caches.delete(key); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      var networkFetch = fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            var responseClone = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(request, responseClone); });
          }
          return response;
        })
        .catch(function () {
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return cached;
        });

      return cached || networkFetch;
    })
  );
});
