/* Guarda el juego en el móvil para jugar sin internet y trae los casos nuevos. La versión y las imágenes están en js/lista.js. */
importScripts('js/lista.js');
const F = ['./', 'estilo.css', 'manifest.webmanifest', 'js/lista.js', 'js/escenas.js', 'js/sonido.js', 'js/retos.js', 'js/caso1.js', 'js/caso2.js', 'js/app.js', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/icono-180.png'];
/* Estos no cambian nunca: si ya están en el móvil, no se vuelven a descargar. Una imagen retocada necesita un nombre nuevo. */
const FIJOS = ['fuentes/atkinson-hyperlegible-latin-400-normal.woff2', 'fuentes/atkinson-hyperlegible-latin-700-normal.woff2', 'fuentes/grenze-gotisch-latin-600-normal.woff2', ...Object.values(IMAGENES).flat().map(n => `img/${n}.webp`)];
async function descarga() {
  const c = await caches.open(VERSION); await c.addAll(F.map(u => new Request(u, { cache: 'reload' })));
  await Promise.all(FIJOS.map(async u => { const r = await caches.match(u); return r ? c.put(u, r) : c.add(u); }));
  await self.skipWaiting();
}
self.addEventListener('install', e => e.waitUntil(descarga()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^(casos|aurora)-/.test(x) && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
