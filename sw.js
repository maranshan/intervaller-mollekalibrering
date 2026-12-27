// Henter siste utgave når det er nett, og bruker den lagrede når det ikke er det.
const CACHE = 'mollekalibrering-1';
const FILES = [
  "./",
  "manifest.webmanifest",
  "ikon/ikon-192.png",
  "ikon/ikon-512.png",
  "font/barlow-condensed-latin-600-normal.woff2",
  "font/barlow-condensed-latin-700-normal.woff2",
  "font/barlow-latin-400-normal.woff2",
  "font/barlow-latin-500-normal.woff2",
  "font/barlow-latin-600-normal.woff2"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mollekalibrering-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request).then(r => { if (r.ok) { const kopi = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, kopi))); } return r; });
  const vent = new Promise((_, nei) => setTimeout(nei, 2500)); // tregt nett på treningssenteret
  e.respondWith(Promise.race([net, vent]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || net)));
});
