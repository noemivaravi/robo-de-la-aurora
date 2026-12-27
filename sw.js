/* Guarda el juego en el móvil para jugar sin internet. Al cambiar algo, sube el número. */
const V = 'aurora-2';
const F = ['./', 'estilo.css', 'manifest.webmanifest', 'js/escenas.js', 'js/caso1.js', 'js/sonido.js', 'js/app.js', 'fuentes/atkinson-hyperlegible-latin-400-normal.woff2', 'fuentes/atkinson-hyperlegible-latin-700-normal.woff2', 'fuentes/grenze-gotisch-latin-600-normal.woff2', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/icono-180.png', ...['porton', 'torre', 'sala', 'garita', 'scriptorium', 'capilla', 'cripta', 'campanario', 'luz', 'capitular', 'portada', 'final', 'retratos'].map(n => `img/${n}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('aurora-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
