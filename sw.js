// Gör att appen kan öppnas även utan täckning (visar senast hämtade version).
const CACHE = 'lofsdalen-v2';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/lofsdalen/', '/lofsdalen/manifest.json', '/lofsdalen/icon-192.png', '/lofsdalen/icon-512.png'])).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const kopia = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, kopia)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('/lofsdalen/')))
  );
});
