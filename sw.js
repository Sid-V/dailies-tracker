// Network-first for the app shell so updates show up immediately; cache is the offline fallback.
const CACHE = 'dailies-v2';
const SHELL = [
  './',
  'index.html',
  'style.css',
  'manifest.webmanifest',
  'js/app.js',
  'js/dates.js',
  'js/github.js',
  'js/local.js',
  'js/model.js',
  'js/stats.js',
  'icons/icon.svg',
  'atlas/',
  'atlas/index.html',
  'atlas/style.css',
  'atlas/app.js',
  'atlas/map.js',
  'atlas/progress.js',
  'atlas/sync.js',
  'atlas/wiki.js',
  'atlas/data/core.js',
  'atlas/data/level1.js',
  'atlas/data/level2.js',
  'atlas/data/level3.js',
  'atlas/data/links.js',
  'atlas/vendor/d3.min.js',
  'atlas/vendor/topojson-client.min.js',
  'atlas/vendor/world-50m.js',
  'atlas/vendor/fonts/eb-garamond-latin-400-normal.woff2',
  'atlas/vendor/fonts/eb-garamond-latin-400-italic.woff2',
  'atlas/vendor/fonts/eb-garamond-latin-600-normal.woff2',
  'atlas/vendor/fonts/eb-garamond-latin-ext-400-normal.woff2',
  'atlas/vendor/fonts/eb-garamond-vietnamese-400-normal.woff2',
  'atlas/vendor/fonts/im-fell-english-latin-400-normal.woff2',
  'atlas/vendor/fonts/im-fell-english-latin-400-italic.woff2',
  'atlas/vendor/fonts/im-fell-english-sc-latin-400-normal.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))),
  );
});
