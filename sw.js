// Bump VERSION whenever you change any file below, so phones pick up the new copy.
const VERSION = 'v1';
const SHELL = 'shell-' + VERSION;
const MAPS = 'maps'; // trail map saved by the app; kept across versions
const FILES = ['./', 'index.html', 'calibration.js', 'aerial.jpg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('shell-') && k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/saved-map/')) {
    // Local aliases for the resort's image (see saveMap in index.html)
    e.respondWith(caches.open(MAPS).then(c => c.match(u.origin + u.pathname)).then(r => r || new Response('', { status: 404 })));
    return;
  }
  e.respondWith(caches.open(SHELL).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
