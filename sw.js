/* ==========================================================
   Service Worker — التفعيل الشامل (الإصدار 1 / v1.0.0)
   استراتيجية Network-First للتحديث التلقائي الفوري + العمل أوفلاين
   ========================================================== */

const CACHE_NAME = 'shamel-activation-v1.0.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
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

  // استراتيجية Network-First لملفات التطبيق: أحدث نسخة دائماً عند توفر الإنترنت، والكاش عند الأوفلاين
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copy = networkRes.clone();
            const cleanUrl = new URL(req.url);
            cleanUrl.search = '';
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanUrl.href, copy));
          }
          return networkRes;
        })
        .catch(() => {
          const cleanUrl = new URL(req.url);
          cleanUrl.search = '';
          return caches.match(cleanUrl.href).then((cached) => cached || caches.match('./index.html'));
        })
    );
  }
});
