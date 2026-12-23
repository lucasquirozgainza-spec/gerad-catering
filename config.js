/* Evita que otra página muestre el portal dentro de un marco para engañar clics (clickjacking) */
if (window.top !== window.self) { try { window.top.location.replace(window.location.href); } catch { document.documentElement.style.visibility = 'hidden'; } }
/* Conexión con la base de datos (Supabase). La clave «publishable» es pública por diseño:
   la seguridad la ponen las reglas de la base (RLS), no esta clave. Nunca pongas aquí la clave secreta. */
window.GERAD_SUPABASE = {
  url: 'https://yvyddztxkwkgsgiggubv.supabase.co',
  key: 'sb_publishable_hY3uTzhhY0qDYAkIjskJcw_Fmsd1fNs',
};

/* Actualización automática: el HTML lleva su versión (<meta name="gerad-version">) y version.json dice cuál es la última publicada.
   Si no coinciden, se abre la página con la versión en la dirección (así ni el navegador ni el CDN devuelven la copia vieja).
   Al entrar se actualiza enseguida; después se revisa cada 5 minutos y al volver a la pestaña, sin interrumpir un pedido a medias. */
(() => {
  const meta = document.querySelector('meta[name="gerad-version"]'); const mine = meta && meta.content; if (!mine) return;
  let first = true;
  const check = async () => {
    try {
      const r = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' }); if (!r.ok) return;
      const v = String((await r.json()).v || ''); if (!v || v === mine) return;
      const key = `gerad-actualizado-${v}`; let tried = false; try { tried = sessionStorage.getItem(key) === '1'; } catch { /* sin almacenamiento */ }
      if (tried) return; // ya se intentó con esta versión: no recargar en bucle
      const busy = !first && window.__gerad && window.__gerad.busy && window.__gerad.busy() && !/cocina/.test(location.hash);
      if (busy) { if (window.__gerad.toast) window.__gerad.toast('Hay una versión nueva del portal. Se actualizará al terminar tu pedido.', 'info'); return; }
      try { sessionStorage.setItem(key, '1'); } catch { /* sin almacenamiento */ }
      const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u.toString());
    } catch { /* sin red: se intenta en la próxima revisión */ } finally { first = false; }
  };
  check(); setInterval(check, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
})();

