// Mỗi lần sửa bất kỳ file nào của game, tăng số này để các máy đã cài nhận bản mới.
const VER = 'keo-khoi-1';
const FILES = ['./', 'index.html', 'art.js', 'game.js', 'app.js', 'three.min.js', 'manifest.webmanifest', 'fonts/baloo2-latin.woff2', 'fonts/baloo2-vietnamese.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VER).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('keo-khoi-') && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VER).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
