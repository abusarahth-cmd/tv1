/* ==========================================================
   Service Worker — التفعيل الشامل (v1.2.1)
   استراتيجية Network-First آمنة ومتوافقة مع Safari و Chrome
   ========================================================== */

const CACHE_NAME = 'shamel-activation-v1.3.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=1.3.1',
  './app.js?v=1.3.1',
  './manifest.json',
  './programs.json',
  './version.json',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        CORE_ASSETS.map((asset) =>
          fetch(asset, { cache: 'no-store' })
            .then((res) => {
              if (res && res.ok) return cache.put(asset, res);
            })
            .catch(() => {})
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // لا تخزّن طلبات GitHub API أو Raw في الكاش أبداً
  if (url.hostname === 'api.github.com' || url.hostname === 'raw.githubusercontent.com') {
    return;
  }

  // استراتيجية Network-First باستخدام req.url (تتجنب خطأ navigate RequestInit في Safari/Chrome)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req.url, { cache: 'no-store' })
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copy1 = networkRes.clone();
            const copy2 = networkRes.clone();
            const cleanUrl = new URL(req.url);
            cleanUrl.search = '';
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req.url, copy1);
              cache.put(cleanUrl.href, copy2);
            });
          }
          return networkRes;
        })
        .catch(() => {
          const cleanUrl = new URL(req.url);
          cleanUrl.search = '';
          return caches.match(req.url)
            .then((cached) => cached || caches.match(cleanUrl.href))
            .then((cached) => cached || caches.match('./index.html'));
        })
    );
  }
});
