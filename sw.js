// Guarda la app en el móvil: se abre desde esta copia aunque no haya conexión
// (o la web esté bloqueada). Con conexión, se descarga en segundo plano la
// versión nueva, que se usará la próxima vez que se abra.
const CACHE = 'cuentas-cena-v1';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icono-180.png', './icono-192.png', './icono-512.png'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(claves =>
    Promise.all(claves.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(caches.open(CACHE).then(async cache => {
    const guardada = await cache.match(ev.request, { ignoreSearch: true });
    // no-cache: preguntar siempre a GitHub si hay versión nueva (sin esperar los 10 minutos de su caché).
    const red = fetch(ev.request, { cache: 'no-cache' })
      .then(r => { if (r.ok) cache.put(ev.request, r.clone()); return r; })
      .catch(() => guardada);
    ev.waitUntil(red.catch(() => {}));
    return guardada || red;
  }));
});
