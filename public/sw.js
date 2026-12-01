/* LocalFood · Service Worker (necesario para que el navegador permita instalar la PWA) */
const CACHE = 'localfood-v5';
const SHELL = [
  './', './index.html', './styles.css', './pwa.css', './splash.css', './app.js', './pwa.js', './splash.js', './terms.css', './terms.js',
  './manifest.webmanifest', './assets/icon.png',
  './icons/localfood-192.png', './icons/localfood-512.png'
];

/* Se guarda cada archivo por separado: si uno no existe, el resto igual se cachea
   y el service worker se instala igual (con addAll un solo 404 lo rompía todo). */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(SHELL.map((url) => c.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Stale-while-revalidate: abre rápido desde caché y se actualiza en segundo plano */
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const net = fetch(e.request).then((res) => {
        if (res.ok) caches.open(CACHE).then((c) => c.put(e.request, res.clone()));
        return res;
      }).catch(() => cached || caches.match('./index.html'));
      return cached || net;
    })
  );
});
