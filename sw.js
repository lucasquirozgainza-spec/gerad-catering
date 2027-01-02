/* Gurú · la app instalada abre al instante, aunque el internet sea lento o no haya señal.
   Cada versión publicada guarda sus propios archivos en el teléfono; al llegar una versión nueva
   se descarga en segundo plano y la anterior se borra entera, así nunca se mezclan. */
const V = '202701021248';
const CACHE = 'guru-' + V;
// Archivos que usa la pantalla de carga y la cabecera (además de todo lo que nombra portal.html)
const EXTRA = ['assets/logo-anim.webp', 'assets/logo-final.png', 'assets/logo-guru.png', 'assets/logo-guru-marfil.png', 'manifest.json'];

// Lee portal.html y guarda todo lo que necesita para abrir sin internet
async function precache() {
  const c = await caches.open(CACHE);
  const res = await fetch('portal.html', { cache: 'reload' });
  if (!res.ok) throw new Error('portal ' + res.status);
  const html = await res.clone().text();
  await c.put('portal.html', res);
  const urls = new Set();
  html.replace(/(?:src|href)="([^"#:]+)"/g, (_, u) => { if (!/^(\/\/|data:|mailto:|assets\/inicio\/)/.test(u) && u !== 'portal.html') urls.add(u); });
  EXTRA.forEach((u) => urls.add(u + (u.startsWith('assets/logo') ? '?v=' + V : '')));
  const css = [];
  await Promise.all([...urls].map((u) => fetch(u, { cache: 'reload' }).then(async (r) => {
    if (!r.ok) return;
    if (/\.css(\?|$)/.test(u)) css.push([u, await r.clone().text()]);
    await c.put(u, r);
  }).catch(() => 0)));
  // Fuentes y fondos que nombran los estilos
  const more = new Set();
  css.forEach(([u, t]) => t.replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g, (_, f) => { if (!/^(data:|https?:|#)/.test(f)) more.add(new URL(f, self.location.origin + self.location.pathname.replace(/[^/]*$/, '') + u).href); }));
  await Promise.all([...more].map((u) => fetch(u, { cache: 'reload' }).then((r) => (r.ok ? c.put(u, r) : 0)).catch(() => 0)));
}

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(precache().catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))); // versiones anteriores: fuera
  await self.clients.claim();
})()));

const local = (url) => url.origin === self.location.origin;
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (!local(url)) return; // datos de Supabase y fotos de almacenamiento: siempre del servidor
  const path = url.pathname;
  // El portal: se abre al instante con la versión guardada; si todavía no hay, del servidor
  if (r.mode === 'navigate' && path.endsWith('/portal.html')) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      // Si la página pide una versión más nueva que la guardada (la actualización automática), va directo al servidor
      const pide = url.searchParams.get('v');
      const hit = pide && pide !== V ? null : await c.match('portal.html');
      if (hit) return hit;
      const res = await fetch(r, { cache: 'no-cache' });
      if (res.ok) c.put('portal.html', res.clone());
      return res;
    })());
    return;
  }
  // Otras páginas (la web pública) y version.json: siempre lo último del servidor
  if (r.mode === 'navigate' || path.endsWith('/version.json')) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).catch(() => caches.match(r, { ignoreSearch: true }).then((x) => x || Response.error())));
    return;
  }
  // Archivos (código, estilos, fuentes, logos, fotos): de lo guardado; lo que falte se baja y se guarda
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r);
    if (hit) return hit;
    const res = await fetch(r);
    if (res.ok && res.type === 'basic') c.put(r, res.clone());
    return res;
  })());
});
