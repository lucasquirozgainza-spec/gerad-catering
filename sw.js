/* Gurú · trabajador mínimo: permite instalar el portal como app y hace que la app instalada
   siempre abra la versión publicada (revisa la página con el servidor en cada apertura). No guarda nada. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  const path = new URL(r.url).pathname;
  if (r.mode === 'navigate' || path.endsWith('/version.json') || path.endsWith('/config.js')) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).catch(() => fetch(r)));
  }
});
