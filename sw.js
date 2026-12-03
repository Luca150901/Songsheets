// Song Sheets – Offline-Speicher für die App-Dateien.
// Bei jeder neuen Version der App VERSION erhöhen, damit alle Geräte die Änderung bekommen.
const VERSION = 'songsheets-v1';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './fonts/open-sans-latin-400-normal.woff2', './fonts/open-sans-latin-600-normal.woff2',
  './fonts/open-sans-latin-700-normal.woff2', './fonts/open-sans-latin-800-normal.woff2',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Seite: erst Netz (damit Updates ankommen), sonst Offline-Kopie.
// Schriften und Icons: Offline-Kopie, sonst Netz.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
