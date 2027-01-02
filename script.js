/* ==========================================================================
   GERAD CATERING — Portal de almuerzos y panel de administración
   Datos reales en Supabase (base de datos, cuentas y archivos), con permisos por perfil y tiempo real.
   ========================================================================== */
{
  'use strict';

  /* ---------- Utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const miles = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const bs = (n) => `Bs ${Number.isInteger(n) ? miles(n) : n.toFixed(2).replace('.', ',')}`; // formato único: Bs 33 y Bs 33,50
  const initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '');
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- Iconos (trazo simple, 24px) ---------- */
  const P = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    bars: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="17" height="11" rx="2"/><path d="M16 13.5h2"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"/><path d="M12 6.5v13"/>',
    bag: '<path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    upload: '<path d="M12 15.5V4M7 8.5l5-4.5 5 4.5M4.5 15v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15"/>',
    building: '<path d="M4 21V5.5L12 3v18M12 9h7.5a.5.5 0 0 1 .5.5V21M7.5 8h1M7.5 12h1M7.5 16h1M15.5 13h1M15.5 17h1M2.5 21h19"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M21.5 20h-19"/>',
    pot: '<path d="M4 10h16v5.5a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 15.5z"/><path d="M2 10h20M9 6.5c0-1.2 1-1.3 1-2.5M14 6.5c0-1.2 1-1.3 1-2.5"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c2 .6 3.3 2.4 3.6 5.2"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13"/>',
    image: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8.5 8.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.2"/>',
    shield: '<path d="M12 3 19.5 6v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8M12 7.5V12l3 2"/>',
    print: '<path d="M7 9V3.5h10V9M7 17.5H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7z"/>',
    download: '<path d="M12 4v11.5M7 11l5 4.5 5-4.5M4.5 20h15"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v.5"/>',
    logout: '<path d="M15 4h3.5a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5H15M10 16l4-4-4-4M14 12H3.5"/>',
    truck: '<path d="M2.5 6h11v10.5h-11zM13.5 9.5h4l3.5 3.5v3.5h-7.5"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 19h1.5M19 14h1.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    leaf: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  };
  const ico = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  /* Instalar el portal como app (escritorio o pantalla de inicio) con un solo botón */
  let installEvt = null;
  const UA = navigator.userAgent;
  const IS_IOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_MAC_SAFARI = !IS_IOS && /Macintosh/.test(UA) && /Safari/.test(UA) && !/Chrome|Chromium|Edg|Firefox|OPR/.test(UA);
  const isStandalone = () => navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)').matches;
  const canInstall = () => !isStandalone() && !!(installEvt || IS_IOS || IS_MAC_SAFARI);
  const installBtn = () => (canInstall() ? `<button type="button" class="icon-btn" data-act="install" aria-label="Instalar Menú Gurú en este dispositivo" title="Instalar en este dispositivo">${ico('download')}</button>` : '');
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (typeof render === 'function' && bootDone) render(true); });
  window.addEventListener('appinstalled', () => { installEvt = null; toast('Listo: Menú Gurú quedó instalado'); render(true); });
  // La app abre con la versión guardada en el teléfono. Si se publicó una nueva, se baja en segundo plano
  // y se cambia sola cuando la app pasa a segundo plano (en las pantallas de cocina, al momento)
  if ('serviceWorker' in navigator) {
    const hadSW = !!navigator.serviceWorker.controller;
    let swNew = false;
    const swApply = () => { if (swNew && (document.hidden || /^#(cocina|grill)/.test(location.hash))) location.reload(); };
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadSW) return; swNew = true; swApply(); });
    document.addEventListener('visibilitychange', () => { swApply(); if (!document.hidden) navigator.serviceWorker.getRegistration().then((r) => r && r.update()).catch(() => {}); });
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => { if (/^#(cocina|grill)/.test(location.hash)) setInterval(() => r.update().catch(() => {}), 15 * 60000); }).catch(() => {}));
  }
  const installHelp = () => {
    const share = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>';
    // Cada navegador del iPhone pone el botón Compartir en otro lugar: se indica el del navegador que se está usando
    const dots = '<b style="letter-spacing:1px">•••</b>';
    const fin = 'Toca «Agregar». Menú Gurú queda en tu pantalla de inicio, como una app.';
    const steps = !IS_IOS ? ['En la barra de menú de Safari, abre «Archivo».', 'Elige «Agregar al Dock».', 'Toca «Agregar». Menú Gurú queda en el Dock, como una app.']
      : /CriOS/.test(UA) ? [`Toca el botón Compartir ${share} que está arriba, al lado de la dirección. Si no lo ves, toca ${dots} y luego «Compartir».`, 'Baja y elige «Agregar a pantalla de inicio».', fin]
      : /EdgiOS|FxiOS|OPiOS/.test(UA) ? [`Abre el menú del navegador (${dots} o ☰) y toca «Compartir» ${share}.`, 'Elige «Agregar a pantalla de inicio».', fin]
      : [`Toca el botón Compartir ${share} de Safari, en la barra de la dirección. Si no lo ves, toca ${dots} y luego «Compartir».`, 'Baja y elige «Agregar a inicio».', fin];
    openModal({ title: 'Instalar Menú Gurú', submit: 'Entendido', demo: false, cancel: false,
      body: `${IS_IOS ? '<p class="muted small" style="margin:0 0 14px">Apple no permite que una página se instale sola con un botón; son tres toques.</p>' : ''}<ol class="inst">${steps.map((t) => `<li>${t}</li>`).join('')}</ol>`, onSubmit: () => {} });
  };

  /* Marca: logotipo manuscrito GERAD + «CATERING» */
  const logo = (href = '#menu') => `<a class="logo-mark" href="${href}" aria-label="Gurú Catering"><img src="assets/logo-guru.png?v=202701021257" alt="Gurú"><small>Catering</small></a>`;
  /* Configuración del negocio: se edita en el panel (Configuración) y el portal la usa al instante */
  const CONFIG = {
    deadline: '10:30',
    weeklyOn: true, weeklyOff: 3, apertura: '14:00', weeklyPromo: 'descuento', weeklyGift: 'Refresco',
    bank: 'Banco de ejemplo', account: { name: 'Gurú Catering', no: '****8830' },
    qrUrl: 'assets/qr-demo.png',
    ocr: { date: true, account: true, amount: true, hour: true, auto: true }, hourFrom: '06:00',
    adminCodes: ['GERAD-ADMIN'],
  };
  const ADMIN_CODES = CONFIG.adminCodes;
  // Eventos próximos (se cargan en Configuración): días que faltan, en hora de Bolivia
  const evtDays = (f) => { const n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/La_Paz' })); n.setHours(0, 0, 0, 0); const [y, m, d] = String(f).split('-').map(Number); return Math.round((new Date(y, m - 1, d) - n) / 864e5); };
  const nextEvents = () => (CONFIG.eventos || []).filter((e) => e && e.nombre && /^\d{4}-\d\d-\d\d$/.test(e.fecha || '') && evtDays(e.fecha) >= 0).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const WORKER_ROUTES = ['inicio', 'menu', 'carrito', 'postre', 'pago', 'comprobante', 'confirmacion', 'historial', 'editar', 'reporte', 'recargar'];

  /* ---------- Semana de servicio (fechas reales, hora de Bolivia) ----------
     Se muestra la semana de lunes a viernes que contiene el próximo día con pedidos abiertos.
     WEEK[i].date es la fecha real (AAAA-MM-DD); TODAY es el índice de hoy en esa semana
     (-1 si la semana todavía no empezó). La base de datos vuelve a validar la hora límite. */
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIAS = [['Lunes', 'Lun'], ['Martes', 'Mar'], ['Miércoles', 'Mié'], ['Jueves', 'Jue'], ['Viernes', 'Vie']];
  const isoLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parseISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const nowHM = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  let WEEK = [], TODAY = -1, NOW = nowHM(), QR_DATE = '', WEEK_OFFSET = 0;
  const mondayOf = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return x; };
  const buildWeek = (deadline = '10:30') => {
    const now = new Date(); NOW = nowHM();
    let mon = mondayOf(now);
    const wd = (now.getDay() + 6) % 7; // 0 = lunes
    if (wd > 4 || (wd === 4 && NOW >= deadline)) mon.setDate(mon.getDate() + 7); // fin de semana o viernes pasada la hora: semana siguiente
    mon.setDate(mon.getDate() + 7 * WEEK_OFFSET);
    WEEK = DIAS.map(([n, sh], i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return { n, s: sh, d: d.getDate(), m: d.getMonth(), date: isoLocal(d) }; });
    const today = isoLocal(now);
    TODAY = WEEK.findIndex((w) => w.date === today);
    if (TODAY < 0) TODAY = today < WEEK[0].date ? -1 : 5;
    QR_DATE = today.split('-').reverse().join('/');
  };
  buildWeek();
  const dayLong = (i) => (WEEK[i] ? `${WEEK[i].n.toLowerCase()} ${WEEK[i].d} de ${MESES[WEEK[i].m]}` : '');
  const dayShort = (i) => (WEEK[i] ? `${WEEK[i].s} ${WEEK[i].d} ${MESES[WEEK[i].m].slice(0, 3)}` : '');
  const dateShort = (iso) => { const d = parseISO(iso); return `${DIAS[(d.getDay() + 6) % 7]?.[1] || ['Dom', 'Sáb'][d.getDay() ? 1 : 0]} ${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`; };
  const dayOfDate = (iso) => WEEK.findIndex((w) => w.date === iso);

  /* ---------- Catálogo y menú (se cargan de la base de datos) ----------
     Clave de un plato del menú: «catálogo~día» (día = índice en la semana). Postre: «catálogo@día».
     Un plato de otra semana (historial) usa «catálogo#AAAA-MM-DD». */
  let DISHES = [];
  let DESSERTS = [];
  let CATALOG = [];
  const RETIRED = {}; // platos quitados de un día: los pedidos ya hechos los siguen mostrando
  const dish = (id) => DISHES.find((d) => d.id === id) || RETIRED[id];
  const catItem = (id) => CATALOG.find((c) => c.id === id);
  const syncCat = (id) => {
    const c = catItem(id); if (!c) return;
    [...DISHES, ...DESSERTS].filter((x) => x.cat === id).forEach((x) => Object.assign(x, { name: c.name, desc: c.desc, price: c.price, tag: c.tag, img: c.img }));
  };
  const daysOfCat = (id) => [...new Set([...DISHES, ...DESSERTS].filter((x) => x.cat === id).map((x) => x.day))].sort();
  const item = (key) => {
    key = String(key);
    if (key.includes('#')) { // plato o postre de otra semana: datos del catálogo
      const [cid, date] = key.split('#'); const c = catItem(cid) || RETIRED[cid];
      return c && { id: key, cat: cid, name: c.name, desc: c.desc, price: c.price, img: c.img, tag: c.tag || '', day: dayOfDate(date), date, dessert: c.type === 'postre' };
    }
    if (!key.includes('@')) return dish(key);
    const [pid, day] = key.split('@');
    const p = DESSERTS.find((x) => x.id === pid && x.day === +day) || DESSERTS.find((x) => x.id === pid) || RETIRED[pid];
    return p && { ...p, id: key, day: +day, dessert: true };
  };
  const itemDate = (key) => { const it = item(key); return it?.date || WEEK[it?.day]?.date; };
  const itemCat = (key) => { const k = String(key); return k.includes('#') ? k.split('#')[0] : k.includes('@') ? k.split('@')[0] : (dish(k)?.cat || k.split('~')[0]); };
  let PUBLISHED = [false, false, false, false, false];

  /* ---------- Empresas y trabajadores (de la base de datos) ---------- */
  let COMPANIES = [];
  const co = (id) => COMPANIES.find((c) => c.id === id) || COMPANIES[0] || { id: '', name: 'Gurú', code: '', color: '#153121', status: 'Activa', delivery: '', contact: '' };
  const coLogo = (c, size = 44) => `<span class="co-logo" style="background:${esc(c.color)};width:${size}px;height:${size}px;font-size:${Math.round(size / 3)}px;border-radius:${Math.round(size / 3.6)}px">${esc(initials(c.name))}</span>`;
  let WORKERS = [];
  let ORDERS = [];
  const itemsTotal = (items) => items.reduce((a, [k, q]) => a + (item(k)?.price || 0) * q, 0);

  /* ===== Datos en línea (Supabase) ============================================
     Todo se guarda en la base de datos y se comparte entre equipos al instante (tiempo real).
     Los montos de los pedidos, cambios y saldos los calcula la base; el navegador solo los muestra. */
  const SBC = window.GERAD_SUPABASE || {};
  const SB = window.supabase ? window.supabase.createClient(SBC.url, SBC.key, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
  let ME = null; // perfil de quien inició sesión
  const LIVE = { claims: [], wallet: {}, kitchen: {}, feed: [], pays: [], recon: null };
  const chan = (() => { try { return new BroadcastChannel('gerad-live'); } catch { return null; } })();
  const liveSave = () => { try { chan && chan.postMessage('upd'); } catch { /* sin canal */ } };
  const liveOrder = () => liveSave();
  const errMsg = (e) => { const m = (e && (e.message || e.error_description || e.msg)) || String(e || ''); return /fetch|network|Failed to/i.test(m) ? 'Sin conexión. Revisa tu internet e inténtalo de nuevo.' : m.replace(/^.*?ERROR:\s*/, ''); };
  const must = ({ data, error }) => { if (error) throw error; return data; };
  /* Fotos de reportes y comprobantes: enlaces privados que caducan a los 10 minutos.
     Se renuevan solos cada 8 minutos y también si una imagen ya caducada falla al cargar. */
  const SIGN_TTL = 600;
  let signedAt = 0, signBusy = null;
  const signPrivate = async () => {
    const sign = async (bucket, list, key, dest) => {
      const paths = (list || []).map((x) => x[key]).filter(Boolean); if (!paths.length) return;
      const { data } = await SB.storage.from(bucket).createSignedUrls(paths, SIGN_TTL);
      const m = Object.fromEntries((data || []).filter((d) => d.signedUrl).map((d) => [d.path, d.signedUrl]));
      list.forEach((x) => { if (x[key] && m[x[key]]) x[dest] = m[x[key]]; });
    };
    await Promise.all([sign('reportes', LIVE.claims, 'photoPath', 'photo'), ME && ME.rol === 'admin' ? sign('comprobantes', LIVE.pays, 'file', 'img') : null]);
    signedAt = Date.now();
  };
  const resignPrivate = () => (signBusy ||= signPrivate().then(() => { if (typeof render === 'function') render(true); }).catch(() => {}).finally(() => { signBusy = null; }));
  const hm = (ts) => { const d = new Date(ts); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const fullName = (p) => `${p?.nombre || ''} ${p?.apellido || ''}`.trim();

  /* Clave del navegador para un renglón de pedido de la base */
  const keyOf = (cat, date, postre) => {
    const day = dayOfDate(date);
    if (day >= 0) {
      if (postre && DESSERTS.some((x) => x.id === cat && x.day === day)) return `${cat}@${day}`;
      if (!postre && DISHES.some((x) => x.id === `${cat}~${day}`)) return `${cat}~${day}`;
    }
    return `${cat}#${date}`;
  };
  const toDBItems = (pairs) => pairs.map(([k, q]) => ({ fecha: itemDate(k), cat: itemCat(k), cant: q, nota: noteCfg(k) ? (state.notes || {})[k] || '' : '' }));
  const mapOrder = (p) => {
    const its = (p.pedido_items || []).slice().sort((a, b) => (a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : a.id - b.id));
    const items = [];
    const notes = {};
    its.forEach((it) => { const k = keyOf(it.cat_id, it.fecha, it.postre); const ex = items.find((x) => x[0] === k); if (ex) ex[1] += it.cantidad; else items.push([k, it.cantidad]); if (it.nota) notes[k] = notes[k] ? `${notes[k]}; ${it.nota}` : it.nota; });
    const t = hm(p.creado); const [hh, mm] = t.split(':').map(Number);
    const pr = p.perfiles || {};
    return { id: p.id, no: p.numero, uid: p.usuario_id, who: fullName(pr) || ME?.nombre || '', email: pr.email || '', cid: p.empresa_id, items, notes,
      dates: [...new Set(its.map((x) => x.fecha))].sort(), sub: +p.subtotal, discount: +p.descuento, total: +p.total, used: +p.saldo_usado,
      weekly: p.semanal, edited: p.editado, editTime: p.editado_en ? hm(p.editado_en) : '', replaced: p.reemplazado, oldIssue: p.obs_anterior,
      issue: p.observacion, pay: p.pago, time: t, min: Math.max(0, Math.min(240, (hh - 8) * 60 + mm)), live: true, created: p.creado };
  };
  const mapPay = (c, o) => ({ id: c.id, no: c.numero, kind: c.tipo, who: o?.who || ME && fullName(ME) || '', email: o?.email || '', cid: o?.cid || ME?.empresa_id, expected: +c.esperado,
    f: c.campos || {}, status: c.estado, checks: c.revisiones || [], file: c.archivo, at: new Date(c.creado).getTime() });
  const mapClaim = (r, o) => ({ id: r.id, no: o?.no || '', orderId: r.pedido_id, uid: r.usuario_id, who: o?.who || '', email: o?.email || '', cid: o?.cid, reason: r.motivo, note: r.nota,
    photoPath: r.foto, photo: null, items: o?.items || [], total: o?.total || 0, when: o ? o.dates.map(dateShort).join(', ') : '', at: new Date(r.creado).getTime(),
    status: r.estado, resolution: r.resolucion, credit: r.devuelto ? +r.devuelto : 0, doneAt: r.resuelto_en ? new Date(r.resuelto_en).getTime() : 0 });

  const DB = {
    async config() { const c = must(await SB.from('config').select('datos').eq('id', 1).maybeSingle()); if (c?.datos) Object.assign(CONFIG, c.datos); if (CONFIG.qrUrl && CONFIG.qrUrl !== QR_FILE) { QR_FILE = CONFIG.qrUrl; qrBlob = null; try { fetch(QR_FILE).then((r) => r.blob()).then((b) => { qrBlob = b; }).catch(() => {}); } catch { /* */ } } },
    async catalog() {
      CATALOG = must(await SB.from('catalogo').select('*').order('nombre')).map((c) => ({ id: c.id, type: c.tipo, name: c.nombre, desc: c.descripcion, price: +c.precio, tag: c.etiqueta, img: c.imagen, active: c.activo }));
    },
    async menu() {
      const from = WEEK[0].date, to = WEEK[4].date;
      const [rows, days] = await Promise.all([SB.from('menu').select('*').gte('fecha', from).lte('fecha', to).order('orden'), SB.from('menu_dias').select('*').gte('fecha', from).lte('fecha', to)]);
      DISHES = []; DESSERTS = []; PUBLISHED = [false, false, false, false, false];
      must(days).forEach((d) => { const i = dayOfDate(d.fecha); if (i >= 0) PUBLISHED[i] = !!d.publicado; });
      must(rows).forEach((m) => {
        const i = dayOfDate(m.fecha); const c = catItem(m.cat_id); if (i < 0 || !c) return;
        const base = { day: i, cat: c.id, name: c.name, desc: c.desc, price: c.price, tag: c.tag, img: c.img };
        if (c.type === 'postre') DESSERTS.push({ ...base, id: c.id }); else DISHES.push({ ...base, id: `${c.id}~${i}` });
      });
    },
    async companies() {
      COMPANIES = must(await SB.from('empresas').select('*').order('nombre')).map((e) => ({ id: e.id, name: e.nombre, code: e.codigo, color: e.color, status: e.estado, delivery: e.entrega, contact: e.contacto }));
    },
    async staff() {
      const from = WEEK[0].date, to = WEEK[4].date;
      const [perR, idsR] = await Promise.all([SB.from('perfiles').select('*').order('nombre'), SB.from('pedido_items').select('pedido_id').gte('fecha', from).lte('fecha', to)]);
      const per = must(perR);
      const ids = [...new Set(must(idsR).map((x) => x.pedido_id))];
      const ped = ids.length ? must(await SB.from('pedidos').select('*, pedido_items(*), perfiles(nombre,apellido,email)').in('id', ids).order('creado')) : [];
      ORDERS = ped.map(mapOrder);
      const counts = {};
      if (ME.rol === 'admin') {
        must(await SB.from('pedidos').select('usuario_id')).forEach((x) => (counts[x.usuario_id] = (counts[x.usuario_id] || 0) + 1));
      }
      WORKERS = per.filter((x) => x.rol === 'trabajador').map((x) => ({ id: x.id, name: fullName(x), first: x.nombre, last: x.apellido, cid: x.empresa_id, email: x.email, status: x.estado, count: counts[x.id] || 0 }));
      const byId = Object.fromEntries(ORDERS.map((o) => [o.id, o]));
      const since = new Date(Date.now() - 45 * 864e5).toISOString();
      const rep = must(await SB.from('reportes').select('*').or(`estado.eq.abierto,creado.gte.${since}`).order('creado', { ascending: false }));
      const missing = rep.map((r) => r.pedido_id).filter((id) => !byId[id]);
      if (missing.length) must(await SB.from('pedidos').select('*, pedido_items(*), perfiles(nombre,apellido,email)').in('id', [...new Set(missing)])).forEach((p) => (byId[p.id] = mapOrder(p)));
      LIVE.claims = rep.map((r) => mapClaim(r, byId[r.pedido_id]));
      LIVE.kitchen = {};
      must(await SB.from('cocina').select('*').gte('fecha', from).lte('fecha', to)).forEach((k) => { LIVE.kitchen[`${dayOfDate(k.fecha)}|${k.clave}`] = { st: k.estado, n: k.cantidad }; });
      if (ME.rol === 'admin') {
        LIVE.pays = ids.length ? must(await SB.from('comprobantes').select('*').in('pedido_id', ids).order('creado')).map((c) => mapPay(c, byId[c.pedido_id])) : [];
        const sal = must(await SB.rpc('saldos')); const em = Object.fromEntries(per.map((x) => [x.id, x.email]));
        LIVE.wallet = {}; sal.forEach((x) => { if (em[x.usuario_id]) LIVE.wallet[em[x.usuario_id]] = +x.saldo; });
        LIVE.access = must(await SB.from('accesos_especiales').select('*').order('email'));
        let rec = []; try { rec = must(await SB.from('recargas').select('*').or(`estado.eq.pendiente,creado.gte.${since}`).order('creado', { ascending: false }).limit(200)); } catch (e) { console.warn('recargas', e); }
        const pf = Object.fromEntries(per.map((x) => [x.id, x]));
        const urls = {}; const paths = rec.map((r) => r.archivo).filter(Boolean);
        if (paths.length) { const { data } = await SB.storage.from('comprobantes').createSignedUrls(paths, SIGN_TTL); (data || []).forEach((d) => { if (d.signedUrl) urls[d.path] = d.signedUrl; }); }
        LIVE.recAdmin = rec.map((r) => ({ ...r, who: pf[r.usuario_id] ? fullName(pf[r.usuario_id]) : 'Cliente', cid: pf[r.usuario_id]?.empresa_id, img: urls[r.archivo] || '', saldo: LIVE.wallet[pf[r.usuario_id]?.email] || 0 }));
        const docs = must(await SB.from('documentos').select('clave, datos'));
        LIVE.recon = docs.find((d) => d.clave === 'conciliacion')?.datos || null;
        try { LIVE.contactos = must(await SB.from('contactos').select('*').order('creado', { ascending: false }).limit(300)); } catch (e) { console.warn('contactos', e); LIVE.contactos = []; }
        window.__geradInvDoc = docs.find((d) => d.clave === 'inventario')?.datos || null;
      }
      await signPrivate();
      LIVE.feed = [...ORDERS.map((o) => ({ id: o.id, at: new Date(o.created).getTime(), t: o.edited ? 'agregado' : 'nuevo', who: o.who, cid: o.cid, items: o.items })),
        ...LIVE.claims.map((c) => ({ id: c.id, at: c.at, t: 'reporte', who: c.who, cid: c.cid, reason: c.reason }))].sort((a, b) => b.at - a.at).slice(0, 80);
    },
    async worker() {
      const since = new Date(Date.now() - 70 * 864e5).toISOString();
      const ped = must(await SB.from('pedidos').select('*, pedido_items(*)').eq('usuario_id', ME.id).gte('creado', since).order('creado', { ascending: false }));
      const mine = ped.map(mapOrder);
      const today = isoLocal(new Date());
      state.history = mine.map((o) => {
        const dayIdx = o.dates.map(dayOfDate).filter((i) => i >= 0);
        const open = o.dates.some((d) => d > today || (d === today && nowHM() < CONFIG.deadline));
        return { no: o.no, id: o.id, when: o.dates.map(dateShort).join(', '), dayIdx, dates: o.dates, items: o.items, total: o.total, pay: o.pay, issue: o.issue,
          st: o.dates.every((d) => d < today) ? 'Entregado' : o.dates.includes(today) ? 'Hoy' : 'Recibido', edit: open };
      });
      const byId = Object.fromEntries(mine.map((o) => [o.id, o]));
      LIVE.claims = must(await SB.from('reportes').select('*').eq('usuario_id', ME.id)).map((r) => mapClaim(r, byId[r.pedido_id]));
      LIVE.pays = must(await SB.from('comprobantes').select('*').eq('usuario_id', ME.id).order('creado')).map((c) => mapPay(c, byId[c.pedido_id]));
      LIVE.wallet = { [ME.email]: +(must(await SB.rpc('mi_saldo')) || 0) };
      // Recargas: si fallan, el resto del portal sigue funcionando
      try { LIVE.recargas = must(await SB.from('recargas').select('id, monto, acreditado, estado, motivo, creado').eq('usuario_id', ME.id).order('creado', { ascending: false }).limit(20)); } catch (e) { LIVE.recargas = []; console.warn('recargas', e); }
    },
    async all() {
      await DB.config(); buildWeek(CONFIG.deadline);
      await Promise.all([DB.catalog(), DB.companies()]);
      await DB.menu();
      if (state.session === 'worker') await DB.worker(); else if (ME?.rol !== 'finanzas') await DB.staff();
    },
    async upload(bucket, file, name) {
      const path = `${ME.id}/${Date.now().toString(36)}-${String(name || 'archivo').normalize('NFD').replace(/[^\w.-]+/g, '_').slice(-60)}`;
      must(await SB.storage.from(bucket).upload(path, file, { contentType: file.type || 'image/jpeg', upsert: false }));
      return path;
    },
    async signed(bucket, path) { if (!path) return ''; const { data } = await SB.storage.from(bucket).createSignedUrl(path, SIGN_TTL); return data?.signedUrl || ''; },
    async saveDoc(clave, datos) { must(await SB.from('documentos').upsert({ clave, datos, actualizado: new Date().toISOString(), actualizado_por: ME.id })); },
  };
  window.GeradDB = DB;
  const saveConfig = async () => {
    const { adminCodes, ...datos } = CONFIG;
    must(await SB.from('config').update({ datos, actualizado: new Date().toISOString() }).eq('id', 1)); state.cfgDirty = false; liveSave();
  };

  /* Recarga todo y vuelve a dibujar (tras un cambio propio o de otro equipo) */
  let reloading = null, reloadAgain = false;
  const reload = async (quiet = true) => {
    if (!ME) return;
    if (reloading) { reloadAgain = true; return reloading; }
    reloading = (async () => {
      try { await DB.all(); } catch (e) { if (!quiet) toast(errMsg(e), 'info'); }
      reloading = null;
      if (reloadAgain) { reloadAgain = false; return reload(quiet); }
      const ae = document.activeElement;
      if (ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && route() !== 'cocina') return; // no interrumpe a quien está escribiendo
      if ($('#modalRoot').innerHTML && route() !== 'cocina') return;
      render(true);
    })();
    return reloading;
  };
  let rtTimer = 0, rtChannel = null;
  // Tiempo real solo para administración y cocina (el plan gratis permite 200 conexiones en vivo).
  // Los trabajadores no ocupan conexión: su pantalla se actualiza al volver a la app y cada 2 minutos.
  let wTimer = null;
  const listen = () => {
    if (!SB) return;
    if (ME?.rol !== 'admin') {
      if (!wTimer) { wTimer = setInterval(() => { if (!document.hidden) reload(); }, 120000); document.addEventListener('visibilitychange', () => { if (!document.hidden && state.session) reload(); }); }
      return;
    }
    if (rtChannel) return;
    rtChannel = SB.channel('gerad-cambios');
    ['pedidos', 'pedido_items', 'reportes', 'comprobantes', 'cocina', 'menu', 'menu_dias', 'catalogo', 'config'].forEach((t) =>
      rtChannel.on('postgres_changes', { event: '*', schema: 'public', table: t }, () => {
        clearTimeout(rtTimer); rtTimer = setTimeout(() => reload(), 700);
      }));
    rtChannel.subscribe();
  };
  if (chan) chan.onmessage = () => reload();

  const price = (o) => o.total;
  const lunchesOf = (o) => o.items.filter(([k]) => !item(k)?.dessert);
  const dessertsOf = (o) => o.items.filter(([k]) => item(k)?.dessert);
  const orderDays = (o) => [...new Set(o.items.map(([k]) => item(k)?.day))].sort();

  const PAY = { ok: ['Verificado', 'ok'], flag: ['Por revisar', 'warn'], invalid: ['No válido', 'bad'], pending: ['Sin comprobante', 'bad'], rejected: ['Rechazado', 'bad'] };
  const ORDER_ST = (o) => (o.pay === 'ok' ? ['En preparación', 'green'] : ['En espera', 'info']);
  const chip = ([t, k], plain) => `<span class="chip chip--${k}${plain ? ' chip--plain' : ''}">${esc(t)}</span>`;

  /* ---------- Estado de la pantalla ---------- */
  const state = {
    worker: { first: '', last: '', email: '', cid: '', code: '' },
    session: null,
    loginErr: '', loginMsg: '', busy: false,
    cart: {},
    day: 0,
    receipt: null,
    lastOrder: null,
    history: [],
    f: { q: '', co: '', day: '', kind: '', pay: '' },
    w: { q: '', co: '', st: '' }, coSel: '',
    rvSel: null,
    rvTab: 'flag',
    meDay: 0,
    extraDays: [],
  };
  const QR_ISO = () => QR_DATE.split('/').reverse().join('-');
  const allPays = () => LIVE.pays.map((p) => ({ ...p, company: co(p.cid).name }));
  const payOf = (no) => [...LIVE.pays].reverse().find((p) => p.no === no) || null;
  const payToOrder = (st) => (st === 'leido' ? 'ok' : 'flag');

  /* Saldo a favor (lo lleva la base de datos) */
  const r2 = (n) => Math.round(n * 100) / 100;
  const wKey = () => state.worker.email;
  const wallet = () => r2(LIVE.wallet[wKey()] || 0);
  const addWallet = (n) => { LIVE.wallet[wKey()] = r2((LIVE.wallet[wKey()] || 0) + n); };
  const workerName = () => `${state.worker.first} ${state.worker.last}`.trim();
  const SDAY = () => (TODAY >= 0 && TODAY <= 4 ? TODAY : 0); // día que muestran panel y producción (hoy, o el lunes si la semana aún no empieza)
  /* Ventana de pedidos (hora de Bolivia): cada día se abre el día anterior a la hora de apertura y cierra a la hora límite.
     El lunes se abre el viernes (día hábil anterior); el pedido semanal se puede armar desde el viernes. */
  const tLP = (iso, hm) => new Date(`${iso}T${hm}:00-04:00`).getTime();
  const prevISO = (iso) => { const d = parseISO(iso); const wd = d.getDay(); d.setDate(d.getDate() - (wd === 1 ? 3 : wd === 0 ? 2 : 1)); return isoLocal(d); }; // día hábil anterior
  const closeAt = (day) => tLP(WEEK[day].date, CONFIG.deadline || '10:30');
  const openAt = (day) => tLP(prevISO(WEEK[day].date), CONFIG.apertura || '14:00');
  const canChange = (day) => { NOW = nowHM(); return day >= 0 && day <= 4 && !!WEEK[day] && Date.now() < closeAt(day); }; // cambiar lo ya pedido
  const canOrder = (day) => canChange(day) && Date.now() >= openAt(day);
  const canWeekly = (day) => canChange(day) && CONFIG.weeklyOn && Date.now() >= openAt(0) && weekDays().every((i) => canChange(i));
  const canAdd = (day) => canOrder(day) || (state.weekly && canWeekly(day));
  const opensTxt = (day) => { const d = parseISO(prevISO(WEEK[day].date)); return `${['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][d.getDay()]} a las ${CONFIG.apertura || '14:00'}`; };
  const promoTxt = () => (CONFIG.weeklyPromo === 'regalo' ? `${CONFIG.weeklyGift || 'Refresco'} gratis` : 'descuento especial');

  const cartItems = () => Object.entries(state.cart).filter(([id, q]) => q > 0 && item(id)).map(([id, q]) => ({ d: item(id), q }));
  const cartCount = () => cartItems().reduce((a, i) => a + i.q, 0);
  const cartSubtotal = () => cartItems().reduce((a, i) => a + i.q * i.d.price, 0);
  /* Pedido semanal: con almuerzo para todos los días publicados de lunes a viernes hay un descuento especial.
     El porcentaje se ajusta en Configuración y no se muestra como número al cliente: solo ve el monto descontado. */
  const weeklyRate = () => (CONFIG.weeklyOn && CONFIG.weeklyPromo !== 'regalo' ? CONFIG.weeklyOff / 100 : 0);
  const weekDays = () => [0, 1, 2, 3, 4].filter((i) => PUBLISHED[i]);
  const daysWithLunch = () => weekDays().filter((i) => DISHES.some((d) => d.day === i && state.cart[d.id]));
  const weeklyDone = () => weekDays().length > 0 && daysWithLunch().length === weekDays().length;
  const cartDiscount = () => (weeklyDone() ? Math.round(cartSubtotal() * weeklyRate() * 100) / 100 : 0);
  const cartTotal = () => Math.round((cartSubtotal() - cartDiscount()) * 100) / 100;

  /* ---------- Toast y modal ---------- */
  const toast = (msg, icon = 'check') => {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${ico(icon)}<span>${esc(msg)}</span>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 320); }, 1800);
  };
  let modalSubmit = null;
  const openModal = ({ title, body, submit = 'Guardar', onSubmit, demo = false, cancel = true }) => {
    modalSubmit = onSubmit;
    $('#modalRoot').innerHTML = `<div class="modal" data-act="modal-bg"><form class="modal__box" data-form="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
      <div class="modal__head"><h2 class="h3" id="mt">${esc(title)}</h2><button type="button" class="icon-btn" data-act="modal-close" aria-label="Cerrar">${ico('x')}</button></div>
      <div class="modal__body">${body}${demo ? '<p class="demo-label">Demostración: la información no se guarda.</p>' : ''}</div>
      <div class="modal__foot">${cancel ? '<button type="button" class="btn btn--ghost" data-act="modal-close">Cancelar</button>' : ''}<button class="btn">${esc(submit)}</button></div>
    </form></div>`;
    setTimeout(() => $('#modalRoot input, #modalRoot select')?.focus(), 50);
  };
  const closeModal = () => { $('#modalRoot').innerHTML = ''; modalSubmit = null; if (document.body.classList.contains('hoja-on')) { document.body.classList.remove('hoja-on'); if (state.hojaFs && document.fullscreenElement && route() !== 'cocina') document.exitFullscreen().catch(() => {}); state.hojaFs = false; } };

  /* ==========================================================================
     PORTAL DEL TRABAJADOR
     ========================================================================== */
  const wShell = (route, html) => {
    const bar = pendingBar; pendingBar = '';
    const n = cartCount();
    const c = co(state.worker.cid);
    const nav = [['menu', 'Menú', 'book'], ['historial', 'Mis pedidos', 'history']];
    const cur = (r) => (r === route || (r === 'carrito' && ['postre', 'pago', 'comprobante', 'confirmacion'].includes(route)) ? ' aria-current="page"' : '');
    const showBar = n > 0 && route === 'menu';
    return `
    <header class="w-head"><div class="w-head__in">
      ${logo()}
      <span class="chip chip--green chip--plain w-head__company">${ico('building').replace('<svg', '<svg style="width:14px;height:14px"')}${esc(c.name)}</span>
      <nav class="w-nav" aria-label="Principal">${nav.map(([r, t, i]) => `<a href="#${r}"${cur(r)}>${t}${r === 'carrito' && n ? ` <span class="badge">${n}</span>` : ''}</a>`).join('')}</nav>
      <div class="w-user" style="margin-left:${'auto'}">
        <button type="button" class="avatar avatar--btn" data-act="profile" aria-label="Mi perfil" title="Mi perfil">${esc(initials(`${state.worker.first} ${state.worker.last}`))}</button>
        ${installBtn()}<button class="icon-btn" data-act="logout" aria-label="Salir">${ico('logout')}</button>
      </div>
    </div></header>
    <main class="w-main view">${html}</main>
    ${bar}
    ${showBar ? `<a class="cartbar" href="#carrito"><span class="cartbar__info"><span class="badge">${n}</span><span>${n === 1 ? 'plato' : 'platos'} · <b class="num">${bs(cartTotal())}</b>${cartDiscount() ? ' <span class="off">Desc.</span>' : ''}</span></span><span class="cartbar__cta">Ver pedido ${ico('right')}</span></a>` : ''}
    <nav class="w-tabbar" aria-label="Navegación inferior">${nav.map(([r, t, i]) => `<a href="#${r}"${cur(r)}>${ico(i)}<span>${t}</span>${r === 'carrito' && n ? `<span class="badge">${n}</span>` : ''}</a>`).join('')}</nav>`;
  };

  /* Pantalla 1 · Acceso con correo y contraseña (trabajadores en #acceso, administración en #admin) */
  const loginNote = () => `${state.loginErr ? `<p class="login__err" id="lerr">${ico('info')}<span>${esc(state.loginErr)}</span></p>` : ''}${state.loginMsg ? `<div class="note">${ico('check')}<span>${esc(state.loginMsg)}</span></div>` : ''}`;
  const GURU_LOGO = () => `<svg class="gg login__logo" viewBox="0 0 2576 1921" role="img" aria-label="Gurú by Gerardo Pedraza"><path class="gg-fr" pathLength="1" d="M9,494V9H2567V494"/><path class="gg-fr" pathLength="1" d="M9,1431V1912H2567V1431"/><path class="gg-st" d="M2408,210C2414,192 2415,192 2430,186C2443,181 2443,181 2430,175C2416,170 2413,168 2409,157C2404,143 2404,143 2400,154C2395,168 2392,170 2373,177C2369,178 2365,180 2365,180C2365,180 2370,183 2376,185C2394,192 2394,193 2400,208C2402,213 2404,217 2404,217C2404,217 2406,214 2408,210ZM167,1787C172,1771 172,1771 188,1764C195,1761 201,1758 202,1758C202,1757 199,1756 184,1751L172,1748L171,1742C167,1730 163,1720 162,1721C162,1721 160,1726 158,1732C152,1747 152,1747 134,1753C129,1755 124,1756 124,1757C122,1758 126,1760 136,1763C152,1770 154,1771 159,1790C160,1794 162,1798 162,1798C162,1798 164,1793 167,1787Z"/><path class="gg-fill" d="M290,1239C314,1228 327,1209 348,1160C372,1102 396,1026 410,962C425,895 431,880 458,849C471,834 495,810 502,804C510,798 512,799 534,810C567,826 581,829 620,829C653,830 670,827 695,816C702,813 707,812 707,812C707,813 706,816 705,820C694,858 702,886 727,898C756,913 791,899 839,854C851,842 860,835 863,833C866,831 867,833 873,851C881,874 887,885 899,897C932,930 987,942 1048,929C1091,921 1143,899 1190,869C1235,840 1285,803 1307,783C1315,776 1318,774 1319,774C1321,775 1326,776 1330,778L1340,782L1362,781C1393,781 1406,779 1433,767C1448,761 1448,761 1438,783C1428,806 1428,806 1427,823C1427,844 1429,853 1440,868C1453,887 1482,903 1510,907C1568,917 1664,900 1735,869C1763,856 1795,840 1809,832L1822,824L1822,844C1822,855 1823,865 1824,867C1834,898 1871,908 1907,889C1919,883 1940,869 1945,863C1947,861 1965,846 1969,843C1977,837 1986,838 1992,845C1993,846 1997,853 2000,859C2012,881 2021,893 2036,904C2081,938 2158,937 2239,902C2310,871 2441,779 2454,751C2457,744 2458,730 2455,726C2452,722 2443,718 2436,718C2427,718 2424,720 2407,735C2357,782 2332,800 2268,836C2204,872 2170,883 2122,883C2097,883 2090,882 2078,876C2043,859 2033,829 2043,773C2048,748 2049,738 2049,729L2050,719L2045,714C2037,707 2028,707 2019,712C2014,715 2010,720 1983,756C1943,808 1896,851 1877,853C1858,854 1861,837 1892,771C1911,731 1913,719 1899,712C1883,704 1877,707 1858,732C1833,766 1810,784 1769,805C1695,843 1616,864 1552,864C1507,864 1487,858 1478,839C1471,826 1472,819 1482,798C1499,760 1501,754 1500,739C1499,726 1496,720 1486,713C1474,704 1465,704 1446,712C1441,714 1431,718 1423,721C1397,733 1376,737 1360,736C1352,735 1352,735 1361,714C1377,678 1382,649 1376,631C1372,616 1351,607 1333,612C1292,626 1269,684 1286,732L1288,740L1276,752C1232,795 1124,860 1068,878C1002,900 947,892 927,857C915,837 914,812 924,764C929,739 929,737 929,731C927,723 917,715 907,715C896,715 888,722 869,751C845,785 831,801 804,825C775,850 760,859 751,859L746,858L747,848C747,834 754,811 770,773C786,736 787,727 772,718C762,712 751,716 742,730C725,753 699,771 670,782C658,786 650,787 624,787C584,787 577,785 546,765C509,741 503,742 465,777C456,785 447,793 444,794C438,797 437,796 437,782C436,768 433,748 431,739C429,726 422,719 412,717C405,717 406,716 418,714C429,712 437,708 440,704C443,700 444,685 442,682C436,673 412,670 388,676C327,692 280,735 254,798C246,816 245,824 245,848L244,869L249,878C262,904 292,916 318,904C334,898 352,881 365,863C388,831 388,831 387,841C387,849 383,865 381,870C380,873 375,880 369,887C340,924 335,930 305,980C279,1024 271,1037 261,1057C223,1134 215,1202 243,1229C257,1243 274,1246 290,1239ZM272,1195C268,1183 274,1152 289,1111C305,1070 338,1004 359,973C371,955 370,960 355,1009C326,1102 300,1168 282,1193C277,1199 275,1200 272,1195ZM296,863C292,861 290,857 291,846C291,817 309,781 339,751C358,732 374,722 392,718C401,717 403,717 398,720C392,723 388,730 372,761C333,838 310,869 296,863ZM1963,690C1989,682 2022,646 2031,618C2033,608 2032,589 2029,579C2021,556 2003,539 1989,543C1983,545 1977,549 1975,554C1971,562 1973,567 1983,588C1991,602 1985,618 1962,638C1935,663 1933,665 1933,674C1933,679 1936,685 1942,689C1947,693 1954,693 1963,690Z"/><path class="gg-k" style="--i:0" d="M1081,1191C1083,1190 1087,1187 1088,1184L1092,1180L1092,1142L1092,1105L1089,1103C1086,1099 1082,1099 1064,1100C1055,1101 1047,1102 1047,1102C1046,1102 1046,1089 1046,1072L1046,1043L1039,1043L1032,1043L1032,1119L1032,1194L1054,1194C1076,1194 1077,1193 1081,1191ZM1046,1147L1046,1112L1057,1112C1063,1111 1071,1111 1073,1111L1078,1111L1078,1142C1078,1184 1079,1182 1059,1182L1046,1182L1046,1147Z"/><path class="gg-k" style="--i:1" d="M1143,1212C1149,1191 1173,1102 1173,1101C1173,1100 1170,1100 1166,1100L1159,1100L1158,1103C1158,1105 1155,1118 1151,1132C1148,1147 1144,1162 1143,1166C1143,1170 1142,1173 1141,1173C1141,1172 1137,1156 1132,1136C1128,1117 1124,1100 1124,1100C1123,1100 1120,1100 1116,1100L1109,1100L1120,1138C1125,1159 1131,1179 1132,1184L1135,1193L1130,1210C1124,1231 1124,1229 1132,1229L1138,1228L1143,1212Z"/><path class="gg-k" style="--i:2" d="M1296,1193C1303,1190 1303,1190 1303,1152L1303,1118L1287,1118L1271,1118L1271,1124L1271,1129L1280,1129L1288,1129L1288,1156L1288,1182L1269,1182L1250,1182L1250,1118L1250,1055L1269,1055L1288,1055L1288,1072L1288,1088L1296,1088L1303,1088L1303,1070C1303,1042 1305,1043 1270,1043C1242,1043 1240,1043 1237,1048C1236,1050 1236,1068 1236,1119C1236,1194 1236,1190 1242,1193C1247,1195 1292,1195 1296,1193Z"/><path class="gg-k" style="--i:3" d="M1382,1192C1385,1190 1386,1187 1386,1176L1386,1166L1380,1166L1373,1166L1373,1174L1373,1183L1358,1183L1342,1183L1342,1166L1342,1149L1362,1149C1388,1149 1386,1151 1386,1125L1386,1106L1383,1103L1380,1100L1357,1100C1334,1100 1333,1101 1331,1103L1328,1105L1328,1145C1328,1190 1328,1189 1334,1192C1339,1195 1378,1194 1382,1192ZM1342,1124L1342,1110L1357,1110L1372,1110L1372,1124L1372,1138L1357,1139L1342,1139L1342,1124Z"/><path class="gg-k" style="--i:4" d="M1424,1153L1424,1112L1433,1112C1438,1111 1444,1111 1446,1111L1450,1111L1450,1121L1450,1130L1457,1131L1464,1131L1464,1118C1463,1099 1462,1098 1438,1100C1429,1102 1424,1102 1424,1101C1424,1100 1421,1100 1417,1100L1410,1100L1410,1147L1410,1194L1417,1194L1424,1194L1424,1153Z"/><path class="gg-k gg-a" style="--i:5" d="M1533,1193C1538,1192 1543,1192 1545,1191C1547,1191 1548,1191 1548,1192C1548,1194 1549,1194 1555,1194L1562,1194L1562,1150L1562,1105L1559,1103C1557,1101 1557,1100 1533,1100C1503,1100 1505,1100 1504,1116L1504,1126L1511,1126L1518,1126L1518,1118L1518,1110L1533,1110L1548,1110L1548,1124L1548,1139L1529,1139C1502,1139 1503,1138 1503,1168L1503,1188L1506,1191C1509,1194 1517,1195 1533,1193ZM1516,1182C1516,1181 1516,1173 1516,1165L1516,1150L1532,1149L1548,1149L1548,1165L1548,1182L1540,1182C1536,1182 1529,1182 1525,1183C1519,1183 1517,1183 1516,1182Z"/><path class="gg-k" style="--i:6" d="M1625,1153L1625,1112L1628,1112C1630,1112 1636,1112 1641,1111L1651,1111L1651,1121L1652,1130L1658,1130L1664,1130L1665,1118C1665,1098 1663,1097 1630,1102C1626,1102 1625,1102 1625,1101C1625,1100 1623,1100 1618,1100L1611,1100L1611,1147L1611,1194L1618,1194L1625,1194L1625,1153Z"/><path class="gg-k" style="--i:7" d="M1718,1193C1726,1191 1728,1191 1729,1193C1729,1194 1732,1194 1736,1194L1742,1194L1742,1118L1742,1043L1735,1043L1728,1043L1728,1071L1728,1100L1712,1100C1694,1101 1690,1102 1685,1111C1682,1118 1682,1177 1685,1184C1690,1194 1698,1196 1718,1193ZM1702,1182C1700,1181 1699,1179 1698,1178C1697,1176 1697,1120 1698,1117C1700,1112 1704,1111 1717,1111L1728,1112L1729,1146C1729,1165 1729,1181 1728,1181C1726,1183 1705,1183 1702,1182Z"/><path class="gg-k" style="--i:8" d="M1820,1193C1826,1190 1826,1189 1826,1146C1826,1105 1826,1103 1820,1101C1818,1100 1811,1100 1794,1100C1772,1100 1771,1101 1769,1103L1766,1105L1766,1145C1766,1190 1766,1189 1772,1192C1777,1195 1814,1195 1820,1193ZM1780,1146L1780,1111L1796,1111L1812,1111L1812,1146L1812,1182L1796,1182L1780,1182L1780,1146Z"/><path class="gg-k" style="--i:9" d="M1908,1164L1908,1134L1929,1134C1962,1134 1960,1137 1960,1086L1960,1049L1956,1046L1953,1043L1923,1043L1894,1043L1894,1118L1894,1194L1901,1194L1908,1194L1908,1164ZM1908,1088L1908,1055L1926,1055L1945,1055L1945,1088L1945,1122L1926,1122L1908,1122L1908,1088Z"/><path class="gg-k" style="--i:10" d="M2033,1193C2039,1190 2039,1189 2040,1177L2040,1166L2033,1166L2026,1166L2026,1174L2026,1183L2010,1183L1995,1183L1995,1166L1995,1149L2015,1149C2033,1149 2034,1149 2037,1147L2040,1145L2040,1127C2040,1099 2041,1100 2010,1100L1988,1100L1985,1103L1982,1106L1982,1147C1982,1192 1982,1191 1989,1193C1994,1194 2030,1194 2033,1193ZM1995,1125L1996,1110L2011,1110L2026,1110L2026,1124L2026,1139L2010,1139L1995,1139L1995,1125Z"/><path class="gg-k" style="--i:11" d="M2098,1193C2106,1191 2108,1191 2109,1193C2109,1194 2112,1194 2116,1194L2122,1194L2122,1120C2122,1080 2122,1046 2122,1045C2122,1043 2121,1043 2116,1043L2109,1043L2109,1071L2108,1100L2093,1100C2073,1101 2069,1103 2065,1112C2063,1117 2062,1175 2064,1181C2068,1193 2076,1196 2098,1193ZM2082,1181C2077,1179 2077,1177 2077,1147C2077,1110 2076,1111 2097,1111L2109,1111L2109,1146L2109,1182L2103,1182C2093,1183 2085,1183 2082,1181Z"/><path class="gg-k" style="--i:12" d="M2160,1153L2160,1112L2169,1112C2174,1111 2180,1111 2182,1111L2186,1111L2186,1121L2186,1130L2193,1131L2200,1131L2200,1119C2200,1099 2198,1098 2175,1100C2165,1102 2160,1102 2160,1101C2160,1100 2157,1100 2153,1100L2146,1100L2146,1147L2146,1194L2153,1194L2160,1194L2160,1153Z"/><path class="gg-k" style="--i:13" d="M2248,1193C2253,1192 2258,1192 2260,1191C2262,1191 2263,1191 2263,1192C2263,1194 2264,1194 2270,1194L2277,1194L2277,1150L2276,1105L2274,1103C2272,1101 2272,1100 2248,1100C2218,1100 2220,1100 2219,1116L2219,1126L2226,1126L2233,1126L2233,1118L2233,1110L2248,1110L2263,1110L2263,1124L2263,1139L2244,1139C2217,1139 2218,1138 2218,1168L2218,1188L2221,1191C2224,1194 2232,1195 2248,1193ZM2231,1182C2231,1181 2231,1173 2231,1165L2232,1150L2248,1149L2264,1149L2264,1165L2264,1182L2255,1182C2251,1182 2244,1182 2240,1183C2234,1183 2232,1183 2231,1182Z"/><path class="gg-k" style="--i:14" d="M2350,1188L2350,1182L2332,1182C2321,1182 2313,1182 2313,1181C2313,1181 2321,1164 2332,1143C2343,1120 2350,1105 2350,1103L2350,1100L2325,1100L2300,1100L2300,1106L2300,1111L2316,1111C2326,1111 2333,1111 2333,1112C2333,1112 2325,1129 2314,1150C2302,1176 2296,1188 2296,1191L2296,1194L2323,1194L2350,1194L2350,1188Z"/><path class="gg-k" style="--i:15" d="M2404,1193C2413,1191 2415,1191 2415,1193C2416,1194 2418,1194 2423,1194L2429,1194L2429,1150L2429,1106L2426,1103L2423,1100L2401,1100C2372,1100 2371,1100 2371,1118L2371,1126L2378,1126L2385,1126L2385,1118L2385,1110L2400,1110L2416,1110L2416,1125L2416,1139L2397,1139C2369,1139 2370,1138 2370,1167C2370,1193 2371,1194 2384,1194C2389,1194 2397,1193 2404,1193ZM2384,1166L2384,1149L2400,1149L2416,1149L2416,1166L2416,1182L2408,1182C2404,1182 2397,1182 2392,1183L2384,1183L2384,1166Z"/><g class="gg-fl"><path class="gg-f1" d="M1565,1194C1590,1179 1600,1146 1586,1118C1583,1111 1574,1103 1553,1082C1539,1070 1536,1064 1536,1047C1536,1041 1536,1035 1536,1035C1533,1035 1519,1051 1514,1062C1507,1077 1504,1103 1508,1121C1510,1130 1509,1130 1503,1124C1496,1117 1494,1111 1494,1099C1493,1089 1493,1089 1489,1103C1475,1143 1482,1175 1507,1192C1514,1196 1516,1197 1514,1194C1509,1189 1508,1184 1508,1174C1508,1162 1509,1159 1524,1144C1537,1131 1539,1129 1538,1119C1538,1116 1538,1114 1538,1114C1540,1114 1546,1121 1549,1127C1555,1138 1556,1147 1553,1162C1553,1165 1553,1165 1555,1164C1558,1162 1561,1156 1561,1151C1561,1144 1562,1145 1565,1154C1570,1170 1568,1186 1560,1195C1556,1199 1557,1199 1565,1194Z"/></g></svg>`;
  const loginBrand = (small) => `<div class="login__brand"${small ? ' style="--lw:min(200px,52vw)"' : ''}>${GURU_LOGO(small ? 'glm-s' : 'glm-b')}</div>`;
  /* Cuenta de administración: elige si entra al panel o al menú como cliente */
  const vElegir = () => `
  <div class="login view"><div class="login__box">
    ${loginBrand(true)}
    <div class="login__title"><h1 class="display">¿Cómo quieres entrar?</h1></div>
    <div class="access">
      <button type="button" class="access__b" data-act="mode" data-v="admin">${ico('shield')}<b>Administración</b><span>Panel, pedidos y cocina</span></button>
      <button type="button" class="access__b" data-act="mode" data-v="worker">${ico('book')}<b>Menú de cliente</b><span>Ver el menú y hacer pedidos</span></button>
    </div>
    <button type="button" class="btn btn--ghost btn--block" data-act="logout">${ico('logout')} Salir</button>
  </div></div>`;
  const vLogin = (kind) => {
    const admin = kind === 'admin';
    if (state.mode === 'reset') return `
  <div class="login view"><div class="login__box">
    ${loginBrand(true)}
    <div class="login__title"><span class="eyebrow">Recuperar acceso</span><h1 class="display">Olvidé mi contraseña</h1>
      <p class="muted small">Te enviaremos un enlace a tu correo para crear una contraseña nueva.</p></div>
    <form data-form="reset" novalidate>
      <div class="field"><label for="em">Correo electrónico</label><input id="em" name="email" type="email" class="input" autocomplete="email" inputmode="email" required></div>
      ${loginNote()}
      <button class="btn btn--block"${state.busy ? ' disabled' : ''}>Enviar enlace ${ico('right')}</button>
      <button type="button" class="btn btn--ghost btn--block" data-act="login-mode" data-v="">${ico('left')} Volver</button>
    </form>
  </div></div>`;
    return `
  <div class="login view"><div class="login__box">
    ${loginBrand()}
    <div class="login__title">
      <span class="eyebrow">${admin ? 'Panel administrativo' : 'Portal de almuerzos'}</span>
      <h1 class="display">Ingresa a tu cuenta</h1>
      <p class="muted small">${admin ? 'Con el correo de administración de Gurú.' : 'Con el correo y la contraseña que registraste.'}</p>
    </div>
    <form data-form="login" novalidate>
      <div class="field"><label for="em">Correo electrónico</label><input id="em" name="email" type="email" class="input" autocomplete="email" inputmode="email" required${state.loginErr ? ' aria-invalid="true" aria-describedby="lerr"' : ''}></div>
      <div class="field"><label for="pw">Contraseña</label><span class="pw"><input id="pw" name="password" type="password" class="input" autocomplete="current-password" required><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>
      ${loginNote()}
      <button class="btn btn--block"${state.busy ? ' disabled' : ''}>${state.busy ? 'Ingresando…' : `Ingresar ${ico('right')}`}</button>
      <button type="button" class="linkbtn" data-act="login-mode" data-v="reset">Olvidé mi contraseña</button>
    </form>
    <div class="login__foot">
      ${admin ? '<p class="small muted">¿Eres trabajador? Entra desde el enlace de tu empresa.</p>' : `<p class="small muted">¿Primera vez? Necesitas el código que te compartió tu empresa.</p><a class="btn btn--ghost btn--block" href="#registro">Crear mi cuenta</a>`}
      <a class="small login__site" href="index.html">${ico('left')} Volver al sitio Gurú</a>
    </div>
  </div></div>`;
  };

  /* Pantalla 2 · Crear cuenta (solo la primera vez): nombre, código de la empresa, correo y contraseña */
  const vRegistro = () => {
    const pend = state.session === 'pending'; // ya tiene cuenta (correo confirmado) pero falta completar su perfil
    return `
  <div class="login view"><div class="login__box">
    ${loginBrand(true)}
    <div class="login__title">
      <span class="eyebrow">Portal de almuerzos · primer ingreso</span>
      <h1 class="display">${pend ? 'Completa tus datos' : 'Crea tu cuenta'}</h1>
      <p class="muted small">Solo te pediremos estos datos la primera vez.</p>
    </div>
    <form data-form="registro" novalidate>
      <div class="row2">
        <div class="field"><label for="fn">Nombre</label><input id="fn" name="first" class="input" autocomplete="given-name" required></div>
        <div class="field"><label for="ln">Apellido</label><input id="ln" name="last" class="input" autocomplete="family-name" required></div>
      </div>
      <div class="field"><label for="cc">Código empresarial</label><input id="cc" name="code" class="input input--code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Te lo da tu empresa"></div>
      ${pend ? '' : `<div class="field"><label for="em">Correo electrónico</label><input id="em" name="email" type="email" class="input" autocomplete="email" inputmode="email" required></div>
      <div class="field"><label for="pw">Contraseña</label><span class="pw"><input id="pw" name="password" type="password" class="input" autocomplete="new-password" minlength="8" required placeholder="Mínimo 8 caracteres"><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>`}
      ${loginNote()}
      <button class="btn btn--block"${state.busy ? ' disabled' : ''}>${state.busy ? 'Creando tu cuenta…' : `${pend ? 'Entrar a mi portal' : 'Crear cuenta'} ${ico('right')}`}</button>
      <a href="#acceso" class="btn btn--ghost btn--block"${pend ? ' data-act="logout"' : ''}>${ico('left')} Ya tengo cuenta</a>
    </form>
  </div></div>`;
  };

  /* Contraseña nueva (al volver del enlace de recuperación) */
  const vClave = () => `
  <div class="login view"><div class="login__box">
    ${loginBrand(true)}
    <div class="login__title"><span class="eyebrow">Recuperar acceso</span><h1 class="display">Crea tu contraseña nueva</h1></div>
    <form data-form="clave" novalidate>
      <div class="field"><label for="pw">Contraseña nueva</label><span class="pw"><input id="pw" name="password" type="password" class="input" autocomplete="new-password" minlength="8" required placeholder="Mínimo 8 caracteres"><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>
      ${loginNote()}
      <button class="btn btn--block"${state.busy ? ' disabled' : ''}>Guardar y entrar ${ico('right')}</button>
    </form>
  </div></div>`;

  /* Tarjeta de plato */
  /* Fila del menú, como en la carta impresa: nombre, descripción, precio y foto. Nada más. */
  const ornament = (flip) => `<svg class="orn${flip ? ' orn--r' : ''}" viewBox="0 0 30 22" aria-hidden="true"><path d="M2 11C6 4 11 2 15 2c-2 4-6 7-13 9z"/><path d="M2 11c4 7 9 9 13 9-2-4-6-7-13-9z"/><path d="M13 11c4-7 9-9 13-9-2 4-6 7-13 9z" opacity=".75"/><path d="M13 11c4 7 9 9 13 9-2-4-6-7-13-9z" opacity=".75"/></svg>`;
  const menuRow = (key, p) => {
    const q = state.cart[key] || 0;
    const pic = p.img ? `<button class="mrow__pic" data-act="zoom" data-id="${key}" aria-label="Ver foto de ${esc(p.name)}"><img class="mrow__img" src="${esc(p.img)}" alt="${esc(p.name)}" decoding="async"></button>` : `<span class="mrow__img mrow__img--empty">${ico('image')}</span>`;
    return `<article class="mrow${q ? ' is-in' : ''}">
      <div class="mrow__t">
        <h3>${esc(p.name || 'Plato sin nombre')}</h3>
        <p>${esc(p.desc)}</p>
        <span class="mprice">${bs(p.price)}</span>
      </div>
      <div class="mrow__side">${pic}
        ${q ? `<span class="qty qty--pill"><button data-act="dec" data-id="${key}" aria-label="Quitar uno">${ico('minus')}</button><span>${q}</span><button data-act="inc" data-id="${key}" aria-label="Añadir uno">${ico('plus')}</button></span>`
            : `<button class="madd" data-act="inc" data-id="${key}" aria-label="Añadir ${esc(p.name)}">${ico('plus')}</button>`}
      </div>
    </article>`;
  };

  /* Inicio = menú: título, días y platos. */
  const weeklyBox = () => {
    if (!CONFIG.weeklyOn) return '';
    if (!state.weekly) return `<button class="weekly-btn" data-act="weekly-on">${ico('cal')}<span><b>Arma tu semana</b> <small>· obtén ${esc(promoTxt())}</small></span><em>${ico('right')}</em></button>`;
    const done = daysWithLunch().length; const all = weekDays().length;
    const next = weekDays().find((i) => !daysWithLunch().includes(i));
    return `<div class="weekly-box${done === all ? ' is-done' : ''}">
      <div class="weekly-box__top"><b>Pedido semanal · ${done} de ${all} días</b><button class="linkbtn" data-act="weekly-off">Salir</button></div>
      <div class="weekly-box__bar"><i style="width:${(done / all) * 100}%"></i></div>
      <span>${done === all ? `¡Listo! Tienes tu ${esc(promoTxt())}.` : `Elige el plato del ${esc(WEEK[next].n.toLowerCase())} para obtener tu ${esc(promoTxt())}.`}</span>
    </div>`;
  };
  const vMenu = () => {
    const day = state.day;
    const list = DISHES.filter((d) => d.day === day);
    const inCart = (i) => DISHES.some((d) => d.day === i && state.cart[d.id]);
    const closed = PUBLISHED[day] && !canAdd(day);
    const notYet = closed && canChange(day);
    const body = !PUBLISHED[day] || !list.length
      ? `<p class="muted" style="text-align:center;padding:40px 0">${CONFIG.aviso ? esc(CONFIG.aviso) : 'Menú aún no publicado.'}</p>`
      : `${closed ? `<p class="note" style="margin-bottom:10px">${ico('clock')}<span>${notYet ? `Los pedidos de este día se abren el ${esc(opensTxt(day))}.${canWeekly(day) ? ' Para pedirlo desde ya, toca «Arma tu semana».' : ''}` : `Los pedidos de este día cerraron a las ${esc(CONFIG.deadline)}.`}</span></p>` : ''}<div class="menu-list fill${closed ? ' is-closed' : ''}">${list.map((d) => menuRow(d.id, d)).join('')}</div>`;
    return `
    <header class="mhead"><h1>Menú</h1></header>
    ${CONFIG.aviso && weekDays().length ? `<div class="note" style="margin-bottom:10px">${ico('info')}<span>${esc(CONFIG.aviso)}</span></div>` : ''}
    ${weekDays().length > 1 && weekDays().every((i) => canWeekly(i)) ? weeklyBox() : ''}
    <div class="days" role="tablist" aria-label="Días de la semana">${WEEK.map((w, i) => `<button class="day" role="tab" data-act="day" data-i="${i}" aria-selected="${i === day}">${inCart(i) ? '<span class="dot" aria-label="Con platos en tu pedido"></span>' : ''}<small>${i === TODAY ? 'Hoy' : w.s}</small><b>${w.d}</b></button>`).join('')}</div>
    ${body}`;
  };

  /* Barra de acción fija: el botón para avanzar siempre está a la vista */
  let pendingBar = '';
  // Se dibuja fuera del contenido animado para que quede fija abajo de verdad
  const actionbar = (o) => { pendingBar = barHtml(o); return ''; };
  const barHtml = ({ back, sum, btn }) => `<div class="actionbar">
    ${back ? `<a class="actionbar__back" href="#${back}" aria-label="Atrás">${ico('left')}</a>` : ''}
    ${sum ? `<div class="actionbar__sum"><span>Total</span><b class="num">${sum}</b></div>` : ''}
    ${btn || ''}
  </div>`;

  /* Pantalla 6 · Carrito */
  const flow = (step) => {
    const s = ['Pedido', 'Postre', 'Pago', 'Comprobante', 'Listo'];
    return `<div class="flow" aria-label="Progreso">${s.map((t, i) => `${i ? '<hr>' : ''}<span class="${i < step ? 'is-done' : i === step ? 'is-on' : ''}"><i>${i < step ? '✓' : i + 1}</i><em>${t}</em></span>`).join('')}</div>`;
  };
  const groupByDay = (items) => {
    const g = {};
    items.forEach((it) => { (g[it.d.day] ||= []).push(it); });
    return Object.entries(g).sort((a, b) => a[0] - b[0]);
  };
  /* Detalle especial del plato (ej.: «sin arroz»): la cocina lo ve aparte, en la columna Especial */
  /* Detalle por plato («sin arroz»…): solo en los platos que administración habilitó, con sus opciones rápidas y, si se eligió, la cajita */
  const noteCfg = (k) => { const d = item(k); const c = d && !d.dessert ? (CONFIG.detalle || {})[d.cat] : null; return c && (c.caja || (c.opciones || []).length) ? { caja: !!c.caja, opts: c.opciones || [] } : null; };
  const noteOpts = (k) => noteCfg(k)?.opts || [];
  const noteBox = (k) => { const cfg = noteCfg(k); if (!cfg) return ''; const NOTE_OPTS = cfg.opts; const cur = (state.notes || {})[k] || ''; const on = cur.split(/,\s*/).filter(Boolean);
    const extra = on.filter((x) => !NOTE_OPTS.includes(x)).join(', ');
    return `<div class="cnote">${NOTE_OPTS.map((o) => `<button type="button" class="cnote__o" data-act="note-opt" data-id="${k}" data-v="${esc(o)}" aria-pressed="${on.includes(o)}">${esc(o)}</button>`).join('')}
      ${cfg.caja ? `<input class="input cnote__in" data-note="${k}" value="${esc(extra)}" placeholder="Otro detalle para la cocina" maxlength="60">` : ''}</div>`; };
  const setNote = (k, opts, extra) => { state.notes = state.notes || {}; const v = [...opts, ...(extra ? [extra.trim()] : [])].filter(Boolean).join(', '); if (v) state.notes[k] = v; else delete state.notes[k]; };
  const vCarrito = () => {
    const items = cartItems();
    if (!items.length) return `${flow(0)}<div class="empty"><span class="empty__ico">${ico('bag')}</span><h1 class="ttl">Tu pedido está vacío</h1><p class="muted">Elige tu plato en el menú.</p></div>
      ${actionbar({ btn: `<a class="btn" href="#menu">${ico('book')} Ver menú</a>` })}`;
    const c = co(state.worker.cid);
    const hour = c.delivery.split('·').pop().trim();
    const off = cartDiscount();
    return `${flow(0)}
    <h1 class="ttl">Tu pedido</h1>
    <div class="fill cartfill">
    <div class="cart">
      ${groupByDay(items).map(([day, its]) => `<div class="cart__day">${ico('cal')} ${esc(dayShort(+day))} · entrega ${esc(hour)}</div>
        ${its.map(({ d, q }) => `<div class="cline">
          <img src="${esc(d.img || '')}" alt="">
          <div class="cline__t"><b>${esc(d.name)}</b><span class="num">${bs(d.price * q)}</span></div>
          <span class="qty qty--light"><button data-act="dec" data-id="${d.id}" aria-label="Quitar uno">${ico(q === 1 ? 'trash' : 'minus')}</button><span>${q}</span><button data-act="inc" data-id="${d.id}" aria-label="Añadir uno">${ico('plus')}</button></span>
        </div>${d.dessert ? '' : noteBox(d.id)}`).join('')}`).join('')}
    </div>
    <div class="cart__extra">
      ${off ? `<span class="cart__off">Descuento semanal: <b class="num">−${bs(off)}</b></span>` : ''}
    </div>
    </div>
    ${actionbar({ sum: bs(cartTotal()), btn: `<a class="btn" href="#postre">Continuar ${ico('right')}</a>` })}`;
  };

  /* Paso intermedio · ¿Deseas postre? (un postre por día) */
  const vPostre = () => {
    const lunch = cartItems().filter((i) => !i.d.dessert);
    if (!lunch.length) return vCarrito();
    const days = [...new Set(lunch.map((i) => i.d.day))].sort((a, b) => a - b).filter((day) => DESSERTS.some((p) => p.day === day));
    const nDes = cartItems().filter((i) => i.d.dessert).reduce((a, i) => a + i.q, 0);
    return `${flow(1)}
    <h1 class="ttl ttl--c">¿Deseas postre?</h1>
    <div class="menu-list menu-list--one fill">${days.map((day) => `${days.length > 1 ? `<div class="cart__day">${ico('cal')} ${esc(dayShort(day))}</div>` : ''}${DESSERTS.filter((p) => p.day === day).map((p) => menuRow(`${p.id}@${day}`, p)).join('')}`).join('')}</div>
    ${actionbar({ back: 'carrito', sum: bs(cartTotal()), btn: `<a class="btn" href="#pago">${nDes ? 'Continuar' : 'No, gracias'} ${ico('right')}</a>` })}`;
  };

  /* Pantalla 7 · Pago con QR: descargar el QR y seguir los pasos */
  let QR_FILE = CONFIG.qrUrl;
  // El QR se carga por adelantado para poder compartirlo/guardarlo en el mismo toque (iOS lo exige).
  let qrBlob = null;
  try { fetch(QR_FILE).then((r) => r.blob()).then((b) => { qrBlob = b; }).catch(() => {}); } catch { /* sin red */ }
  // Nunca navega a la imagen: en celular abre «Guardar imagen» del sistema; en computadora descarga el archivo.
  // Guardar el QR en la galería. En celular abre la hoja del sistema («Guardar imagen» → Fotos);
  // en computadora descarga el archivo. Nunca navega a la imagen.
  // Dentro de la vista previa de Claude el teléfono bloquea ambas cosas: ahí se guarda manteniendo presionado el QR.
  const downloadQR = (done) => {
    if (window.self !== window.top || !qrBlob) return 'preview';
    const name = `QR-Guru-${cartTotal()}Bs.png`;
    try {
      const file = new File([qrBlob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).then(() => done(true)).catch(() => {});
        return 'share';
      }
      const url = URL.createObjectURL(qrBlob);
      const a = Object.assign(document.createElement('a'), { href: url, download: name });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      done(true);
      return 'download';
    } catch { return 'preview'; }
  };
  const payable = () => r2(Math.max(0, cartTotal() - wallet()));
  const vPago = () => {
    const items = cartItems();
    const sw = state.swap;
    if (!items.length && !sw) return vCarrito();
    const t = sw ? sw.amount : payable();
    const used = sw ? sw.use : r2(cartTotal() - t);
    if (!sw && t === 0) return `${flow(2)}
      <div class="qrcard fill"><span class="label">Total del pedido</span><span class="qrcard__amount num">${bs(cartTotal())}</span>
        <span class="qrcard__demo is-hint">${ico('check')} Tu saldo a favor cubre todo el pedido</span></div>
      ${actionbar({ back: state.editing ? 'editar' : 'postre', btn: `<button class="btn" data-act="pay"${state.paying ? ' disabled' : ''}>${state.paying ? 'Guardando…' : `Confirmar con mi saldo ${ico('check')}`}</button>` })}`;
    // Una sola pantalla: QR + descargar. Los pasos se explican en el video tutorial.
    const saved = state.qrSaved || state.qrHint;
    return `${flow(2)}
      <div class="qrcard fill">
        <span class="label">${sw ? `Diferencia por cambiar a ${esc(item(sw.to)?.name || '')}` : 'Total a pagar'}</span>
        <span class="qrcard__amount num">${bs(t)}</span>
        ${used > 0 ? `<span class="small muted">Se usan ${bs(used)} de tu saldo a favor</span>` : ''}
        <img src="${QR_FILE}" alt="Código QR de pago de Gurú Catering">
        <span class="qrcard__demo${saved ? ' is-hint' : ''}">${state.qrHint ? 'Mantén presionado el QR y elige «Guardar en Fotos»' : state.qrSaved ? `${ico('check')} QR guardado · paga desde tu banco` : `QR válido solo hoy, ${esc(dayLong(TODAY))}`}</span>
      </div>
      ${actionbar({ back: state.editing || sw ? 'editar' : 'postre', btn: saved ? `<a class="btn" href="#comprobante" data-act="qr-done">Ya pagué ${ico('right')}</a>` : `<button class="btn" data-act="qr-download">${ico('download')} Descargar QR para pagar</button>` })}`;
  };

  /* Pantalla 7b · Confirmar el pedido subiendo el comprobante */
  const vComprobante = () => {
    const items = cartItems();
    const rep = state.replacing && editOrder();
    const sw = state.swap;
    if (!items.length && !rep && !sw) return vCarrito();
    const r = state.receipt;
    const msg = rep ? `Nuevo comprobante del pedido ${esc(rep.no)} por <b class="num" style="color:var(--ink)">${bs(rep.total)}</b>.`
      : sw ? `Para confirmar el cambio a ${esc(item(sw.to)?.name || '')}: <b class="num" style="color:var(--ink)">${bs(sw.amount)}</b>.`
      : state.editing ? `Para confirmar lo que agregaste: <b class="num" style="color:var(--ink)">${bs(payable())}</b>.`
      : `Para confirmar tu pedido de <b class="num" style="color:var(--ink)">${bs(payable())}</b>.`;
    return `${rep ? '' : flow(3)}
    <h1 class="ttl ttl--c">${rep ? 'Cambiar comprobante' : 'Sube tu pago'}</h1>
    <p class="muted" style="text-align:center;margin:-4px 0 16px">${msg}</p>
    <div class="fill upfill">
    ${r ? `<div class="file-ok${r.check && !r.check.ok ? ' is-bad' : ''}">${r.url ? `<img class="file-ok__thumb" src="${r.url}" alt="">` : `<span class="file-ok__thumb">${ico('receipt')}</span>`}<div><b>${esc(r.name)}</b><span>${!r.check ? 'Subiendo…' : r.check.ok ? 'Listo' : 'No válido'}</span></div><button class="icon-btn" data-act="receipt-clear" aria-label="Quitar comprobante">${ico('x')}</button></div>
        <div class="verify">
          ${!r.check ? `<div class="verify__load"><i></i><span id="ocrProg">Leyendo el comprobante…</span></div>`
            : r.check.ok ? `<div class="verify__ok">${ico('check')} Comprobante recibido${r.check.status === 'revisar' ? ' · lo revisará administración' : ''}</div>`
            : `<p class="verify__msg">Este comprobante no es válido: ${esc(r.check.checks.filter((x) => x[2] === 'bad').map((x) => x[1]).join(' · '))}. Sube el comprobante del pago que hiciste con este QR.</p>`}
          ${r.check && r.check.checks ? `<div class="vchecks">${r.check.checks.map(([k, v, st]) => `<div class="is-${st}">${ico(st === 'ok' ? 'check' : st === 'bad' ? 'x' : 'info')}<span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
        </div>`
        : `<label class="drop drop--big" data-drop>${ico('upload')}<b>Subir comprobante</b><span>Captura o PDF · toca para elegir</span><input type="file" accept="image/*,.pdf" data-file="receipt"></label>`}
    </div>
    ${actionbar({ back: rep ? 'editar' : 'pago', btn: `<button class="btn" data-act="pay" ${r && r.check && r.check.ok && !state.paying ? '' : 'disabled'}>${state.paying ? 'Guardando…' : `${rep ? 'Enviar comprobante' : 'Confirmar pedido'} ${ico('check')}`}</button>` })}`;
  };

  /* Recargar saldo: el cliente paga con el QR o por transferencia, sube la captura y administración la aprueba.
     Al aprobarse, el monto entra a su saldo y se descuenta solo en cada pedido. */
  const REC_EST = { pendiente: ['En revisión', 'warn'], aprobada: ['Aprobada', 'ok'], rechazada: ['Rechazada', 'bad'] };
  const vRecarga = () => {
    const rc = state.rc ||= { monto: '', file: null, url: '', check: null, sending: false };
    const m = +rc.monto || 0, okMonto = m >= 10 && m <= 5000;
    const mias = LIVE.recargas || [];
    const pend = mias.filter((x) => x.estado === 'pendiente').reduce((a, x) => a + +x.monto, 0);
    const lista = mias.slice(0, 8).map((x) => `<div class="rc-row"><span><b class="num">${bs(+(x.acreditado ?? x.monto))}</b><small>${esc(new Date(x.creado).toLocaleDateString('es-BO', { day: 'numeric', month: 'short' }))}${x.estado === 'rechazada' && x.motivo ? ` · ${esc(x.motivo)}` : ''}</small></span>${chip(REC_EST[x.estado] || ['', 'ok'])}</div>`).join('');
    const subida = rc.file ? `<div class="file-ok${rc.check && !rc.check.ok ? ' is-bad' : ''}">${rc.url ? `<img class="file-ok__thumb" src="${rc.url}" alt="">` : `<span class="file-ok__thumb">${ico('receipt')}</span>`}<div><b>${esc(rc.file.name)}</b><span>${!rc.check ? 'Leyendo la captura…' : rc.check.ok ? 'Lista para enviar' : 'Revisa la captura'}</span></div><button class="icon-btn" data-act="rc-quitar" aria-label="Quitar captura">${ico('x')}</button></div>
        ${rc.check && rc.check.checks ? `<div class="vchecks">${rc.check.checks.map(([k, v, st]) => `<div class="is-${st}">${ico(st === 'ok' ? 'check' : st === 'bad' ? 'x' : 'info')}<span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}`
      : `<label class="drop" data-drop>${ico('upload')}<b>Subir captura del pago</b><span>Foto o captura del comprobante · toca para elegir</span><input type="file" accept="image/*,.pdf" data-file="recarga"></label>`;
    actionbar({ back: 'historial', btn: `<button class="btn" data-act="rc-enviar"${okMonto && rc.file && rc.check && rc.check.ok && !rc.sending ? '' : ' disabled'}>${rc.sending ? 'Enviando…' : `Enviar recarga ${ico('check')}`}</button>` });
    return `
    <h1 class="ttl ttl--c">Recargar saldo</h1>
    <p class="muted" style="text-align:center;margin:-4px 0 18px">Carga lo que vas a gastar en el mes. Se descuenta solo en cada pedido.</p>
    <div class="rc">
      <section class="card pad rc-paso"><h2 class="h3">1. ¿Cuánto quieres cargar?</h2>
        <div class="rc-montos">${[200, 400, 600, 800].map((v) => `<button type="button" class="btn btn--ghost" data-act="rc-monto" data-v="${v}" aria-pressed="${m === v}">${bs(v)}</button>`).join('')}</div>
        <div class="field"><label for="rcMonto">Otro monto (Bs)</label><input id="rcMonto" class="input" type="number" min="10" max="5000" step="1" inputmode="numeric" placeholder="Ej.: 500" data-rc="monto" value="${esc(rc.monto)}"></div>
      </section>
      <section class="card pad rc-paso"><h2 class="h3">2. Paga con el QR o por transferencia</h2>
        <div class="rc-qr"><img src="${QR_FILE}" alt="Código QR de pago de Gurú Catering"><div>
          <p class="small">Paga <b class="num">${okMonto ? bs(m) : 'el monto que elegiste'}</b> desde la app de tu banco escaneando el QR, o por transferencia a:</p>
          <p class="rc-cta"><b>${esc(CONFIG.account?.name || '')}</b><br>${esc(CONFIG.bank || '')} · ${esc(CONFIG.account?.no || '')}</p>
          <button type="button" class="btn btn--ghost btn--sm" data-act="rc-qr">${ico('download')} Guardar QR</button></div></div>
      </section>
      <section class="card pad rc-paso"><h2 class="h3">3. Sube la captura</h2>${okMonto ? '' : '<p class="small muted">Primero elige el monto.</p>'}${subida}</section>
      ${pend ? `<p class="rc-pend">${ico('info')}<span>Tienes ${bs(pend)} en revisión. Se suman a tu saldo cuando administración los apruebe.</span></p>` : ''}
      ${lista ? `<section class="rc-lista"><h2 class="h3">Mis recargas</h2>${lista}</section>` : ''}
    </div>`;
  };
  const setRecarga = (file) => {
    const rc = state.rc; if (!file || !rc) return;
    if (!(+rc.monto >= 10 && +rc.monto <= 5000)) { toast('Primero elige cuánto vas a cargar (de 10 a 5000 Bs)', 'info'); return; }
    Object.assign(rc, { file, url: file.type && file.type.startsWith('image/') ? URL.createObjectURL(file) : '', check: null });
    render(true);
    const expected = +rc.monto || 0;
    const done = (check) => { if (state.rc === rc && rc.file === file) { rc.check = check; render(true); } };
    if (!window.GeradPagos) return done({ ok: true, status: 'revisar', checks: [['Lectura', 'Lo revisa administración', 'warn']], fields: {} });
    window.GeradPagos.read(file, () => {}).then((res) => {
      const ev = window.GeradPagos.evaluate(res.fields, { expected, who: workerName(), dates: [new Date().toLocaleDateString('en-CA')], account: CONFIG.account, otherTxns: new Map() });
      done({ ok: ev.status !== 'no-valido', status: ev.status, checks: ev.checks, fields: res.fields });
    }).catch(() => done({ ok: true, status: 'revisar', checks: [['Lectura', 'No se pudo leer: lo revisa administración', 'warn']], fields: {} }));
  };

  /* Pantalla 8 · Confirmación */
  const vConfirmacion = () => {
    const o = state.lastOrder;
    if (!o) return `<div class="empty"><span class="empty__ico">${ico('receipt')}</span><h1 class="ttl">Aún no registraste un pedido</h1></div>${actionbar({ btn: `<a class="btn" href="#menu">Ir al menú</a>` })}`;
    const names = o.items.map(([id, q]) => `${q > 1 ? q + ' × ' : ''}${item(id)?.name || ''}`).join(', ');
    return `${flow(4)}
    <div class="done fill">
      <span class="done__check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 9.5 17 19 7.5"/></svg></span>
      <h1 class="ttl ttl--c">${o.updated ? 'Pedido actualizado' : 'Pedido confirmado'}</h1>
      <p class="done__note">${o.updated ? 'Tu pedido ya está actualizado.' : 'Tu pedido ya está hecho.'}</p>
      <div class="ticket">
        <div><span>Pedido</span><b>${esc(o.no)}</b></div>
        <div><span>Entrega</span><b>${esc(o.days)}</b></div>
        <div><span>Platos</span><b>${esc(names)}</b></div>
        <div><span>Total</span><b class="num">${bs(o.total)}</b></div>
        <div><span>Pago</span>${(() => { const h = state.history.find((x) => x.no === o.no); return chip(h ? (PAY[h.pay] || PAY.ok) : ['Recibido', 'ok']); })()}</div>
      </div>
    </div>
    ${actionbar({ btn: `<a class="btn" href="#menu">${ico('book')} Volver al menú</a>` })}`;
  };

  /* Mis pedidos: los de esta semana se pueden editar (agregar postre/plato o cambiar comprobante) */
  const vHistorial = () => {
    const row = (h) => {
      const d = item(h.items[0][0]);
      const names = h.items.map(([id, q]) => `${q > 1 ? q + ' × ' : ''}${item(id)?.name || 'Plato'}`).join(' + ');
      return `<div class="hrow">
        <img src="${esc(d?.img || '')}" alt="">
        <div class="hrow__t"><b>${esc(names)}</b><span>${esc(h.when)} · ${esc(h.no)}</span>
          ${h.edit || h.pay !== 'ok' ? chip(h.pay === 'ok' ? ['Pago verificado', 'ok'] : h.pay === 'flag' ? ['Pago en revisión', 'warn'] : PAY[h.pay] || ['Recibido', 'ok']) : chip([h.st, 'ok'])}</div>
        <div class="hrow__r"><b class="num">${bs(h.total)}</b>${h.edit ? `<button class="hedit" data-act="edit" data-no="${h.no}">${ico('edit')} Editar</button>` : ''}${h.edit ? '' : claimChip(h.no) || `<button class="hedit" data-act="rep-open" data-no="${h.no}">${ico('edit')} Sugerencia</button>`}</div>
      </div>`;
    };
    const now = state.history.filter((h) => h.edit);
    const past = state.history.filter((h) => !h.edit);
    return `
    <h1 class="ttl">Mis pedidos</h1>
    <div class="saldo">${ico('wallet')}<span><b>Saldo: ${bs(wallet())}</b>${(LIVE.recargas || []).some((x) => x.estado === 'pendiente') ? 'Tienes una recarga en revisión' : 'Se descuenta solo en cada pedido'}</span><a class="btn btn--sm" href="#recargar" data-act="rc-abrir">Recargar</a></div>
    ${now.length ? `<div class="cart__day">Por entregar</div><div class="hlist">${now.map(row).join('')}</div>` : ''}
    ${past.length ? `<div class="cart__day">Pedidos anteriores</div><div class="hlist">${past.map(row).join('')}</div>` : ''}
    ${!now.length && !past.length ? `<div class="empty"><span class="empty__ico">${ico('receipt')}</span><p class="muted">Todavía no tienes pedidos.</p><a class="btn" href="#menu">Ir al menú</a></div>` : ''}`;
  };

  /* Caja de sugerencias: después de recibir su pedido, el cliente cuenta qué podemos mejorar. Llega al panel (Pedidos → Sugerencias) */
  const REASONS = [['sabor', 'Sabor', 'pot'], ['porcion', 'Porción', 'leaf'], ['temperatura', 'Temperatura', 'info'], ['puntualidad', 'Puntualidad', 'clock'], ['presentacion', 'Presentación', 'image'], ['idea', 'Una idea', 'edit']];
  const OLD_REASONS = { tarde: 'Llegó tarde', nollego: 'No llegó', mal: 'Llegó en mal estado', distinto: 'No era lo que pidió', otro: 'Otro' };
  const reasonText = (k) => (k === 'idea' ? 'Sugerencia' : (REASONS.find((r) => r[0] === k) || [])[1] || OLD_REASONS[k] || 'Sugerencia');
  const needsPhoto = () => false;
  const claimOf = (no) => LIVE.claims.find((c) => c.no === no && c.email === wKey());
  const claimChip = (no) => { const c = claimOf(no); if (!c) return ''; return c.status === 'abierto' ? chip(['Sugerencia enviada', 'ok']) : chip([c.credit ? `${bs(c.credit)} a tu saldo` : 'Sugerencia leída', 'ok']); };
  const vReporte = () => {
    const h = state.history.find((x) => x.no === state.reportNo);
    if (!h) return vHistorial();
    const r = state.rep && state.rep.no === h.no ? state.rep : (state.rep = { no: h.no, reason: '', photo: null, note: '' });
    const names = h.items.map(([id, q]) => `${q > 1 ? q + ' × ' : ''}${item(id)?.name || 'Plato'}`).join(' + ');
    const pic = item(h.items[0]?.[0])?.img || '';
    return `
    <section class="sug">
      <h1 class="ttl">¿Qué podemos mejorar?</h1>
      <div class="sug__pedido">${pic ? `<img src="${esc(pic)}" alt="">` : ''}<span><b>${esc(names)}</b><small>${esc(h.when)} · ${esc(h.no)}</small></span></div>
      <label class="sug__nota" for="repNote">
        <textarea id="repNote" class="sug__txt" rows="7" maxlength="600" data-rep="note" placeholder="Toca aquí para escribir…">${esc(r.note)}</textarea>
        <span class="sug__cont"><span id="repCount">${(r.note || '').length}</span>/600</span>
      </label>
    </section>
    ${actionbar({ back: 'historial', btn: `<button class="btn" data-act="rep-send">Enviar sugerencia ${ico('check')}</button>` })}`;
  };
  /* Al enviar, la nota se dobla, vuela hasta el logo de Gurú y el logo da un saltito */
  const flyNote = () => new Promise((done) => {
    const src = $('.sug__nota'), dst = $('.w-head .logo-mark img') || $('.logo-mark img');
    if (!src || !dst || !src.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    const a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
    const n = document.createElement('div'); n.className = 'sug-vuela'; n.setAttribute('aria-hidden', 'true');
    n.textContent = ($('#repNote')?.value || '').slice(0, 160);
    Object.assign(n.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.appendChild(n); src.style.visibility = 'hidden';
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    n.animate([{ transform: 'none' }, { transform: 'scale(.4) rotate(-7deg)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' }).finished
      .then(() => n.animate([
        { transform: 'scale(.4) rotate(-7deg)', opacity: 1 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(.24) rotate(6deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(.04) rotate(16deg)`, opacity: 0.15 }], { duration: 780, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }).finished)
      .then(() => { n.remove(); dst.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2) rotate(-4deg)' }, { transform: 'scale(1)' }], { duration: 460, easing: 'cubic-bezier(.3,.7,.4,1)' }); setTimeout(done, 420); })
      .catch(() => { n.remove(); done(); });
  });
  const shrinkPhoto = (file) => new Promise((ok, ko) => {
    const u = URL.createObjectURL(file); const im = new Image();
    im.onload = () => { const k = Math.min(1, 1000 / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.62)); };
    im.onerror = () => ko(new Error('No se pudo abrir la foto.')); im.src = u;
  });

  /* Cambiar un plato del pedido: más barato → la diferencia va al saldo; más caro → se usa el saldo y se paga el resto */
  const swapItem = (items, from, to) => { const it = items.find(([k]) => k === from); if (!it) return; if (it[1] > 1) { it[1]--; items.push([to, 1]); } else it[0] = to; };
  /* Cambiar un plato: la base calcula la diferencia. Más barato: vuelve al saldo. Más caro: se usa el saldo
     y, si no alcanza, se paga la diferencia con un comprobante (el cambio se aplica al pagar). */
  const swapRPC = async (h, from, to) => {
    const r = must(await SB.rpc('cambiar_plato', { p_numero: h.no, p_fecha: itemDate(from), p_de: itemCat(from), p_a: itemCat(to) }));
    const b = item(to);
    toast(r.diferencia < 0 ? `Cambiaste a ${b.name}: ${bs(-r.diferencia)} se sumaron a tu saldo` : r.saldo_usado > 0 ? `Cambiaste a ${b.name}: se usaron ${bs(+r.saldo_usado)} de tu saldo` : `Cambiaste a ${b.name}`);
    liveSave();
    return r;
  };
  const startSwap = (h, from, to) => {
    const a = item(from), b = item(to); if (!a || !b) return;
    const diff = r2(b.price - a.price);
    const use = Math.min(wallet(), Math.max(0, diff)), rest = r2(Math.max(0, diff) - use);
    if (rest > 0) { state.swap = { no: h.no, from, to, diff, use, amount: rest }; state.receipt = null; state.qrSaved = false; state.qrHint = false; go('pago'); return; }
    swapRPC(h, from, to).then(() => reload()).catch((e) => toast(errMsg(e), 'info'));
  };

  /* Editar pedido: solo cambiar plato. Más barato → saldo; más caro → QR nuevo por la diferencia */
  const editOrder = () => state.history.find((x) => x.no === state.editing);
  const vEditar = () => {
    const h = editOrder();
    if (!h) return vHistorial();
    return `
    <h1 class="ttl">Editar pedido</h1>
    <div class="paid">
      <div class="paid__h"><span>${esc(h.no)} · ${esc(h.when)}</span><b class="num">${bs(h.total)}</b></div>
      ${h.items.map(([id, q]) => `<div class="paid__i">${ico('check')} ${q > 1 ? q + ' × ' : ''}${esc(item(id)?.name || '')}</div>`).join('')}
    </div>
    <div class="cart__day">Cambiar plato · hasta las ${CONFIG.deadline} del día de entrega</div>
    <div class="swaps">${h.items.filter(([k]) => !item(k)?.dessert).map(([k]) => { const d = item(k); const ok = canChange(d.day); return `<div class="swap"><img src="${esc(d.img || '')}" alt=""><div><b>${esc(d.name)}</b><span>${esc(dayShort(d.day))} · ${bs(d.price)}</span></div>${ok ? `<button class="hedit" data-act="swap-open" data-k="${k}">${ico('edit')} Cambiar</button>` : '<span class="small muted">Ya cerró</span>'}</div>`; }).join('')}</div>
    ${(() => { const ds = h.items.filter(([k]) => item(k)?.dessert); return ds.length ? `<div class="cart__day">Postre · puedes quitarlo hasta las ${CONFIG.deadline}</div>
    <div class="swaps">${ds.map(([k, q]) => { const d = item(k); const ok = canChange(d.day); return `<div class="swap"><img src="${esc(d.img || '')}" alt=""><div><b>${q > 1 ? q + ' × ' : ''}${esc(d.name)}</b><span>${esc(dayShort(d.day))} · ${bs(d.price)}</span></div>${ok ? `<button class="hedit" data-act="dessert-rm" data-k="${k}">${ico('trash')} Quitar</button>` : '<span class="small muted">Ya cerró</span>'}</div>`; }).join('')}</div>` : ''; })()}
    <p class="swap-nota">${ico('info')}<span>Si eliges un plato más barato o quitas el postre, la diferencia se carga a tu saldo. Si el plato nuevo es más caro, ${wallet() ? `primero se usa tu saldo (${bs(wallet())}) y ` : ''}pagas solo la diferencia con un QR nuevo.</span></p>
    ${actionbar({ back: 'historial' })}`;
  };

  /* ==========================================================================
     PANTALLA DE COCINA (en vivo): qué preparar hoy, cuántos de cada plato y los cambios al instante
     ========================================================================== */
  const KITCHEN_CODES = ['GERAD-COCINA'];
  let kdsSeen = null, kdsLastFeed = null;
  let audio = null;
  const audioCtx = () => { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch { /* sin audio */ } return audio; };
  addEventListener('pointerdown', () => { if (route() === 'cocina') audioCtx(); }, { passive: true });
  const beep = () => { const A = audioCtx(); if (!A) return; try { [0, 0.18].forEach((t, k) => { const o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.value = k ? 1175 : 880; g.gain.setValueAtTime(0.0001, A.currentTime + t); g.gain.exponentialRampToValueAtTime(0.35, A.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, A.currentTime + t + 0.35); o.connect(g).connect(A.destination); o.start(A.currentTime + t); o.stop(A.currentTime + t + 0.4); }); } catch { /* sin audio */ } };
  const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'ahora' : m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} h`; };
  const feedText = (f) => {
    const c = co(f.cid).name; const n = (k) => item(k)?.name || 'plato';
    if (f.t === 'nuevo') return [`${f.who} · ${c}`, `Nuevo pedido: ${f.items.map(([k, q]) => `${q > 1 ? q + ' × ' : ''}${n(k)}`).join(', ')}`, 'plus'];
    if (f.t === 'agregado') return [`${f.who} · ${c}`, `Agregó ${f.items.map(([k, q]) => `${q > 1 ? q + ' × ' : ''}${n(k)}`).join(', ')}`, 'plus'];
    if (f.t === 'cambio') return [`${f.who} · ${c}`, `Cambió ${n(f.from)} por ${n(f.to)}`, 'history'];
    if (f.t === 'reporte') return [`${f.who} · ${c}`, `Sugerencia: ${reasonText(f.reason)}`, 'info'];
    return [f.who || '', '', 'info'];
  };
  const vCocina = () => {
    document.title = 'Gurú Catering · Cocina';
    const ok = state.session === 'admin';
    if (!ok) { state.after = 'cocina'; setTimeout(() => go('admin'), 0); return ''; } // entra con la misma cuenta de administración
    if (TODAY < 0 || TODAY > 4) return `<div class="kds kds--login"><div class="kds-login"><img src="assets/logo-guru-marfil.png?v=202701021257" alt="Gurú"><h1>Hoy no hay servicio</h1><p>La pantalla muestra los pedidos de lunes a viernes.</p></div></div>`;
    const KV = kdsVista(), day = KV.day; // desde la apertura (14:00) la cocina ya muestra los pedidos de mañana
    const L = prodFor(day), Sw = prodFor(day, true);
    const all = [...L, ...Sw];
    const key = (p) => (p.d.dessert ? p.d.id.split('@')[0] + '@' + day : p.d.id);
    const st = (p) => LIVE.kitchen[`${day}|${key(p)}`] || { st: 'pend', n: 0 };
    const nL = L.reduce((a, p) => a + p.total, 0), nS = Sw.reduce((a, p) => a + p.total, 0);
    const ready = all.filter((p) => st(p).st === 'listo').reduce((a, p) => a + Math.min(p.total, st(p).n || p.total), 0);
    const seen = kdsSeen || {}; const bump = new Set();
    let more = false;
    all.forEach((p) => { if (kdsSeen && (seen[key(p)] === undefined || seen[key(p)] !== p.total)) { bump.add(key(p)); if ((seen[key(p)] || 0) < p.total) more = true; } });
    if (more && state.kdsSound !== false) beep(); // suena cada vez que sube la cantidad de un plato
    kdsSeen = Object.fromEntries(all.map((p) => [key(p), p.total]));
    const fresh = kdsLastFeed === null ? new Set() : new Set(LIVE.feed.filter((f) => f.at > kdsLastFeed).map((f) => f.id));
    kdsLastFeed = LIVE.feed[0]?.at || kdsLastFeed || 0;
    const cos = COMPANIES.filter((c) => all.some((p) => p.by[c.id]));
    // Un color por plato: se mantiene igual para el mismo plato y no se repite en el mismo día
    const PAL = ['#4FAE7E', '#EE8763', '#9B82D6', '#5E9DDC', '#E2AE2C', '#E2789F', '#7DBA5F', '#EE9842', '#45B2BA', '#BF9A6E'];
    const used = new Set(), colOf = {};
    all.forEach((p) => { const id = p.d.cat || key(p); let h = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % PAL.length; while (used.has(h) && used.size < PAL.length) h = (h + 1) % PAL.length; used.add(h); colOf[key(p)] = PAL[h]; });
    const card = (p) => {
      const s = st(p), k = key(p); const delta = s.st === 'listo' && s.n ? p.total - s.n : 0;
      return `<article class="kcard kcard--${s.st}${bump.has(k) ? ' is-bump' : ''}" style="--kcol:${colOf[k]}" data-act="kds-st" data-k="${k}" data-n="${p.total}" role="button" tabindex="0" aria-label="${esc(p.d.name)}: ${p.total}. Tocar para cambiar estado">
        <div class="kcard__t">${p.d.dessert ? '<span class="kcard__tag">Postre</span>' : ''}<b>${esc(p.d.name)}</b>${cos.length > 1 ? `<span class="kcard__by">${cos.filter((c) => p.by[c.id]).map((c) => `${esc(c.name)} ${p.by[c.id]}`).join(' · ')}</span>` : ''}
          ${delta > 0 ? `<em class="kcard__delta">+${delta} por preparar</em>` : delta < 0 ? `<em class="kcard__delta">${delta} cambiaron de plato</em>` : ''}</div>
        <div class="kcard__foot"><span class="kcard__state">${{ pend: 'Pendiente', prep: 'Preparando', listo: 'Listo' }[s.st]}</span><span class="kcard__n">${p.total}</span></div>
      </article>`;
    };
    const evtBox = (() => { const ev = nextEvents(); if (!ev.length) return ''; const e = ev[0], d = evtDays(e.fecha), more = ev.length - 1;
      return `<aside class="kevt" data-act="evt-hoja" data-i="${(CONFIG.eventos || []).indexOf(e)}" role="button" tabindex="0" aria-label="Próximo evento: ${esc(e.nombre)}. Tocar para ver qué hay que preparar"><b>${d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : `${d} días`}</b><span>${d > 1 ? 'faltan para ' : ''}<strong>${esc(e.nombre)}</strong></span>${more ? `<small>y ${more} ${more === 1 ? 'evento' : 'eventos'} más</small>` : ''}</aside>`; })();
    return `<div class="kds">
      <header class="kds__head">
        <div class="kds__brand"><img src="assets/logo-guru.png?v=202701021257" alt="Gurú" class="kds__logo"><div class="kds__day"><b>Cocina</b><span>${esc(dayLong(day).replace(/^./, (c) => c.toUpperCase()))}${day !== TODAY ? ' · mañana' : ''}</span></div></div>
        <div class="kds__cd" id="kdsCd" data-fin="${KV.fin}" data-modo="${KV.modo}">${kdsCdHtml(KV.fin, KV.modo)}</div>
        <div class="kds__end"><div class="kds__live"><i></i><b>En vivo</b> <span id="kdsClock">${new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })}</span></div>
        <div class="kds__tools"><button class="icon-btn" data-act="kds-sound" aria-pressed="${state.kdsSound !== false}" title="${state.kdsSound !== false ? 'Sonido activado' : 'Activar sonido de aviso'}">${ico(state.kdsSound !== false ? 'check' : 'info')}<span>${state.kdsSound ? 'Sonido' : 'Sin sonido'}</span></button><button class="icon-btn" data-act="kds-full" title="Pantalla completa">${ico('eye')}<span>Pantalla completa</span></button></div></div>
      </header>
      <main class="kds__main kds__main--board">
        ${all.length ? (() => {
          /* Pizarra como la de la cocina: una fila por empresa, una columna por plato, Especial aparte y total abajo */
          const spec = []; // pedidos con detalle especial: van solo en «Especial», no en la columna del plato
          ordersOn(day).forEach((o) => o.items.forEach(([k, q]) => { const it = item(k); if (!it || it.day !== day || it.dessert || !(o.notes || {})[k]) return; spec.push({ cid: o.cid, who: o.who, name: it.name, q, nota: o.notes[k], k }); }));
          const sp = (cid, k) => spec.filter((x) => x.cid === cid && (!k || x.k === k || key({ d: item(x.k) }) === k)).reduce((a, x) => a + x.q, 0);
          const cols = [...L, ...Sw];
          const cell = (p, c) => Math.max(0, (p.by[c.id] || 0) - (p.d.dessert ? 0 : spec.filter((x) => x.cid === c.id && x.name === p.d.name).reduce((a, x) => a + x.q, 0)));
          const colTot = (p) => cos.reduce((a, c) => a + cell(p, c), 0);
          const rowTot = (c) => cols.reduce((a, p) => a + cell(p, c), 0) + sp(c.id);
          const nSpec = spec.reduce((a, x) => a + x.q, 0);
          const th = (p) => { const s = st(p), k = key(p);
            return `<th scope="col" class="kb kb--${s.st}${bump.has(k) ? ' is-bump' : ''}${p.d.dessert ? ' kb--postre' : ''}" style="--kcol:${colOf[k]}" data-act="kds-st" data-k="${k}" data-n="${p.total}" tabindex="0" aria-label="${esc(p.d.name)}: ${p.total}. Tocar para cambiar estado"><span class="kb__h">${p.d.dessert ? '<small>Postre</small>' : ''}${esc(p.d.name)}</span>${s.st !== 'pend' ? `<span class="kb__st">${s.st === 'prep' ? 'Preparando' : 'Listo'}</span>` : ''}</th>`; };
          const foot = spec.length || evtBox;
          return `<div class="kboard${foot ? ' has-foot' : ''}" style="--rows:${cos.length + 2};--cols:${cols.length + 2.6 + (nSpec ? 1 : 0)};--share:${foot ? (spec.length ? .64 : .8) : 1}"><table class="kboard__t">
            <thead><tr><th scope="col" class="kb-co">Empresa</th>${cols.map(th).join('')}${nSpec ? '<th scope="col" class="kb-sp">Especial</th>' : ''}<th scope="col" class="kb-tot">Total</th></tr></thead>
            <tbody>${cos.map((c) => `<tr><th scope="row" class="kb-co">${esc(c.name)}</th>${cols.map((p) => { const v = cell(p, c); return `<td style="--kcol:${colOf[key(p)]}" class="kb-n${st(p).st === 'listo' ? ' is-listo' : ''}">${v || ''}</td>`; }).join('')}${nSpec ? `<td class="kb-sp">${sp(c.id) || ''}</td>` : ''}<td class="kb-tot">${rowTot(c)}</td></tr>`).join('')}
            <tr class="kb-sum"><th scope="row" class="kb-co">Total</th>${cols.map((p) => `<td style="--kcol:${colOf[key(p)]}" class="kb-n">${colTot(p)}</td>`).join('')}${nSpec ? `<td class="kb-sp">${nSpec}</td>` : ''}<td class="kb-tot">${cos.reduce((a, c) => a + rowTot(c), 0)}</td></tr></tbody></table>
            ${foot ? `<div class="kfoot">${spec.length ? (() => { const grp = cos.filter((c) => spec.some((x) => x.cid === c.id)).map((c) => { const g = {}; spec.filter((x) => x.cid === c.id).forEach((x) => { const k = x.name + '|' + x.nota.trim().toLowerCase(); (g[k] ||= { name: x.name, nota: x.nota.trim().toLowerCase(), q: 0 }).q += x.q; }); return { c, rows: Object.values(g).sort((p, q) => q.q - p.q) }; });
                const total = grp.reduce((a, g) => a + g.rows.length, 0); const halves = [[], []]; let n = 0;
                grp.forEach((g) => { (total > 4 && n >= total / 2 ? halves[1] : halves[0]).push(g); n += g.rows.length; });
                const tb = (list) => `<table class="ksp-t"><tbody>${list.map((g) => g.rows.map((r, i) => `<tr${i ? '' : ' class="ksp-first"'}><th scope="row">${i ? '' : esc(g.c.name)}</th><td class="ksp-q">${r.q}</td><td class="ksp-d">${esc(r.name)}</td><td class="ksp-n">${esc(r.nota)}</td></tr>`).join('')).join('')}</tbody></table>`;
                return `<section class="kspec" aria-label="Pedidos especiales"><h2>Especiales por empresa</h2><div class="ksp-cols">${halves.filter((h) => h.length).map(tb).join('')}</div></section>`; })() : '<div class="kspec kspec--vacio"></div>'}${spec.length ? (() => { const g = {}; spec.forEach((x) => x.nota.split(/[,;]+/).map((t) => t.trim().toLowerCase()).filter(Boolean).forEach((n) => { const e = (g[n] ||= { n, q: 0, d: {} }); e.q += x.q; e.d[x.name] = (e.d[x.name] || 0) + x.q; }));
              return `<section class="ktot" aria-label="Total de especiales"><h2>Total especiales</h2>${Object.values(g).sort((a, b) => b.q - a.q).map((e) => `<p><b>${e.q}</b><span><strong>${esc(e.n)}</strong><small>${Object.entries(e.d).sort((a, b) => b[1] - a[1]).map(([d, q]) => `<span><i>${q}</i> ${esc(d)} ${esc(e.n)}</span>`).join('')}</small></span></p>`).join('')}</section>`; })() : ''}${evtBox}</div>` : ''}
          </div>`;
        })() : `<p class="kds__empty kboard__empty">Todavía no hay pedidos para hoy.</p>${evtBox ? `<div class="kfoot kfoot--solo">${evtBox}</div>` : ''}`}
      </main>
    </div>`;
  };
  /* Horario de la cocina (hora de Bolivia), igual que el de los pedidos:
     hasta las 10:30 cuenta para el cierre de hoy; de 10:30 a 14:00 está cerrado y cuenta para la apertura;
     desde las 14:00 muestra los pedidos de mañana y cuenta para su cierre (el viernes, los del lunes se ven el lunes) */
  const kdsVista = () => {
    const t = TODAY, f = WEEK[t]?.date, now = Date.now();
    if (!f) return { day: t, fin: 0, modo: 'cerrado' };
    const cierre = tLP(f, CONFIG.deadline || '10:30'), abre = tLP(f, CONFIG.apertura || '14:00');
    if (now < cierre) return { day: t, fin: cierre, modo: 'abierto' };
    if (now < abre) return { day: t, fin: abre, modo: 'espera' };
    if (t < 4 && WEEK[t + 1]) return { day: t + 1, fin: tLP(WEEK[t + 1].date, CONFIG.deadline || '10:30'), modo: 'abierto' };
    return { day: t, fin: 0, modo: 'finde' };
  };
  const kdsCdHtml = (fin, modo) => { const ms = fin - Date.now();
    if (modo === 'finde') return '<b>Abierto</b><span>pedidos para el lunes</span>';
    if (!fin || ms <= 0) return '<b>Cerrado</b><span>pedidos del día</span>';
    const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sg = t % 60, p2 = (n) => String(n).padStart(2, '0');
    const reloj = h ? `${h}:${p2(m)}:${p2(sg)}` : `${p2(m)}:${p2(sg)}`;
    if (modo === 'espera') return `<b>${reloj}</b><span>para abrir los pedidos de mañana</span>`;
    return `<b class="${ms < 15 * 60000 ? 'is-pronto' : ''}">${reloj}</b><span>para el cierre de pedidos</span>`; };
  // Cada segundo actualiza la cuenta; al llegar a cero (cierre o apertura) la pantalla se vuelve a armar sola
  setInterval(() => { const c = document.getElementById('kdsCd'); if (!c) return;
    if (+c.dataset.fin && +c.dataset.fin <= Date.now() && route() === 'cocina' && !$('#modalRoot').innerHTML) { render(true); return; }
    c.innerHTML = kdsCdHtml(+c.dataset.fin, c.dataset.modo); }, 1000);
  setInterval(() => { const c = document.getElementById('kdsClock'); if (c) c.textContent = new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }); }, 10000);
  setInterval(() => { if (route() === 'cocina' && !$('#modalRoot').innerHTML) render(true); }, 30000); // refresca «hace N min»

  /* ==========================================================================
     PANEL ADMINISTRATIVO
     ========================================================================== */
  const reviewCount = () => ORDERS.filter((o) => o.pay === 'flag' || o.pay === 'invalid').length + (LIVE.recAdmin || []).filter((r) => r.estado === 'pendiente').length;
  const aShell = (route, html) => {
    const nav = [
      ['admin-dashboard', 'Dashboard', 'chart'], ['admin-produccion', 'Producción', 'pot'], ['admin-pedidos', 'Pedidos', 'list'],
      ['admin-comprobantes', 'Comprobantes', 'receipt'], ['admin-empresas', 'Empresas', 'building'], ['admin-menus', 'Menús', 'book'], ['admin-eventos', 'Eventos', 'cal'], ['admin-mensajes', 'Mensajes', 'mail'],
    ];
    const rc = reviewCount();
    const TIT = { 'admin-dashboard': 'Dashboard', 'admin-produccion': 'Producción', 'admin-pedidos': 'Pedidos', 'admin-comprobantes': 'Comprobantes', 'admin-empresas': 'Empresas', 'admin-trabajadores': 'Empresas', 'admin-menus': 'Menús', 'admin-eventos': 'Eventos', 'admin-mensajes': 'Mensajes de la web', 'admin-finanzas': 'Finanzas', 'admin-inventario': 'Inventario', 'admin-config': 'Configuración' };
    /* En el celular: barra con las tres rayas y el menú lateral que se despliega */
    const mbar = (home) => `<header class="a-mbar"><button class="icon-btn a-burger" data-act="a-menu" aria-label="Abrir menú" aria-controls="aSide" aria-expanded="false">${ico('bars')}</button>${logo().replace('href="#inicio"', `href="#${home}"`)}<span class="a-mbar__t">${esc(TIT[route] || '')}</span></header><div class="a-scrim" data-act="a-menu-close" aria-hidden="true"></div>`;
    const finNav = `<a href="#admin-finanzas"${route === 'admin-finanzas' ? ' aria-current="page"' : ''}>${ico('wallet')}Finanzas${window.GeradFin?.badge() ? `<span class="badge">${window.GeradFin.badge()}</span>` : ''}</a>`;
    if (ME?.rol === 'finanzas') return `<div class="a-shell">
      ${mbar('admin-finanzas')}
      <aside class="a-side" id="aSide">
        <div class="a-side__brand">${logo().replace('href="#inicio"', 'href="#admin-finanzas"')}<span class="a-side__sub">Finanzas</span></div>
        <nav class="a-nav" aria-label="Panel"><span class="a-nav__lbl">Finanzas</span>${finNav}</nav>
        <div class="a-side__foot"><span class="avatar">${esc(initials(`${ME.nombre || ''} ${ME.apellido || ''}`) || 'FI')}</span><div><b>Finanzas</b><span>Gurú Catering</span></div><button class="icon-btn" data-act="admin-logout" aria-label="Cerrar sesión" title="Cerrar sesión">${ico('logout')}</button></div>
      </aside>
      <main class="a-main view">${html}</main>
    </div>`;
    return `<div class="a-shell">
      ${mbar('admin-dashboard')}
      <aside class="a-side" id="aSide">
        <div class="a-side__brand">${logo().replace('href="#inicio"', 'href="#admin-dashboard"')}<span class="a-side__sub">Panel de administración</span></div>
        <nav class="a-nav" aria-label="Panel">
          <span class="a-nav__lbl">Operación del día</span>
          ${nav.slice(0, 4).map(([r, t, i]) => `<a href="#${r}"${r === route ? ' aria-current="page"' : ''}>${ico(i)}${t}${r === 'admin-comprobantes' && rc ? `<span class="badge">${rc}</span>` : ''}${r === 'admin-pedidos' && LIVE.claims.some((c) => c.status === 'abierto') ? `<span class="badge">${LIVE.claims.filter((c) => c.status === 'abierto').length}</span>` : ''}</a>`).join('')}
          <span class="a-nav__lbl">Gestión</span>
          ${nav.slice(4).map(([r, t, i]) => `<a href="#${r}"${r === route || (r === 'admin-empresas' && route === 'admin-trabajadores') ? ' aria-current="page"' : ''}>${ico(i)}${t}${r === 'admin-mensajes' && (LIVE.contactos || []).some((c) => !c.visto) ? `<span class="badge">${LIVE.contactos.filter((c) => !c.visto).length}</span>` : ''}</a>`).join('')}
          <span class="a-nav__lbl">Finanzas</span>
          ${finNav}
          <span class="a-nav__lbl">Almacén</span>
          <a href="#admin-inventario"${route === 'admin-inventario' ? ' aria-current="page"' : ''}>${ico('box')}Inventario${window.GeradInv?.badge() ? `<span class="badge">${window.GeradInv.badge()}</span>` : ''}</a>
          <span class="a-nav__lbl">Gurú</span>
          <a href="index.html">${ico('home')}Sitio web</a>
          <a href="#admin-config"${route === 'admin-config' ? ' aria-current="page"' : ''}>${ico('sliders')}Configuración</a>
        </nav>
        <div class="a-side__foot"><span class="avatar">AG</span><div><b>Administración</b><span>Gurú Catering</span></div>${installBtn()}<button class="icon-btn" data-act="admin-logout" aria-label="Cerrar sesión" title="Cerrar sesión">${ico('logout')}</button></div>
      </aside>
      <main class="a-main view">${html}</main>
    </div>`;
  };
  const aTop = (crumb, title, actions = '') => `<header class="a-top"><div class="a-top__t"><span class="crumb">${crumb}</span><h1 class="display h2">${title}</h1></div><div class="a-top__act">${actions}</div></header>`;
  const COLOR = { tigo: 'c-tigo', fama: 'c-fama' };
  const coDot = (cid) => `<span class="co"><i style="background:${co(cid).color}"></i>${esc(co(cid).name)}</span>`;
  /* Producción de un día: almuerzos y postres por empresa (incluye pedidos semanales que caen ese día) */
  const prodFor = (day, desserts = false) => {
    const m = {};
    ORDERS.forEach((o) => o.items.forEach(([k, q]) => {
      const it = item(k);
      if (!it || it.day !== day || !!it.dessert !== desserts) return;
      const key = desserts ? it.id.split('@')[0] : k;
      m[key] ||= { d: it, by: {}, total: 0 };
      m[key].by[o.cid] = (m[key].by[o.cid] || 0) + q; m[key].total += q;
    }));
    return Object.values(m).sort((a, b) => b.total - a.total);
  };
  const ordersOn = (day) => ORDERS.filter((o) => orderDays(o).includes(day));
  const cosIn = (rows) => COMPANIES.filter((c) => rows.some((r) => r.by[c.id]));
  const sumBy = (rows, cid) => rows.reduce((a, r) => a + (r.by[cid] || 0), 0);
  const tag = (t) => `<span class="otag">${esc(t)}</span>`;
  const orderTags = (o) => [o.weekly && tag('Semanal'), dessertsOf(o).length && tag('Postre'), o.edited && tag('Editado'), o.replaced && tag('Comprobante cambiado')].filter(Boolean).join('');

  /* Admin 1 · Dashboard */
  const vDash = () => {
    const today = ordersOn(SDAY());
    const lunches = prodFor(SDAY()), sweets = prodFor(SDAY(), true);
    const nL = lunches.reduce((a, r) => a + r.total, 0), nS = sweets.reduce((a, r) => a + r.total, 0);
    const ok = ORDERS.filter((o) => o.pay === 'ok'), flag = ORDERS.filter((o) => o.pay === 'flag').length, bad = ORDERS.filter((o) => o.pay === 'invalid').length, pend = ORDERS.filter((o) => o.pay === 'pending').length;
    const cash = ok.reduce((a, o) => a + o.total, 0), expected = ORDERS.reduce((a, o) => a + o.total, 0);
    const weekly = ORDERS.filter((o) => o.weekly).length;
    const max = Math.max(1, ...lunches.map((p) => p.total));
    const buckets = [6, 7, 8, 9, 10, 11].map((h) => ({ t: `${String(h).padStart(2, '0')}:00`, n: today.filter((o) => +o.time.slice(0, 2) === h || (h === 6 && +o.time.slice(0, 2) < 6) || (h === 11 && +o.time.slice(0, 2) > 11)).length }));
    const bmax = Math.max(1, ...buckets.map((b) => b.n));
    const N = ORDERS.length, pct = (n) => `${N ? (n / N) * 100 : 0}%`;
    return `
    ${aTop(`${dayLong(SDAY()).replace(/^./, (c) => c.toUpperCase())} · actualizado ${nowHM()}`, `${nL} almuerzos y ${nS} postres para ${SDAY() === TODAY ? 'hoy' : 'el ' + dayLong(SDAY())}`)}
    <section class="stats">
      <div class="card stat stat--hero"><span class="stat__k">Recaudado ${ico('chart')}</span><span class="stat__v num"><small>Bs</small>${miles(cash)}</span><span class="stat__s">de <b>${bs(Math.round(expected))}</b> · incluye ${weekly} pedidos semanales</span></div>
      <div class="card stat"><span class="stat__k">Pedidos de hoy ${ico('list')}</span><span class="stat__v num">${today.length}</span><span class="stat__s">Cierre a las ${CONFIG.deadline}</span></div>
      <div class="card stat"><span class="stat__k">Almuerzos ${ico('pot')}</span><span class="stat__v num">${nL}</span><span class="stat__s">${lunches.length} platos · ${cosIn(lunches).length} empresas</span></div>
      <div class="card stat"><span class="stat__k">Postres ${ico('leaf')}</span><span class="stat__v num">${nS}</span><span class="stat__s">${esc(sweets[0]?.d.name || 'Sin postres')}</span></div>
      <div class="card stat"><span class="stat__k">Comprobantes ${ico('receipt')}</span><span class="stat__v num">${flag + bad}</span><span class="stat__s">${flag} por revisar · ${bad} no válidos</span></div>
    </section>
    <div class="grid-2">
      <section class="card pad">
        <div class="panel-head"><h2 class="h3">Almuerzos de hoy</h2><div class="legend">${COMPANIES.slice(0, 2).map((c) => `<span><i style="background:${c.color}"></i>${esc(c.name)}</span>`).join('')}</div></div>
        <div class="bars">${lunches.map((p) => `<div><div class="bar__top"><span>${esc(p.d.name)}</span><b>${p.total} <span class="muted small">platos</span></b></div>
          <div class="bar__track" style="width:${(p.total / max) * 100}%">${COMPANIES.map((c) => p.by[c.id] ? `<span class="bar__seg" style="width:${(p.by[c.id] / p.total) * 100}%;background:${c.color}" title="${esc(c.name)} ${p.by[c.id]}"></span>` : '').join('')}</div></div>`).join('')}
          ${sweets.map((p) => `<div class="bar--sweet"><span>${ico('leaf')} ${esc(p.d.name)}</span><b>${p.total} <span class="muted small">postres</span></b></div>`).join('')}</div>
      </section>
      <section class="card pad">
        <div class="panel-head"><h2 class="h3">Comprobantes</h2></div>
        <div class="meter"><i style="width:${pct(ok.length)};background:var(--ok)"></i><i style="width:${pct(flag)};background:var(--warn)"></i><i style="width:${pct(bad + pend)};background:#cbb8b3"></i></div>
        <div class="mlist">
          <div><span><i style="background:var(--ok)"></i>Verificados automáticamente</span><b class="num">${ok.length}</b></div>
          <div><span><i style="background:var(--warn)"></i>Por revisar</span><b class="num">${flag}</b></div>
          <div><span><i style="background:#cbb8b3"></i>No válidos · sin comprobante</span><b class="num">${bad} · ${pend}</b></div>
        </div>
      </section>
    </div>
    <div class="grid-2">
      <section class="card pad">
        <div class="panel-head"><h2 class="h3">Pedidos por hora</h2><span class="small muted">${today.length ? `Pico a las ${(buckets.find((b) => b.n === bmax) || buckets[0]).t}` : 'Sin pedidos todavía'}</span></div>
        <div class="cols">${buckets.map((b) => `<div class="col"><div class="col__b${b.n === bmax ? ' is-peak' : ''}" style="height:${Math.max(6, Math.round((b.n / bmax) * 110))}px"><span>${b.n}</span></div><small>${b.t}</small></div>`).join('')}</div>
      </section>
      <section class="card pad">
        <div class="panel-head"><h2 class="h3">Últimos movimientos</h2></div>
        <div class="feed">${ORDERS.slice().sort((a, b) => b.min - a.min).slice(0, 5).map((o) => `<div class="feed__row"><span class="avatar avatar--sm avatar--sage">${esc(initials(o.who))}</span><div><b>${esc(o.who)}</b><span>${esc(lunchesOf(o).map(([k]) => item(k)?.name).slice(0, 1).join(''))}${o.weekly ? ' · semanal' : ''}${o.edited ? ' · agregó postre' : ''} · ${o.time}</span></div>${chip(PAY[o.pay])}</div>`).join('')}</div>
      </section>
    </div>
    `;
  };

  /* Admin 2 · Producción por día (almuerzos + postres) */
  const vProd = () => {
    const day = state.prodDay ?? SDAY();
    const L = prodFor(day), S = prodFor(day, true);
    const cos = cosIn([...L, ...S]);
    const nL = L.reduce((a, r) => a + r.total, 0), nS = S.reduce((a, r) => a + r.total, 0);
    const wk = ordersOn(day).filter((o) => o.weekly).length;
    const row = (p) => `<tr><td>${esc(p.d.name)}</td>${cos.map((c) => `<td>${p.by[c.id] || 0}</td>`).join('')}<td class="tot">${p.total}</td></tr>`;
    return `
    ${aTop('Producción diaria', `${dayLong(day).replace(/^./, (c) => c.toUpperCase())}`, `<div class="seg" role="group" aria-label="Día">${WEEK.map((w, i) => `<button data-act="prod-day" data-i="${i}" aria-pressed="${i === day}">${w.s} ${w.d}</button>`).join('')}</div><button class="btn btn--ghost btn--sm" data-act="pdf-cocina">${ico('download')} Hoja de cocina</button><button class="btn btn--ghost btn--sm" data-act="pdf-entrega">${ico('download')} Hoja de entrega</button><button class="btn btn--sm" data-act="open-kds">${ico('eye')} Pantalla de cocina</button>`)}
    ${!nL ? `<div class="card empty"><span class="empty__ico">${ico('pot')}</span><h2 class="h3">Aún no hay pedidos para este día</h2></div>` : `
    <section class="card prod-hero">
      <div class="prod-total">
        <div><div class="prod-total__n num">${nL}</div><div class="prod-total__l">almuerzos${nS ? ` y ${nS} postres` : ''} · cierre a las ${CONFIG.deadline}${wk ? ` · ${wk} de pedidos semanales` : ''}</div></div>
        <div class="prod-co">${cos.map((c) => `<div><span>${coLogo(c, 30)}</span><span style="flex:1;margin-left:12px">${esc(c.name)}</span><b class="num">${sumBy(L, c.id)}</b></div>`).join('')}</div>
      </div>
      <div class="prod-dishes">
        <h2 class="h3" style="margin-bottom:4px">Almuerzos</h2>
        ${L.map((p) => `<div class="pd"><img src="${esc(p.d.img || '')}" alt=""><div class="pd__t"><b>${esc(p.d.name)}</b><span>${cos.map((c) => `${esc(c.name)} ${p.by[c.id] || 0}`).join(' · ')}</span></div><span class="pd__n">${p.total}</span></div>`).join('')}
        ${S.length ? `<h2 class="h3" style="margin:10px 0 4px">Postres</h2>${S.map((p) => `<div class="pd pd--sweet"><img src="${esc(p.d.img || '')}" alt=""><div class="pd__t"><b>${esc(p.d.name)}</b><span>${cos.map((c) => `${esc(c.name)} ${p.by[c.id] || 0}`).join(' · ')}</span></div><span class="pd__n">${p.total}</span></div>`).join('')}` : ''}
      </div>
    </section>
    <section class="card">
      <div class="panel-head pad" style="margin:0;padding-bottom:0"><h2 class="h3">Detalle por empresa</h2><span class="small muted">Para organizar la preparación y el reparto</span></div>
      <div class="scroll" style="padding:8px 0 6px"><table class="ptable" style="min-width:460px">
        <thead><tr><th>Plato</th>${cos.map((c) => `<th>${esc(c.name)}</th>`).join('')}<th>Total</th></tr></thead>
        <tbody>${L.map(row).join('')}<tr class="ptable__sum"><td>Almuerzos</td>${cos.map((c) => `<td>${sumBy(L, c.id)}</td>`).join('')}<td class="tot">${nL}</td></tr>
        ${S.length ? S.map(row).join('') + `<tr class="ptable__sum"><td>Postres</td>${cos.map((c) => `<td>${sumBy(S, c.id)}</td>`).join('')}<td class="tot">${nS}</td></tr>` : ''}</tbody>
      </table></div>
    </section>
    <section class="co-cards">
      ${cos.map((c) => `<div class="card pad">
        <div class="cocard__head">${coLogo(c)}<div><b>${esc(c.name)}</b><span>${ico('truck').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${esc(c.delivery)}</span></div><span class="big num">${sumBy(L, c.id) + sumBy(S, c.id)}</span></div>
        ${[...L, ...S].filter((p) => p.by[c.id]).map((p) => `<div class="cocard__row"><span>${p.d.dessert ? ico('leaf').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;margin-right:6px;color:var(--gold)"') : ''}${esc(p.d.name)}</span><b>${p.by[c.id]}</b></div>`).join('')}
      </div>`).join('')}
    </section>`}
    `;
  };

  /* Caja de sugerencias de los clientes (tema + comentario + foto opcional) */
  const vReportes = (ptabs) => {
    const tab = state.repTab || 'abierto';
    const list = LIVE.claims.filter((c) => (tab === 'abierto' ? c.status === 'abierto' : c.status !== 'abierto'));
    const nOpen = LIVE.claims.filter((c) => c.status === 'abierto').length;
    return `
    ${aTop('Pedidos', 'Sugerencias de los clientes', `<div class="seg" role="group" aria-label="Estado"><button data-act="rep-tab" data-v="abierto" aria-pressed="${tab === 'abierto'}">Por leer · ${nOpen}</button><button data-act="rep-tab" data-v="resuelto" aria-pressed="${tab !== 'abierto'}">Resueltos · ${LIVE.claims.length - nOpen}</button></div>`)}
    ${ptabs}
    ${list.length ? `<div class="claims">${list.map((c) => `<article class="card claim">
      ${c.photo ? `<button class="claim__photo" data-act="claim-photo" data-id="${c.id}" aria-label="Ver foto"><img src="${c.photo}" alt="Foto del pedido"></button>` : ''}
      <div class="claim__body">
        <div class="claim__h"><span class="who"><span class="avatar avatar--sm avatar--sage">${esc(initials(c.who))}</span><span><b>${esc(c.who)}</b><span class="small muted">${coDot(c.cid)} · ${esc(c.no)} · ${esc(c.when)}</span></span></span>${chip([reasonText(c.reason), c.status === 'abierto' ? 'warn' : 'ok'])}</div>
        <p class="claim__items">${c.items.map(([k, q]) => `${q > 1 ? q + ' × ' : ''}${esc(item(k)?.name || '')}`).join(' + ')} · <b>${bs(c.total)}</b></p>
        ${c.note ? `<p class="claim__note">«${esc(c.note)}»</p>` : ''}
        <p class="small muted">Recibido ${new Date(c.at).toLocaleString('es-BO', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
        ${c.status === 'abierto' ? `<div class="claim__act"><button class="btn btn--sm" data-act="claim-credit" data-id="${c.id}">${ico('wallet')} Devolver a su saldo</button><button class="btn btn--ghost btn--sm" data-act="claim-close" data-id="${c.id}">${ico('check')} Marcar como leída</button></div>`
          : `<p class="claim__res">${ico('check')} ${esc(c.resolution || 'Resuelto')}</p>`}
      </div>
    </article>`).join('')}</div>` : `<div class="card empty"><span class="empty__ico">${ico('info')}</span><h2 class="h3">${tab === 'abierto' ? 'No hay sugerencias nuevas' : 'Aún no hay sugerencias leídas'}</h2><p class="muted">Los clientes dejan sus sugerencias desde «Mis pedidos», después de recibir su almuerzo.</p></div>`}
    <p class="demo-label">Las sugerencias llegan desde «Mis pedidos» en el portal</p>`;
  };

  /* Admin 3 · Pedidos */
  const filteredOrders = () => {
    const f = state.f; const q = f.q.trim().toLowerCase();
    return ORDERS.filter((o) => (!f.co || o.cid === f.co) && (f.day === '' || orderDays(o).includes(+f.day)) && (!f.pay || o.pay === f.pay)
      && (!f.kind || (f.kind === 'weekly' ? o.weekly : f.kind === 'daily' ? !o.weekly : f.kind === 'dessert' ? dessertsOf(o).length : o.edited))
      && (!q || o.who.toLowerCase().includes(q) || o.no.toLowerCase().includes(q)));
  };
  const orderSummary = (o) => {
    const L = lunchesOf(o), S = dessertsOf(o);
    const main = o.weekly ? `${L.length} almuerzos · lun a vie` : L.map(([k, q]) => `${q > 1 ? q + ' × ' : ''}${item(k)?.name || ''}`).join(', ');
    return `${esc(main)}${S.length ? ` <span class="muted">+ ${S.length} ${S.length > 1 ? 'postres' : 'postre'}</span>` : ''}`;
  };
  const orderRows = () => {
    const list = filteredOrders();
    if (!list.length) return `<tr><td colspan="6" style="text-align:center;padding:40px 16px" class="muted">No hay pedidos con estos filtros.</td></tr>`;
    return list.map((o) => `<tr>
      <td><span class="who"><span class="avatar avatar--sm avatar--sage">${esc(initials(o.who))}</span><span><b>${esc(o.who)}</b><small>${o.no} · ${o.time}</small></span></span></td>
      <td>${coDot(o.cid)}</td><td><div class="osum">${orderSummary(o)}</div><div class="otags">${orderTags(o)}</div></td>
      <td style="white-space:nowrap">${o.weekly ? 'Lun 7 – Vie 11' : orderDays(o).map((d) => dayShort(d)).join(', ')}</td>
      <td class="r">${bs(o.total)}${o.discount ? `<small class="disc">−${bs(o.discount)}</small>` : ''}</td><td>${chip(PAY[o.pay])}</td></tr>`).join('');
  };
  const vPedidos = () => {
    const f = state.f;
    const sel = (k, opts) => opts.map(([v, t]) => `<option value="${v}"${f[k] === v ? ' selected' : ''}>${esc(t)}</option>`).join('');
    const openClaims = LIVE.claims.filter((c) => c.status === 'abierto').length;
    const ptabs = `<div class="seg me-tabs" role="tablist"><button data-act="ped-tab" data-v="pedidos" aria-pressed="${state.pedTab !== 'reportes'}">${ico('list')} Pedidos · ${ORDERS.length}</button><button data-act="ped-tab" data-v="reportes" aria-pressed="${state.pedTab === 'reportes'}">${ico('edit')} Sugerencias${openClaims ? ` · ${openClaims}` : ''}</button></div>`;
    if (state.pedTab === 'reportes') return vReportes(ptabs);
    return `
    ${aTop('Pedidos', 'Pedidos recibidos', `<button class="btn btn--ghost btn--sm" data-act="pdf-pedidos">${ico('download')} Exportar PDF</button>`)}
    ${ptabs}
    <section class="card" style="overflow:hidden">
      <div class="filters">
        <input class="input" type="search" placeholder="Buscar trabajador o número" aria-label="Buscar" data-filter="q" value="${esc(f.q)}">
        <select class="select" aria-label="Empresa" data-filter="co">${sel('co', [['', 'Todas las empresas'], ...COMPANIES.map((c) => [c.id, c.name])])}</select>
        <select class="select" aria-label="Día de entrega" data-filter="day">${sel('day', [['', 'Toda la semana'], ...WEEK.map((w, i) => [String(i), `${w.n} ${w.d} dic`])])}</select>
        <select class="select" aria-label="Tipo" data-filter="kind">${sel('kind', [['', 'Todos los tipos'], ['daily', 'Diarios'], ['weekly', 'Semanales'], ['dessert', 'Con postre'], ['edited', 'Editados']])}</select>
        <select class="select" aria-label="Comprobante" data-filter="pay">${sel('pay', [['', 'Todos los pagos'], ['ok', 'Verificado'], ['flag', 'Por revisar'], ['invalid', 'No válido'], ['pending', 'Sin comprobante']])}</select>
        <span class="count" id="ordCount">${filteredOrders().length} de ${ORDERS.length} pedidos</span>
      </div>
      <div class="tbl-wrap"><table class="tbl tbl--min">
        <thead><tr><th>Trabajador</th><th>Empresa</th><th>Pedido</th><th>Entrega</th><th class="r">Importe</th><th>Comprobante</th></tr></thead>
        <tbody id="ordBody">${orderRows()}</tbody>
      </table></div>
    </section>
    `;
  };

  /* Admin 4 · Comprobantes: lectura automática (OCR) y casos que necesitan atención */
  const ocrChecks = (o) => {
    const rp = payOf(o.no); if (rp && rp.checks) return rp.checks;
    const i = o.issue || {};
    const c = [];
    if (CONFIG.ocr.date) c.push(['Fecha', i.k === 'date' ? '05/12/2026 · distinta al QR' : `${QR_DATE} = fecha del QR`, i.k === 'date' ? 'bad' : 'ok']);
    if (CONFIG.ocr.hour) c.push(['Hora', `${o.time} · entre ${CONFIG.hourFrom} y ${CONFIG.deadline}`, 'ok']);
    if (CONFIG.ocr.account) c.push(['Cuenta destino', `${CONFIG.account.name} ${CONFIG.account.no}`, 'ok']);
    if (CONFIG.ocr.amount) c.push(['Monto', i.k === 'amount' ? `Bs 30 ≠ ${bs(o.total)}` : i.k === 'legible' ? 'No se pudo leer con certeza' : `${bs(o.total)} = importe del pedido`, i.k === 'amount' ? 'bad' : i.k === 'legible' ? 'warn' : 'ok']);
    c.push(['Ordenante', i.k === 'name' ? 'Carla M. · no coincide' : o.who, i.k === 'name' ? 'warn' : 'ok']);
    return c;
  };
  const receiptHtml = (o) => {
    const rp = payOf(o.no);
    if (rp && rp.img) return /\.pdf(\?|$)/i.test(rp.file || '') ? `<a class="btn btn--ghost" href="${esc(rp.img)}" target="_blank" rel="noopener">${ico('receipt')} Abrir comprobante (PDF)</a>` : `<img class="receipt-img" src="${esc(rp.img)}" alt="Comprobante subido por ${esc(o.who)}">`;
    return `<div class="empty"><span class="empty__ico">${ico('receipt')}</span><p class="muted">${o.pay === 'ok' && o.used >= o.total ? 'Pagado con su saldo a favor.' : 'Todavía no subió comprobante.'}</p></div>`;
  };
  const RV_TABS = [['flag', 'Por revisar', (o) => o.pay === 'flag'], ['invalid', 'No válidos', (o) => o.pay === 'invalid'], ['replaced', 'Cambiados', (o) => o.replaced], ['ok', 'Verificados', (o) => o.pay === 'ok']];
  const vComprobantes = () => {
    const tab = RV_TABS.find((t) => t[0] === state.rvTab) || RV_TABS[0];
    const pool = ORDERS.filter(tab[2]);
    if (!pool.find((o) => o.no === state.rvSel)) state.rvSel = pool[0]?.no || null;
    const o = ORDERS.find((x) => x.no === state.rvSel);
    const icon = { ok: 'check', bad: 'x', warn: 'info' };
    const detail = o ? `<div class="card rv__detail">
        <div class="rv__img">${receiptHtml(o)}</div>
        <div class="rv__info">
          <div class="who"><span class="avatar">${esc(initials(o.who))}</span><span><b style="font-size:17px">${esc(o.who)}</b><small>${esc(co(o.cid).name)} · ${o.no}</small></span><span style="margin-left:auto">${chip(PAY[o.pay])}</span></div>
          <div class="kv" style="padding:0">
            <div><span>Pedido</span><b>${orderSummary(o)}</b></div><div><span>Importe</span><b class="num">${bs(o.total)}</b></div>
            <div><span>Subido</span><b>Hoy, ${o.edited ? o.editTime : o.time}</b></div><div><span>Tipo</span><b>${o.weekly ? 'Semanal' : 'Diario'}${o.edited ? ' · editado' : ''}</b></div>
          </div>
          ${o.issue ? `<div class="rv__issue rv__issue--${o.pay === 'invalid' ? 'bad' : 'warn'}">${ico(o.pay === 'invalid' ? 'x' : 'info')}<span>${esc(o.issue.t)}</span></div>` : ''}
          ${o.replaced ? `<div class="rv__issue rv__issue--info">${ico('history')}<span>Reemplazó un comprobante no válido: ${esc(o.oldIssue)}. El nuevo pasó la verificación.</span></div>` : ''}
          <div class="ocr"><span class="label">Lectura automática (OCR)</span>
            ${ocrChecks(o).map(([k, v, s]) => `<div class="ocr__row is-${s}">${ico(icon[s])}<span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
          ${o.pay === 'flag' ? `<div class="rv__actions"><button class="btn" data-act="rv-ok" data-no="${o.no}">${ico('check')} Aprobar pago</button><button class="btn btn--danger" data-act="rv-no" data-no="${o.no}">${ico('x')} Marcar no válido</button></div>`
            : o.pay === 'invalid' ? `<div class="note">${ico('info')}<span>El trabajador ve «Este comprobante no es válido» y puede subir otro desde Mis pedidos.</span></div><div class="rv__actions"><button class="btn btn--ghost" data-act="rv-ok" data-no="${o.no}">${ico('check')} Aprobar de todos modos</button></div>`
            : `<div class="note">${ico('check')}<span>${o.reviewed ? 'Revisado por administración en esta sesión.' : 'Verificado automáticamente: todo coincide.'}</span></div>`}
        </div>
      </div>`
      : `<div class="card empty"><span class="empty__ico">${ico('check')}</span><h2 class="h3">Nada en esta lista</h2><p class="muted">Todo al día.</p></div>`;
    const nRec = (LIVE.recAdmin || []).filter((r) => r.estado === 'pendiente').length;
    const cbTabs = `<div class="seg me-tabs" role="tablist"><button data-act="cb-tab" data-v="rev" aria-pressed="${!state.cbTab || state.cbTab === 'rev'}">${ico('receipt')} Revisión</button><button data-act="cb-tab" data-v="rec" aria-pressed="${state.cbTab === 'rec'}">${ico('wallet')} Recargas${nRec ? ` · ${nRec}` : ''}</button><button data-act="cb-tab" data-v="conc" aria-pressed="${state.cbTab === 'conc'}">${ico('chart')} Conciliación bancaria</button></div>`;
    if (state.cbTab === 'conc' && window.GeradPagos) return window.GeradPagos.view(cbTabs);
    if (state.cbTab === 'rec') return vRecargasAdmin(cbTabs);
    return `
    ${aTop('Comprobantes', 'Revisión de comprobantes', `<div class="seg" role="group" aria-label="Filtro">${RV_TABS.map(([k, t, fn]) => `<button data-act="rv-tab" data-v="${k}" aria-pressed="${k === tab[0]}">${t} · ${ORDERS.filter(fn).length}</button>`).join('')}</div>`)}
    ${cbTabs}
    <div class="rv">
      <div class="rv__list" role="listbox" aria-label="Comprobantes">${pool.length ? pool.map((x) => `<button class="rv__item" role="option" data-act="rv-sel" data-no="${x.no}" aria-selected="${x.no === state.rvSel}"><b>${esc(x.who)}</b><span class="num">${bs(x.total)}</span><span>${x.no} · ${esc(co(x.cid).name)}</span><span>${x.edited ? x.editTime : x.time}</span>${x.issue ? `<em>${esc(x.issue.t)}</em>` : ''}</button>`).join('') : '<p class="muted small" style="padding:8px">Sin elementos.</p>'}</div>
      ${detail}
    </div>
    `;
  };

  /* Admin · Recargas de saldo: ver la captura, aprobar (el monto entra a su saldo) o rechazar */
  const REC_TABS = [['pendiente', 'Por revisar'], ['aprobada', 'Aprobadas'], ['rechazada', 'Rechazadas']];
  const vRecargasAdmin = (cbTabs) => {
    const all = LIVE.recAdmin || [], f = state.recTab || 'pendiente';
    const pool = all.filter((r) => r.estado === f);
    if (!pool.find((r) => r.id === state.recSel)) state.recSel = pool[0]?.id || null;
    const r = all.find((x) => x.id === state.recSel);
    const icon = { ok: 'check', bad: 'x', warn: 'info' };
    const cuando = (t) => new Date(t).toLocaleString('es-BO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const detail = r ? `<div class="card rv__detail">
        <div class="rv__img">${r.img ? (/\.pdf$/i.test(r.archivo) ? `<a class="btn btn--ghost" href="${esc(r.img)}" target="_blank" rel="noopener">${ico('receipt')} Abrir captura (PDF)</a>` : `<img class="receipt-img" src="${esc(r.img)}" alt="Captura de la recarga de ${esc(r.who)}">`) : `<div class="empty"><p class="muted">No se pudo cargar la captura.</p></div>`}</div>
        <div class="rv__info">
          <div class="who"><span class="avatar">${esc(initials(r.who))}</span><span><b style="font-size:17px">${esc(r.who)}</b><small>${esc(co(r.cid)?.name || '')} · Recarga de saldo</small></span><span style="margin-left:auto">${chip(REC_EST[r.estado])}</span></div>
          <div class="kv" style="padding:0">
            <div><span>Dice que cargó</span><b class="num">${bs(+r.monto)}</b></div><div><span>Subida</span><b>${cuando(r.creado)}</b></div>
            <div><span>Saldo actual</span><b class="num">${bs(r.saldo)}</b></div>${r.estado === 'aprobada' ? `<div><span>Acreditado</span><b class="num">${bs(+r.acreditado)}</b></div>` : r.estado === 'rechazada' ? `<div><span>Motivo</span><b>${esc(r.motivo || '')}</b></div>` : ''}
          </div>
          ${(r.revisiones || []).length ? `<div class="ocr"><span class="label">Lectura automática (OCR)</span>${r.revisiones.map(([k, v, st]) => `<div class="ocr__row is-${st}">${ico(icon[st] || 'info')}<span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
          ${r.estado === 'pendiente' ? `<div class="field"><label for="recM">Monto a cargar (Bs)</label><input id="recM" class="input" type="number" min="1" max="5000" step="0.5" value="${+r.monto}"><small class="muted">Corrígelo si la captura dice otra cifra.</small></div>
            <div class="rv__actions"><button class="btn" data-act="rec-ok" data-id="${r.id}">${ico('check')} Aprobar y cargar al saldo</button><button class="btn btn--danger" data-act="rec-no" data-id="${r.id}">${ico('x')} Rechazar</button></div>` : ''}
        </div>
      </div>`
      : `<div class="card empty"><span class="empty__ico">${ico('check')}</span><h2 class="h3">Nada en esta lista</h2><p class="muted">Todo al día.</p></div>`;
    return `
    ${aTop('Comprobantes', 'Recargas de saldo', `<div class="seg" role="group" aria-label="Filtro">${REC_TABS.map(([k, t]) => `<button data-act="rec-tab" data-v="${k}" aria-pressed="${k === f}">${t} · ${all.filter((x) => x.estado === k).length}</button>`).join('')}</div>`)}
    ${cbTabs}
    <div class="rv">
      <div class="rv__list" role="listbox" aria-label="Recargas">${pool.length ? pool.map((x) => `<button class="rv__item" role="option" data-act="rec-sel" data-id="${x.id}" aria-selected="${x.id === state.recSel}"><b>${esc(x.who)}</b><span class="num">${bs(+(x.acreditado ?? x.monto))}</span><span>${esc(co(x.cid)?.name || '')} · ${cuando(x.creado)}</span></button>`).join('') : '<p class="muted" style="padding:12px">Sin recargas.</p>'}</div>
      ${detail}
    </div>`;
  };

  /* Admin · Mensajes que llegan del formulario de Contacto de la web (con el correo de cada persona) */
  const MSG_TABS = [['nuevo', 'Nuevos'], ['visto', 'Vistos']];
  const vMensajes = () => {
    const all = LIVE.contactos || [], f = state.msgTab || 'nuevo';
    const pool = all.filter((c) => (f === 'visto') === !!c.visto);
    if (!pool.find((c) => c.id === state.msgSel)) state.msgSel = pool[0]?.id || null;
    const c = all.find((x) => x.id === state.msgSel);
    const cuando = (t) => new Date(t).toLocaleString('es-BO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const wa = (t) => `https://wa.me/${String(t).replace(/\D/g, '').replace(/^(?!591)(\d{8})$/, '591$1')}`;
    const detail = c ? `<div class="card rv__detail msg-detail"><div class="rv__info">
        <div class="who"><span class="avatar">${esc(initials(c.nombre))}</span><span><b style="font-size:17px">${esc(c.nombre)}</b><small>${esc(c.tema || 'Sin tema')} · ${cuando(c.creado)}</small></span></div>
        <div class="kv msg-kv" style="padding:0">
          <div><span>Correo</span><b><a href="mailto:${esc(c.correo)}">${esc(c.correo)}</a></b></div>
          <div><span>Teléfono</span><b>${c.tel ? `<a href="${wa(c.tel)}" target="_blank" rel="noopener">${esc(c.tel)}</a>` : 'No dejó'}</b></div>
          <div><span>Quiere respuesta por</span><b>${c.via === 'correo' ? 'Correo' : 'WhatsApp'}</b></div>
        </div>
        <p style="white-space:pre-wrap;line-height:1.6;margin:0">${c.mensaje ? esc(c.mensaje) : '<span class="muted">No escribió mensaje.</span>'}</p>
        <div class="rv__actions"><a class="btn" href="mailto:${esc(c.correo)}?subject=${encodeURIComponent('Gurú Catering · ' + (c.tema || 'Tu mensaje'))}">${ico('mail')} Responder por correo</a><button class="btn btn--ghost" data-act="msg-visto" data-id="${c.id}" data-v="${c.visto ? '0' : '1'}">${ico(c.visto ? 'history' : 'check')} ${c.visto ? 'Volver a nuevos' : 'Marcar como visto'}</button></div>
      </div></div>`
      : `<div class="card empty"><span class="empty__ico">${ico('mail')}</span><h2 class="h3">Nada en esta lista</h2><p class="muted">Los mensajes del formulario de Contacto de la web llegan aquí.</p></div>`;
    return `
    ${aTop('Gestión', 'Mensajes de la web', `<div class="seg" role="group" aria-label="Filtro">${MSG_TABS.map(([k, t]) => `<button data-act="msg-tab" data-v="${k}" aria-pressed="${k === f}">${t} · ${all.filter((x) => (k === 'visto') === !!x.visto).length}</button>`).join('')}</div>`)}
    <div class="rv">
      <div class="rv__list" role="listbox" aria-label="Mensajes">${pool.length ? pool.map((x) => `<button class="rv__item" role="option" data-act="msg-sel" data-id="${x.id}" aria-selected="${x.id === state.msgSel}"><b>${esc(x.nombre)}</b><span class="muted">${cuando(x.creado)}</span><small class="muted" style="grid-column:1/-1">${esc(x.correo)}</small></button>`).join('') : ''}</div>
      ${detail}
    </div>`;
  };

  /* Admin 5 · Empresas: cada empresa tiene adentro a sus trabajadores */
  const filteredWorkers = () => {
    const q = state.w.q.trim().toLowerCase();
    return WORKERS.filter((w) => w.cid === state.coSel && (!state.w.st || w.status === state.w.st) && (!q || w.name.toLowerCase().includes(q) || w.email.includes(q)));
  };
  const workerRows = () => {
    const l = filteredWorkers();
    if (!l.length) return `<tr><td colspan="4" style="text-align:center;padding:40px 16px" class="muted">No hay trabajadores con estos filtros.</td></tr>`;
    return l.map((w) => `<tr><td><span class="who"><span class="avatar avatar--sm avatar--sage">${esc(initials(w.name))}</span><b>${esc(w.name)}</b></span></td>
      <td class="muted">${esc(w.email)}</td><td><button class="linkbtn" data-act="w-toggle" data-id="${w.id}" title="${w.status === 'Activo' ? 'Desactivar acceso' : 'Reactivar acceso'}">${chip([w.status, w.status === 'Activo' ? 'ok' : 'info'])}</button></td><td class="r">${w.count}</td></tr>`).join('');
  };
  const vEmpresa = (c) => {
    const W = WORKERS.filter((w) => w.cid === c.id), act = W.filter((w) => w.status === 'Activo').length;
    const today = ORDERS.filter((o) => o.cid === c.id && orderDays(o).includes(SDAY())).length;
    const sel = (k, opts) => opts.map(([v, t]) => `<option value="${v}"${state.w[k] === v ? ' selected' : ''}>${esc(t)}</option>`).join('');
    return `
    ${aTop(`<a href="#admin-empresas" data-act="co-back" class="crumb-link">Empresas</a> · ${esc(c.name)}`, esc(c.name), `<button class="btn btn--ghost btn--sm" data-act="co-back">${ico('left')} Todas las empresas</button><button class="btn btn--sm" data-act="w-new">${ico('plus')} Agregar trabajador</button>`)}
    <section class="card pad co-head">
      <div class="co-head__id">${coLogo(c, 56)}<div><b>${esc(c.name)}</b><span class="small muted">${esc(c.contact)} · ${ico('truck').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-3px"')} ${esc(c.delivery)}</span></div>${chip([c.status, c.status === 'Activa' ? 'ok' : 'warn'])}</div>
      <div class="co-head__code"><span class="small muted">Código para sus trabajadores</span><span style="display:flex;gap:6px;align-items:center"><span class="code">${esc(c.code)}</span><button class="icon-btn" style="width:36px;height:36px" data-act="copy" data-v="${esc(c.code)}" aria-label="Copiar código">${ico('copy')}</button></span></div>
    </section>
    <section class="stats co-stats">
      <div class="card stat"><span class="stat__k">Trabajadores</span><span class="stat__v num">${W.length}</span><span class="stat__s">${act} activos · ${W.length - act} invitados</span></div>
      <div class="card stat"><span class="stat__k">Pedidos de hoy</span><span class="stat__v num">${today}</span><span class="stat__s">Entrega ${esc(c.delivery.split('·').pop().trim())}</span></div>
      <div class="card stat"><span class="stat__k">Pedidos realizados</span><span class="stat__v num">${W.reduce((a, w) => a + w.count, 0)}</span><span class="stat__s">Desde que se registraron</span></div>
    </section>
    <section class="card" style="overflow:hidden">
      <div class="filters">
        <input class="input" type="search" placeholder="Buscar trabajador por nombre o correo" aria-label="Buscar" data-wfilter="q" value="${esc(state.w.q)}">
        <select class="select" aria-label="Estado" data-wfilter="st">${sel('st', [['', 'Todos los estados'], ['Activo', 'Activo'], ['Invitado', 'Invitado']])}</select>
        <span class="count" id="wCount">${filteredWorkers().length} trabajadores</span>
      </div>
      <div class="tbl-wrap"><table class="tbl tbl--min" style="min-width:620px">
        <thead><tr><th>Nombre completo</th><th>Correo</th><th>Estado</th><th class="r">Pedidos realizados</th></tr></thead>
        <tbody id="wBody">${workerRows()}</tbody>
      </table></div>
    </section>
    `;
  };
  const vEmpresas = () => {
    const sc = state.coSel && COMPANIES.find((c) => c.id === state.coSel);
    if (sc) return vEmpresa(sc);
    return `
    ${aTop('Empresas', 'Empresas cliente', `<button class="btn btn--sm" data-act="co-new">${ico('plus')} Nueva empresa</button>`)}
    <div class="companies">
      ${COMPANIES.map((c) => { const n = WORKERS.filter((w) => w.cid === c.id).length; const t = ORDERS.filter((o) => o.cid === c.id).length; return `<article class="card company company--link" data-act="co-open" data-id="${c.id}" tabindex="0" role="button" aria-label="Ver ${esc(c.name)} y sus trabajadores">
        <div class="company__h">${coLogo(c, 48)}<div style="flex:1"><b>${esc(c.name)}</b><span class="small muted">${esc(c.contact)}</span></div>${chip([c.status, c.status === 'Activa' ? 'ok' : 'warn'])}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><span class="small muted">Código empresarial</span><span class="code">${esc(c.code)}</span></div>
        <div class="company__stats"><div><span>Trabajadores</span><b class="num">${n}</b></div><div><span>Pedidos hoy</span><b class="num">${t}</b></div></div>
        <div class="small muted" style="display:flex;gap:6px;align-items:center">${ico('truck').replace('<svg', '<svg style="width:16px;height:16px;flex:none"')} ${esc(c.delivery)}</div>
        <span class="company__go">Ver trabajadores ${ico('right')}</span>
      </article>`; }).join('')}
    </div>
    `;
  };

  /* Admin 7 · Menús: «Menú semanal» elige del catálogo y «Platos» es el catálogo (cada foto se sube una vez) */
  const allDays = () => WEEK.map((w, i) => ({ i, label: w.n, d: w.d, mon: MESES[w.m].slice(0, 3).toUpperCase(), month: MESES[w.m], date: w.date }));
  const weekTitle = () => { const a = WEEK[0], b = WEEK[4]; return a.m === b.m ? `Semana del ${a.d} al ${b.d} de ${MESES[b.m]}` : `Semana del ${a.d} de ${MESES[a.m]} al ${b.d} de ${MESES[b.m]}`; };
  const weekNav = () => `<button class="btn btn--ghost btn--sm" data-act="wk" data-v="-1" aria-label="Semana anterior">${ico('left')}</button>${WEEK_OFFSET ? `<button class="btn btn--ghost btn--sm" data-act="wk" data-v="0">Esta semana</button>` : ''}<button class="btn btn--ghost btn--sm" data-act="wk" data-v="1" aria-label="Semana siguiente">${ico('right')}</button>`;
  const catThumb = (c, size = 56) => c.img ? `<img class="thumb" src="${esc(c.img)}" alt="" style="width:${size}px;height:${size}px">` : `<span class="nophoto" style="width:${size}px;height:${size}px">${ico('image')}</span>`;
  const catCards = (list) => list.length ? list.map((c) => { const ds = daysOfCat(c.id); return `<button class="cat" data-act="cat-edit" data-id="${c.id}">
      <span class="cat__pic">${c.img ? `<img src="${esc(c.img)}" alt="">` : `<span class="nophoto">${ico('image')}<small>Sin foto</small></span>`}</span>
      <span class="cat__t"><b>${esc(c.name)}</b><span>${esc(c.desc)}</span></span>
      <span class="cat__f"><b class="num">${bs(c.price)}</b>${ds.length ? `<span class="otag">${ds.map((d) => WEEK[d]?.s || 'Extra').join(' · ')}</span>` : '<span class="small muted">Fuera del menú</span>'}</span>
    </button>`; }).join('') : '<p class="muted">No hay platos con ese nombre.</p>';
  const catForm = (c = {}) => `
    <div class="row2"><div class="field"><label for="cf-type">Tipo</label><select id="cf-type" name="type" class="select"><option value="plato"${c.type !== 'postre' ? ' selected' : ''}>Plato</option><option value="postre"${c.type === 'postre' ? ' selected' : ''}>Postre</option></select></div>
      <div class="field"><label for="cf-price">Precio (Bs)</label><input id="cf-price" name="price" type="number" min="0" step="1" class="input" value="${c.price ?? 30}"></div></div>
    <div class="field"><label for="cf-name">Nombre</label><input id="cf-name" name="name" class="input" value="${esc(c.name || '')}" placeholder="Ej.: Sajta de pollo" required></div>
    <div class="field"><label for="cf-desc">Qué lleva</label><textarea id="cf-desc" name="desc" class="textarea" rows="2" placeholder="Ingredientes y guarnición">${esc(c.desc || '')}</textarea></div>
    <div class="field"><label for="cf-tag">Etiqueta</label><select id="cf-tag" name="tag" class="select">${['', 'Más pedido', 'Nuevo', 'Vegetariano', 'Picante', 'Liviano'].map((t) => `<option value="${t}"${(c.tag || '') === t ? ' selected' : ''}>${t || 'Sin etiqueta'}</option>`).join('')}</select></div>
    ${(() => { const d = (CONFIG.detalle || {})[c.id] || {}; return `<fieldset class="cf-det"><legend>Detalle para la cocina (solo platos)</legend>
      <label class="switch"><input type="checkbox" name="nota_caja"${d.caja ? ' checked' : ''}><i></i><span>Mostrar la cajita «Otro detalle» al pedir este plato</span></label>
      <div class="field"><label for="cf-opc">Opciones rápidas, separadas por coma</label><input id="cf-opc" name="nota_opc" class="input" maxlength="160" value="${esc((d.opciones || []).join(', '))}" placeholder="Ej.: Sin arroz, Sin papa, Sin cebolla"></div>
      <p class="hint">Si lo dejas vacío y sin la cajita, el trabajador no ve ninguna opción de detalle en este plato.</p></fieldset>`; })()}
    <label class="cf-drop">${c.img ? `<img src="${esc(c.img)}" alt="" class="cf-prev">` : ico('image')}<span><b>${c.img ? 'Cambiar foto' : 'Subir foto'}</b><small>Se sube una vez y se usa en todos los menús</small></span><input type="file" name="photo" accept="image/*" data-file="cat-photo"></label>`;
  const vMenus = () => {
    const tab = state.meTab || 'semana';
    const tabs = `<div class="seg me-tabs" role="tablist"><button data-act="me-tab" data-v="semana" aria-pressed="${tab === 'semana'}">${ico('cal')} Menú semanal</button><button data-act="me-tab" data-v="platos" aria-pressed="${tab === 'platos'}">${ico('book')} Platos · ${CATALOG.length}</button></div>`;
    if (tab === 'platos') {
      const kind = state.catKind || 'plato'; const q = (state.catQ || '').toLowerCase();
      const list = CATALOG.filter((c) => c.type === kind && (!q || c.name.toLowerCase().includes(q)));
      return `
      ${aTop('Menús', 'Platos registrados', `<button class="btn btn--sm" data-act="cat-new">${ico('plus')} Añadir plato</button>`)}
      ${tabs}
      <div class="cat-bar"><div class="seg"><button data-act="cat-kind" data-v="plato" aria-pressed="${kind === 'plato'}">Platos · ${CATALOG.filter((c) => c.type === 'plato').length}</button><button data-act="cat-kind" data-v="postre" aria-pressed="${kind === 'postre'}">Postres · ${CATALOG.filter((c) => c.type === 'postre').length}</button></div>
        <input class="input" type="search" placeholder="Buscar plato" aria-label="Buscar plato" data-catq value="${esc(state.catQ || '')}"></div>
      <div class="cat-grid" id="catGrid">${catCards(list)}</div>
      <p class="hint">Toca un plato para editarlo. La foto se sube una sola vez y se usa en todos los menús.</p>`;
    }
    const days = allDays();
    const cur = days.find((x) => x.i === state.meDay) || days[0];
    const list = DISHES.filter((d) => d.day === cur.i);
    const des = DESSERTS.find((p) => p.day === cur.i);
    const pub = PUBLISHED[cur.i];
    return `
    ${aTop('Menús', weekTitle(), `${weekNav()}<button class="btn btn--sm" data-act="me-copy">${ico('copy')} Copiar semana anterior</button>`)}
    ${tabs}
    <div class="me">
      <div class="me__days" role="listbox" aria-label="Días">${days.map((x) => { const n = DISHES.filter((d) => d.day === x.i).length; return `<button class="me__day" role="option" data-act="me-day" data-i="${x.i}" aria-selected="${x.i === cur.i}"><span class="cal"><small>${x.mon}</small><b>${x.d}</b></span><span class="t"><b>${esc(x.label)}</b><span>${n} ${n === 1 ? 'plato' : 'platos'}</span></span>${chip(PUBLISHED[x.i] ? ['Publicado', 'ok'] : ['Borrador', 'warn'], true)}</button>`; }).join('')}</div>
      <section class="card pad me__form">
        <div class="me__head"><div><span class="label">Menú del día</span><h2 class="h3" style="font-size:24px">${esc(cur.label)} ${cur.d} de ${esc(cur.month)}</h2></div>
          <label class="switch"><input type="checkbox" data-act="publish" data-i="${cur.i}" ${pub ? 'checked' : ''}><i></i><span>${pub ? 'Publicado' : 'Retirado'}</span></label></div>
        <div class="me__sec"><span class="label">Platos del día</span>
          ${list.length ? list.map((d) => `<div class="mi">${catThumb(d)}<div class="mi__t"><b>${esc(d.name)}</b><span>${esc(d.desc)}</span></div><b class="num">${bs(d.price)}</b><button class="icon-btn" data-act="menu-rm" data-id="${d.id}" aria-label="Quitar ${esc(d.name)} de este día" title="Quitar de este día">${ico('x')}</button></div>`).join('') : '<p class="muted small">Aún no hay platos para este día.</p>'}
          <button class="add-dish" data-act="menu-pick" data-i="${cur.i}">${ico('book')} Elegir de Platos</button>
        </div>
        <div class="me__sec"><span class="label">Postre del día</span>
          <div class="mi">${des ? catThumb(des) : `<span class="nophoto" style="width:56px;height:56px">${ico('leaf')}</span>`}
            <select class="select" aria-label="Postre del día" data-menu-dessert="${cur.i}"><option value="">Sin postre</option>${CATALOG.filter((c) => c.type === 'postre').map((c) => `<option value="${c.id}"${des && des.cat === c.id ? ' selected' : ''}>${esc(c.name)} · ${bs(c.price)}</option>`).join('')}</select></div>
        </div>
        <p class="hint">Nombre, precio y foto se cambian en Platos. La hora límite, en Configuración.</p>
      </section>
    </div>`;
  };

  /* ---------- Descargas: PDF generado en la página (jsPDF) ----------
     Dentro de Claude se usa la capacidad «downloads» (el usuario confirma); en un dominio propio, la descarga normal. */
  const loadScript = (src) => new Promise((ok, ko) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s);
  });
  const libsPDF = async () => {
    if (!window.jspdf) await loadScript('assets/vendor/jspdf.umd.min.js');
    await loadScript('assets/vendor/jspdf.plugin.autotable.min.js');
    return window.jspdf.jsPDF;
  };
  const imgData = (src) => fetch(src).then((r) => r.blob()).then((b) => new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); })).catch(() => null);
  let dlCap = null;
  const getDownloads = () => (dlCap ||= (window.claude && window.claude.use ? Promise.resolve(window.claude.use('downloads')).catch(() => null) : Promise.resolve(null)));
  const saveFile = async (filename, blob) => {
    const dl = await getDownloads();
    if (dl) {
      try { await dl.save({ filename, data: blob }); toast(`${filename} descargado`, 'download'); return true; }
      catch (e) {
        const code = e && e.code;
        if (code === 'declined') { toast('Descarga cancelada', 'info'); return false; }
        if (code === 'rate_limited') { toast('Espera un momento y vuelve a intentar', 'info'); return false; }
        if (code === 'host_unavailable') { toast('Esta app no permite descargar: ábrelo en el navegador', 'info'); return false; }
      }
    }
    try {
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement('a'), { href: url, download: filename });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 8000);
      toast(`${filename} descargado`, 'download'); return true;
    } catch { toast('El navegador bloqueó la descarga', 'info'); return false; }
  };
  const GREEN = [47, 74, 59], OLIVE = [111, 112, 95], CREAM = [246, 243, 236], INK = [58, 59, 53];
  const money = (n) => `Bs ${n.toFixed(2).replace('.', ',')}`;
  const pdfHead = (doc, logo, title, sub) => {
    const W = doc.internal.pageSize.getWidth();
    if (logo) { const p = doc.getImageProperties(logo); doc.addImage(logo, 'PNG', 14, 9, 40, 40 * p.height / p.width); }
    doc.setFont('helvetica', 'normal'); doc.setFontSize(18); doc.setTextColor(...OLIVE); doc.text(title, W - 14, 16, { align: 'right' });
    doc.setFontSize(10); doc.setTextColor(120); doc.text(sub, W - 14, 22, { align: 'right' });
    doc.setDrawColor(...OLIVE); doc.setLineWidth(0.3); doc.line(14, 28, W - 14, 28);
    return 36;
  };
  const pdfFoot = (doc) => {
    const n = doc.getNumberOfPages(), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFontSize(8); doc.setTextColor(150); doc.text(`Gurú Catering · generado el ${new Date().toLocaleDateString('es-BO')} a las ${nowHM()}`, 14, H - 8); doc.text(`${i} / ${n}`, W - 14, H - 8, { align: 'right' }); }
  };
  const tableStyle = () => ({ theme: 'grid', styles: { font: 'helvetica', fontSize: 9.5, textColor: INK, lineColor: [225, 222, 214], lineWidth: 0.2, cellPadding: 2.2 },
    headStyles: { fillColor: GREEN, textColor: 255, fontStyle: 'bold' }, alternateRowStyles: { fillColor: CREAM }, margin: { left: 14, right: 14, bottom: 16 } });
  const plainSummary = (o) => { const L = lunchesOf(o), S = dessertsOf(o); return (o.weekly ? `${L.length} almuerzos (lun a vie)` : L.map(([k, q]) => `${q > 1 ? q + ' x ' : ''}${item(k)?.name || ''}`).join(', ')) + (S.length ? ` + ${S.length} postre${S.length > 1 ? 's' : ''}` : ''); };
  const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());
  let pdfBusy = false;
  const pdfCocina = async () => {
    if (pdfBusy) return; pdfBusy = true;
    toast('Preparando la hoja de cocina…', 'download');
    try {
      const jsPDF = await libsPDF(); const logo = await imgData('assets/logo-guru.png?v=202701021257');
      const day = state.prodDay ?? SDAY(); const L = prodFor(day), S = prodFor(day, true); const cos = cosIn([...L, ...S]);
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      let y = pdfHead(doc, logo, 'Hoja de cocina', `${cap(dayLong(day))} · cierre de pedidos ${CONFIG.deadline}`);
      const nL = L.reduce((a, r) => a + r.total, 0), nS = S.reduce((a, r) => a + r.total, 0);
      doc.setFontSize(13); doc.setTextColor(...INK); doc.text(`${nL} almuerzos${nS ? ` y ${nS} postres` : ''} para preparar`, 14, y);
      const row = (p, pre = '') => [pre + p.d.name, ...cos.map((c) => p.by[c.id] || 0), p.total];
      const body = [...L.map((p) => row(p)), [{ content: 'Total almuerzos', styles: { fontStyle: 'bold' } }, ...cos.map((c) => ({ content: sumBy(L, c.id), styles: { fontStyle: 'bold' } })), { content: nL, styles: { fontStyle: 'bold' } }]];
      S.forEach((p) => body.push(row(p, 'Postre: ')));
      doc.autoTable({ ...tableStyle(), startY: y + 4, head: [['Plato', ...cos.map((c) => c.name), 'Total']], body, columnStyles: { 0: { cellWidth: 80 } } });
      y = doc.lastAutoTable.finalY + 12;
      cos.forEach((c) => {
        const rows = ordersOn(day).filter((o) => o.cid === c.id).map((o) => {
          const its = o.items.filter(([k]) => item(k)?.day === day);
          return [o.who, its.filter(([k]) => !item(k)?.dessert).map(([k, q]) => `${q > 1 ? q + ' x ' : ''}${item(k)?.name}`).join(', '), its.filter(([k]) => item(k)?.dessert).map(([k]) => item(k)?.name).join(', ') || '-'];
        });
        if (!rows.length) return;
        doc.addPage(); y = pdfHead(doc, logo, `Pedidos de ${c.name}`, `${cap(dayLong(day))} · ${rows.length} pedidos`);
        doc.autoTable({ ...tableStyle(), startY: y, head: [['Trabajador', 'Almuerzo', 'Postre']], body: rows });
        y = doc.lastAutoTable.finalY + 12;
      });
      pdfFoot(doc);
      await saveFile(`Hoja de cocina ${WEEK[day].s} ${WEEK[day].d} dic.pdf`, doc.output('blob'));
    } catch (e) { console.error(e); toast('No se pudo generar el PDF', 'info'); }
    pdfBusy = false;
  };
  /* Hoja de entrega: una página por empresa con el detalle de platos y postres, y espacio para firmar la recepción */
  const pdfEntrega = async () => {
    if (pdfBusy) return; pdfBusy = true;
    toast('Preparando la hoja de entrega…', 'download');
    try {
      const day = state.prodDay ?? SDAY(); const L = prodFor(day), S = prodFor(day, true); const cos = cosIn([...L, ...S]);
      if (!cos.length) { toast('No hay pedidos para ese día', 'info'); pdfBusy = false; return; }
      const jsPDF = await libsPDF(); const logo = await imgData('assets/logo-guru.png?v=202701021257');
      const doc = new jsPDF({ unit: 'mm', format: 'a4' }); const W = doc.internal.pageSize.getWidth();
      cos.forEach((c, i) => {
        if (i) doc.addPage();
        let y = pdfHead(doc, logo, 'Hoja de entrega', `${cap(dayLong(day))} · se queda el chofer`);
        const platos = L.filter((p) => p.by[c.id]).sort((a, b) => b.by[c.id] - a.by[c.id]);
        const postres = S.filter((p) => p.by[c.id]).sort((a, b) => b.by[c.id] - a.by[c.id]);
        const nL = sumBy(L, c.id), nS = sumBy(S, c.id);
        doc.setFontSize(20); doc.setTextColor(...INK); doc.text(c.name, 14, y + 4);
        doc.setFontSize(10.5); doc.setTextColor(110); doc.text([c.delivery, c.contact].filter(Boolean).join(' · ') || 'Lugar de entrega acordado', 14, y + 11);
        doc.setFontSize(30); doc.setTextColor(...OLIVE); doc.text(String(nL), W - (nS ? 52 : 14), y + 6, { align: 'right' }); doc.setFontSize(9); doc.setTextColor(110); doc.text(nL === 1 ? 'almuerzo' : 'almuerzos', W - (nS ? 52 : 14), y + 12, { align: 'right' });
        if (nS) { doc.setFontSize(30); doc.setTextColor(...OLIVE); doc.text(String(nS), W - 14, y + 6, { align: 'right' }); doc.setFontSize(9); doc.setTextColor(110); doc.text(nS === 1 ? 'postre' : 'postres', W - 14, y + 12, { align: 'right' }); }
        const bold = (t) => ({ content: t, styles: { fontStyle: 'bold' } });
        const body = platos.map((p) => [p.d.name, { content: p.by[c.id], styles: { halign: 'right' } }]);
        body.push([bold('Total almuerzos'), { content: nL, styles: { fontStyle: 'bold', halign: 'right' } }]);
        postres.forEach((p) => body.push([`Postre: ${p.d.name}`, { content: p.by[c.id], styles: { halign: 'right' } }]));
        if (nS) body.push([bold('Total postres'), { content: nS, styles: { fontStyle: 'bold', halign: 'right' } }]);
        // Regalo del pedido semanal (por ejemplo, un refresco por almuerzo de la semana)
        const nG = CONFIG.weeklyPromo === 'regalo' ? ordersOn(day).filter((o) => o.cid === c.id && o.weekly).reduce((a, o) => a + o.items.filter(([k2]) => item(k2)?.day === day && !item(k2)?.dessert).reduce((b, [, q]) => b + q, 0), 0) : 0;
        if (nG) body.push([bold(`${CONFIG.weeklyGift || 'Refresco'} de regalo (pedido semanal)`), { content: nG, styles: { fontStyle: 'bold', halign: 'right' } }]);
        doc.autoTable({ ...tableStyle(), startY: y + 20, head: [['Plato', { content: 'Cantidad', styles: { halign: 'right' } }]], body, styles: { ...tableStyle().styles, fontSize: 14, cellPadding: 4 }, columnStyles: { 1: { cellWidth: 32 } } });
        y = doc.lastAutoTable.finalY + 10;
        // Recepción firmada
        const H = doc.internal.pageSize.getHeight();
        if (y > H - 50) { doc.addPage(); y = 24; }
        y += 4;
        doc.setDrawColor(...OLIVE); doc.setLineWidth(0.3); doc.line(14, y, W - 14, y);
        doc.setFontSize(12); doc.setTextColor(...INK);
        doc.text(`Recibí conforme ${nL} ${nL === 1 ? 'almuerzo' : 'almuerzos'}${nS ? ` y ${nS} ${nS === 1 ? 'postre' : 'postres'}` : ''}.`, 14, y + 8);
        // Solo lo necesario para firmar rápido: nombre, C.I. y firma
        const w3 = (W - 28 - 16) / 3;
        [['Nombre', 0], ['C.I.', 1], ['Firma', 2]].forEach(([label, k]) => { const x = 14 + k * (w3 + 8); doc.setDrawColor(150); doc.setLineWidth(0.2); doc.line(x, y + 26, x + w3, y + 26); doc.setFontSize(9); doc.setTextColor(110); doc.text(label, x, y + 31); });
      });
      // Después, las listas por trabajador: cada empresa en su propia página, separadas de las hojas del chofer
      cos.forEach((c) => {
        const rows = ordersOn(day).filter((o) => o.cid === c.id).map((o) => {
          const its = o.items.filter(([k2]) => item(k2)?.day === day);
          return [o.who, its.filter(([k2]) => !item(k2)?.dessert).map(([k2, q]) => `${q > 1 ? q + ' x ' : ''}${item(k2)?.name}`).join(', '), [...its.filter(([k2]) => item(k2)?.dessert).map(([k2]) => item(k2)?.name), ...(CONFIG.weeklyPromo === 'regalo' && o.weekly && its.some(([k2]) => !item(k2)?.dessert) ? [`${CONFIG.weeklyGift || 'Refresco'} (regalo)`] : [])].join(', ') || '-'];
        }).sort((x, z) => x[0].localeCompare(z[0], 'es'));
        if (rows.length) {
          doc.addPage();
          const y2 = pdfHead(doc, logo, `Pedidos de ${c.name}`, `${cap(dayLong(day))} · se queda quien recibe`);
          const first = doc.internal.getCurrentPageInfo().pageNumber;
          doc.autoTable({ ...tableStyle(), startY: y2, head: [['Trabajador', 'Almuerzo', 'Postre']], body: rows, styles: { ...tableStyle().styles, fontSize: 11, cellPadding: 3 }, margin: { top: 26 },
            didDrawPage: () => { if (doc.internal.getCurrentPageInfo().pageNumber !== first) { doc.setFontSize(12); doc.setTextColor(...OLIVE); doc.text(`Pedidos de ${c.name} (continuación)`, 14, 17); } } });
        }
      });
      pdfFoot(doc);
      await saveFile(`Hoja de entrega ${WEEK[day].s} ${WEEK[day].d}.pdf`, doc.output('blob'));
    } catch (e) { console.error(e); toast('No se pudo generar el PDF', 'info'); }
    pdfBusy = false;
  };
  const pdfPedidos = async () => {
    if (pdfBusy) return; pdfBusy = true;
    toast('Preparando el PDF de pedidos…', 'download');
    try {
      const jsPDF = await libsPDF(); const logo = await imgData('assets/logo-guru.png?v=202701021257');
      const list = filteredOrders();
      const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
      const f = state.f || {}; const dayTxt = f.day !== undefined && f.day !== '' ? cap(dayLong(+f.day)) : 'Toda la semana';
      const y = pdfHead(doc, logo, 'Pedidos', `${dayTxt}${f.co ? ` · ${co(f.co).name}` : ''} · ${list.length} pedidos`);
      const total = list.reduce((a, o) => a + o.total, 0);
      doc.autoTable({ ...tableStyle(), startY: y,
        head: [['N.º', 'Trabajador', 'Empresa', 'Pedido', 'Entrega', 'Importe', 'Comprobante']],
        body: list.map((o) => [o.no, o.who, co(o.cid).name, plainSummary(o) + (o.edited ? ' (editado)' : ''), o.weekly ? 'Lun 7 a Vie 11' : orderDays(o).map((d) => dayShort(d)).join(', '), money(o.total), PAY[o.pay]?.[0] || '']),
        foot: [['', '', '', '', 'Total', money(total), '']],
        showFoot: 'lastPage', footStyles: { fillColor: CREAM, textColor: INK, fontStyle: 'bold' }, columnStyles: { 3: { cellWidth: 92 }, 5: { halign: 'right' } } });
      pdfFoot(doc);
      await saveFile(`Pedidos ${dayTxt}.pdf`, doc.output('blob'));
    } catch (e) { console.error(e); toast('No se pudo generar el PDF', 'info'); }
    pdfBusy = false;
  };


  /* Admin 9 · Inventario: módulo completo en inventario.js (mismo panel, mismo entorno) */
  const vInventario = () => (window.GeradInv ? window.GeradInv.view() : '<p class="muted">Cargando inventario…</p>');

  /* Admin 8 · Configuración del negocio */
  /* Eventos: qué lleva cada uno (se guarda en la configuración, junto con el nombre y la fecha) */
  const EVT_CATS = [['plato', 'Platos'], ['carne', 'Carnes'], ['guarnicion', 'Guarniciones'], ['postre', 'Postres'], ['bocadillo', 'Bocadillos'], ['bebida', 'Bebidas'], ['otro', 'Otros']];
  const EVT_UNI = ['porciones', 'unidades', 'piezas', 'kg', 'litros', 'bandejas'];
  const evtCant = (n) => { const v = +n || 0; return Number.isInteger(v) ? String(v) : v.toLocaleString('es-BO', { maximumFractionDigits: 2 }); };
  const evtResumen = (e) => {
    const its = (e.items || []).filter((x) => x && (x.que || '').trim());
    return EVT_CATS.map(([k, l]) => {
      const g = its.filter((x) => (x.cat || 'otro') === k); if (!g.length) return '';
      const porU = {}; g.forEach((x) => { const u = x.uni || 'porciones'; porU[u] = (porU[u] || 0) + (+x.cant || 0); });
      return `${l}: ${Object.entries(porU).map(([u, n]) => `${evtCant(n)} ${u}`).join(' + ')}`;
    }).filter(Boolean).join(' · ');
  };
  /* Hoja del evento: todo lo que hay que preparar y emplatar, para cuántas personas */
  const evtHoja = (i) => {
    const e = (CONFIG.eventos || [])[i]; if (!e) return;
    const per = +e.personas || 0, its = (e.items || []).filter((x) => x && (x.que || '').trim());
    const fecha = /^\d{4}-\d\d-\d\d$/.test(e.fecha || '') ? new Date(e.fecha + 'T12:00').toLocaleDateString('es-BO', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
    const d = fecha ? evtDays(e.fecha) : null, falta = d === null ? '' : d < 0 ? 'Ya pasó' : d === 0 ? 'Es hoy' : d === 1 ? 'Es mañana' : `Faltan ${d} días`;
    const grupos = EVT_CATS.map(([k, l]) => {
      const g = its.filter((x) => (x.cat || 'otro') === k); if (!g.length) return '';
      const tot = g.reduce((a, x) => a + (+x.cant || 0), 0), mismaU = g.every((x) => (x.uni || 'porciones') === (g[0].uni || 'porciones'));
      let nota = '';
      if (per && mismaU && (k === 'plato' || k === 'postre')) nota = tot >= per ? `${evtCant(tot)} para ${evtCant(per)} personas` : `Faltan ${evtCant(per - tot)} para cubrir a las ${evtCant(per)} personas`;
      else if (per && mismaU && k === 'bocadillo') nota = `${evtCant(tot)} en total, unos ${evtCant(Math.round(tot / per * 10) / 10)} por persona`;
      return `<section class="hoja__g"><h3>${l}${nota ? `<span class="${nota.startsWith('Faltan') ? 'is-falta' : ''}">${nota}</span>` : ''}</h3>
        ${g.map((x) => `<p><b>${evtCant(x.cant)}</b><small>${esc(x.uni || 'porciones')}</small><span>${esc(x.que)}</span></p>`).join('')}</section>`;
    }).join('');
    const admin = route() === 'admin-eventos';
    $('#modalRoot').innerHTML = `<div class="hoja" role="dialog" aria-modal="true" aria-labelledby="mt">
      <header class="hoja__head">
        <div class="hoja__tit"><h2 class="display" id="mt">${esc(e.nombre || 'Evento sin nombre')}</h2>
          <p class="hoja__cuando">${[fecha, e.hora, e.lugar].filter(Boolean).map(esc).join(' · ')}${falta ? `<em>${falta}</em>` : ''}</p></div>
        <div class="hoja__per"><b>${per ? evtCant(per) : '¿?'}</b><span>${per ? 'personas' : 'Falta anotar las personas'}</span></div>
        <div class="hoja__act">${admin ? `<button type="button" class="btn btn--ghost" data-act="evt-editar" data-i="${i}">${ico('edit')} Editar</button>` : ''}<button type="button" class="icon-btn" data-act="modal-close" aria-label="Cerrar">${ico('x')}</button></div>
      </header>
      <div class="hoja__grid">
        ${grupos || '<p class="muted">Todavía no se anotó qué lleva este evento.</p>'}
        ${(e.notas || '').trim() ? `<section class="hoja__g"><h3>Notas</h3><p class="hoja__nota">${esc(e.notas)}</p></section>` : ''}
      </div>
    </div>`;
    document.body.classList.add('hoja-on');
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().then(() => { state.hojaFs = true; }).catch(() => {});
    setTimeout(() => $('#modalRoot [data-act="modal-close"]')?.focus(), 50);
  };
  const vEventos = () => {
    const ev = CONFIG.eventos || [];
    const cuando = (f) => { if (!/^\d{4}-\d\d-\d\d$/.test(f || '')) return ''; const d = evtDays(f); return d < 0 ? 'Ya pasó' : d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : `Faltan ${d} días`; };
    state.evtOpen ||= {};
    const linea = (i, x, j) => `<div class="evt-it">
        <input class="input" type="number" min="0" step="any" inputmode="decimal" aria-label="Cantidad" placeholder="0" data-evt="${i}.items.${j}.cant" value="${esc(x.cant ?? '')}">
        <select class="input" aria-label="Unidad" data-evt="${i}.items.${j}.uni">${EVT_UNI.map((u) => `<option${(x.uni || 'porciones') === u ? ' selected' : ''}>${u}</option>`).join('')}</select>
        <input class="input" aria-label="Qué es" placeholder="Ej.: Pernil de cerdo al horno" data-evt="${i}.items.${j}.que" value="${esc(x.que || '')}">
        <button class="icon-btn" data-act="evt-it-rm" data-i="${i}" data-j="${j}" aria-label="Quitar" title="Quitar">${ico('x')}</button></div>`;
    const cuerpo = (e, i) => {
      const its = (e.items || []).map((x, j) => ({ x, j }));
      const grupos = EVT_CATS.map(([k, l]) => { const g = its.filter(({ x }) => (x.cat || 'otro') === k); return g.length ? `<h4 class="evt-g">${l}</h4>${g.map(({ x, j }) => linea(i, x, j)).join('')}` : ''; }).join('');
      return `<div class="evt-body">
        <div class="evt-datos">
          <div class="field"><label>Personas</label><input class="input" type="number" min="0" inputmode="numeric" placeholder="0" data-evt="${i}.personas" value="${esc(e.personas ?? '')}"></div>
          <div class="field"><label>Hora</label><input class="input" type="time" data-evt="${i}.hora" value="${esc(e.hora || '')}"></div>
          <div class="field"><label>Lugar</label><input class="input" placeholder="Ej.: Salón Los Tajibos" data-evt="${i}.lugar" value="${esc(e.lugar || '')}"></div>
        </div>
        <h3 class="evt-h">Qué lleva</h3>
        ${grupos || '<p class="muted">Todavía no tiene nada. Añade los platos, carnes, guarniciones, postres o bocadillos.</p>'}
        <div class="evt-add"><select class="input" aria-label="Qué quieres añadir" id="evtCat${i}">${EVT_CATS.map(([k, l]) => `<option value="${k}"${(state.evtCat || 'plato') === k ? ' selected' : ''}>${l}</option>`).join('')}</select><button class="btn btn--ghost btn--sm" data-act="evt-it-add" data-i="${i}">${ico('plus')} Añadir</button></div>
        <div class="field evt-notas"><label>Notas</label><textarea class="input" rows="2" placeholder="Ej.: 10 platos vegetarianos, montaje a las 18:00" data-evt="${i}.notas">${esc(e.notas || '')}</textarea></div>
        <div class="evt-fin"><button class="btn btn--sm" data-act="evt-tog" data-i="${i}">${ico('check')} Listo</button></div>
      </div>`;
    };
    return `
    ${aTop('Eventos', 'Eventos próximos', `<button class="btn btn--sm" data-act="cfg-save">${ico('check')} Guardar cambios</button>`)}
    <section class="card pad evt-card">
      <p class="hint" style="margin-top:0">Toca la línea de resumen de un evento para ver todo lo que hay que preparar y emplatar. El más cercano se muestra en la pantalla de cocina. Los que ya pasaron dejan de mostrarse solos.</p>
      ${ev.length ? '' : '<p class="muted">Todavía no hay eventos. Añade el primero.</p>'}
      ${ev.map((e, i) => `<div class="evt${state.evtOpen[i] ? ' is-open' : ''}">
        <div class="cfg-evt"><input class="input" aria-label="Nombre del evento" placeholder="Ej.: Cena de fin de año Tigo" data-evt="${i}.nombre" value="${esc(e.nombre || '')}"><input class="input" type="date" aria-label="Fecha del evento" data-evt="${i}.fecha" value="${esc(e.fecha || '')}"><span class="cfg-evt__d">${cuando(e.fecha)}</span><button class="icon-btn" data-act="evt-rm" data-i="${i}" aria-label="Quitar evento" title="Quitar evento">${ico('x')}</button></div>
        <button type="button" class="evt-res" data-act="evt-hoja" data-i="${i}"><span>${[e.personas ? `${evtCant(e.personas)} personas` : '', evtResumen(e)].filter(Boolean).map(esc).join(' · ') || 'Sin detalle todavía'}</span>${ico('right')}</button>
        ${state.evtOpen[i] ? cuerpo(e, i) : ''}
      </div>`).join('')}
      <button class="btn btn--ghost btn--sm" data-act="evt-add">${ico('plus')} Añadir evento</button>
    </section>`;
  };
  const vConfig = () => {
    const ex = 181, off = Math.round(ex * CONFIG.weeklyOff) / 100;
    const sw = (k, on, label) => `<label class="switch"><input type="checkbox" data-cfgb="${k}" ${on ? 'checked' : ''}><i></i><span>${label}</span></label>`;
    return `
    ${aTop('Configuración', 'Ajustes del negocio', `<button class="btn btn--sm" data-act="cfg-save">${ico('check')} Guardar cambios</button>`)}
    <div class="cfg">
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('clock')} Pedidos</h2>
        <div class="row2"><div class="field"><label for="c-ap">Se abren (día hábil anterior)</label><input id="c-ap" type="time" class="input" data-cfg="apertura" value="${CONFIG.apertura || '14:00'}"></div>
        <div class="field"><label for="c-dl">Se cierran (mismo día)</label><input id="c-dl" type="time" class="input" data-cfg="deadline" value="${CONFIG.deadline}"></div></div>
        <p class="hint">Cada día se puede pedir desde las ${CONFIG.apertura || '14:00'} del día hábil anterior hasta las ${CONFIG.deadline}. El lunes se abre el viernes, igual que el pedido semanal.</p>
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('cal')} Arma tu semana</h2>
        ${sw('weeklyOn', CONFIG.weeklyOn, 'Ofrecer el pedido semanal desde el viernes')}
        <div class="field"><label for="c-promo">Premio por pedir la semana completa</label><select id="c-promo" class="input" data-cfg="weeklyPromo"><option value="descuento"${CONFIG.weeklyPromo !== 'regalo' ? ' selected' : ''}>Descuento</option><option value="regalo"${CONFIG.weeklyPromo === 'regalo' ? ' selected' : ''}>Regalo (por ejemplo, un refresco)</option></select></div>
        <div class="field"><label for="c-gift">Regalo</label><input id="c-gift" class="input" data-cfg="weeklyGift" value="${esc(CONFIG.weeklyGift || 'Refresco')}" placeholder="Refresco"></div>
        <div class="field"><label for="c-off">Porcentaje de descuento</label><div class="suffix"><input id="c-off" type="number" min="0" max="50" step="0.5" class="input" data-cfg="weeklyOff" value="${CONFIG.weeklyOff}"><span>%</span></div></div>
        <p class="hint" id="cfgPrev">Ejemplo: en un pedido de ${bs(ex)} el descuento es ${bs(off)} El trabajador solo ve «descuento especial» y el monto, nunca el porcentaje.</p>
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('qr')} Cobros por QR</h2>
        <div class="row2"><div class="field"><label for="c-bank">Banco</label><input id="c-bank" class="input" data-cfg="bank" value="${esc(CONFIG.bank)}"></div>
          <div class="field"><label for="c-no">Número de cuenta</label><input id="c-no" class="input" data-cfg="account.no" value="${esc(CONFIG.account.no)}"></div></div>
        <div class="field"><label for="c-name">Nombre del titular</label><input id="c-name" class="input" data-cfg="account.name" value="${esc(CONFIG.account.name)}"></div>
        <div class="cfg__qr"><img src="${esc(QR_FILE)}" alt="QR de cobro actual"><div><b>QR de cobro</b><span class="hint">Se muestra a los trabajadores con la fecha del día («QR válido solo hoy»).</span>
          <label class="btn btn--ghost btn--sm">${ico('upload')} Subir nuevo QR<input type="file" accept="image/*" data-file="qr" class="sr"></label></div></div>
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('shield')} Verificación de comprobantes</h2>
        <p class="hint" style="margin-top:-4px">Lo que revisa la lectura automática (OCR). El trabajador solo ve «Comprobante recibido» o «no válido».</p>
        ${sw('ocr.date', CONFIG.ocr.date, 'Fecha del comprobante = fecha del QR')}
        ${sw('ocr.account', CONFIG.ocr.account, 'Nombre y número de la cuenta destino')}
        ${sw('ocr.amount', CONFIG.ocr.amount, 'Monto igual al del pedido')}
        ${sw('ocr.hour', CONFIG.ocr.hour, `Hora razonable (desde ${CONFIG.hourFrom} hasta la hora límite)`)}
        ${sw('ocr.auto', CONFIG.ocr.auto, 'Aprobar solo si todo coincide; lo dudoso va a «Por revisar»')}
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('users')} Accesos</h2>
        <div class="cfg__codes">${COMPANIES.map((c) => `<div><span class="code">${esc(c.code)}</span><span class="muted small">Trabajadores · ${esc(c.name)}</span></div>`).join('')}</div>
        <p class="hint">Los trabajadores se registran con el código de su empresa (se crean en Empresas).</p>
        <span class="label" style="margin-top:10px">Administración y finanzas</span>
        <div class="cfg__codes">${(LIVE.access || []).filter((a) => a.rol === 'admin' || a.rol === 'finanzas').map((a) => `<div><span class="code" style="letter-spacing:0">${esc(a.email)}</span><span class="muted small">${a.rol === 'finanzas' ? 'Solo finanzas' : 'Administración'}</span>${a.email !== ME?.email ? `<button class="linkbtn" data-act="acc-pw" data-v="${esc(a.email)}">Contraseña</button><button class="linkbtn" data-act="acc-rm" data-v="${esc(a.email)}">Quitar</button>` : ''}</div>`).join('')}</div>
        <button class="btn btn--ghost btn--sm" data-act="acc-new">${ico('plus')} Agregar acceso</button>
        <p class="hint">Tú pones el correo y la contraseña. Administración entra a todo; la cuenta de finanzas solo ve Finanzas.</p>
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('shield')} Mi cuenta</h2>
        <p class="hint" style="margin-top:-4px">${esc(ME?.email || '')}</p>
        <button class="btn btn--ghost btn--sm" data-act="pw-change">${ico('edit')} Cambiar mi contraseña</button>
      </section>
      <section class="card pad cfg__card">
        <h2 class="h3">${ico('info')} Aviso en el portal</h2>
        <div class="field"><label for="c-av">Mensaje para los trabajadores (déjalo vacío para no mostrar nada)</label><input id="c-av" class="input" data-cfg="aviso" value="${esc(CONFIG.aviso || '')}" placeholder="Ej.: El servicio de almuerzo vuelve el lunes 26 de enero"></div>
      </section>
    </div>`;
  };

  // iPhone no permite pantalla completa desde el navegador: modo TV (oculta lo que sobra) y cómo abrirla sin barras
  const kdsTv = () => {
    const on = document.body.classList.toggle('kds-tv');
    if (on && !(navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches))
      toast('En iPhone: toca Compartir y luego «Agregar a inicio». Abre la cocina desde ese ícono y se verá sin barras.', 'info');
  };
  /* ==========================================================================
     Enrutador
     ========================================================================== */
  const ROUTES = {
    acceso: () => vLogin('worker'), elegir: () => vElegir(), admin: () => vLogin('admin'), registro: () => vRegistro(), clave: () => vClave(),
    inicio: () => wShell('menu', vMenu()), menu: () => wShell('menu', vMenu()), carrito: () => wShell('carrito', vCarrito()), postre: () => wShell('postre', vPostre()),
    pago: () => wShell('pago', vPago()), comprobante: () => wShell('comprobante', vComprobante()), confirmacion: () => wShell('confirmacion', vConfirmacion()), historial: () => wShell('historial', vHistorial()), recargar: () => wShell('historial', vRecarga()), editar: () => wShell('editar', vEditar()), reporte: () => wShell('historial', vReporte()),
    cocina: () => vCocina(),
    'admin-dashboard': () => aShell('admin-dashboard', vDash()), 'admin-produccion': () => aShell('admin-produccion', vProd()),
    'admin-pedidos': () => aShell('admin-pedidos', vPedidos()), 'admin-comprobantes': () => aShell('admin-comprobantes', vComprobantes()),
    'admin-empresas': () => aShell('admin-empresas', vEmpresas()), 'admin-trabajadores': () => aShell('admin-empresas', vEmpresas()),
    'admin-menus': () => aShell('admin-menus', vMenus()), 'admin-config': () => aShell('admin-config', vConfig()), 'admin-eventos': () => aShell('admin-eventos', vEventos()), 'admin-mensajes': () => aShell('admin-mensajes', vMensajes()),
    'admin-inventario': () => aShell('admin-inventario', vInventario()),
    'admin-finanzas': () => aShell('admin-finanzas', window.GeradFin ? window.GeradFin.view() : '<p class="muted">Cargando finanzas…</p>'),
  };
  const route = () => { const h = location.hash.slice(1); return ROUTES[h] ? h : 'acceso'; };
  const go = (r) => { if (location.hash.slice(1) === r) render(); else location.hash = r; };

  let lastRoute = null, bootDone = false;
  // Mientras se escribe el logo de la carga no se arma la pantalla (es trabajo pesado que trabaría la animación)
  let holdRender = !!document.getElementById('loader'), pendingRender = false;
  /* Módulos del panel (inventario y finanzas): se cargan solo para administración, no frenan el portal de clientes */
  let modsP = null;
  const loadAdminMods = () => modsP ||= (async () => {
    const v = (document.querySelector('script[src*="script.js"]')?.src.match(/v=(\d+)/) || [])[1] || '';
    for (const f of ['inventario.js', 'fin-lector.js', 'finanzas.js']) await loadScript(`${f}?v=${v}`).catch(() => {});
    render(true);
  })();
  const render = (keep = false) => {
    if (!bootDone) return; // hasta saber si hay sesión no se redirige a ningún lado
    if (holdRender) { pendingRender = true; return; }
    if ((state.session === 'admin' || ME?.rol === 'finanzas') && !window.GeradFin && !document.getElementById('loader')) loadAdminMods();
    const r = route();
    // Al «Agregar a inicio»: la cocina se instala como «Gurú Cocina»; el resto, como «Menú Gurú»
    { const m = document.querySelector('link[rel="manifest"]'), t = document.querySelector('meta[name="apple-mobile-web-app-title"]'), ck = r === 'cocina';
      if (m && m.getAttribute('href') !== (ck ? 'manifest-cocina.json' : 'manifest.json')) m.setAttribute('href', ck ? 'manifest-cocina.json' : 'manifest.json');
      if (t) t.setAttribute('content', ck ? 'Gurú Cocina' : 'Menú Gurú'); }
    const admin = r.startsWith('admin-');
    // Cada interfaz exige su sesión: sin código válido, vuelve a su pantalla de acceso
    const isAdm = ME?.rol === 'admin';
    if (ME?.rol === 'finanzas' && r !== 'admin-finanzas') { location.replace('#admin-finanzas'); return; } // la cuenta de finanzas solo ve su módulo
    if ((admin || r === 'cocina') && state.session !== 'admin' && isAdm) { setMode('admin').then(() => render()); return; }
    if (admin && state.session !== 'admin') { location.replace('#admin'); return; }
    if (r === 'elegir' && !isAdm) { location.replace('#acceso'); return; }
    if (WORKER_ROUTES.includes(r) && state.session !== 'worker') { location.replace(isAdm ? '#elegir' : '#acceso'); return; }
    if (r === 'admin' && isAdm) { location.replace('#admin-dashboard'); return; }
    if ((r === 'registro' || r === 'acceso') && isAdm) { location.replace('#elegir'); return; }
    if ((r === 'registro' || r === 'acceso' || r === 'admin') && (state.session === 'worker' || state.session === 'admin')) { location.replace(state.session === 'worker' ? '#menu' : '#admin-dashboard'); return; }
    const y = window.scrollY;
    try { $('#app').innerHTML = ROUTES[r](); } catch (err) { console.error(err); $('#app').innerHTML = `<div class="empty" style="padding:60px 16px"><span class="empty__ico">${ico('info')}</span><p>Algo no se pudo mostrar en esta pantalla.</p><p class="small muted">${esc(err.message)}</p><a class="btn" href="#${state.session === 'worker' ? 'menu' : state.session === 'admin' ? 'admin-dashboard' : 'acceso'}">Volver</a></div>`; }
    if (keep && r === lastRoute) { window.scrollTo(0, y); document.querySelectorAll('#app .view').forEach((v) => (v.style.animation = 'none')); }
    else window.scrollTo(0, 0);
    lastRoute = r;
    document.body.dataset.route = r;
    if (r === 'pago' || r === 'comprobante') window.GeradPagos?.warm(); // prepara el lector de comprobantes mientras paga
    document.body.classList.toggle('has-cart', cartCount() > 0);
    document.documentElement.classList.toggle('w-fit', WORKER_ROUTES.includes(r));
    document.title = r === 'cocina' ? 'Gurú Catering · Cocina' : `Gurú Catering · ${admin || r === 'admin' ? 'Administración' : 'Portal'}`;
    const sel = $('.day[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    fit(); fitKds();
  };

  /* En el celular cada paso ocupa exactamente la pantalla: el bloque «.fill» crece hasta el botón de abajo */
  const fit = () => {
    const main = $('.w-main');
    if (!main) return;
    const fill = main.querySelector('.fill');
    if (innerWidth > 760) { main.style.height = ''; if (fill) fill.style.cssText = ''; return; }
    const head = $('.w-head')?.getBoundingClientRect().bottom || 0;
    const tops = [...document.querySelectorAll('.actionbar, .cartbar, .w-tabbar')].filter((x) => getComputedStyle(x).display !== 'none').map((x) => x.offsetTop); // offsetTop ignora la animación de entrada
    const vh = window.visualViewport ? window.visualViewport.height : innerHeight;
    main.style.height = `${Math.max(240, Math.min(vh, ...tops) - head)}px`;
    if (!fill) return;
    const h = fill.clientHeight, w = fill.clientWidth;
    if (fill.classList.contains('menu-list')) {
      const n = fill.querySelectorAll('.mrow').length || 1;
      fill.style.setProperty('--img', `${Math.round(Math.max(72, Math.min(h / n - 26, w * 0.38, 170)))}px`);
      // Pantallas muy bajas: modo compacto (descripción en 2 líneas, foto mínima 64 px) para no generar scroll
      fill.classList.remove('tight');
      if (main.scrollHeight > main.clientHeight + 1) { fill.classList.add('tight'); fill.style.setProperty('--img', `${Math.round(Math.max(64, Math.min(h / n - 18, w * 0.3)))}px`); }
    } else if (fill.classList.contains('cartfill')) {
      const n = fill.querySelectorAll('.cline').length || 1;
      fill.style.setProperty('--cimg', `${Math.round(Math.max(52, Math.min((h - 90) / n - 20, 130)))}px`);
    } else if (fill.classList.contains('qrcard')) {
      const img = fill.querySelector('img');
      const other = [...fill.children].filter((c) => c !== img).reduce((a, c) => a + c.offsetHeight + 8, 0);
      fill.style.setProperty('--qr', `${Math.round(Math.max(150, Math.min(w * 0.86, h - other - 8, 340)))}px`);
    }
  };
  /* Pantalla de cocina: elige columnas y filas para que todas las tarjetas entren sin desplazarse,
     buscando tarjetas lo más grandes y anchas posible (proporción cercana a 2,6 : 1) */
  const fitKds = () => {
    // Especiales: letra lo más grande posible sin que se corte la lista
    document.querySelectorAll('.kfoot .kspec, .kfoot .ktot, .kfoot .kevt').forEach((sp) => {
    if (sp) { sp.style.fontSize = ''; let f = parseFloat(getComputedStyle(sp).fontSize); let i = 0;
      while ((sp.scrollHeight > sp.clientHeight + 1 || sp.scrollWidth > sp.clientWidth + 1) && f > 11 && i++ < 40) { f *= .94; sp.style.fontSize = f + 'px'; } }
    });
    const g = document.getElementById('kdsGrid'); if (!g) return;
    const n = g.querySelectorAll('.kcard').length || 1;
    const gap = parseFloat(getComputedStyle(g).columnGap) || 12;
    const W = g.clientWidth - parseFloat(getComputedStyle(g).paddingLeft) * 2, H = g.clientHeight - parseFloat(getComputedStyle(g).paddingTop) * 2;
    const R = 1.5; let best = null; // proporción ideal de tarjeta (ancho : alto)
    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c); const w = (W - gap * (c - 1)) / c, h = (H - gap * (r - 1)) / r;
      const used = Math.min(w, h * R) * Math.min(h, w / R);
      const score = used * (1 - 0.12 * (c * r - n) / (c * r)); // prefiere grillas completas (simétricas)
      if (!best || score > best.score) best = { c, r, score };
    }
    g.style.setProperty('--kc', best.c); g.style.setProperty('--kr', best.r);
  };
  addEventListener('resize', () => { fit(); fitKds(); });
  window.visualViewport?.addEventListener('resize', fit);
  window.addEventListener('hashchange', () => {
    closeModal();
    const r = location.hash.slice(1);
    if (state.editing && !['editar', 'pago', 'comprobante', 'confirmacion'].includes(r)) { state.cart = state.cartBackup || {}; state.cartBackup = null; state.editing = null; state.replacing = false; }
    if (state.replacing && r !== 'comprobante') state.replacing = false;
    render();
  });

  /* ---------- Acciones ---------- */
  /* Verificación del comprobante. En la etapa funcional un OCR leerá la imagen; aquí se simula el resultado.
     Revisa: que sea un comprobante, fecha de hoy = fecha del QR, hora razonable, nombre y número de cuenta y monto. */
  const amountDue = () => (state.replacing && editOrder() ? editOrder().total : cartTotal());
  const expectedNow = () => (state.swap ? state.swap.amount : state.replacing ? (editOrder()?.total || 0) : payable());
  const setReceipt = (file) => {
    if (!file) return;
    const r = state.receipt = { name: file.name, file, url: file.type && file.type.startsWith('image/') ? URL.createObjectURL(file) : '', check: null };
    render(true);
    const expected = expectedNow();
    const others = new Map(allPays().filter((p) => p.f.txn).map((p) => [p.f.txn, p.no]));
    const prog = (m) => { const el = $('#ocrProg'); if (!el) return; el.textContent = m.status === 'recognizing text' ? `Leyendo el comprobante… ${Math.round(m.progress * 100)}%` : 'Preparando el lector…'; };
    if (!window.GeradPagos) { r.check = { ok: true, status: 'revisar', checks: [['Lectura', 'Lector no disponible: lo revisa administración', 'warn']], fields: {}, expected }; render(true); return; }
    window.GeradPagos.read(file, prog).then((res) => {
      if (state.receipt !== r) return;
      const ev = window.GeradPagos.evaluate(res.fields, { expected, who: workerName(), dates: [QR_ISO(), new Date().toLocaleDateString('en-CA')], account: CONFIG.account, otherTxns: others });
      r.check = { ok: ev.status !== 'no-valido', status: ev.status, checks: ev.checks, fields: res.fields, img: res.img, conf: res.conf, expected };
      render(true);
    }).catch(() => {
      if (state.receipt !== r) return;
      r.check = { ok: true, status: 'revisar', checks: [['Lectura', 'No se pudo leer automáticamente: lo revisa administración', 'warn']], fields: {}, expected };
      render(true);
    });
  };
  const sampleReceipt = (bad) => {
    const now = new Date(); const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    window.GeradPagos?.sample({ amount: r2(expectedNow() - (bad ? 5 : 0)), who: workerName(), date: QR_ISO(), time: t, txn: String(Math.floor(10000000 + Math.random() * 89999999)) }).then(setReceipt);
  };
  /* Sube el comprobante a Storage y lo registra en la base: el estado del pedido lo actualiza la base */
  const recordPay = async (no, kind, expected) => {
    const c = state.receipt?.check; const file = state.receipt?.file; if (!c || !file) return null;
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg';
    const path = await DB.upload('comprobantes', file, `${no}.${ext}`);
    return must(await SB.rpc('registrar_comprobante', { p_numero: no, p_tipo: kind, p_esperado: expected ?? c.expected, p_archivo: path, p_campos: c.fields || {}, p_estado: c.status, p_revisiones: c.checks || [] }));
  };
  const doPay = async () => {
    const done = () => { state.receipt = null; state.qrSaved = false; state.qrHint = false; state.weekly = false; };
    state.paying = true; render(true);
    try {
      if (state.swap) { // paga la diferencia de un cambio de plato
        const sw = state.swap; const h = state.history.find((x) => x.no === sw.no);
        const r = await swapRPC(h, sw.from, sw.to);
        if (+r.por_pagar > 0) await recordPay(sw.no, 'diferencia', +r.por_pagar);
        state.swap = null; done(); await DB.all();
        const sh = state.history.find((x) => x.no === sw.no);
        state.lastOrder = { no: sw.no, items: sh?.items || [], total: sh?.total || +r.total, days: (sh?.dates || []).map((d) => dateShort(d)).join(' · '), updated: true };
        go('confirmacion'); return;
      }
      const h = editOrder();
      if (state.replacing && h) { // solo cambia el comprobante
        await recordPay(h.no, 'reemplazo', h.total); state.replacing = false; done(); await DB.all(); liveSave();
        toast('Comprobante recibido'); go('historial'); return;
      }
      const items = cartItems();
      if (!items.length) { go('menu'); return; }
      const pairs = items.map(({ d, q }) => [d.id, q]);
      if (state.editing && h) { // agrega al pedido existente: se paga solo lo agregado
        const r = must(await SB.rpc('agregar_a_pedido', { p_numero: h.no, p_items: toDBItems(pairs), p_usar_saldo: true }));
        if (+r.por_pagar > 0) await recordPay(h.no, 'agregado', +r.por_pagar);
        await DB.all(); liveSave();
        const nh = state.history.find((x) => x.no === h.no);
        state.lastOrder = { no: h.no, items: nh?.items || h.items, total: +r.total, days: (nh?.dates || []).map((d) => dateLongISO(d)).join(' · '), updated: true, extra: +r.extra };
        state.cart = state.cartBackup || {}; state.cartBackup = null; state.editing = null; done();
        go('confirmacion'); return;
      }
      const p = must(await SB.rpc('crear_pedido', { p_items: toDBItems(pairs), p_usar_saldo: true }));
      const due = r2(+p.total - +p.saldo_usado);
      if (due > 0) await recordPay(p.numero, 'pedido', due);
      await DB.all(); liveSave();
      const nh = state.history.find((x) => x.no === p.numero);
      state.lastOrder = { no: p.numero, items: nh?.items || pairs, total: +p.total, days: (nh?.dates || []).map((d) => dateLongISO(d)).join(' · ') };
      state.cart = {}; state.notes = {}; done();
      go('confirmacion');
    } catch (e) {
      toast(errMsg(e), 'info');
      reload();
    } finally { state.paying = false; }
  };
  const dateLongISO = (iso) => { const d = parseISO(iso); return `${DIAS[(d.getDay() + 6) % 7]?.[0].toLowerCase() || ''} ${d.getDate()} de ${MESES[d.getMonth()]}`; };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const a = el.dataset.act;
    const id = el.dataset.id;
    switch (a) {
      case 'note-opt': {
        const k = el.dataset.id, cur = ((state.notes || {})[k] || '').split(/,\s*/).filter(Boolean);
        const NO = noteOpts(k); const opts = cur.filter((x) => NO.includes(x)), extra = noteCfg(k)?.caja ? cur.filter((x) => !NO.includes(x)).join(', ') : '';
        const i = opts.indexOf(el.dataset.v); if (i >= 0) opts.splice(i, 1); else opts.push(el.dataset.v);
        setNote(k, opts, extra); render(true); break; }
      case 'inc': {
        if (item(id) && !canAdd(item(id).day)) { toast(canChange(item(id).day) ? `Ese día se abre el ${opensTxt(item(id).day)}` : `Los pedidos de ese día cerraron a las ${CONFIG.deadline}`, 'info'); break; }
        const was = weeklyDone();
        state.cart[id] = (state.cart[id] || 0) + 1;
        // En modo semanal, al elegir el plato de un día pasa solo al siguiente día pendiente
        const d = dish(id);
        if (state.weekly && d && route() === 'menu') { const next = weekDays().find((i) => !daysWithLunch().includes(i)); if (next !== undefined) state.day = next; }
        if (!was && weeklyDone()) toast('Pedido semanal completo · descuento aplicado');
        render(true); break;
      }
      case 'weekly-on': state.weekly = true; { const next = weekDays().find((i) => !daysWithLunch().includes(i)); if (next !== undefined) state.day = next; } if (route() !== 'menu') { e.preventDefault(); go('menu'); } else render(true); break;
      case 'qr-again': state.qrSaved = false; state.qrHint = true; render(true); break;
      case 'a-menu': { const on = document.body.classList.toggle('a-menu-open'); el.setAttribute('aria-expanded', String(on)); if (on) $('#aSide a[aria-current="page"]')?.focus(); break; }
      case 'a-menu-close': document.body.classList.remove('a-menu-open'); break;
      case 'weekly-off': state.weekly = false; Object.keys(state.cart).forEach((k) => { if (item(k) && !canOrder(item(k).day)) delete state.cart[k]; }); render(true); break;
      case 'dec': state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1); if (!state.cart[id]) delete state.cart[id]; render(true); break;
      case 'day': state.day = +el.dataset.i; render(true); break;
      case 'logout': e.preventDefault(); logout().then(() => { toast('Sesión cerrada', 'info'); go('acceso'); }); break;
      case 'admin-logout': logout().then(() => { toast('Sesión de administrador cerrada', 'info'); go('admin'); }); break;
      case 'mode': {
        const m = el.dataset.v; closeModal();
        const enterAs = () => setMode(m).then(() => go(m === 'worker' ? 'menu' : 'admin-dashboard')).catch((er) => toast(errMsg(er), 'info'));
        if (m === 'worker' && !state.worker.cid) { // la cuenta de administración aún no tiene empresa para pedir
          openModal({ title: 'Tu empresa', submit: 'Continuar',
            body: `<div class="field"><label for="myCo">¿Con qué empresa pides?</label><select id="myCo" name="cid" class="select" required>${COMPANIES.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>`,
            onSubmit: (fd) => { const cid = String(fd.get('cid') || ''); if (!cid) return false;
              SB.from('perfiles').update({ empresa_id: cid }).eq('id', ME.id).then(({ error }) => { if (error) throw error; ME.empresa_id = cid; state.worker.cid = cid; return enterAs(); }).catch((er) => toast(errMsg(er), 'info')); } });
          break;
        }
        enterAs(); break; }
      case 'profile': { const w = state.worker;
        const pwField = (id, name, label, ph = '') => `<div class="field"><label for="${id}">${label}</label><span class="pw"><input id="${id}" name="${name}" type="password" class="input" autocomplete="new-password" minlength="8"${ph ? ` placeholder="${ph}"` : ''}><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>`;
        openModal({ title: 'Mi perfil', submit: 'Guardar',
          body: `<dl class="prof">
              <div><dt>Nombre</dt><dd>${esc(`${w.first} ${w.last}`.trim())}</dd></div>
              <div><dt>Correo</dt><dd>${esc(w.email)}</dd></div>
              <div><dt>Empresa</dt><dd>${esc(co(w.cid).name || 'Sin empresa')}</dd></div>
            </dl>
            <p class="prof__h">Cambiar contraseña</p>
            ${pwField('npw', 'password', 'Contraseña nueva', 'Mínimo 8 caracteres')}${pwField('npw2', 'password2', 'Repítela')}
            ${ME?.rol === 'admin' ? `<button type="button" class="btn btn--ghost btn--block" data-act="mode" data-v="admin" style="margin-top:6px">${ico('shield')} Ir a administración</button>` : ''}`,
          onSubmit: (fd) => { const a = String(fd.get('password') || ''), b = String(fd.get('password2') || '');
            if (!a && !b) return;
            if (a.length < 8) { toast('La contraseña debe tener al menos 8 caracteres', 'info'); return false; }
            if (a !== b) { toast('Las dos contraseñas no coinciden', 'info'); return false; }
            SB.auth.updateUser({ password: a }).then(({ error }) => { if (error) throw error; toast('Contraseña actualizada'); }).catch((er) => toast(/different|same/i.test(er.message || '') ? 'La contraseña nueva debe ser distinta a la anterior' : errMsg(er), 'info')); } });
        setTimeout(() => $('#modalRoot [data-act="modal-close"].icon-btn')?.focus(), 60); break; }
      case 'pw-change': openModal({ title: 'Cambiar mi contraseña', submit: 'Guardar contraseña',
        body: `<div class="field"><label for="npw">Contraseña nueva</label><span class="pw"><input id="npw" name="password" type="password" class="input" autocomplete="new-password" minlength="8" required placeholder="Mínimo 8 caracteres"><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>
          <div class="field"><label for="npw2">Repítela</label><span class="pw"><input id="npw2" name="password2" type="password" class="input" autocomplete="new-password" minlength="8" required><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>`,
        onSubmit: (fd) => { const a = String(fd.get('password') || ''), b = String(fd.get('password2') || '');
          if (a.length < 8) { toast('La contraseña debe tener al menos 8 caracteres', 'info'); return; }
          if (a !== b) { toast('Las dos contraseñas no coinciden', 'info'); return; }
          SB.auth.updateUser({ password: a }).then(({ error }) => { if (error) throw error; toast('Contraseña actualizada'); }).catch((er) => toast(/different|same/i.test(er.message || '') ? 'La contraseña nueva debe ser distinta a la anterior' : errMsg(er), 'info')); } }); break;
      case 'pw-eye': { const inp = el.parentElement.querySelector('input'); const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña'); el.classList.toggle('is-on', show); inp.focus(); break; }
      case 'login-mode': state.mode = el.dataset.v; state.loginErr = ''; state.loginMsg = ''; render(true); break;
      case 'rc-abrir': state.rc = null; break;
      case 'rc-monto': { const rc = state.rc ||= {}; rc.monto = el.dataset.v; if (rc.file) setRecarga(rc.file); else render(true); break; }
      case 'rc-quitar': if (state.rc) { Object.assign(state.rc, { file: null, url: '', check: null }); render(true); } break;
      case 'rc-qr': {
        const name = `QR-Guru-recarga-${+(state.rc?.monto) || ''}Bs.png`;
        if (qrBlob) getDownloads().then((dl) => { if (dl) return saveFile(name, qrBlob).then((r) => r && toast('QR guardado')); const how = downloadQR(() => toast('QR guardado')); if (how === 'preview') toast('Mantén presionado el QR y elige «Guardar en Fotos»', 'info'); });
        else toast('Mantén presionado el QR y elige «Guardar en Fotos»', 'info');
        break;
      }
      case 'rc-enviar': {
        const rc = state.rc; if (!rc || !rc.file || !rc.check || rc.sending) break;
        rc.sending = true; render(true);
        (async () => {
          const ext = (rc.file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg';
          const path = await DB.upload('comprobantes', rc.file, `recarga.${ext}`);
          must(await SB.rpc('solicitar_recarga', { p_monto: +rc.monto, p_archivo: path, p_campos: rc.check.fields || {}, p_revisiones: rc.check.checks || [] }));
          toast(`Recarga de ${bs(+rc.monto)} enviada. Se suma a tu saldo cuando se apruebe`);
          state.rc = null; await reload(); go('historial');
        })().catch((er) => { rc.sending = false; toast(errMsg(er), 'info'); render(true); });
        break;
      }
      case 'qr-download': {
        const ok = () => { state.qrSaved = true; state.qrHint = false; render(true); };
        if (qrBlob) { getDownloads().then((dl) => { // dentro de Claude: descarga confirmada por el visor
          if (dl) return saveFile(`QR-Guru-${cartTotal()}Bs.png`, qrBlob).then((r) => (r ? ok() : null));
          const how = downloadQR(() => { toast('QR guardado'); ok(); });
          if (how === 'preview') { state.qrHint = true; render(true); }
        }); break; }
        const how = downloadQR(() => { state.qrSaved = true; state.qrHint = false; toast('QR guardado'); render(true); });
        if (how === 'preview') { state.qrHint = true; render(true); }
        break;
      }
      case 'qr-done': state.qrSaved = true; state.qrHint = false; break;
      case 'receipt-sample': sampleReceipt(false); break;
      case 'receipt-bad': sampleReceipt(true); break;
      case 'receipt-clear': state.receipt = null; render(true); break;
      case 'pay': { if (!state.paying) doPay(); break; }
      case 'edit': // entra a editar: el carrito guarda solo lo que se agrega
        state.cartBackup = state.cart; state.cart = {}; state.editing = el.dataset.no; state.replacing = false; state.receipt = null; state.qrSaved = false; state.qrHint = false;
        go('editar'); break;
      case 'receipt-replace': state.replacing = true; state.receipt = null; go('comprobante'); break;
      case 'dessert-rm': { // quitar el postre: su precio vuelve al saldo
        const h = editOrder(); const k = el.dataset.k; const d = item(k); if (!h || !d) break;
        openModal({ title: 'Quitar postre', submit: 'Quitar postre', demo: false,
          body: `<p class="muted">Quitamos <b>${esc(d.name)}</b> de tu pedido ${esc(h.no)} y <b>${bs(d.price)}</b> vuelven a tu saldo para tu próximo pedido.</p>`,
          onSubmit: () => { SB.rpc('quitar_postre', { p_numero: h.no, p_fecha: itemDate(k), p_cat: itemCat(k) })
            .then(({ data, error }) => { if (error) throw error; toast(`Quitamos el postre: ${bs(+data.devuelto)} a tu saldo`); liveSave(); return reload(); })
            .catch((e) => toast(errMsg(e), 'info')); } });
        break;
      }
      case 'swap-open': {
        const h = editOrder(); const from = el.dataset.k; const a = item(from); if (!h || !a) break;
        const opts = DISHES.filter((d) => d.day === a.day && d.id !== from);
        const w = wallet();
        openModal({ title: `Cambiar ${a.name}`, submit: 'Cambiar plato', demo: false, body: `<div class="swap-opts">${opts.map((d, i) => { const diff = r2(d.price - a.price); const rest = r2(Math.max(0, diff - w));
          return `<label class="swap-opt"><input type="radio" name="to" value="${d.id}"${i === 0 ? ' checked' : ''}><img src="${esc(d.img || '')}" alt=""><span><b>${esc(d.name)}</b><small>${bs(d.price)} · ${diff < 0 ? `${bs(-diff)} vuelve a tu saldo` : diff === 0 ? 'mismo precio' : rest === 0 ? `+${bs(diff)} con tu saldo` : `pagas ${bs(rest)} de diferencia`}</small></span></label>`; }).join('')}</div>`,
          onSubmit: (fd) => { const to = fd.get('to'); closeModal(); startSwap(h, from, to); } });
        break;
      }
      case 'rep-open': state.reportNo = el.dataset.no; state.rep = null; go('reporte'); break;
      case 'rep-reason': state.rep.reason = el.dataset.v; render(true); break;
      case 'rep-photo-clear': state.rep.photo = null; render(true); break;
      case 'rep-send': {
        const r = state.rep; const h = state.history.find((x) => x.no === r?.no); if (!h || state.paying) break;
        if (!(r.note || '').trim()) { toast('Escribe tu sugerencia antes de enviar', 'info'); $('#repNote')?.focus(); break; }
        state.paying = true; el.disabled = true;
        (async () => {
          // Solo texto: sin fotos, para no cargar el almacenamiento. La animación corre mientras se guarda
          const vuelo = flyNote();
          must(await SB.from('reportes').insert({ pedido_id: h.id, usuario_id: ME.id, motivo: 'idea', nota: (r.note || '').trim().slice(0, 600), foto: null }));
          await vuelo;
          state.rep = null; liveSave(); await DB.all(); toast('¡Gracias! Tu sugerencia llegó a Gurú'); go('historial');
        })().catch((e) => { const nt = $('.sug__nota'); if (nt) nt.style.visibility = ''; toast(errMsg(e), 'info'); el.disabled = false; }).finally(() => { state.paying = false; });
        break;
      }
      case 'soon': toast(el.dataset.msg || 'Disponible pronto.', 'info'); break;
      case 'evt-add': (CONFIG.eventos ||= []).push({ nombre: '', fecha: '', items: [] }); (state.evtOpen ||= {})[CONFIG.eventos.length - 1] = true; state.cfgDirty = true; render(true); break;
      case 'evt-rm': (CONFIG.eventos || []).splice(+el.dataset.i, 1); state.evtOpen = {}; state.cfgDirty = true; render(true); break;
      case 'install':
        if (installEvt) { const ev = installEvt; ev.prompt(); ev.userChoice.finally(() => { installEvt = null; render(true); }); }
        else installHelp();
        break;
      case 'evt-hoja': evtHoja(+el.dataset.i); break;
      case 'evt-editar': { closeModal(); (state.evtOpen ||= {})[+el.dataset.i] = true; render(true); break; }
      case 'evt-tog': { const k = +el.dataset.i; (state.evtOpen ||= {})[k] = !state.evtOpen[k]; render(true); break; }
      case 'evt-it-add': { const e = (CONFIG.eventos || [])[+el.dataset.i]; if (e) { const its = (e.items ||= []); const cat = document.getElementById(`evtCat${el.dataset.i}`)?.value || 'plato'; state.evtCat = cat; its.push({ cat, que: '', cant: '', uni: { carne: 'piezas', postre: 'unidades', bocadillo: 'unidades', bebida: 'litros' }[cat] || 'porciones' }); state.evtFocus = `${el.dataset.i}.items.${its.length - 1}.que`; (state.evtOpen ||= {})[+el.dataset.i] = true; state.cfgDirty = true; render(true); } setTimeout(() => document.querySelector(`[data-evt="${state.evtFocus}"]`)?.focus(), 30); break; }
      case 'evt-it-rm': { const e = (CONFIG.eventos || [])[+el.dataset.i]; if (e && e.items) { e.items.splice(+el.dataset.j, 1); state.cfgDirty = true; render(true); } break; }
      case 'cfg-save': saveConfig().then(() => { toast('Configuración guardada'); reload(); }).catch((er) => toast(errMsg(er), 'info')); break;
      case 'copy': try { navigator.clipboard.writeText(el.dataset.v).then(() => toast('Código copiado'), () => toast(`Código: ${el.dataset.v}`, 'info')); } catch { toast(`Código: ${el.dataset.v}`, 'info'); } break;
      case 'rv-tab': state.rvTab = el.dataset.v; state.rvSel = null; render(true); break;
      case 'ped-tab': state.pedTab = el.dataset.v; render(true); break;
      case 'cb-tab': state.cbTab = el.dataset.v; render(true); break;
      case 'rec-tab': state.recTab = el.dataset.v; state.recSel = null; render(true); break;
      case 'msg-tab': state.msgTab = el.dataset.v; state.msgSel = null; render(true); break;
      case 'msg-sel': state.msgSel = el.dataset.id; render(true); break;
      case 'msg-visto': {
        const id = el.dataset.id, v = el.dataset.v === '1';
        SB.rpc('contacto_visto', { p_id: id, p_visto: v }).then(({ error }) => { if (error) throw error; const c = (LIVE.contactos || []).find((x) => x.id === id); if (c) c.visto = v; state.msgSel = null; render(true); toast(v ? 'Marcado como visto' : 'Vuelve a nuevos'); })
          .catch((e) => toast(e.message || 'No se pudo guardar', 'info'));
        break;
      }
      case 'rec-sel': state.recSel = el.dataset.id; render(true); break;
      case 'rec-ok': {
        const r = (LIVE.recAdmin || []).find((x) => x.id === el.dataset.id); const m = +($('#recM')?.value || 0); if (!r) break;
        if (!(m > 0 && m <= 5000)) { toast('Revisa el monto', 'info'); break; }
        el.disabled = true;
        SB.rpc('aprobar_recarga', { p_id: r.id, p_monto: m }).then(({ error }) => { if (error) throw error; toast(`${bs(m)} cargados al saldo de ${r.who}`); return reload(); })
          .catch((er) => { el.disabled = false; toast(errMsg(er), 'info'); });
        break;
      }
      case 'rec-no': {
        const r = (LIVE.recAdmin || []).find((x) => x.id === el.dataset.id); if (!r) break;
        openModal({ title: `Rechazar recarga de ${r.who}`, submit: 'Rechazar', demo: false, body: `<div class="field"><label for="recMot">Motivo (lo verá el cliente)</label><input id="recMot" name="mot" class="input" maxlength="200" value="No encontramos el pago en el banco"></div>`,
          onSubmit: (fd) => SB.rpc('rechazar_recarga', { p_id: r.id, p_motivo: fd.get('mot') || '' }).then(({ error }) => { if (error) throw error; toast('Recarga rechazada'); return reload(); }).catch((er) => toast(errMsg(er), 'info')) });
        break;
      }
      case 'rep-tab': state.repTab = el.dataset.v; render(true); break;
      case 'claim-photo': { const c = LIVE.claims.find((x) => x.id === el.dataset.id); if (c?.photo) { $('#modalRoot').innerHTML = `<div class="modal" data-act="modal-bg"><div class="modal__box" style="max-width:760px"><div class="modal__head"><h2 class="h3">${esc(c.who)} · ${esc(reasonText(c.reason))}</h2><button type="button" class="icon-btn" data-act="modal-close" aria-label="Cerrar">${ico('x')}</button></div><div class="modal__body"><img src="${c.photo}" alt="Foto del pedido" style="width:100%;border-radius:8px"></div></div></div>`; } break; }
      case 'claim-credit': {
        const c = LIVE.claims.find((x) => x.id === el.dataset.id); if (!c) break;
        openModal({ title: `Devolver a ${c.who}`, submit: 'Devolver a su saldo', demo: false, body: `<div class="field"><label for="crAmt">Monto (Bs)</label><input id="crAmt" name="amt" class="input" inputmode="decimal" value="${c.total}"></div><div class="note">${ico('info')}<span>El monto se suma a su saldo a favor y se descuenta solo en su próximo pago.</span></div>`,
          onSubmit: (fd) => { const amt = r2(Number(String(fd.get('amt')).replace(',', '.')) || 0); if (!(amt > 0)) { toast('Escribe un monto mayor a cero', 'info'); return; }
            SB.rpc('devolver_saldo', { p_usuario: c.uid, p_monto: amt, p_motivo: `Sugerencia del pedido ${c.no}: ${reasonText(c.reason)}`, p_reporte: c.id })
              .then(({ error }) => { if (error) throw error; toast(`${bs(amt)} devueltos al saldo de ${c.who}`); liveSave(); return reload(); }).catch((e) => toast(errMsg(e), 'info')); } });
        break;
      }
      case 'claim-close': {
        const c = LIVE.claims.find((x) => x.id === el.dataset.id); if (!c) break;
        openModal({ title: 'Marcar como leída', submit: 'Marcar como leída', demo: false, body: `<div class="field"><label for="rsN">¿Qué haremos con esta sugerencia? (queda registrado)</label><input id="rsN" name="note" class="input" value="Gracias, lo tendremos en cuenta"></div>`,
          onSubmit: (fd) => { const n = String(fd.get('note') || '').trim() || 'Leída';
            SB.from('reportes').update({ estado: 'resuelto', resolucion: n, resuelto_en: new Date().toISOString() }).eq('id', c.id)
              .then(({ error }) => { if (error) throw error; toast('Sugerencia marcada como leída'); liveSave(); return reload(); }).catch((e) => toast(errMsg(e), 'info')); } });
        break;
      }
      case 'open-kds': {
        try { sessionStorage.setItem('gerad-cocina', '1'); } catch { /* sin almacenamiento */ }
        let url = location.href.split('#')[0] + '#cocina';
        try { if (window.parent !== window && window.frameElement) url = window.parent.location.href.split('#')[0] + '#portal=cocina'; } catch { /* sin acceso */ }
        const w = window.open(url, 'gerad-cocina'); if (!w) go('cocina'); break;
      }
      case 'kds-st': {
        const key = `${TODAY}|${el.dataset.k}`; const cur = LIVE.kitchen[key]?.st || 'pend';
        const next = { pend: 'prep', prep: 'listo', listo: 'pend' }[cur];
        LIVE.kitchen[key] = { st: next, n: +el.dataset.n }; render(true);
        SB.from('cocina').upsert({ fecha: WEEK[TODAY].date, clave: el.dataset.k, estado: next, cantidad: +el.dataset.n, actualizado: new Date().toISOString() })
          .then(({ error }) => { if (error) { toast(errMsg(error), 'info'); reload(); } else liveSave(); });
        break;
      }
      case 'kds-sound': state.kdsSound = state.kdsSound === false; if (state.kdsSound) beep(); render(true); break;
      case 'kds-full': {
        const el = document.documentElement, fs = document.fullscreenElement || document.webkitFullscreenElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen, exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (fs && exit) { exit.call(document); break; }
        if (req) { try { const r = req.call(el); if (r && r.catch) r.catch(() => kdsTv()); } catch { kdsTv(); } break; }
        kdsTv(); break;
      }
      case 'rv-sel': state.rvSel = el.dataset.no; render(true); break;
      case 'rv-ok': case 'rv-no': {
        const o = ORDERS.find((x) => x.no === el.dataset.no); if (!o) break;
        const ok = a === 'rv-ok';
        const upd = ok ? { pago: 'ok', observacion: null } : { pago: 'invalid', observacion: { k: o.issue?.k || 'admin', t: o.issue?.t ? `${o.issue.t} · marcado no válido por administración` : 'Marcado no válido por administración' } };
        (async () => {
          must(await SB.from('pedidos').update(upd).eq('id', o.id));
          const rp = payOf(o.no); if (rp) must(await SB.from('comprobantes').update({ estado: ok ? 'aprobado' : 'rechazado' }).eq('id', rp.id));
          toast(ok ? `Pago de ${o.who} aprobado` : `Comprobante de ${o.who} marcado no válido`, ok ? 'check' : 'info');
          state.rvSel = null; liveSave(); await reload();
        })().catch((e) => toast(errMsg(e), 'info'));
        break;
      }
      case 'prod-day': state.prodDay = +el.dataset.i; render(true); break;
      case 'co-workers': case 'co-open': state.coSel = id; state.w.q = ''; state.w.st = ''; go('admin-empresas'); break;
      case 'co-back': e.preventDefault(); state.coSel = ''; go('admin-empresas'); break;
      case 'co-new': openModal({
        title: 'Nueva empresa', submit: 'Crear empresa', demo: false,
        body: `<div class="field"><label for="cn">Nombre de la empresa</label><input id="cn" name="name" class="input" placeholder="Ej.: Andina Logística" required></div>
          <div class="row2"><div class="field"><label for="cc2">Código empresarial</label><input id="cc2" name="code" class="input" placeholder="Se genera con el nombre" style="text-transform:uppercase"></div>
          <div class="field"><label for="ch">Hora de entrega</label><select id="ch" name="hour" class="select"><option>12:00</option><option selected>12:30</option><option>13:00</option></select></div></div>
          <div class="field"><label for="cd">Lugar de entrega</label><input id="cd" name="place" class="input" placeholder="Ej.: Recepción, piso 2"></div>
          <div class="field"><label for="cr">Contacto responsable</label><input id="cr" name="contact" class="input" placeholder="Nombre o área"></div>`,
        onSubmit: (fd) => {
          const name = String(fd.get('name') || '').trim(); if (!name) { toast('Escribe el nombre de la empresa', 'info'); return; }
          const base = slug(name).split('.').filter(Boolean).join('-').slice(0, 20) || 'empresa';
          const id = COMPANIES.some((c) => c.id === base) ? `${base}-${Date.now().toString(36).slice(-3)}` : base;
          const code = (String(fd.get('code') || '').trim() || `${base.replace(/-/g, '').slice(0, 6)}-${new Date().getFullYear()}`).toUpperCase();
          SB.from('empresas').insert({ id, nombre: name, codigo: code, color: '#57534d', estado: 'Activa', entrega: `${String(fd.get('place') || '').trim() || 'Por definir'} · ${fd.get('hour')}`, contacto: String(fd.get('contact') || '').trim() })
            .then(({ error }) => { if (error) throw error; toast(`${name} creada · código ${code}`); return reload(); })
            .catch((er) => toast(/duplicate|unique/i.test(er.message) ? 'Ese código ya existe. Elige otro.' : errMsg(er), 'info'));
        },
      }); break;
      case 'w-new': {
        const c = co(state.coSel || COMPANIES[0]?.id); const link = location.href.split('#')[0] + '#registro';
        openModal({ title: 'Agregar trabajadores', submit: 'Listo', demo: false,
          body: `<p>Cada trabajador crea su propia cuenta con el código de su empresa. Comparte este mensaje con ${esc(c.name)}:</p>
            <div class="note" style="display:block;user-select:all">Pide tu almuerzo en Gurú Catering: entra a ${esc(link)} y regístrate con el código <b>${esc(c.code)}</b>.</div>
            <button type="button" class="btn btn--ghost btn--sm" data-act="copy" data-v="${esc(`Pide tu almuerzo en Gurú Catering: entra a ${link} y regístrate con el código ${c.code}.`)}">${ico('copy')} Copiar mensaje</button>`,
          onSubmit: () => {} });
        break;
      }
      case 'acc-new': openModal({ title: 'Agregar acceso', submit: 'Agregar',
        body: `<div class="field"><label for="acR">Acceso</label><select id="acR" name="rol" class="select"><option value="admin">Administración (todo el panel)</option><option value="finanzas">Solo finanzas</option></select></div><div class="field"><label for="acN">Nombre</label><input id="acN" name="first" class="input" required></div><div class="field"><label for="acL">Apellido</label><input id="acL" name="last" class="input"></div><div class="field"><label for="acE">Correo</label><input id="acE" name="email" type="email" class="input" autocomplete="off" required></div><div class="field"><label for="acP">Contraseña</label><span class="pw"><input id="acP" name="password" type="password" class="input" autocomplete="new-password" minlength="8" required placeholder="Mínimo 8 caracteres"><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>`,
        onSubmit: (fd) => { const email = String(fd.get('email') || '').trim().toLowerCase(), pass = String(fd.get('password') || ''), first = String(fd.get('first') || '').trim(), last = String(fd.get('last') || '').trim();
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('Revisa el correo', 'info'); return false; }
          if (pass.length < 8) { toast('La contraseña debe tener al menos 8 caracteres', 'info'); return false; }
          SB.rpc('admin_dar_acceso', { p_email: email, p_clave: pass, p_rol: String(fd.get('rol') || 'admin') }).then(async ({ data, error }) => {
            if (error) throw error;
            if (data === 'nuevo') { // la cuenta no existe: se crea aquí con la contraseña elegida, sin tocar tu sesión
              const tmp = window.supabase.createClient(SBC.url, SBC.key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'gerad-alta' } });
              const r = await tmp.auth.signUp({ email, password: pass, options: { data: { first, last } } });
              if (r.error) throw r.error;
            }
            toast(`Listo: ${email} ya puede entrar con esa contraseña`); return reload();
          }).catch((er) => toast(errMsg(er), 'info')); } }); break;
      case 'acc-pw': { const em = el.dataset.v; openModal({ title: 'Nueva contraseña', submit: 'Guardar',
        body: `<p class="muted small" style="margin:0 0 12px">${esc(em)}</p><div class="field"><label for="acP2">Contraseña nueva</label><span class="pw"><input id="acP2" name="password" type="password" class="input" autocomplete="new-password" minlength="8" required placeholder="Mínimo 8 caracteres"><button type="button" class="pw__eye" data-act="pw-eye" aria-label="Mostrar contraseña">${ico('eye')}</button></span></div>`,
        onSubmit: (fd) => { const pass = String(fd.get('password') || ''); if (pass.length < 8) { toast('La contraseña debe tener al menos 8 caracteres', 'info'); return false; }
          SB.rpc('admin_dar_acceso', { p_email: em, p_clave: pass, p_rol: (LIVE.access || []).find((a) => a.email === em)?.rol || 'admin' }).then(({ error }) => { if (error) throw error; toast('Contraseña cambiada'); }).catch((er) => toast(errMsg(er), 'info')); } }); break; }
      case 'acc-rm': { const em = el.dataset.v; SB.rpc('admin_quitar_acceso', { p_email: em }).then(({ error }) => { if (error) throw error; toast('Acceso quitado: ahora es una cuenta de cliente', 'info'); return reload(); }).catch((er) => toast(errMsg(er), 'info')); break; }
      case 'w-toggle': {
        const w = WORKERS.find((x) => x.id === id); if (!w) break;
        const on = w.status !== 'Activo';
        openModal({ title: on ? `Reactivar a ${w.name}` : `Desactivar a ${w.name}`, submit: on ? 'Reactivar' : 'Desactivar', demo: false,
          body: `<p>${on ? 'Podrá volver a ingresar y hacer pedidos.' : 'No podrá ingresar ni hacer pedidos. Sus pedidos anteriores se conservan.'}</p>`,
          onSubmit: () => SB.from('perfiles').update({ estado: on ? 'Activo' : 'Inactivo' }).eq('id', w.id)
            .then(({ error }) => { if (error) throw error; toast(on ? `${w.name} reactivado` : `${w.name} desactivado`, 'info'); return reload(); }).catch((er) => toast(errMsg(er), 'info')) });
        break;
      }
      case 'wk': { const v = +el.dataset.v; WEEK_OFFSET = v === 0 ? 0 : WEEK_OFFSET + v; buildWeek(CONFIG.deadline); state.meDay = 0; reload(false); break; }
      case 'me-copy': {
        const prev = WEEK.map((w) => { const d = parseISO(w.date); d.setDate(d.getDate() - 7); return isoLocal(d); });
        (async () => {
          const rows = must(await SB.from('menu').select('*').in('fecha', prev));
          if (!rows.length) { toast('La semana anterior no tiene menú para copiar', 'info'); return; }
          const map = Object.fromEntries(prev.map((p, i) => [p, WEEK[i].date]));
          must(await SB.from('menu').upsert(rows.map((r) => ({ fecha: map[r.fecha], cat_id: r.cat_id, orden: r.orden })), { onConflict: 'fecha,cat_id', ignoreDuplicates: true }));
          must(await SB.from('menu_dias').upsert(WEEK.map((w) => ({ fecha: w.date, publicado: false })), { onConflict: 'fecha', ignoreDuplicates: true }));
          toast('Menú copiado como borrador: revísalo y publícalo'); await reload();
        })().catch((er) => toast(errMsg(er), 'info'));
        break;
      }
      case 'me-day': state.meDay = +el.dataset.i; render(true); break;
      case 'me-tab': state.meTab = el.dataset.v; render(true); break;
      case 'cat-kind': state.catKind = el.dataset.v; render(true); break;
      case 'cat-new': case 'cat-edit': {
        const c = a === 'cat-edit' ? catItem(id) : null;
        openModal({
          title: c ? 'Editar plato' : 'Añadir plato', submit: c ? 'Guardar' : 'Añadir a Platos', demo: false,
          body: catForm(c || { type: state.catKind || 'plato' }),
          onSubmit: (fd) => {
            const f = fd.get('photo');
            const v = { tipo: fd.get('type'), nombre: String(fd.get('name') || '').trim(), descripcion: String(fd.get('desc') || '').trim(), precio: Math.max(0, Math.round((+fd.get('price') || 0) * 100) / 100), etiqueta: fd.get('tag') || '' };
            if (!v.nombre) { toast('Escribe el nombre del plato', 'info'); return; }
            (async () => {
              const cid = c ? c.id : `${slug(v.nombre).split('.').filter(Boolean).join('-').slice(0, 30) || 'plato'}-${Date.now().toString(36).slice(-4)}`;
              if (f && f.size) {
                const ext = (f.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
                const path = `${cid}-${Date.now().toString(36)}.${ext}`;
                must(await SB.storage.from('platos').upload(path, f, { contentType: f.type, upsert: true }));
                v.imagen = SB.storage.from('platos').getPublicUrl(path).data.publicUrl;
              }
              if (c) must(await SB.from('catalogo').update(v).eq('id', c.id)); else must(await SB.from('catalogo').insert({ id: cid, ...v }));
              { const opc = String(fd.get('nota_opc') || '').split(',').map((x) => x.trim().replace(/\s+/g, ' ').slice(0, 30)).filter(Boolean).slice(0, 8);
                const det = v.tipo === 'plato' && (fd.get('nota_caja') || opc.length) ? { caja: !!fd.get('nota_caja'), opciones: [...new Set(opc)] } : null;
                const prev = JSON.stringify((CONFIG.detalle || {})[cid] || null);
                if (JSON.stringify(det) !== prev) { CONFIG.detalle = { ...(CONFIG.detalle || {}) }; if (det) CONFIG.detalle[cid] = det; else delete CONFIG.detalle[cid]; await saveConfig(); } }
              state.catKind = v.tipo; state.catQ = '';
              toast(c ? `${v.nombre} actualizado en todos los menús` : `${v.nombre} añadido a Platos`); await reload();
            })().catch((er) => toast(errMsg(er), 'info'));
          },
        });
        break;
      }
      case 'menu-pick': {
        const day = +el.dataset.i;
        const inDay = new Set(DISHES.filter((d) => d.day === day).map((d) => d.cat));
        openModal({
          title: 'Elegir platos del día', submit: 'Listo', demo: false,
          body: `<div class="pick">${CATALOG.filter((c) => c.type === 'plato' && c.active !== false).map((c) => `<label class="pick__i"><input type="checkbox" name="cat" value="${c.id}"${inDay.has(c.id) ? ' checked' : ''}>${catThumb(c, 44)}<span><b>${esc(c.name)}</b><small>${bs(c.price)}</small></span></label>`).join('')}</div>
            <p class="hint" style="margin-top:10px">¿Falta un plato? Regístralo en Platos con «Añadir plato».</p>`,
          onSubmit: (fd) => {
            const want = new Set(fd.getAll('cat')); const date = WEEK[day].date;
            const out = [...inDay].filter((x) => !want.has(x)), add = [...want].filter((x) => !inDay.has(x));
            (async () => {
              if (out.length) must(await SB.from('menu').delete().eq('fecha', date).in('cat_id', out));
              if (add.length) must(await SB.from('menu').insert(add.map((x, k) => ({ fecha: date, cat_id: x, orden: inDay.size + k }))));
              must(await SB.from('menu_dias').upsert({ fecha: date, publicado: PUBLISHED[day] }, { onConflict: 'fecha' }));
              toast('Menú del día actualizado'); await reload();
            })().catch((er) => toast(errMsg(er), 'info'));
          },
        });
        break;
      }
      case 'menu-rm': {
        const d = dish(id); if (!d) break;
        SB.from('menu').delete().eq('fecha', WEEK[d.day].date).eq('cat_id', d.cat)
          .then(({ error }) => { if (error) throw error; toast(`${d.name} quitado de este día`, 'info'); return reload(); }).catch((er) => toast(errMsg(er), 'info'));
        break;
      }
      case 'pdf-cocina': pdfCocina(); break;
      case 'pdf-entrega': pdfEntrega(); break;
      case 'pdf-pedidos': pdfPedidos(); break;
      case 'preview': state.day = +el.dataset.i; go('menu'); break;
      case 'zoom': {
        const p = item(id); if (!p) break;
        $('#modalRoot').innerHTML = `<div class="modal zoom" data-act="modal-bg" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">
          <div class="zoom__box">
            <button type="button" class="icon-btn zoom__x" data-act="modal-close" aria-label="Cerrar">${ico('x')}</button>
            <img class="zoom__img" src="${esc(p.img)}" alt="${esc(p.name)}">
            <div class="zoom__t">
              <div class="mrow__h"><h2>${esc(p.name)}</h2><span class="mprice">${bs(p.price)}</span></div>
              <p>${esc(p.desc)}</p>
              <button type="button" class="btn btn--block" data-act="zoom-add" data-id="${id}">${ico('plus')} Añadir al pedido</button>
            </div>
          </div></div>`;
        setTimeout(() => $('.zoom__x')?.focus(), 30);
        break;
      }
      case 'zoom-add': closeModal(); if (item(id) && !canAdd(item(id).day)) { toast(canChange(item(id).day) ? `Ese día se abre el ${opensTxt(item(id).day)}` : `Los pedidos de ese día cerraron a las ${CONFIG.deadline}`, 'info'); break; } state.cart[id] = (state.cart[id] || 0) + 1; render(true); break;
      case 'modal-close': closeModal(); break;
      case 'modal-bg': if (e.target === el) closeModal(); break;
      default: break;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.evt && /\.(uni)$/.test(t.dataset.evt)) { render(true); return; }
    if (t.dataset.menuDessert !== undefined) {
      const day = +t.dataset.menuDessert; const date = WEEK[day].date; const old = DESSERTS.filter((x) => x.day === day).map((x) => x.cat);
      const c = catItem(t.value);
      (async () => {
        if (old.length) must(await SB.from('menu').delete().eq('fecha', date).in('cat_id', old));
        if (c) must(await SB.from('menu').insert({ fecha: date, cat_id: c.id, orden: 99 }));
        must(await SB.from('menu_dias').upsert({ fecha: date, publicado: PUBLISHED[day] }, { onConflict: 'fecha' }));
        toast(c ? `Postre del día: ${c.name}` : 'Día sin postre'); await reload();
      })().catch((er) => toast(errMsg(er), 'info'));
    }
    if (t.matches('[data-file="cat-photo"]') && t.files[0]) {
      const lab = t.closest('label'); const url = URL.createObjectURL(t.files[0]);
      lab.querySelector('svg, img')?.replaceWith(Object.assign(document.createElement('img'), { src: url, className: 'cf-prev', alt: '' }));
      lab.querySelector('b').textContent = 'Foto lista';
    }
    if (t.matches('[data-act="publish"]')) {
      const i = +t.dataset.i; const on = t.checked;
      if (on && !DISHES.some((d) => d.day === i)) { t.checked = false; toast('Agrega al menos un plato antes de publicar', 'info'); return; }
      SB.from('menu_dias').upsert({ fecha: WEEK[i].date, publicado: on }, { onConflict: 'fecha' })
        .then(({ error }) => { if (error) throw error; toast(on ? 'Menú publicado: ya lo ven los trabajadores' : 'Menú retirado del portal', on ? 'check' : 'info'); return reload(); })
        .catch((er) => { toast(errMsg(er), 'info'); reload(); });
    }
    if (t.matches('[data-file="receipt"]')) setReceipt(t.files[0]);
    if (t.matches('[data-file="recarga"]')) setRecarga(t.files[0]);
    if (t.dataset.rc === 'monto' && state.rc?.file) setRecarga(state.rc.file);
    if (t.matches('[data-file="claim"]') && t.files[0]) shrinkPhoto(t.files[0]).then((u) => { if (state.rep) { state.rep.photo = u; render(true); } }).catch((er) => toast(er.message, 'info'));
    if (t.matches('[data-file="dessert"]') && t.files[0]) { const p = DESSERTS.find((x) => x.id === t.dataset.id); if (p) { p.img = URL.createObjectURL(t.files[0]); toast('Foto del postre actualizada'); render(true); } }
    if (t.dataset.cfgb) { const path = t.dataset.cfgb.split('.'); let o = CONFIG; while (path.length > 1) o = o[path.shift()]; o[path[0]] = t.checked; state.cfgDirty = true; render(true); }
    if (t.matches('[data-file="qr"]') && t.files[0]) {
      const f = t.files[0]; const ext = (f.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
      const path = `qr-cobro-${Date.now().toString(36)}.${ext}`;
      SB.storage.from('platos').upload(path, f, { contentType: f.type, upsert: true }).then(({ error }) => {
        if (error) throw error;
        CONFIG.qrUrl = SB.storage.from('platos').getPublicUrl(path).data.publicUrl; QR_FILE = CONFIG.qrUrl; qrBlob = f;
        return saveConfig().then(() => toast('Nuevo QR de cobro guardado'));
      }).catch((er) => toast(errMsg(er), 'info'));
    }
    if (t.matches('[data-file="dish"]') && t.files[0]) {
      const d = dish(t.dataset.id); if (d) { d.img = URL.createObjectURL(t.files[0]); toast('Fotografía actualizada en la vista previa'); render(true); }
    }
    if (t.matches('[data-ed="tag"]')) { const d = dish(t.dataset.id); if (d) d.tag = t.value; }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.rc && state.rc) { state.rc[t.dataset.rc] = t.value; const m = +t.value || 0, b = document.querySelector('[data-act="rc-enviar"]'); if (b) b.disabled = !(m >= 10 && m <= 5000 && state.rc.file && state.rc.check && state.rc.check.ok); document.querySelectorAll('[data-act="rc-monto"]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.v === m))); return; }
    if (t.dataset.note) { const k = t.dataset.note; const NO = noteOpts(k); const opts = ((state.notes || {})[k] || '').split(/,\s*/).filter((x) => NO.includes(x)); setNote(k, opts, t.value); return; }
    if (t.dataset.catq !== undefined) {
      state.catQ = t.value; const kind = state.catKind || 'plato'; const q = t.value.toLowerCase();
      const g = document.getElementById('catGrid'); if (g) g.innerHTML = catCards(CATALOG.filter((c) => c.type === kind && (!q || c.name.toLowerCase().includes(q))));
    }
    if (t.dataset.evt) { const ps = t.dataset.evt.split('.'), i = ps.shift(), f = ps[ps.length - 1]; let e = (CONFIG.eventos || [])[+i]; let o = e; ps.slice(0, -1).forEach((k) => { o = o ? o[k] : null; }); if (o) { o[f] = t.value; state.cfgDirty = true; { const sp = document.querySelector(`.evt-res[data-i="${i}"] span`); if (sp) sp.textContent = [e.personas ? `${evtCant(e.personas)} personas` : '', evtResumen(e)].filter(Boolean).join(' · ') || 'Sin detalle todavía'; } if (f === 'fecha') { const sp = t.parentElement.querySelector('.cfg-evt__d'); if (sp) { const d = /^\d{4}-\d\d-\d\d$/.test(t.value) ? evtDays(t.value) : null; sp.textContent = d === null ? '' : d < 0 ? 'Ya pasó' : d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : `Faltan ${d} días`; } } } }
    if (t.dataset.cfg) {
      const path = t.dataset.cfg.split('.'); let o = CONFIG; while (path.length > 1) o = o[path.shift()];
      o[path[0]] = t.type === 'number' ? Math.max(0, Math.min(50, +t.value || 0)) : t.value; state.cfgDirty = true;
      const pv = document.getElementById('cfgPrev');
      if (pv) pv.textContent = `Ejemplo: en un pedido de ${bs(181)} el descuento es ${bs(Math.round(181 * CONFIG.weeklyOff) / 100)} El trabajador solo ve «descuento especial» y el monto, nunca el porcentaje.`;
    }
    if (t.dataset.filter) {
      state.f[t.dataset.filter] = t.value;
      $('#ordBody').innerHTML = orderRows();
      $('#ordCount').textContent = `${filteredOrders().length} de ${ORDERS.length} pedidos`;
    }
    if (t.dataset.rep && state.rep) state.rep[t.dataset.rep] = t.value;
    if (t.id === 'repNote') { const c = $('#repCount'); if (c) c.textContent = t.value.length; }
    if (t.dataset.wfilter) {
      state.w[t.dataset.wfilter] = t.value;
      $('#wBody').innerHTML = workerRows();
      $('#wCount').textContent = `${filteredWorkers().length} trabajadores`;
    }
    if (t.dataset.ded) { const p = DESSERTS.find((x) => x.id === t.dataset.id); if (p) p[t.dataset.ded] = t.dataset.ded === 'price' ? Math.max(0, Math.round(+t.value || 0)) : t.value; }
    if (t.dataset.ed && t.dataset.ed !== 'tag') {
      const d = dish(t.dataset.id); if (!d) return;
      d[t.dataset.ed] = t.dataset.ed === 'price' ? Math.max(0, Math.round(+t.value || 0)) : t.value;
    }
  });

  document.addEventListener('submit', (e) => {
    const f = e.target.dataset.form;
    if (!f) return;
    e.preventDefault();
    const fd = new FormData(e.target);
    const busy = (v) => { state.busy = v; render(true); };
    if (f === 'login' || f === 'kds-login') {
      const email = String(fd.get('email') || '').trim().toLowerCase(), password = String(fd.get('password') || '');
      state.loginMsg = '';
      if (!email || !password) { state.loginErr = 'Escribe tu correo y tu contraseña.'; render(true); return; }
      state.loginErr = ''; busy(true);
      SB.auth.signInWithPassword({ email, password }).then(async ({ data, error }) => {
        if (error) { state.busy = false; state.loginErr = /confirm/i.test(error.message) ? 'Primero confirma tu correo: abre el enlace que te enviamos.' : 'Correo o contraseña incorrectos.'; render(true); return; }
        const want = f === 'kds-login' ? 'cocina' : route() === 'admin' ? 'admin' : 'worker';
        const to = await enter(data.user);
        state.busy = false;
        if (want === 'admin' && state.session !== 'admin') { state.loginErr = 'Esta cuenta no tiene acceso a la administración.'; await logout(true); go('admin'); return; }
        const back = state.session === 'admin' && state.after; state.after = '';
        go(back || (want === 'worker' && ME?.rol === 'admin' ? 'elegir' : to));
      }).catch((e) => { state.busy = false; state.loginErr = errMsg(e); render(true); });
      return;
    }
    if (f === 'reset') {
      const email = String(fd.get('email') || '').trim().toLowerCase();
      if (!email) { state.loginErr = 'Escribe tu correo.'; render(true); return; }
      state.loginErr = ''; busy(true);
      SB.auth.resetPasswordForEmail(email, { redirectTo: location.href.split('#')[0] }).then(({ error }) => {
        state.busy = false;
        if (error) state.loginErr = errMsg(error); else { state.mode = ''; state.loginMsg = 'Si el correo está registrado, te llegará un enlace para crear tu contraseña nueva. Revisa también Spam.'; }
        render(true);
      });
      return;
    }
    if (f === 'clave') {
      const password = String(fd.get('password') || '');
      if (password.length < 8) { state.loginErr = 'La contraseña debe tener al menos 8 caracteres.'; render(true); return; }
      busy(true);
      SB.auth.updateUser({ password }).then(async ({ data, error }) => {
        state.busy = false;
        if (error) { state.loginErr = errMsg(error); render(true); return; }
        state.loginErr = ''; toast('Contraseña actualizada'); go(await enter(data.user));
      });
      return;
    }
    if (f === 'registro') {
      const first = String(fd.get('first') || '').trim(), last = String(fd.get('last') || '').trim(), code = String(fd.get('code') || '').trim().toUpperCase();
      state.loginMsg = '';
      if (!first) { state.loginErr = 'Escribe tu nombre.'; render(true); return; }
      if (state.session === 'pending') { // ya confirmó su correo: solo falta el perfil
        busy(true);
        SB.rpc('completar_registro', { p_nombre: first, p_apellido: last, p_codigo: code }).then(async ({ error }) => {
          state.busy = false;
          if (error) { state.loginErr = errMsg(error); render(true); return; }
          state.loginErr = ''; const { data } = await SB.auth.getUser(); go(await enter(data.user)); toast(`Bienvenido, ${first}`);
        });
        return;
      }
      const email = String(fd.get('email') || '').trim().toLowerCase(), password = String(fd.get('password') || '');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { state.loginErr = 'Revisa tu correo electrónico.'; render(true); return; }
      if (password.length < 8) { state.loginErr = 'La contraseña debe tener al menos 8 caracteres.'; render(true); return; }
      state.loginErr = ''; busy(true);
      SB.auth.signUp({ email, password, options: { data: { first, last, code }, emailRedirectTo: location.href.split('#')[0] } }).then(async ({ data, error }) => {
        state.busy = false;
        if (error) { state.loginErr = /registered|exists/i.test(error.message) ? 'Ese correo ya tiene cuenta. Ingresa con tu contraseña.' : errMsg(error); render(true); return; }
        if (!data.session) { state.loginMsg = `Te enviamos un correo a ${email}. Ábrelo y toca el enlace para activar tu cuenta; después ingresa aquí.`; go('acceso'); return; }
        const to = await enter(data.user);
        if (state.session !== 'worker' && state.session !== 'admin') { render(true); return; }
        toast(`Bienvenido, ${first}`); go(to);
      }).catch((e) => { state.busy = false; state.loginErr = errMsg(e); render(true); });
      return;
    }
    if (f === 'modal' && modalSubmit) { if (modalSubmit(fd) !== false) { closeModal(); render(true); } }
  });

  // Arrastrar y soltar comprobante
  document.addEventListener('dragover', (e) => { const d = e.target.closest?.('[data-drop]'); if (d) { e.preventDefault(); d.classList.add('is-over'); } });
  document.addEventListener('dragleave', (e) => { e.target.closest?.('[data-drop]')?.classList.remove('is-over'); });
  document.addEventListener('drop', (e) => { const d = e.target.closest?.('[data-drop]'); if (d) { e.preventDefault(); setReceipt(e.dataTransfer.files[0]); } });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#modalRoot').innerHTML) closeModal();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[role="button"][data-act]')) { e.preventDefault(); e.target.click(); }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.classList?.contains('day')) {
      state.day = Math.min(4, Math.max(0, state.day + (e.key === 'ArrowRight' ? 1 : -1))); render(true); $('.day[aria-selected="true"]')?.focus();
    }
  });

  /* ---------- Sesión ----------
     Al entrar se busca el perfil; si la cuenta es nueva se completa con los datos del registro.
     Cada perfil abre su interfaz: trabajador (portal), administración (panel) o cocina (pantalla de cocina). */
  const firstOpenDay = () => { const d = weekDays().find((i) => canAdd(i)) ?? weekDays().find((i) => canChange(i)); return d === undefined ? Math.max(0, Math.min(4, TODAY)) : d; };
  async function enter(user) {
    let prof = must(await SB.from('perfiles').select('*').eq('id', user.id).maybeSingle());
    if (!prof) {
      const md = user.user_metadata || {};
      if (md.code || md.first) { const r = await SB.rpc('completar_registro', { p_nombre: md.first || '', p_apellido: md.last || '', p_codigo: md.code || '' }); if (r.error) state.loginErr = errMsg(r.error); else prof = r.data; }
    }
    if (!prof) { ME = null; state.session = 'pending'; return 'registro'; }
    if (prof.estado !== 'Activo') { await logout(true); state.loginErr = 'Tu cuenta está desactivada. Habla con Gurú.'; return 'acceso'; }
    ME = prof; state.loginErr = ''; state.loginMsg = '';
    state.worker = { first: prof.nombre, last: prof.apellido, email: prof.email, cid: prof.empresa_id, code: '' };
    state.session = prof.rol === 'trabajador' ? 'worker' : prof.rol === 'admin' || prof.rol === 'finanzas' ? 'admin' : 'cocina';
    await DB.all(); listen();
    state.day = firstOpenDay(); state.meDay = 0;
    return state.session === 'worker' ? 'menu' : prof.rol === 'finanzas' ? 'admin-finanzas' : state.session === 'admin' ? 'admin-dashboard' : 'cocina';
  }
  async function setMode(m) {
    if (state.session === m) return;
    state.session = m; state.cart = {}; state.history = [];
    await DB.all(); state.day = firstOpenDay(); state.meDay = 0;
  }
  async function logout(silent) {
    try { await SB?.auth.signOut(); } catch { /* sin conexión */ }
    if (rtChannel) { try { SB.removeChannel(rtChannel); } catch { /* */ } rtChannel = null; }
    ME = null; state.session = null; state.cart = {}; state.history = []; ORDERS = []; LIVE.claims = []; LIVE.pays = []; LIVE.wallet = {};
    if (!silent) state.loginErr = '';
  }
  const booted = (async () => {
    if (!SB) { state.loginErr = 'No se pudo cargar la conexión con la base de datos. Revisa tu internet y recarga la página.'; bootDone = true; render(); return; }
    SB.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') { state.session = 'recovery'; setTimeout(() => go('clave'), 0); } });
    try {
      const { data } = await SB.auth.getSession();
      if (data.session && route() !== 'clave') {
        const to = await enter(data.session.user);
        const r = route();
        const fits = (state.session === 'worker' && WORKER_ROUTES.includes(r)) || (state.session === 'admin' && (r.startsWith('admin-') || r === 'cocina')) || (state.session === 'cocina' && r === 'cocina');
        if (!fits) location.replace(ME?.rol === 'admin' && (WORKER_ROUTES.includes(r) || r === 'acceso' || r === 'registro' || r === 'elegir') ? '#elegir' : `#${to}`);
      }
    } catch (e) { state.loginErr = errMsg(e); }
    bootDone = true; render();
    // Fotos de toda la semana en segundo plano: al cambiar de día ya están listas
    const pics = [...new Set(CATALOG.map((c) => c.img).filter(Boolean))]; let pi = 0;
    const nextPic = () => { if (pi >= pics.length) return; const im = new Image(); im.decoding = 'async'; im.onload = im.onerror = nextPic; im.src = pics[pi++]; };
    (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(() => { nextPic(); nextPic(); }, { timeout: 3000 });
  })();
  // Al volver a la pestaña (por ejemplo, después de la hora límite) se actualizan semana y pedidos
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ME) reload(); });
  // Si la persona está desplazándose, el refresco de cada minuto espera (re-armar la pantalla en medio del gesto se siente como un tirón)
  let lastScrollAt = 0; document.addEventListener('scroll', () => { lastScrollAt = Date.now(); }, { capture: true, passive: true });
  setInterval(() => { if (ME && !document.hidden) { const was = TODAY; buildWeek(CONFIG.deadline); if (was !== TODAY) reload(); else if (route() !== 'cocina' && Date.now() - lastScrollAt > 4000 && !$('#modalRoot').innerHTML && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) render(true); } }, 60000);

  // Sin zoom: bloquea el gesto de pellizcar en iOS (el doble toque lo evita touch-action en CSS)
  /* Pantalla de carga: el logo se escribe (imagen animada que el teléfono reproduce aparte) y después sube a su lugar */
  {
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Diagnóstico: abrir el portal con ?diag muestra qué hizo la pantalla de carga (para revisar en un teléfono real)
    const D = { t0: Math.round(performance.now()), rm: RM, ua: navigator.userAgent.replace(/^.*?\) /, '').slice(0, 80) }; const T = () => Math.round(performance.now());
    const APP = navigator.standalone || matchMedia('(display-mode: standalone)').matches; D.app = APP; D.vis0 = document.visibilityState; D.v = (document.querySelector('script[src*="script.js"]')?.src.match(/v=(\d+)/) || [])[1];
    const showDiag = () => { try { localStorage.setItem('guru-diag', JSON.stringify(D)); } catch {} if (!/[?&]diag\b/.test(location.search)) return; const b = document.createElement('pre'); b.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#18392F;color:#fff;font:11px/1.4 monospace;padding:10px;border-radius:12px;white-space:pre-wrap;max-height:45vh;overflow:auto'; b.textContent = JSON.stringify(D, null, 1); b.onclick = () => b.remove(); document.body.appendChild(b); };
    // Al quitar la carga, la pantalla ya está quieta en su lugar: no debe hacer su animación de entrada (se vería un pestañeo).
    // Se apagan solo las animaciones de entrada; las que se repiten (como la llamita) siguen.
    const removeLoader = (l) => {
      l.remove();
      document.querySelectorAll('.view, .view *').forEach((v) => { const c = getComputedStyle(v); if (c.animationName !== 'none' && !c.animationIterationCount.includes('infinite')) v.style.animation = 'none'; });
    };
    const ANIM = 'assets/logo-anim.webp?v=202701021257', STILL = 'assets/logo-final.png?v=202701021257', ANIM_MS = 3770;
    // En la app instalada la ventana tarda en mostrarse: se espera a que se vea de verdad
    const whenVisible = () => new Promise((r) => {
      const done = () => setTimeout(r, 120);
      if (document.visibilityState === 'visible') return done();
      const on = () => { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', on); removeEventListener('pageshow', on); done(); } };
      document.addEventListener('visibilitychange', on); addEventListener('pageshow', on);
      setTimeout(() => { D.visTimeout = true; done(); }, 1500); // si el sistema no avisa, se sigue igual
    });
    const domReady = new Promise((r) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', r, { once: true }) : r()));
    const decoded = (src, ms) => { const i = new Image(); i.src = src; return Promise.race([i.decode().then(() => true, () => false), new Promise((r) => setTimeout(() => r(false), ms))]); };
    // Arranca cuando el código ya se leyó, la ventana se ve y la animación está descargada (así nada la interrumpe)
    const started = (async () => {
      await domReady; await whenVisible();
      const l = $('#loader'), img = l && l.querySelector('.ld-img');
      if (!img) return 0;
      D.visible = T(); const anim = !RM && await decoded(ANIM, 3500); D.anim = anim; D.decoded = T();
      await new Promise((r) => requestAnimationFrame(r));
      if (anim) { img.src = ANIM; img.classList.add('on'); return ANIM_MS; }
      // Sin animación (conexión muy lenta o movimiento reducido): el logo aparece suave
      img.src = STILL; await decoded(STILL, 1500); img.classList.add('fade'); requestAnimationFrame(() => img.classList.add('on')); return 900;
    })();
    const minShow = started.then((ms) => new Promise((ok) => setTimeout(ok, ms + 80)));
    // Las fuentes se piden ya (aunque todavía no haya texto en pantalla): así las letras no cambian de tamaño al aparecer
    const fonts = document.fonts ? Promise.all(['400 16px "Plus Jakarta Sans"', '600 16px "Plus Jakarta Sans"', '400 20px "Cormorant Garamond"', '500 20px "Cormorant Garamond"'].map((f) => document.fonts.load(f, 'Áá¿?ñ').catch(() => {}))) : null;
    const ready = Promise.all([fonts, minShow, booted.catch(() => {})]);
    const limit = started.then((ms) => new Promise((ok) => setTimeout(ok, ms + 1800)));
    Promise.race([ready, limit]).then(() => {
      // Recién ahora se arma la pantalla de destino, con el logo ya quieto
      D.ready = T(); holdRender = false; if (pendingRender) { pendingRender = false; render(); } D.rendered = T(); D.route = route();
      const l = $('#loader');
      if (!l) { D.end = 'sin carga'; showDiag(); return; }
      fit();
      const finish = (why) => { D.end = 'sin vuelo: ' + (why || ''); l.classList.add('out'); setTimeout(() => { removeLoader(l); showDiag(); }, 500); };
      const ld = l.querySelector('.ld');
      // Destino: el logo de acceso (idéntico) o, con la sesión abierta, el logo de la cabecera que esté a la vista
      let same = $('.login__logo');
      const inView = (x) => { const box = x.closest('.a-mbar, .w-head, .a-side, .kds__brand') || x; const r = box.getBoundingClientRect(); return r.width > 0 && r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && getComputedStyle(x).visibility !== 'hidden'; };
      const findTarget = () => { same = $('.login__logo'); return same || [...document.querySelectorAll('.w-head .logo-mark img, .a-mbar .logo-mark img, .a-side .logo-mark img, .kds__logo')].find(inView); };
      let target = findTarget();
      D.target = target ? (target.className.baseVal ?? target.className) + ' ' + target.tagName : null;
      if (!ld || !target || RM) { finish(!target ? 'no hay destino' : RM ? 'movimiento reducido' : 'sin logo'); return; }
      const fly = () => {
        const a = ld.getBoundingClientRect(), b = target.getBoundingClientRect(); D.fly = T(); D.from = [a.left, a.top, a.width].map(Math.round); D.to = [b.left, b.top, b.width].map(Math.round);
        // Sin el mismo logo, se lleva la palabra «gurú» (centro y ancho) hasta el logo de la cabecera
        const s = same ? b.width / a.width : b.width / (a.width * 2231 / 2576);
        const ox = same ? .5 : 1341.5 / 2576, oy = same ? .5 : 892.5 / 1921;
        const dx = b.left + b.width / 2 - (a.left + a.width * ox), dy = b.top + b.height / 2 - (a.top + a.height * oy);
        ld.style.transformOrigin = `${ox * 100}% ${oy * 100}%`;
        target.style.opacity = '0';
        // Mientras viaja no se vuelve a armar la pantalla (cambiaría el destino a mitad del vuelo)
        holdRender = true;
        ld.style.transition = 'transform .85s cubic-bezier(.65, 0, .25, 1)';
        // Al llegar (cuando termina de verdad el movimiento): el logo que viajó tapa justo al de la pantalla; se desvanece solo el fondo
        let landed = false;
        const land = () => {
          if (landed) return; landed = true; D.landed = T();
          // Si algo pidió rearmar la pantalla durante el vuelo, se rearma ahora, todavía tapada por el fondo de la carga
          holdRender = false;
          if (pendingRender) { pendingRender = false; document.body.classList.add('calm'); render(true); document.body.classList.remove('calm'); }
          target.style.opacity = ''; l.classList.add('reveal');
          setTimeout(() => { removeLoader(l); D.end = 'vuelo ok'; showDiag(); if ((state.session === 'admin' || ME?.rol === 'finanzas') && !window.GeradFin) loadAdminMods(); }, 500);
        };
        ld.addEventListener('transitionend', (e) => { if (e.propertyName === 'transform') { D.by = 'transitionend'; land(); } });
        requestAnimationFrame(() => requestAnimationFrame(() => {
          l.classList.add('fly'); if (!same) ld.classList.add('ld--solo'); ld.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${s})`;
          setTimeout(() => { if (!landed) D.by = 'respaldo'; land(); }, 1300); // respaldo por si el navegador no avisa el final
        }));
      };
      // La pantalla se acaba de armar: se espera a que el logo de destino tenga su tamaño real antes de medir
      const imgReady = target.tagName === 'IMG' && !(target.complete && target.naturalWidth)
        ? Promise.race([new Promise((ok) => { target.addEventListener('load', ok, { once: true }); target.addEventListener('error', ok, { once: true }); }), new Promise((ok) => setTimeout(ok, 600))])
        : Promise.resolve();
      // Justo antes de volar se vuelve a buscar el destino: la pantalla pudo rearmarse (por ejemplo, al pasar a «¿Cómo quieres entrar?»)
      let tries = 0;
      const tryFly = () => {
        if (!target || !target.isConnected || !target.getBoundingClientRect().width) { const t2 = findTarget(); if (t2) target = t2; D.retarget = (D.retarget || 0) + 1; }
        if (target && target.getBoundingClientRect().width > 0 && (same || inView(target))) return fly();
        if (++tries < 12) return setTimeout(() => requestAnimationFrame(tryFly), 40); // hasta ~0,5 s esperando que la pantalla se acomode
        finish('destino fuera de la vista ' + JSON.stringify(target && target.getBoundingClientRect()));
      };
      imgReady.then(() => requestAnimationFrame(tryFly));
    });
  }
  ['gesturestart', 'gesturechange'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));
  // Herramientas compartidas con el módulo de inventario (inventario.js)
  window.addEventListener('hashchange', () => document.body.classList.remove('a-menu-open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('a-menu-open')) { document.body.classList.remove('a-menu-open'); $('.a-burger')?.focus(); } });
  setInterval(() => { if (ME && signedAt && Date.now() - signedAt > 8 * 60000 && ((LIVE.claims || []).length || (LIVE.pays || []).length)) resignPrivate(); }, 60000);
  document.addEventListener('error', (e) => { const t = e.target; if (t && t.tagName === 'IMG' && /\/storage\/v1\/object\/sign\//.test(t.currentSrc || t.src || '') && Date.now() - signedAt > 30000) resignPrivate(); }, true);
  window.__gerad = { busy: () => cartCount() > 0 || !!($('#modalRoot') && $('#modalRoot').innerHTML), openModal, closeModal, rerender: () => render(true), toast, ico, esc, aTop, chip, miles, initials, saveFile, libsPDF, loadScript, live: () => LIVE, liveSave: () => { liveSave(); if (ME?.rol === 'admin') DB.saveDoc('conciliacion', LIVE.recon).catch((e) => toast(errMsg(e), 'info')); }, pays: allPays, db: DB, sb: SB, me: () => ME, signed: (b, p) => DB.signed(b, p) };
  render();
}
