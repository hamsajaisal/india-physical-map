// Keeps the map working without internet. When any file changes, raise V here and the ?v= numbers in index.html.
const V = 3, NAME = 'india-physical-map-' + V;
const FILES = ['./', ...['style.css', 'relief.webp', 'india-states.js', 'map-data.js', 'content.js', 'sound.js', 'app.js'].map(f => f + '?v=' + V)];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('india-physical-map-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.open(NAME).then(c => c.match('./'))));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
