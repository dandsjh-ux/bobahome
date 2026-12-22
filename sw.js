// Keeps the whole game on the device, so it opens with no internet. Written by tools/build.mjs.
const CACHE = 'bobahome-4547b6cc7f';
const NEED = ['./', './index.html', './build/game.js', './build/style.css'], NICE = ['./fonts/baloo2.woff2', './fonts/nunito.woff2', './manifest.webmanifest', './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
const fresh = (f) => new Request(f, { cache: 'reload' });
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.all([c.addAll(NEED.map(fresh)), ...NICE.map((f) => c.add(fresh(f)).catch(() => {}))])).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('bobahome-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))));
});
