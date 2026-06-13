const CACHE_NAME = 'philosopheria-cache-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './scripts.js',
  './schools.html',
  './timeline.html',
  './concepts.html',
  './quotes.html',
  './explore.html',
  './compare.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './philosopher-profiles/philosopher-styles.css'
];

// Install Event - Pre-cache core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Pre-caching core assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Clearing old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Serve cached content if offline or dynamic caching on-visit
self.addEventListener('fetch', event => {
  // Only handle GET requests and ignore chrome-extension URLs
  if (event.request.method !== 'GET' || event.request.url.startsWith('chrome-extension:')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        // Fetch fresh copy in the background (stale-while-revalidate style)
        fetch(event.request)
          .then(networkResponse => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, networkResponse);
              });
            }
          })
          .catch(() => { /* Ignore background update failures when offline */ });
        return cachedResponse;
      }

      // If not in cache, fetch from network and cache dynamically
      return fetch(event.request)
        .then(networkResponse => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });

          return networkResponse;
        })
        .catch(() => {
          // If network fails and request is an HTML page, we can show an offline fallback if we want.
          // Since the core files are pre-cached, most visits will hit the cache.
          console.log('[Service Worker] Fetch failed, offline mode active.');
        });
    })
  );
});
