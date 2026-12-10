// 2027 Engine: works with no signal. Network first so new posts show right away.
const VERSION = 'engine-202612101623';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'data.enc', 'feed.enc', 'logo-white.png', 'eho-light.png', 'img/icon-192.png', 'img/icon-512.png', 'img/apple-touch-icon.png',
  'fonts/Archivo-400.ttf', 'fonts/Archivo-500.ttf', 'fonts/Archivo-600.ttf', 'fonts/Archivo-700.ttf', 'fonts/Archivo-800.ttf', 'fonts/ZillaSlab-700.ttf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('engine-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); const key = u.pathname.endsWith('.enc') ? u.origin + u.pathname : e.request;
  const same = u.origin === self.location.origin;
  e.respondWith((same ? fetch(u.href, {cache: 'no-cache', credentials: 'same-origin'}) : fetch(e.request)).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(key, c)); } return r; })
    .catch(() => caches.match(key, {ignoreSearch: true}).then(m => m || caches.match('index.html'))));
});
