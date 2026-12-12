const CACHE_NAME = 'advent-calendar-v2';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/js/api.js',
  '/js/state.js',
  '/js/storage.js',
  '/js/ui.js',
  '/js/dateLock.js',
  '/js/minigame.js',
  '/data/questions.fallback.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(networkFirst(request, url));
});

async function networkFirst(request, url) {
  const isApi = url.pathname === '/questions' || url.pathname.startsWith('/progress');

  try {
    const response = await fetch(request);
    if (response.ok && !isApi) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    if (url.pathname === '/questions') {
      const fallback = await caches.match('/data/questions.fallback.json');
      if (fallback) return fallback;
    }

    if (isApi) return Response.error();

    const cached = await caches.match(request);
    if (cached) return cached;

    if (request.mode === 'navigate') {
      const shell = await caches.match('/index.html');
      if (shell) return shell;
    }

    return Response.error();
  }
}
