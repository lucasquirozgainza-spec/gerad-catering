/* ==========================================================================
   GERAD · Inventario (SIC) dentro del panel de administración
   Reglas que se cumplen aquí:
   - El stock solo cambia al APROBAR un movimiento (todo o nada).
   - No se permite stock negativo.
   - Lo aprobado no se edita ni se borra: se corrige con un movimiento compensatorio (una sola vez).
   - Unidades: solo se convierte dentro de la misma magnitud; la unidad de compra usa el factor del producto.
   - Un formulario en papel (código QR) solo se registra una vez; la misma foto no se carga dos veces.
   - La foto nunca cambia el inventario por sí sola: alguien revisa y aprueba.
   Los datos se guardan en la base de datos (Supabase), en el documento «inventario». La lectura automática de la letra (OCR)
   necesita un servidor con clave de IA y NO está incluida: el QR sí se lee aquí y las filas se transcriben.
   ========================================================================== */
(() => {
  'use strict';
  const G = () => window.__gerad;
  const KEY = 'gerad-inventario-v1';
  const today = () => new Date().toLocaleDateString('en-CA');
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
  const daysTo = (iso) => Math.round((new Date(iso + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5);
  const fmtD = (iso) => { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
  const fmtDT = (ts) => new Date(ts).toLocaleString('es-BO', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const qf = (n) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : String(r3(n)).replace('.', ',')).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const money = (n) => `Bs ${(Math.round(n * 100) / 100).toLocaleString('es-BO', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const e = (s) => G().esc(s);

  /* ---------- Catálogos fijos ---------- */
  const UNITS = { g: { k: 'masa', b: 1, n: 'gramos' }, kg: { k: 'masa', b: 1000, n: 'kilos' }, lb: { k: 'masa', b: 453.592, n: 'libras' },
    ml: { k: 'vol', b: 1, n: 'mililitros' }, l: { k: 'vol', b: 1000, n: 'litros' }, u: { k: 'uni', b: 1, n: 'unidades' }, docena: { k: 'uni', b: 12, n: 'docenas' } };
  const TYPES = {
    entrada_compra: { t: 'Entrada por compra', dir: 'in' }, devolucion: { t: 'Devolución al almacén', dir: 'in' },
    salida_consumo: { t: 'Salida por consumo', dir: 'out' }, transferencia: { t: 'Transferencia', dir: 'move' },
    merma: { t: 'Merma', dir: 'out', waste: 1 }, desperdicio: { t: 'Desperdicio', dir: 'out', waste: 1 },
    vencido: { t: 'Producto vencido', dir: 'out', waste: 1 }, danado: { t: 'Producto dañado', dir: 'out', waste: 1 },
    ajuste_entrada: { t: 'Ajuste de conteo (+)', dir: 'in' }, ajuste_salida: { t: 'Ajuste de conteo (−)', dir: 'out' },
    reverso: { t: 'Movimiento compensatorio', dir: null },
  };
  const ST = { pendiente: ['Por aprobar', 'warn'], aprobado: ['Aprobado', 'ok'], rechazado: ['Rechazado', 'bad'] };
  const TPL = {
    SAL: { t: 'Salidas y consumo', type: 'salida_consumo', cols: [['N.º', 10], ['PRODUCTO', 70], ['CANTIDAD', 26], ['UNIDAD', 22], ['OBSERVACIONES', 0]], help: 'Anote cada producto que sale del almacén o se consume. Un producto por fila, con letra de imprenta.' },
    ENT: { t: 'Entradas de productos', type: 'entrada_compra', cols: [['N.º', 10], ['PRODUCTO', 60], ['CANTIDAD', 22], ['UNIDAD', 20], ['COSTO TOTAL Bs', 28], ['VENCE', 0]], help: 'Anote cada producto que entra al almacén, con el costo total de la factura y la fecha de vencimiento si tiene.' },
    MER: { t: 'Mermas y desperdicios', type: 'merma', cols: [['N.º', 10], ['PRODUCTO', 62], ['CANTIDAD', 22], ['UNIDAD', 20], ['MOTIVO', 20], ['OBSERVACIONES', 0]], help: 'Motivo: M merma · D desperdicio · V vencido · X dañado. Un producto por fila.' },
    INV: { t: 'Conteo físico', type: 'conteo', cols: [['N.º', 10], ['PRODUCTO', 78], ['UNIDAD', 22], ['CANTIDAD CONTADA', 34], ['OBSERVACIONES', 0]], help: 'Cuente lo que hay físicamente y anote la cantidad. No copie cantidades del sistema.' },
  };
  const WASTE_OPTS = [['merma', 'Merma'], ['desperdicio', 'Desperdicio'], ['vencido', 'Vencido'], ['danado', 'Dañado']];

  /* ---------- Datos de demostración ---------- */
  const demo = () => {
    const W = [['SECO', 'Almacén seco'], ['REF', 'Refrigerador'], ['CONG', 'Congelador'], ['DESP', 'Despensa'], ['COC', 'Cocina']].map(([code, name], i) => ({ id: i + 1, code, name }));
    const P = [
      ['Arroz', 'Cereales y granos', 'kg', 'saco', 50, 40, 7.5, 0, ['arroz blanco']], ['Fideo spaghetti', 'Cereales y granos', 'kg', 'paquete', 5, 20, 11, 0, ['tallarín', 'spaghetti']],
      ['Harina', 'Cereales y granos', 'kg', 'saco', 50, 25, 6.8, 0, []], ['Azúcar', 'Cereales y granos', 'kg', 'bolsa', 5, 15, 6.5, 0, []],
      ['Aceite vegetal', 'Abarrotes', 'l', 'bidón', 5, 20, 14, 0, ['aceite']], ['Sal', 'Condimentos', 'kg', '', 0, 5, 3, 0, []],
      ['Comino molido', 'Condimentos', 'g', '', 0, 500, 0.12, 0, ['comino']], ['Maní', 'Abarrotes', 'kg', '', 0, 5, 26, 0, ['mani']],
      ['Papa', 'Verduras', 'kg', 'arroba', 11.5, 60, 5, 1, ['papas']], ['Cebolla', 'Verduras', 'kg', 'arroba', 11.5, 20, 5, 1, []],
      ['Tomate', 'Verduras', 'kg', 'caja', 20, 15, 7, 1, []], ['Lechuga', 'Verduras', 'u', '', 0, 20, 4, 1, []],
      ['Pollo entero', 'Aves', 'kg', '', 0, 30, 22, 1, ['pollo']], ['Carne de res (lomo)', 'Carnes', 'kg', '', 0, 15, 70, 1, ['lomo']],
      ['Carne molida', 'Carnes', 'kg', '', 0, 10, 48, 1, []], ['Leche', 'Lácteos', 'l', 'caja', 12, 20, 7, 1, []],
      ['Huevos', 'Lácteos', 'u', 'maple', 30, 90, 1, 1, ['huevo']], ['Bandeja descartable', 'Descartables', 'u', 'paquete', 100, 300, 0.8, 0, ['bandeja']],
    ].map(([name, cat, unit, buyL, buyF, min, avg, per, syn], i) => ({ id: i + 1, code: `DEMO-${String(i + 1).padStart(3, '0')}`, name, cat, unit, buyL, buyF, min, avg, per: !!per, syn, active: true }));
    const s = { v: 1, seq: 0, W, P, bal: {}, lots: [], M: [], forms: [], subs: [], counts: [], audit: [] };
    const stock = [[1, 'SECO', 180, 0], [2, 'SECO', 14, 0], [3, 'SECO', 75, 0], [4, 'SECO', 46, 0], [5, 'SECO', 39, 0], [6, 'SECO', 22, 0], [7, 'SECO', 1500, 0], [8, 'SECO', 0, 0],
      [9, 'DESP', 115, 20], [10, 'DESP', 23, 10], [11, 'DESP', 18, 4], [12, 'REF', 12, 2], [13, 'CONG', 65, 40], [14, 'CONG', 12, 25], [15, 'REF', 8, 3], [16, 'REF', 36, 0],
      [17, 'REF', 180, 15], [18, 'SECO', 900, 0], [1, 'COC', 12, 0]];
    stock.filter((x) => x[2] > 0).forEach(([pid, wc, q, exp]) => {
      const p = s.P.find((x) => x.id === pid), w = W.find((x) => x.code === wc);
      const m = { id: uid(), n: ++s.seq, type: 'entrada_compra', dir: 'in', status: 'aprobado', origin: null, dest: w.id, items: [{ pid, qty: q, unit: p.unit, qb: q, cost: p.avg, exp: p.per ? addDays(exp) : null }],
        who: 'Saldo inicial de demostración', note: 'Datos de demostración', source: 'sistema', at: Date.now() - 864e5 * 10, by: 'Sistema', apAt: Date.now() - 864e5 * 10 };
      s.M.push(m); applyRaw(s, m);
    });
    // un lote ya vencido para mostrar la alerta
    s.lots.push({ pid: 16, wid: 2, code: 'L-DEMO-V', exp: addDays(-1), qty: 0 });
    s.lots.find((l) => l.pid === 16).exp = today();
    s.audit.push({ at: Date.now(), who: 'Sistema', a: 'Datos de demostración cargados' });
    return s;
  };

  /* ---------- Estado y guardado ---------- */
  let S;
  // Inventario inicial real: almacenes y catálogo de insumos, sin existencias (se cargan con entradas)
  const blank = () => {
    const s = demo();
    s.P.forEach((p) => { p.code = p.code.replace('DEMO-', 'P-'); });
    Object.assign(s, { seq: 0, bal: {}, lots: [], M: [], forms: [], subs: [], counts: [], audit: [{ at: Date.now(), who: 'Sistema', a: 'Inventario creado: almacenes e insumos base, sin existencias' }] });
    return s;
  };
  // Se guarda en la base de datos (documento «inventario»), compartido entre los equipos de administración
  const load = () => {
    const doc = window.__geradInvDoc;
    if (doc && doc.v === 1) { S = doc; return; }
    S = blank(); save();
  };
  let saveT = 0, saving = Promise.resolve();
  const save = () => {
    S.subs.forEach((x) => { if (x.status !== 'revision') x.img = null; }); // las fotos de cargas cerradas no se guardan
    window.__geradInvDoc = S;
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      saveT = 0; const db = G()?.db; if (!db) return;
      saving = saving.then(() => db.saveDoc('inventario', S)).catch((e) => G().toast(`No se pudo guardar el inventario: ${e.message || e}`, 'info'));
    }, 600);
    return true;
  };
  const audit = (a, who = 'Administración') => S.audit.push({ at: Date.now(), who, a });

  /* ---------- Núcleo de inventario ---------- */
  const P = (id) => S.P.find((p) => p.id === +id);
  const W = (id) => S.W.find((w) => w.id === +id);
  const bk = (pid, wid) => `${pid}|${wid}`;
  const bal = (s, pid, wid) => s.bal[bk(pid, wid)] || 0;
  const total = (pid) => S.W.reduce((a, w) => a + bal(S, pid, w.id), 0);
  const unitsFor = (p) => [...Object.keys(UNITS).filter((u) => UNITS[u].k === UNITS[p.unit].k).map((u) => [u, u]), ...(p.buyL && p.buyF ? [['compra', `${p.buyL} (${qf(p.buyF)} ${p.unit})`]] : [])];
  const conv = (qty, unit, p) => {
    if (!(qty > 0)) throw new Error(`${p.name}: la cantidad debe ser mayor a cero.`);
    if (!unit) throw new Error(`${p.name}: indica la unidad. El sistema no la asume.`);
    if (unit === 'compra') { if (!p.buyF) throw new Error(`${p.name} no tiene unidad de compra.`); return r3(qty * p.buyF); }
    const a = UNITS[unit], b = UNITS[p.unit];
    if (!a) throw new Error(`Unidad desconocida: ${unit}`);
    if (a.k !== b.k) throw new Error(`${p.name} se guarda en ${b.n}: no se puede registrar en ${a.n}.`);
    return r3((qty * a.b) / b.b);
  };
  const clone = (x) => JSON.parse(JSON.stringify(x));

  // Aplica los efectos de un movimiento sobre un estado (sin validar permisos). Lanza error si deja stock negativo.
  function applyRaw(s, m) {
    const out = (it, wid) => {
      const p = s.P.find((x) => x.id === it.pid);
      const have = bal(s, it.pid, wid);
      if (have + 1e-9 < it.qb) throw new Error(`Stock insuficiente de ${p.name} en ${s.W.find((w) => w.id === wid).name}: hay ${qf(have)} ${p.unit} y se quieren sacar ${qf(it.qb)}.`);
      s.bal[bk(it.pid, wid)] = r3(have - it.qb);
      if (it.cost == null) it.cost = p.avg;
      if (p.per) { // FEFO: primero el lote que vence antes
        let left = it.qb;
        s.lots.filter((l) => l.pid === it.pid && l.wid === wid && l.qty > 0).sort((a, b) => (a.exp || '9') < (b.exp || '9') ? -1 : 1)
          .forEach((l) => { const t = Math.min(l.qty, left); l.qty = r3(l.qty - t); left = r3(left - t); });
      }
    };
    const inn = (it, wid, lotsFrom) => {
      const p = s.P.find((x) => x.id === it.pid);
      const tot = s.W.reduce((a, w) => a + Math.max(0, bal(s, it.pid, w.id)), 0);
      if (it.cost != null && (m.dir === 'in' || m.type === 'reverso')) p.avg = Math.round(((tot * p.avg + it.qb * it.cost) / (tot + it.qb || 1)) * 10000) / 10000;
      s.bal[bk(it.pid, wid)] = r3(bal(s, it.pid, wid) + it.qb);
      if (p.per && !lotsFrom) s.lots.push({ pid: it.pid, wid, code: `L-${m.n}`, exp: it.exp || null, qty: it.qb });
    };
    m.items.forEach((it) => {
      if (m.dir === 'in') inn(it, m.dest);
      else if (m.dir === 'out') out(it, m.origin);
      else if (m.dir === 'move') {
        const p = s.P.find((x) => x.id === it.pid);
        // mueve también los lotes (FEFO) para conservar los vencimientos
        const moved = [];
        if (p.per) { let left = it.qb; s.lots.filter((l) => l.pid === it.pid && l.wid === m.origin && l.qty > 0).sort((a, b) => (a.exp || '9') < (b.exp || '9') ? -1 : 1).forEach((l) => { const t = Math.min(l.qty, left); if (t > 0) moved.push({ exp: l.exp, code: l.code, t }); left = r3(left - t); }); }
        it.cost = p.avg;
        out(it, m.origin);
        s.bal[bk(it.pid, m.dest)] = r3(bal(s, it.pid, m.dest) + it.qb);
        moved.forEach((x) => s.lots.push({ pid: it.pid, wid: m.dest, code: x.code, exp: x.exp, qty: x.t }));
      }
    });
  }

  const createMovement = ({ type, origin, dest, items, who, note, source = 'panel', key, formCode }) => {
    const T = TYPES[type];
    if (!T || type === 'reverso') throw new Error('Elige el tipo de movimiento.');
    if (key && S.M.some((m) => m.key === key)) return S.M.find((m) => m.key === key); // mismo envío: no se duplica
    origin = origin ? +origin : null; dest = dest ? +dest : null;
    if ((T.dir === 'out' || T.dir === 'move') && !origin) throw new Error('Indica de qué almacén sale.');
    if ((T.dir === 'in' || T.dir === 'move') && !dest) throw new Error('Indica a qué almacén entra.');
    if (T.dir === 'move' && origin === dest) throw new Error('El almacén de origen y el de destino deben ser distintos.');
    const its = items.filter((i) => i.pid).map((i) => {
      const p = P(i.pid); const qty = Number(String(i.qty).replace(',', '.'));
      const qb = conv(qty, i.unit, p);
      let cost = null;
      if (type === 'entrada_compra') {
        const c = Number(String(i.cost ?? '').replace(',', '.'));
        if (!(c >= 0) || i.cost === '' || i.cost == null) throw new Error(`${p.name}: indica el costo total de la compra.`);
        cost = Math.round((c / qb) * 10000) / 10000; // por unidad de almacenamiento
      }
      if (type === 'entrada_compra' && p.per && !i.exp) throw new Error(`${p.name} es perecedero: indica la fecha de vencimiento.`);
      return { pid: p.id, qty, unit: i.unit, qb, cost, exp: i.exp || null };
    });
    if (!its.length) throw new Error('Agrega al menos un producto.');
    const m = { id: uid(), n: ++S.seq, type, dir: T.dir, status: 'pendiente', origin, dest, items: its, who: who || 'Administración', note: note || '', source, at: Date.now(), key: key || null, formCode: formCode || null };
    S.M.push(m);
    audit(`Registró el movimiento N.º ${m.n} (${T.t})`, m.who);
    return m;
  };
  const approve = (id, by = 'Administración') => {
    const m = S.M.find((x) => x.id === id);
    if (!m || m.status !== 'pendiente') throw new Error('Este movimiento ya no está pendiente.');
    const s = clone(S); const mm = s.M.find((x) => x.id === id);
    applyRaw(s, mm); // si falla, no se toca nada
    mm.status = 'aprobado'; mm.by = by; mm.apAt = Date.now();
    S = s; audit(`Aprobó el movimiento N.º ${m.n}`, by);
    return mm;
  };
  const reject = (id, note, by = 'Administración') => {
    const m = S.M.find((x) => x.id === id);
    if (!m || m.status !== 'pendiente') throw new Error('Este movimiento ya no está pendiente.');
    m.status = 'rechazado'; m.by = by; m.apAt = Date.now(); m.rejNote = note || '';
    audit(`Rechazó el movimiento N.º ${m.n}${note ? ': ' + note : ''}`, by);
  };
  const reverse = (id, note, by = 'Administración') => {
    const m = S.M.find((x) => x.id === id);
    if (!m || m.status !== 'aprobado') throw new Error('Solo se compensan movimientos aprobados.');
    if (m.type === 'reverso') throw new Error('Un movimiento compensatorio no se compensa.');
    if (m.revBy) throw new Error('Este movimiento ya fue compensado.');
    const dir = m.dir === 'in' ? 'out' : m.dir === 'out' ? 'in' : 'move';
    const r = { id: uid(), n: S.seq + 1, type: 'reverso', dir, status: 'aprobado', origin: m.dir === 'move' ? m.dest : m.dir === 'in' ? m.dest : null, dest: m.dir === 'move' ? m.origin : m.dir === 'out' ? m.origin : null,
      items: m.items.map((i) => ({ ...i, cost: i.cost })), who: by, note: note || '', source: 'panel', at: Date.now(), by, apAt: Date.now(), rev: m.id };
    const s = clone(S); s.seq++; s.M.push(r); applyRaw(s, clone(r));
    s.M.find((x) => x.id === m.id).revBy = r.id;
    S = s; audit(`Compensó el movimiento N.º ${m.n} con el N.º ${r.n}${note ? ': ' + note : ''}`, by);
  };

  /* ---------- Indicadores ---------- */
  const value = () => S.P.reduce((a, p) => a + Math.max(0, total(p.id)) * p.avg, 0);
  const low = () => S.P.filter((p) => p.active && total(p.id) <= p.min).sort((a, b) => total(a.id) / (a.min || 1) - total(b.id) / (b.min || 1));
  const expiring = () => S.lots.filter((l) => l.qty > 0 && l.exp && daysTo(l.exp) <= 5).sort((a, b) => (a.exp < b.exp ? -1 : 1));
  const pending = () => S.M.filter((m) => m.status === 'pendiente');
  const subsOpen = () => S.subs.filter((x) => x.status === 'revision');
  const since = (d) => Date.now() - d * 864e5;
  const valued = (types) => S.M.filter((m) => m.status === 'aprobado' && types.includes(m.type) && m.apAt > since(30)).reduce((a, m) => a + m.items.reduce((b, i) => b + i.qb * (i.cost || 0), 0), 0);

  /* ---------- Estado de la interfaz ---------- */
  const ui = { tab: 'resumen', reg: null, mf: { st: '', type: '', q: '' }, sub: null, count: null, zoom: 100, err: '' };
  const newReg = (type = 'salida_consumo') => ({ type, origin: '', dest: '', items: [{ pid: '', qty: '', unit: '', cost: '', exp: '' }], who: 'Administración', note: '', now: false, key: uid() });

  /* ---------- Vistas ---------- */
  const tabs = [['resumen', 'Resumen', 'chart'], ['movimientos', 'Movimientos', 'history'], ['formularios', 'Formularios', 'qr'], ['conteo', 'Conteo físico', 'check'], ['productos', 'Productos', 'box']];
  const TITLES = { resumen: null, registrar: 'Registrar movimiento', movimientos: 'Movimientos', formularios: 'Formularios en papel', conteo: 'Conteo físico', productos: 'Productos' };
  const view = () => {
    if (!S) load();
    else if (window.__geradInvDoc && window.__geradInvDoc !== S && window.__geradInvDoc.v === 1 && !saveT) S = window.__geradInvDoc; // cambios hechos en otro equipo
    const p = pending().length, f = subsOpen().length;
    const body = { resumen: vResumen, registrar: vRegistrar, movimientos: vMovs, formularios: vForms, conteo: vConteo, productos: vProductos }[ui.tab]();
    const count = { movimientos: p, formularios: f };
    return `
    ${G().aTop('Inventario', TITLES[ui.tab] || `${money(value())} en inventario`,
      ui.tab === 'registrar' ? '' : `<button class="btn btn--sm" data-inv="reg" data-v="${ui.reg?.type || 'salida_consumo'}">${G().ico('plus')} Registrar movimiento</button>`)}
    <div class="seg me-tabs" role="tablist">${tabs.map(([k, t, i]) => `<button role="tab" data-inv="tab" data-v="${k}" aria-pressed="${ui.tab === k}">${G().ico(i)} ${t}${count[k] ? ` · ${count[k]}` : ''}</button>`).join('')}</div>
    ${body}`;
  };
  const chip = (t, k) => G().chip([t, k]);
  const pname = (pid) => e(P(pid)?.name || '-');
  const empty = (t) => `<div class="inv-empty">${t}</div>`;

  const vResumen = () => {
    const L = low(), X = expiring(), cats = {};
    S.P.forEach((p) => { const v = Math.max(0, total(p.id)) * p.avg; if (v > 0) cats[p.cat] = (cats[p.cat] || 0) + v; });
    const C = Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 6), cmax = Math.max(1, ...C.map((c) => c[1]));
    const last = S.M.slice().sort((a, b) => b.at - a.at).slice(0, 6);
    return `
    <section class="stats">
      <div class="card stat stat--hero"><span class="stat__k">Valor del inventario ${G().ico('box')}</span><span class="stat__v num"><small>Bs</small>${G().miles(value())}</span><span class="stat__s">${S.P.filter((p) => p.active).length} productos · costo promedio</span></div>
      <div class="card stat"><span class="stat__k">Bajo el mínimo ${G().ico('info')}</span><span class="stat__v num">${L.length}</span><span class="stat__s">${L.filter((p) => total(p.id) <= 0).length} agotado(s)</span></div>
      <div class="card stat"><span class="stat__k">Por vencer ${G().ico('clock')}</span><span class="stat__v num">${X.length}</span><span class="stat__s">Lotes en 5 días o vencidos</span></div>
      <div class="card stat"><span class="stat__k">Por aprobar ${G().ico('check')}</span><span class="stat__v num">${pending().length + subsOpen().length}</span><span class="stat__s">${pending().length} movimientos · ${subsOpen().length} formularios</span></div>
      <div class="card stat"><span class="stat__k">Pérdidas 30 días ${G().ico('trash')}</span><span class="stat__v num"><small>Bs</small>${G().miles(valued(['merma', 'desperdicio', 'vencido', 'danado']))}</span><span class="stat__s">Consumo ${money(valued(['salida_consumo']))}</span></div>
    </section>
    <div class="grid-2">
      <section class="card pad"><div class="panel-head"><h2 class="h3">Comprar pronto</h2></div>
        ${L.length ? `<div class="feed">${L.map((p) => `<div class="feed__row"><span class="avatar avatar--sm avatar--sage">${e(G().initials(p.name))}</span><div><b>${e(p.name)}</b><span>Quedan ${qf(total(p.id))} ${p.unit} · mínimo ${qf(p.min)} ${p.unit}</span></div>${total(p.id) <= 0 ? chip('Agotado', 'bad') : chip('Bajo', 'warn')}</div>`).join('')}</div>` : empty('Todo está sobre el mínimo.')}</section>
      <section class="card pad"><div class="panel-head"><h2 class="h3">Usar primero</h2></div>
        ${X.length ? `<div class="feed">${X.map((l) => { const d = daysTo(l.exp); return `<div class="feed__row"><span class="avatar avatar--sm avatar--sage">${e(G().initials(P(l.pid).name))}</span><div><b>${pname(l.pid)}</b><span>${qf(l.qty)} ${P(l.pid).unit} · ${e(W(l.wid).name)} · lote ${e(l.code)}</span></div>${d < 0 ? chip('Vencido', 'bad') : d === 0 ? chip('Vence hoy', 'bad') : chip(`En ${d} día${d > 1 ? 's' : ''}`, 'warn')}</div>`; }).join('')}</div>` : empty('No hay lotes por vencer.')}</section>
    </div>
    <div class="grid-2">
      <section class="card pad"><div class="panel-head"><h2 class="h3">Valor por categoría</h2></div>
        <div class="bars">${C.map(([n, v]) => `<div><div class="bar__top"><span>${e(n)}</span><b>${money(v)}</b></div><div class="bar__track" style="width:${(v / cmax) * 100}%"><span class="bar__seg" style="width:100%;background:var(--g-800)"></span></div></div>`).join('')}</div></section>
      <section class="card pad"><div class="panel-head"><h2 class="h3">Últimos movimientos</h2></div>
        <div class="feed">${last.map((m) => `<button class="feed__row inv-rowbtn" data-inv="mov" data-id="${m.id}"><span class="avatar avatar--sm avatar--sage">${m.n}</span><div><b>${e(TYPES[m.type].t)}</b><span>${m.items.map((i) => `${qf(i.qb)} ${P(i.pid).unit} ${P(i.pid).name}`).slice(0, 2).join(', ')} · ${fmtDT(m.at)}</span></div>${chip(...ST[m.status])}</button>`).join('')}</div></section>
    </div>
    <section class="card" style="overflow:hidden;margin-top:18px">
      <div class="panel-head" style="padding:18px 20px 6px"><h2 class="h3">Existencias por almacén</h2><button class="btn btn--ghost btn--sm" data-inv="csv-stock">${G().ico('download')} Exportar</button></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Producto</th>${S.W.map((w) => `<th class="r">${e(w.name)}</th>`).join('')}<th class="r">Total</th><th class="r">Mínimo</th><th class="r">Valor</th></tr></thead>
      <tbody>${S.P.filter((p) => p.active).map((p) => { const t = total(p.id); return `<tr><td><b>${e(p.name)}</b><br><small class="muted">${e(p.code)} · ${e(p.cat)}</small></td>${S.W.map((w) => `<td class="r">${bal(S, p.id, w.id) ? qf(bal(S, p.id, w.id)) : '<span class="muted">·</span>'}</td>`).join('')}<td class="r"><b>${qf(t)} ${p.unit}</b> ${t <= p.min ? chip(t <= 0 ? 'Agotado' : 'Bajo', t <= 0 ? 'bad' : 'warn') : ''}</td><td class="r">${qf(p.min)}</td><td class="r">${money(Math.max(0, t) * p.avg)}</td></tr>`; }).join('')}</tbody></table></div>
    </section>
    <p class="demo-label">Datos de demostración guardados en este navegador · <button class="inv-link" data-inv="reset">Restablecer datos de demostración</button></p>`;
  };

  const whSel = (name, val, label) => `<div class="field"><label>${label}</label><select class="select" data-invr="${name}"><option value="">Elige el almacén</option>${S.W.map((w) => `<option value="${w.id}"${+val === w.id ? ' selected' : ''}>${e(w.name)}</option>`).join('')}</select></div>`;
  const prodSel = (attrs, val) => `<select class="select" ${attrs}><option value="">Elige el producto</option>${S.P.filter((p) => p.active).map((p) => `<option value="${p.id}"${+val === p.id ? ' selected' : ''}>${e(p.name)}</option>`).join('')}</select>`;
  const unitSel = (attrs, p, val) => `<select class="select" ${attrs}><option value="">Unidad</option>${p ? unitsFor(p).map(([v, t]) => `<option value="${v}"${val === v ? ' selected' : ''}>${e(t)}</option>`).join('') : ''}</select>`;

  const GROUPS = [['entrada', 'Entrada', [['entrada_compra', 'Compra'], ['devolucion', 'Devolución al almacén']]], ['salida', 'Salida', [['salida_consumo', 'Consumo']]],
    ['transferencia', 'Transferencia', [['transferencia', 'Entre almacenes']]], ['perdida', 'Pérdida', [['merma', 'Merma'], ['desperdicio', 'Desperdicio'], ['vencido', 'Vencido'], ['danado', 'Dañado']]]];
  const groupOf = (type) => GROUPS.find((g) => g[2].some(([t]) => t === type));
  const vRegistrar = () => {
    const r = ui.reg ||= newReg(); const T = TYPES[r.type]; const g = groupOf(r.type);
    return `
    <form class="card pad inv-reg" data-invform="reg">
      <div class="row2">
        <div class="field"><label>Tipo</label><div class="seg" role="group" aria-label="Tipo de movimiento">${GROUPS.map(([k, t, opts]) => `<button type="button" data-inv="rtype" data-v="${opts[0][0]}" aria-pressed="${g[0] === k}">${t}</button>`).join('')}</div></div>
        ${g[2].length > 1 ? `<div class="field"><label>Motivo</label><select class="select" data-invr="type">${g[2].map(([t, n]) => `<option value="${t}"${r.type === t ? ' selected' : ''}>${n}</option>`).join('')}</select></div>` : '<div></div>'}
      </div>
      <div class="row2">${T.dir !== 'in' ? whSel('origin', r.origin, T.dir === 'move' ? 'Sale de' : 'Almacén') : ''}${T.dir !== 'out' ? whSel('dest', r.dest, T.dir === 'move' ? 'Entra a' : 'Almacén') : ''}</div>
      <div class="field"><label>Productos</label>
        <div class="inv-items">${r.items.map((it, i) => { const p = P(it.pid); return `<div class="inv-item">
          ${prodSel(`data-invi="pid" data-i="${i}" aria-label="Producto ${i + 1}"`, it.pid)}
          <input class="input" inputmode="decimal" placeholder="Cantidad" aria-label="Cantidad" data-invi="qty" data-i="${i}" value="${e(it.qty)}">
          ${unitSel(`data-invi="unit" data-i="${i}" aria-label="Unidad"`, p, it.unit)}
          ${r.type === 'entrada_compra' ? `<input class="input" inputmode="decimal" placeholder="Costo total Bs" aria-label="Costo total" data-invi="cost" data-i="${i}" value="${e(it.cost)}">${p?.per ? `<input class="input" type="date" aria-label="Vence" title="Fecha de vencimiento" data-invi="exp" data-i="${i}" value="${e(it.exp)}">` : ''}` : ''}
          ${r.items.length > 1 ? `<button type="button" class="icon-btn" data-inv="rdel" data-i="${i}" aria-label="Quitar fila">${G().ico('x')}</button>` : ''}
        </div>${p ? `<p class="hint inv-item__hint">Se guarda en ${UNITS[p.unit].n}${p.buyL ? ` · 1 ${e(p.buyL)} = ${qf(p.buyF)} ${p.unit}` : ''} · hay ${qf(total(p.id))} ${p.unit} en total</p>` : ''}`; }).join('')}</div>
        <button type="button" class="btn btn--ghost btn--sm" data-inv="radd" style="justify-self:start">${G().ico('plus')} Agregar producto</button></div>
      <div class="row2"><div class="field"><label>Registrado por</label><input class="input" data-invr="who" value="${e(r.who)}"></div><div class="field"><label>Observaciones</label><input class="input" data-invr="note" value="${e(r.note)}" placeholder="Opcional"></div></div>
      <label class="switch"><input type="checkbox" data-invr="now" ${r.now ? 'checked' : ''}><i></i><span>Aprobar ahora. Si no, queda por aprobar y el stock no cambia.</span></label>
      ${ui.err ? `<p class="inv-err">${e(ui.err)}</p>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn">${G().ico('check')} ${r.now ? 'Registrar y aprobar' : 'Enviar para aprobación'}</button><button type="button" class="btn btn--ghost" data-inv="tab" data-v="resumen">Cancelar</button></div>
    </form>`;
  };

  const vMovs = () => {
    const f = ui.mf, q = f.q.trim().toLowerCase();
    const list = S.M.filter((m) => (!f.st || m.status === f.st) && (!f.type || m.type === f.type) && (!q || m.items.some((i) => P(i.pid).name.toLowerCase().includes(q)) || String(m.n) === q || (m.who || '').toLowerCase().includes(q))).sort((a, b) => b.at - a.at);
    const pend = pending();
    return `
    ${pend.length ? `<section class="card pad" style="margin-bottom:18px"><div class="panel-head"><h2 class="h3">Por aprobar</h2><span class="small muted">El stock cambia recién al aprobar</span></div>
      <div class="feed">${pend.map((m) => `<div class="feed__row inv-pend"><button class="inv-rowbtn" data-inv="mov" data-id="${m.id}"><span class="avatar avatar--sm avatar--sage">${m.n}</span><div><b>${e(TYPES[m.type].t)}${m.formCode ? ' · formulario' : ''}</b><span>${m.items.map((i) => `${qf(i.qty)} ${i.unit === 'compra' ? P(i.pid).buyL : i.unit} ${P(i.pid).name}`).join(', ')} · ${e(m.who)} · ${fmtDT(m.at)}</span></div></button>
        <div class="inv-pend__act"><button class="btn btn--sm" data-inv="approve" data-id="${m.id}">Aprobar</button><button class="btn btn--ghost btn--sm" data-inv="reject" data-id="${m.id}">Rechazar</button></div></div>`).join('')}</div></section>` : ''}
    <section class="card" style="overflow:hidden">
      <div class="filters">
        <input class="input" type="search" placeholder="Buscar producto, N.º o persona" data-invm="q" value="${e(f.q)}">
        <select class="select" data-invm="type"><option value="">Todos los tipos</option>${Object.entries(TYPES).map(([k, t]) => `<option value="${k}"${f.type === k ? ' selected' : ''}>${t.t}</option>`).join('')}</select>
        <select class="select" data-invm="st"><option value="">Todos los estados</option>${Object.entries(ST).map(([k, [t]]) => `<option value="${k}"${f.st === k ? ' selected' : ''}>${t}</option>`).join('')}</select>
        <button class="btn btn--ghost btn--sm" data-inv="csv-movs">${G().ico('download')} Exportar</button>
      </div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>N.º</th><th>Fecha</th><th>Tipo</th><th>Productos</th><th>Almacén</th><th>Registró</th><th>Estado</th></tr></thead>
      <tbody>${list.length ? list.map((m) => `<tr class="inv-tr" data-inv="mov" data-id="${m.id}"><td><b>${m.n}</b></td><td style="white-space:nowrap">${fmtDT(m.at)}</td><td>${e(TYPES[m.type].t)}${m.revBy ? ' <small class="muted">(compensado)</small>' : ''}</td>
        <td>${m.items.map((i) => `${qf(i.qb)} ${P(i.pid).unit} ${e(P(i.pid).name)}`).join('<br>')}</td><td>${[m.origin && W(m.origin).name, m.dest && W(m.dest).name].filter(Boolean).map(e).join(' → ')}</td><td>${e(m.who)}</td><td>${chip(...ST[m.status])}</td></tr>`).join('') : `<tr><td colspan="7" class="muted" style="text-align:center;padding:36px">Sin movimientos con estos filtros.</td></tr>`}</tbody></table></div>
    </section>`;
  };

  const movModal = (id) => {
    const m = S.M.find((x) => x.id === id); if (!m) return;
    const orig = m.rev && S.M.find((x) => x.id === m.rev), rv = m.revBy && S.M.find((x) => x.id === m.revBy);
    modal(`Movimiento N.º ${m.n}`, `
      <div class="inv-kv"><span>Tipo</span><b>${e(TYPES[m.type].t)}</b><span>Estado</span><b>${chip(...ST[m.status])}</b>
        ${m.origin ? `<span>Sale de</span><b>${e(W(m.origin).name)}</b>` : ''}${m.dest ? `<span>Entra a</span><b>${e(W(m.dest).name)}</b>` : ''}
        <span>Registró</span><b>${e(m.who)} · ${fmtDT(m.at)}</b>${m.by ? `<span>${m.status === 'rechazado' ? 'Rechazó' : 'Aprobó'}</span><b>${e(m.by)} · ${fmtDT(m.apAt)}</b>` : ''}
        ${m.formCode ? `<span>Formulario</span><b>${e(m.formCode)}</b>` : ''}${m.note ? `<span>Nota</span><b>${e(m.note)}</b>` : ''}${m.rejNote ? `<span>Motivo</span><b>${e(m.rejNote)}</b>` : ''}
        ${orig ? `<span>Compensa a</span><b>N.º ${orig.n}</b>` : ''}${rv ? `<span>Compensado por</span><b>N.º ${rv.n}</b>` : ''}</div>
      <table class="tbl" style="margin-top:6px"><thead><tr><th>Producto</th><th class="r">Registrado</th><th class="r">En stock</th><th class="r">Costo</th></tr></thead>
      <tbody>${m.items.map((i) => `<tr><td>${pname(i.pid)}${i.exp ? `<br><small class="muted">Vence ${fmtD(i.exp)}</small>` : ''}</td><td class="r">${qf(i.qty)} ${i.unit === 'compra' ? e(P(i.pid).buyL) : i.unit}</td><td class="r">${qf(i.qb)} ${P(i.pid).unit}</td><td class="r">${i.cost != null ? money(i.qb * i.cost) : '<span class="muted">al aprobar</span>'}</td></tr>`).join('')}</tbody></table>`,
      m.status === 'pendiente' ? `<button class="btn btn--ghost" data-inv="reject" data-id="${m.id}">Rechazar</button><button class="btn" data-inv="approve" data-id="${m.id}">Aprobar</button>`
        : m.status === 'aprobado' && m.type !== 'reverso' && !m.revBy && m.source !== 'sistema' ? `<button class="btn btn--ghost" data-inv="reverse" data-id="${m.id}">Corregir con movimiento compensatorio</button>` : '');
  };

  /* ---------- Formularios en papel ---------- */
  const vForms = () => {
    if (ui.sub) return vReview();
    const recent = S.subs.slice().sort((a, b) => b.at - a.at);
    return `
    <div class="grid-2 inv-forms">
      <section class="card pad">
        <h2 class="h3">1 · Descargar formulario</h2>
        <p class="hint" style="margin:4px 0 14px">Cada hoja lleva un código QR único para reconocerla al fotografiarla.</p>
        <form class="inv-gen" data-invform="gen">
          <div class="field"><label>Tipo</label><select class="select" name="tpl">${Object.entries(TPL).map(([k, t]) => `<option value="${k}">${t.t}</option>`).join('')}</select></div>
          <div class="row2"><div class="field"><label>Almacén</label><select class="select" name="wid" required>${S.W.map((w) => `<option value="${w.id}">${e(w.name)}</option>`).join('')}</select></div>
            <div class="field"><label>Fecha</label><input class="input" type="date" name="date" value="${today()}"></div></div>
          <div class="row2"><div class="field"><label>Filas</label><input class="input" type="number" name="rows" min="5" max="20" value="15"></div>
            <div class="field"><label>Papel</label><select class="select" name="paper"><option value="letter">Carta</option><option value="a4">A4</option></select></div></div>
          <button class="btn">${G().ico('download')} Generar PDF</button>
        </form>
      </section>
      <section class="card pad">
        <h2 class="h3">2 · Cargar la foto del formulario lleno</h2>
        <p class="hint" style="margin:4px 0 14px">Toma la foto con buena luz, de frente y con la hoja completa. El sistema lee el QR y endereza la imagen.</p>
        <label class="inv-drop">${G().ico('upload')}<b>Tomar foto o elegir imagen</b><span>JPG o PNG · máximo 15 MB</span><input type="file" accept="image/jpeg,image/png" data-invfile="photo" class="sr"></label>
        <p class="note" style="margin-top:14px">${G().ico('info')}<span>La lectura automática de la letra (OCR) necesita un servidor con clave de IA y no está activa en esta versión. El QR sí se lee: las filas se escriben mirando la foto. Nada cambia en el inventario hasta que apruebes.</span></p>
      </section>
    </div>
    <section class="card" style="overflow:hidden;margin-top:18px">
      <div class="panel-head" style="padding:18px 20px 6px"><h2 class="h3">Formularios cargados</h2></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Cargado</th><th>Código</th><th>Tipo</th><th>Almacén</th><th class="r">Filas</th><th>Estado</th><th></th></tr></thead>
      <tbody>${recent.length ? recent.map((x) => `<tr><td>${fmtDT(x.at)}</td><td>${x.code ? `<b>${e(x.code)}</b>` : '<span class="muted">QR no leído</span>'}</td><td>${e(TPL[x.tpl]?.t || 'Sin tipo')}</td><td>${x.wid ? e(W(x.wid).name) : '-'}</td><td class="r">${x.rows.length}</td><td>${chip(...({ revision: ['Por revisar', 'warn'], aprobado: ['Registrado', 'ok'], rechazado: ['Rechazado', 'bad'], nueva_foto: ['Pide nueva foto', 'info'] }[x.status]))}</td><td><button class="btn btn--ghost btn--sm" data-inv="sub" data-id="${x.id}">${x.status === 'revision' ? 'Revisar' : 'Ver'}</button></td></tr>`).join('') : `<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Todavía no se cargó ningún formulario.</td></tr>`}</tbody></table></div>
    </section>
    <section class="card" style="overflow:hidden;margin-top:18px">
      <div class="panel-head" style="padding:18px 20px 6px"><h2 class="h3">Formularios generados</h2></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Código</th><th>Tipo</th><th>Almacén</th><th>Fecha</th><th>Estado</th><th></th></tr></thead>
      <tbody>${S.forms.length ? S.forms.slice().reverse().map((f) => { const done = S.subs.some((x) => x.code === f.code && x.status === 'aprobado'); return `<tr><td><b>${e(f.code)}</b></td><td>${e(TPL[f.tpl].t)}</td><td>${e(W(f.wid).name)}</td><td>${fmtD(f.date)}</td><td>${done ? chip('Registrado', 'ok') : chip('Sin cargar', 'gold')}</td><td><button class="btn btn--ghost btn--sm" data-inv="pdf" data-v="${e(f.code)}">${G().ico('download')} PDF</button></td></tr>`; }).join('') : `<tr><td colspan="6" class="muted" style="text-align:center;padding:30px">Aún no se generaron formularios.</td></tr>`}</tbody></table></div>
    </section>`;
  };

  const vReview = () => {
    const x = S.subs.find((s) => s.id === ui.sub); if (!x) { ui.sub = null; return vForms(); }
    const closed = x.status !== 'revision';
    const done = x.code && S.subs.some((o) => o.id !== x.id && o.code === x.code && o.status === 'aprobado');
    const tpl = TPL[x.tpl];
    const isInv = x.tpl === 'INV', isMer = x.tpl === 'MER', isEnt = x.tpl === 'ENT';
    return `
    <div class="inv-rev">
      <section class="card inv-rev__img">
        <div class="panel-head" style="padding:12px 16px"><b class="small">${x.code ? e(x.code) : 'Código no leído'}</b><label class="small muted">Zoom <input type="range" min="60" max="250" value="${ui.zoom}" data-invz></label></div>
        <div class="inv-rev__scroll">${x.img ? `<img src="${x.img}" alt="Foto del formulario" style="width:${ui.zoom}%">` : `<p class="muted" style="padding:30px">La foto ya no está guardada en este navegador (se liberó espacio). Los datos registrados se conservan.</p>`}</div>
      </section>
      <section class="inv-rev__form">
        <div class="card pad">
          <div class="panel-head"><button class="btn btn--ghost btn--sm" data-inv="subclose">${G().ico('left')} Volver</button>${chip(...({ revision: ['Por revisar', 'warn'], aprobado: ['Registrado', 'ok'], rechazado: ['Rechazado', 'bad'], nueva_foto: ['Pide nueva foto', 'info'] }[x.status]))}</div>
          ${x.notes.map((n) => `<p class="note" style="margin-top:10px">${G().ico('info')}<span>${e(n)}</span></p>`).join('')}
          ${done && !closed ? `<p class="inv-err" style="margin-top:10px">Este formulario ya fue registrado en otra carga. No se puede registrar dos veces.</p>` : ''}
          <div class="row2" style="margin-top:14px">
            <div class="field"><label>Tipo de formulario</label><select class="select" data-invs="tpl" ${closed || x.code ? 'disabled' : ''}><option value="">Elige</option>${Object.entries(TPL).map(([k, t]) => `<option value="${k}"${x.tpl === k ? ' selected' : ''}>${t.t}</option>`).join('')}</select></div>
            <div class="field"><label>Almacén</label><select class="select" data-invs="wid" ${closed ? 'disabled' : ''}><option value="">Elige</option>${S.W.map((w) => `<option value="${w.id}"${+x.wid === w.id ? ' selected' : ''}>${e(w.name)}</option>`).join('')}</select></div>
          </div>
          <div class="row2"><div class="field"><label>Fecha del papel</label><input class="input" type="date" data-invs="date" value="${e(x.date || '')}" ${closed ? 'disabled' : ''}></div>
            <div class="field"><label>Responsable</label><input class="input" data-invs="who" value="${e(x.who || '')}" placeholder="Nombre escrito en la hoja" ${closed ? 'disabled' : ''}></div></div>
        </div>
        ${tpl ? `<div class="card pad" style="margin-top:14px">
          <div class="panel-head"><h2 class="h3">Filas del formulario</h2><span class="small muted">${isInv ? 'Escribe la cantidad contada' : 'Transcribe cada fila mirando la foto'}</span></div>
          <div class="inv-items">${x.rows.map((r, i) => { const p = P(r.pid); return `<div class="inv-item inv-item--rev${closed ? ' is-closed' : ''}"><span class="inv-n">${i + 1}</span>
            ${isInv ? `<span class="inv-fixed">${pname(r.pid)}</span>` : prodSel(`data-invrow="pid" data-i="${i}" aria-label="Producto fila ${i + 1}" ${closed ? 'disabled' : ''}`, r.pid)}
            <input class="input" inputmode="decimal" placeholder="${isInv ? 'Contado' : 'Cantidad'}" data-invrow="qty" data-i="${i}" value="${e(r.qty)}" ${closed ? 'disabled' : ''}>
            ${isInv ? `<span class="inv-fixed">${p ? p.unit : ''}</span>` : unitSel(`data-invrow="unit" data-i="${i}" aria-label="Unidad" ${closed ? 'disabled' : ''}`, p, r.unit)}
            ${isMer ? `<select class="select" data-invrow="type" data-i="${i}" ${closed ? 'disabled' : ''}><option value="">Motivo</option>${WASTE_OPTS.map(([v, t]) => `<option value="${v}"${r.type === v ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}
            ${isEnt ? `<input class="input" inputmode="decimal" placeholder="Costo total Bs" data-invrow="cost" data-i="${i}" value="${e(r.cost || '')}" ${closed ? 'disabled' : ''}>${p?.per ? `<input class="input" type="date" data-invrow="exp" data-i="${i}" value="${e(r.exp || '')}" ${closed ? 'disabled' : ''}>` : ''}` : ''}
            ${!closed && !isInv ? `<button type="button" class="icon-btn" data-inv="rowdel" data-i="${i}" aria-label="Quitar fila">${G().ico('x')}</button>` : ''}</div>`; }).join('') || empty('Sin filas.')}</div>
          ${!closed && !isInv ? `<button class="btn btn--ghost btn--sm" data-inv="rowadd" style="margin-top:10px">${G().ico('plus')} Agregar fila</button>` : ''}
          ${isInv && !closed ? `<p class="hint" style="margin-top:10px">Las filas vacías se toman como productos no contados y no generan ajuste.</p>` : ''}
        </div>` : `<div class="card pad" style="margin-top:14px"><p class="muted">Elige el tipo de formulario para transcribir las filas.</p></div>`}
        ${ui.err ? `<p class="inv-err" style="margin-top:12px">${e(ui.err)}</p>` : ''}
        ${!closed ? `<div class="inv-rev__bar">
          <button class="btn" data-inv="subok" ${done || !tpl ? 'disabled' : ''}>${G().ico('check')} ${isInv ? 'Ver diferencias del conteo' : 'Aprobar y registrar'}</button>
          <button class="btn btn--ghost" data-inv="subsave">Guardar borrador</button>
          <button class="btn btn--ghost" data-inv="subphoto">Pedir nueva foto</button>
          <button class="btn btn--ghost inv-danger" data-inv="subrej">Rechazar</button></div>` : x.result ? `<p class="note" style="margin-top:12px">${G().ico('check')}<span>${e(x.result)}</span></p>` : ''}
      </section>
    </div>`;
  };

  /* ---------- Conteo físico (rápido: elige qué contar → escribe lo que ves → confirma) ---------- */
  const SCOPES = [['critico', 'Lo importante', 'Lo que está bajo el mínimo, lo que vence pronto y lo que más vale'], ['perecederos', 'Perecederos', 'Carnes, lácteos, verduras y todo lo que vence'], ['categoria', 'Una categoría', 'Solo los productos de la categoría elegida'], ['todo', 'Todo el almacén', 'Conteo completo, recomendado una vez al mes']];
  const productsFor = (wid) => S.P.filter((p) => p.active && (bal(S, p.id, wid) !== 0 || p.unit && S.M.some((m) => m.items.some((i) => i.pid === p.id) && (m.origin === wid || m.dest === wid))));
  const scopeProducts = (wid, scope, cat) => {
    const all = productsFor(wid);
    if (scope === 'perecederos') return all.filter((p) => p.per);
    if (scope === 'categoria') return all.filter((p) => p.cat === cat);
    if (scope === 'critico') {
      const exp = new Set(S.lots.filter((l) => l.wid === wid && l.qty > 0 && l.exp && daysTo(l.exp) <= 5).map((l) => l.pid));
      const top = all.slice().sort((x, y) => bal(S, y.id, wid) * y.avg - bal(S, x.id, wid) * x.avg).slice(0, 5).map((p) => p.id);
      return all.filter((p) => total(p.id) <= p.min || exp.has(p.id) || top.includes(p.id));
    }
    return all;
  };
  const num = (v) => (v === '' || v == null ? null : Number(String(v).replace(',', '.')));
  const diffsOf = (c) => c.rows.map((r) => { const now = bal(S, r.pid, c.wid), n = num(r.counted); return { ...r, now, n, d: n == null || isNaN(n) ? null : r3(n - now) }; });
  const vConteo = () => {
    const c = ui.count && S.counts.find((x) => x.id === ui.count);
    if (c && c.status === 'abierto' && c.step === 'revisar') return vConteoRevisar(c);
    if (c && c.status === 'abierto') return vConteoContar(c);
    if (c) return vConteoVer(c);
    const f = ui.cf ||= { wid: String(S.W[0].id), scope: 'critico', cat: '' };
    const cats = [...new Set(productsFor(+f.wid).map((p) => p.cat))];
    if (f.scope === 'categoria' && !cats.includes(f.cat)) f.cat = cats[0] || '';
    const n = scopeProducts(+f.wid, f.scope, f.cat).length;
    const open = S.counts.filter((x) => x.status === 'abierto');
    return `
    ${open.map((x) => `<div class="note">${G().ico('clock')}<span>Conteo sin terminar en <b>${e(W(x.wid).name)}</b>: ${x.rows.filter((r) => num(r.counted) != null).length} de ${x.rows.length} contados. <button class="inv-link" data-inv="countopen" data-id="${x.id}">Continuar</button></span></div>`).join('')}
    <form class="card pad inv-gen" data-invform="count">
      <div class="row2"><div class="field"><label>Almacén</label><select class="select" name="wid" data-invcf="wid">${S.W.map((w) => `<option value="${w.id}"${+f.wid === w.id ? ' selected' : ''}>${e(w.name)}</option>`).join('')}</select></div>
        ${f.scope === 'categoria' ? `<div class="field"><label>Categoría</label><select class="select" data-invcf="cat">${cats.map((x) => `<option${x === f.cat ? ' selected' : ''}>${e(x)}</option>`).join('')}</select></div>` : '<div></div>'}</div>
      <div class="field"><label>¿Qué vas a contar?</label><div class="seg" role="group" aria-label="Qué contar">${SCOPES.map(([k, t]) => `<button type="button" data-inv="cscope" data-v="${k}" aria-pressed="${f.scope === k}">${t}</button>`).join('')}</div>
        <p class="hint">${e(SCOPES.find((x) => x[0] === f.scope)[2])}. Escribe lo que ves en el estante: lo que dejes vacío no se modifica y al final solo verás las diferencias.</p></div>
      <div class="inv-start"><button class="btn" ${n ? '' : 'disabled'}>${G().ico('check')} Empezar a contar</button><span class="hint">${n ? `${n} producto${n > 1 ? 's' : ''} · unos ${Math.max(1, Math.round(n * 0.4))} min` : 'No hay productos para contar con esta opción.'}</span></div>
    </form>
    ${S.counts.some((x) => x.status === 'cerrado') ? `<section class="card pad"><div class="panel-head"><h2 class="h3">Conteos anteriores</h2></div><div class="feed">${S.counts.filter((x) => x.status === 'cerrado').slice().reverse().slice(0, 8).map((x) => `<button class="feed__row inv-rowbtn" data-inv="countopen" data-id="${x.id}"><span class="avatar avatar--sm avatar--sage">${e(W(x.wid).code.slice(0, 2))}</span><div><b>${e(W(x.wid).name)} · ${fmtD(x.date)}</b><span>${e(x.result || '')}</span></div>${x.diffs ? chip(`${x.diffs} diferencia${x.diffs > 1 ? 's' : ''}`, 'warn') : chip('Todo coincide', 'ok')}</button>`).join('')}</div></section>` : ''}`;
  };
  const vConteoContar = (c) => {
    const done = c.rows.filter((r) => num(r.counted) != null).length;
    return `
    <section class="card inv-count">
      <div class="inv-count__head"><div><h2 class="h3">${e(W(c.wid).name)}</h2><span class="small muted" id="cProg">${done} de ${c.rows.length} contados · lo que dejes vacío no se modifica</span></div>
        <label class="switch"><input type="checkbox" data-invcs ${c.showSys ? 'checked' : ''}><i></i><span>Ver lo que dice el sistema</span></label></div>
      <div class="inv-count__list">${c.rows.map((r, i) => { const p = P(r.pid); return `<label class="inv-crow"><span><b>${e(p.name)}</b><small>${e(p.cat)}${c.showSys ? ` · sistema: ${qf(bal(S, p.id, c.wid))} ${p.unit}` : ''}</small></span>
        <span class="inv-crow__in"><input class="input" inputmode="decimal" placeholder="Cantidad" data-invc="${i}" value="${e(r.counted ?? '')}"><em>${p.unit}</em></span></label>`; }).join('')}</div>
    </section>
    <div class="inv-rev__bar"><button class="btn" data-inv="countreview">${G().ico('check')} Ver diferencias</button><button class="btn btn--ghost" data-inv="countback">Guardar y seguir después</button><button class="btn btn--ghost inv-danger" data-inv="countdel">Descartar conteo</button></div>`;
  };
  const vConteoRevisar = (c) => {
    const D = diffsOf(c), counted = D.filter((r) => r.d != null), dif = counted.filter((r) => r.d !== 0);
    const falta = dif.filter((r) => r.d < 0).reduce((a, r) => a - r.d * P(r.pid).avg, 0), sobra = dif.filter((r) => r.d > 0).reduce((a, r) => a + r.d * P(r.pid).avg, 0);
    return `
    <section class="stats inv-cstats">
      <div class="card stat"><span class="stat__k">Coinciden</span><span class="stat__v num">${counted.length - dif.length}</span><span class="stat__s">de ${counted.length} contados</span></div>
      <div class="card stat"><span class="stat__k">Faltan</span><span class="stat__v num" style="color:var(--bad)">${dif.filter((r) => r.d < 0).length}</span><span class="stat__s">${money(falta)}</span></div>
      <div class="card stat"><span class="stat__k">Sobran</span><span class="stat__v num" style="color:var(--ok)">${dif.filter((r) => r.d > 0).length}</span><span class="stat__s">${money(sobra)}</span></div>
      <div class="card stat"><span class="stat__k">Sin contar</span><span class="stat__v num">${D.length - counted.length}</span><span class="stat__s">No se modifican</span></div>
    </section>
    <section class="card" style="overflow:hidden">
      <div class="panel-head" style="padding:18px 20px 6px"><h2 class="h3">${dif.length ? 'Diferencias encontradas' : 'Todo coincide'}</h2><span class="small muted">${e(W(c.wid).name)}</span></div>
      ${dif.length ? `<div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Producto</th><th class="r">Sistema</th><th class="r">Contaste</th><th class="r">Diferencia</th><th class="r">Valor</th></tr></thead>
      <tbody>${dif.map((r) => { const p = P(r.pid); return `<tr><td><b>${e(p.name)}</b>${r.now !== r.theo ? `<br><small class="muted">El stock cambió mientras contabas</small>` : ''}</td><td class="r">${qf(r.now)} ${p.unit}</td><td class="r">${qf(r.n)} ${p.unit}</td><td class="r"><b style="color:var(--${r.d > 0 ? 'ok' : 'bad'})">${r.d > 0 ? '+' : ''}${qf(r.d)}</b></td><td class="r">${money(Math.abs(r.d) * p.avg)}</td></tr>`; }).join('')}</tbody></table></div>`
        : `<p class="inv-empty">Lo que contaste es igual a lo que dice el sistema.</p>`}
    </section>
    <div class="inv-rev__bar"><button class="btn" data-inv="countapply">${G().ico('check')} ${dif.length ? 'Confirmar y corregir el inventario' : 'Terminar conteo'}</button><button class="btn btn--ghost" data-inv="countedit">${G().ico('left')} Volver a contar</button></div>
    ${dif.length ? `<p class="hint">Cada corrección queda guardada como «Ajuste de conteo» en Movimientos, con fecha y responsable. Si te equivocas, se puede revertir.</p>` : ''}`;
  };
  const vConteoVer = (c) => `
    <section class="card pad"><div class="panel-head"><div><h2 class="h3">${e(W(c.wid).name)} · ${fmtD(c.date)}</h2><span class="small muted">${e(c.result || '')}</span></div><button class="btn btn--ghost btn--sm" data-inv="countback">${G().ico('left')} Volver</button></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Producto</th><th class="r">Sistema</th><th class="r">Contado</th><th class="r">Diferencia</th></tr></thead>
      <tbody>${c.rows.filter((r) => r.d != null).map((r) => { const p = P(r.pid); return `<tr><td>${e(p.name)}</td><td class="r">${qf(r.sys)} ${p.unit}</td><td class="r">${qf(r.n)}</td><td class="r">${r.d ? `<b style="color:var(--${r.d > 0 ? 'ok' : 'bad'})">${r.d > 0 ? '+' : ''}${qf(r.d)}</b>` : '<span class="muted">0</span>'}</td></tr>`; }).join('')}</tbody></table></div></section>`;
  // Aplica el conteo: corrige hasta lo contado (ajustes aprobados en el acto; todo o nada)
  const applyCount = (c, by = 'Administración') => {
    const D = diffsOf(c), dif = D.filter((r) => r.d != null && r.d !== 0);
    const backup = clone(S); const made = [];
    try {
      const over = dif.filter((r) => r.d > 0), under = dif.filter((r) => r.d < 0);
      const note = `Conteo físico ${W(c.wid).name} del ${fmtD(c.date)}${c.src ? ' · formulario ' + c.src : ''}`;
      if (over.length) { const m = { id: uid(), n: ++S.seq, type: 'ajuste_entrada', dir: 'in', status: 'pendiente', origin: null, dest: c.wid, items: over.map((r) => ({ pid: r.pid, qty: r.d, unit: P(r.pid).unit, qb: r.d, cost: P(r.pid).avg })), who: by, note, source: 'conteo', at: Date.now() }; S.M.push(m); made.push(approve(m.id, by)); }
      if (under.length) { const m = createMovement({ type: 'ajuste_salida', origin: c.wid, items: under.map((r) => ({ pid: r.pid, qty: -r.d, unit: P(r.pid).unit })), who: by, note, source: 'conteo' }); made.push(approve(m.id, by)); }
      const cc = S.counts.find((x) => x.id === c.id);
      cc.rows = D.map((r) => ({ pid: r.pid, theo: r.theo, counted: r.counted, sys: r.now, n: r.n, d: r.d }));
      cc.status = 'cerrado'; cc.diffs = dif.length; cc.closedAt = Date.now();
      cc.result = dif.length ? `${dif.length} diferencia${dif.length > 1 ? 's' : ''} corregida${dif.length > 1 ? 's' : ''} (ajuste N.º ${made.map((m) => m.n).join(' y ')})` : `Todo coincide (${D.filter((r) => r.d != null).length} productos contados)`;
      audit(`Cerró el conteo de ${W(c.wid).name}: ${cc.result}`, by);
      return cc;
    } catch (err) { S = backup; throw err; }
  };

  /* ---------- Productos ---------- */
  const vProductos = () => `
    <section class="card" style="overflow:hidden">
      <div class="panel-head" style="padding:18px 20px 6px"><span class="small muted">Un solo nombre por producto. Los nombres alternativos van como sinónimos.</span><button class="btn btn--sm" data-inv="prod" data-id="">${G().ico('plus')} Nuevo producto</button></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Producto</th><th>Categoría</th><th>Unidad</th><th class="r">Stock</th><th class="r">Mínimo</th><th class="r">Costo prom.</th><th></th></tr></thead>
      <tbody>${S.P.map((p) => `<tr${p.active ? '' : ' style="opacity:.5"'}><td><b>${e(p.name)}</b>${p.per ? ' ' + chip('Perecedero', 'info') : ''}<br><small class="muted">${e(p.code)}${p.syn.length ? ' · también: ' + e(p.syn.join(', ')) : ''}</small></td><td>${e(p.cat)}</td>
        <td>${p.unit}${p.buyL ? `<br><small class="muted">1 ${e(p.buyL)} = ${qf(p.buyF)} ${p.unit}</small>` : ''}</td><td class="r">${qf(total(p.id))}</td><td class="r">${qf(p.min)}</td><td class="r">${money(p.avg)}</td><td><button class="btn btn--ghost btn--sm" data-inv="prod" data-id="${p.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>
    </section>`;
  const prodModal = (id) => {
    const p = id ? P(id) : { name: '', cat: '', unit: 'kg', buyL: '', buyF: '', min: 0, per: false, syn: [], active: true };
    const used = id && S.M.some((m) => m.items.some((i) => i.pid === +id));
    const cats = [...new Set(S.P.map((x) => x.cat))];
    modal(id ? 'Editar producto' : 'Nuevo producto', `
      <form id="invProd" data-invform="prod" data-id="${id || ''}" class="inv-gen">
        <div class="field"><label>Nombre</label><input class="input" name="name" required value="${e(p.name)}"></div>
        <div class="field"><label>Sinónimos (separados por coma)</label><input class="input" name="syn" value="${e(p.syn.join(', '))}"></div>
        <div class="row2"><div class="field"><label>Categoría</label><input class="input" name="cat" list="invCats" required value="${e(p.cat)}"><datalist id="invCats">${cats.map((c) => `<option value="${e(c)}">`).join('')}</datalist></div>
          <div class="field"><label>Unidad de almacenamiento</label><select class="select" name="unit" ${used ? 'disabled' : ''}>${Object.keys(UNITS).map((u) => `<option value="${u}"${p.unit === u ? ' selected' : ''}>${u} · ${UNITS[u].n}</option>`).join('')}</select>${used ? '<span class="hint">No se cambia: ya tiene movimientos.</span>' : ''}</div></div>
        <div class="row2"><div class="field"><label>Unidad de compra</label><input class="input" name="buyL" placeholder="saco, caja…" value="${e(p.buyL)}"></div><div class="field"><label>Equivale a (en unidad de almacenamiento)</label><input class="input" name="buyF" inputmode="decimal" value="${e(p.buyF || '')}"></div></div>
        <div class="row2"><div class="field"><label>Stock mínimo</label><input class="input" name="min" inputmode="decimal" value="${e(p.min)}"></div>${id ? `<div class="field"><label>Costo promedio actual</label><input class="input" disabled value="${money(p.avg)}"></div>` : `<div class="field"><label>Costo inicial por unidad (Bs)</label><input class="input" name="avg" inputmode="decimal" value="0"></div>`}</div>
        <label class="switch"><input type="checkbox" name="per" ${p.per ? 'checked' : ''}><i></i><span>Perecedero (controla lotes y vencimiento)</span></label>
        ${id ? `<label class="switch"><input type="checkbox" name="active" ${p.active ? 'checked' : ''}><i></i><span>Activo</span></label>` : ''}
        <p class="inv-err" id="invProdErr" hidden></p>
      </form>`, `<button class="btn" type="submit" form="invProd">Guardar</button>`);
  };

  /* ---------- Modal simple ---------- */
  const modal = (title, body, foot = '') => {
    document.getElementById('modalRoot').innerHTML = `<div class="modal" data-inv="modalbg"><div class="modal__box" role="dialog" aria-modal="true" aria-label="${e(title)}"><div class="modal__head"><h2 class="h3">${e(title)}</h2><button class="icon-btn" data-inv="modalx" aria-label="Cerrar">${G().ico('x')}</button></div><div class="modal__body">${body}</div>${foot ? `<div class="modal__foot">${foot}</div>` : ''}</div></div>`;
  };
  const closeModal = () => { document.getElementById('modalRoot').innerHTML = ''; };
  const ask = (msg) => { const v = window.prompt(msg); return v === null ? null : v.trim(); };

  /* ---------- PDF del formulario ---------- */
  const newCode = (tpl) => { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 5; i++) s += c[Math.floor(Math.random() * c.length)]; return `GER-${tpl}-${today().replace(/-/g, '')}-${s}`; };
  const buildPdf = async (f) => {
    const jsPDF = await G().libsPDF(); await G().loadScript('assets/vendor/qrcode.js');
    const doc = new jsPDF({ unit: 'mm', format: f.paper === 'a4' ? 'a4' : 'letter' });
    const PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight(), M = 14, CW = PW - 2 * M;
    const t = TPL[f.tpl];
    doc.setTextColor(0); doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(90); doc.text('GERAD CATERING', M, 18);
    doc.setTextColor(0); doc.setFontSize(15); doc.text(`FORMULARIO DE ${t.t.toUpperCase()}`, M, 26);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(90); doc.text('Inventario · SIC', M, 31);
    // QR (dibujado con cuadrados: nítido en cualquier impresora)
    const qr = window.qrcode(0, 'M'); qr.addData(`SIC|${f.code}|1`); qr.make();
    const n = qr.getModuleCount(), size = 28, cell = size / n, qx = PW - M - size, qy = 11;
    doc.setFillColor(0); for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) doc.rect(qx + c * cell, qy + r * cell, cell + 0.02, cell + 0.02, 'F');
    doc.setTextColor(0); doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.text(f.code, qx - 3, 17, { align: 'right' });
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(90); doc.text('Página 1 de 1', qx - 3, 21, { align: 'right' });
    // Encabezado a llenar
    const fy = 44, fw = (CW - 8) / 5, fields = [['FECHA', fmtD(f.date)], ['TURNO (M / T / N)', ''], ['ÁREA', ''], ['ALMACÉN', W(f.wid).name], ['RESPONSABLE', '']];
    fields.forEach(([l, v], i) => { const x = M + i * (fw + 2); doc.setFontSize(7); doc.setTextColor(90); doc.setFont('helvetica', 'bold'); doc.text(l, x, fy - 1.5); doc.setDrawColor(0); doc.setLineWidth(0.3); doc.rect(x, fy, fw, 8); if (v) { doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(0); doc.text(String(v), x + 1.5, fy + 5.5, { maxWidth: fw - 3 }); } });
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(70);
    doc.text(doc.splitTextToSize(`Instrucciones: ${t.help} Si se equivoca, tache y use la fila siguiente. No escriba sobre el código QR.`, CW), M, fy + 14);
    // Tabla
    const ty = fy + 22, fixed = t.cols.reduce((a, c) => a + c[1], 0), flex = CW - fixed;
    const widths = t.cols.map((c) => c[1] || flex);
    doc.setFillColor(232); doc.rect(M, ty, CW, 8, 'F'); doc.setDrawColor(0); doc.setLineWidth(0.3);
    let x = M; doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.setTextColor(0);
    t.cols.forEach(([l], i) => { doc.text(l, x + 1.5, ty + 5.3); x += widths[i]; });
    const prods = f.tpl === 'INV' ? productsFor(f.wid) : [];
    const rows = f.tpl === 'INV' ? Math.min(prods.length, 22) || 1 : f.rows;
    // Alto de fila: 9 mm, o menos si hace falta para que la tabla, las observaciones y las firmas entren en la hoja sin encimarse
    const PIE = 46, rh = Math.min(9, (PH - 10 - PIE - (ty + 8) - 8) / rows);
    for (let r = 0; r <= rows; r++) doc.line(M, ty + 8 + r * rh, M + CW, ty + 8 + r * rh);
    doc.line(M, ty, M + CW, ty);
    x = M; [0, ...widths].forEach((w) => { x += w; doc.line(x - (w === 0 ? 0 : 0), ty, x, ty + 8 + rows * rh); });
    doc.line(M, ty, M, ty + 8 + rows * rh);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    for (let r = 0; r < rows; r++) {
      const y = ty + 8 + r * rh + rh * 0.66; doc.setTextColor(110); doc.text(String(r + 1), M + 2, y); doc.setTextColor(0);
      if (prods[r]) { doc.text(prods[r].name, M + widths[0] + 1.5, y, { maxWidth: widths[1] - 3 }); doc.text(prods[r].unit, M + widths[0] + widths[1] + 1.5, y); }
    }
    // Pie
    const py = ty + 8 + rows * rh + 8;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(90); doc.text('OBSERVACIONES', M, py - 1.5); doc.rect(M, py, CW, 12);
    const by = py + 22, bw = (CW - 6) / 2;
    doc.text('FIRMA DEL RESPONSABLE', M, by - 1.5); doc.rect(M, by, bw, 12);
    doc.text('REVISIÓN DE ADMINISTRACIÓN (nombre, fecha y firma)', M + bw + 6, by - 1.5); doc.rect(M + bw + 6, by, bw, 12);
    return { blob: doc.output('blob'), prods };
  };

  /* ---------- Foto: huella, QR y orientación ---------- */
  const fileToImg = (file) => new Promise((ok, ko) => { const u = URL.createObjectURL(file); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('No se pudo abrir la imagen. Usa una foto JPG o PNG.')); i.src = u; });
  const hashOf = async (file) => {
    const buf = await file.arrayBuffer();
    if (crypto?.subtle) { const h = await crypto.subtle.digest('SHA-256', buf); return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
    let h = 2166136261; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i++) { h ^= a[i]; h = Math.imul(h, 16777619); } return 'f' + (h >>> 0).toString(16) + a.length;
  };
  const draw = (img, max, rot = 0) => {
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
    const c = document.createElement('canvas'); const swap = rot === 90 || rot === 270;
    c.width = swap ? h : w; c.height = swap ? w : h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.translate(c.width / 2, c.height / 2); x.rotate((rot * Math.PI) / 180); x.drawImage(img, -w / 2, -h / 2, w, h);
    return c;
  };
  const readQr = async (img) => {
    await G().loadScript('assets/vendor/jsQR.js');
    for (const [max, inv] of [[1400, 'dontInvert'], [900, 'attemptBoth'], [2000, 'attemptBoth']]) {
      const c = draw(img, max); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height);
      const r = window.jsQR(d.data, c.width, c.height, { inversionAttempts: inv });
      if (r && /^SIC\|/.test(r.data)) {
        const L = r.location, cx = (L.topLeftCorner.x + L.bottomRightCorner.x) / 2 / c.width, cy = (L.topLeftCorner.y + L.bottomRightCorner.y) / 2 / c.height;
        // El QR va arriba a la derecha: su posición dice cuánto girar la foto
        const rot = cx < 0.5 && cy > 0.5 ? 180 : cx > 0.5 && cy > 0.5 ? 270 : cx < 0.5 && cy < 0.5 ? 90 : 0;
        return { code: r.data.split('|')[1], rot };
      }
    }
    return null;
  };
  const onPhoto = async (file) => {
    if (!file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) { G().toast('Usa una foto JPG o PNG.', 'info'); return; }
    if (file.size > 15 * 1024 * 1024) { G().toast('La foto pesa más de 15 MB.', 'info'); return; }
    G().toast('Leyendo la foto…', 'info');
    try {
      const hash = await hashOf(file);
      const dup = S.subs.find((x) => x.hash === hash);
      if (dup) { G().toast('Esta misma foto ya fue cargada antes. No se registra dos veces.', 'info'); ui.sub = dup.id; rerender(); return; }
      const img = await fileToImg(file);
      if (Math.min(img.naturalWidth, img.naturalHeight) < 500) { G().toast('La foto tiene muy poca resolución. Tómala más cerca y con la hoja completa.', 'info'); return; }
      const q = await readQr(img);
      const f = q && S.forms.find((x) => x.code === q.code);
      const notes = [];
      if (!q) notes.push('No se pudo leer el código QR. Elige el tipo de formulario y el almacén a mano, o pide una nueva foto.');
      else if (!f) notes.push(`Se leyó el código ${q.code}, pero ese formulario no fue generado en este panel. Revisa que sea correcto.`);
      if (q?.rot) notes.push('La foto estaba girada: se muestra enderezada.');
      if (q && S.subs.some((x) => x.code === q.code && x.status === 'aprobado')) notes.push('Atención: este formulario ya fue registrado en otra carga.');
      const view = draw(img, 1500, q?.rot || 0).toDataURL('image/jpeg', 0.62);
      const tpl = f?.tpl || (q && q.code.split('-')[1]) || '';
      const x = { id: uid(), at: Date.now(), hash, code: q?.code || null, tpl: TPL[tpl] ? tpl : '', wid: f?.wid || '', date: f?.date || '', who: '', img: view, status: 'revision', notes, rows: [] };
      x.rows = rowsFor(x);
      S.subs.push(x); audit(`Cargó la foto del formulario ${x.code || '(sin QR)'}`);
      save(); ui.sub = x.id; ui.tab = 'formularios'; ui.err = ''; rerender();
      G().toast(q ? `Formulario ${q.code} reconocido` : 'Foto cargada: no se leyó el QR', q ? 'check' : 'info');
    } catch (err) { G().toast(err.message || 'No se pudo procesar la foto.', 'info'); }
  };
  const rowsFor = (x) => x.tpl === 'INV' && x.wid ? productsFor(+x.wid).slice(0, 22).map((p) => ({ pid: p.id, qty: '', unit: p.unit })) : [{ pid: '', qty: '', unit: '', type: x.tpl === 'MER' ? '' : undefined }];

  const approveSub = () => {
    const x = S.subs.find((s) => s.id === ui.sub);
    if (x.code && S.subs.some((o) => o.id !== x.id && o.code === x.code && o.status === 'aprobado')) throw new Error('Este formulario ya fue registrado en otra carga.');
    if (!x.tpl) throw new Error('Elige el tipo de formulario.');
    if (!x.wid) throw new Error('Elige el almacén del formulario.');
    const wid = +x.wid;
    const backup = clone(S);
    try {
      if (x.tpl === 'INV') {
        const filled = x.rows.filter((r) => String(r.qty).trim() !== '');
        if (!filled.length) throw new Error('Escribe al menos una cantidad contada.');
        filled.forEach((r) => { if (!(num(r.qty) >= 0)) throw new Error(`${P(r.pid).name}: la cantidad contada no es válida.`); });
        const c = { id: uid(), wid, date: x.date || today(), scope: 'formulario', src: x.code, status: 'abierto', step: 'revisar', showSys: false, rows: x.rows.map((r) => ({ pid: r.pid, theo: bal(S, r.pid, wid), counted: String(r.qty).trim() })) };
        S.counts.push(c); ui.goCount = c.id;
        x.result = 'Las cantidades pasaron a Conteo físico: revisa las diferencias y confirma.';
      } else {
        const rows = x.rows.filter((r) => r.pid || String(r.qty).trim());
        if (!rows.length) throw new Error('Transcribe al menos una fila.');
        rows.forEach((r, i) => {
          if (!r.pid) throw new Error(`Fila ${i + 1}: elige el producto del catálogo.`);
          if (!String(r.qty).trim()) throw new Error(`Fila ${i + 1}: escribe la cantidad.`);
          if (!r.unit) throw new Error(`Fila ${i + 1}: indica la unidad. El sistema no la asume.`);
          if (x.tpl === 'MER' && !r.type) throw new Error(`Fila ${i + 1}: indica el motivo.`);
        });
        const groups = {};
        rows.forEach((r) => { const t = x.tpl === 'MER' ? r.type : TPL[x.tpl].type; (groups[t] ||= []).push(r); });
        const made = Object.entries(groups).map(([type, rs]) => {
          const m = createMovement({ type, origin: TYPES[type].dir === 'out' ? wid : null, dest: TYPES[type].dir === 'in' ? wid : null, items: rs.map((r) => ({ pid: r.pid, qty: r.qty, unit: r.unit, cost: r.cost, exp: r.exp })), who: x.who || 'Formulario en papel', note: `Formulario ${x.code || 'sin QR'}${x.date ? ' del ' + fmtD(x.date) : ''}`, source: 'formulario', formCode: x.code, key: `form:${x.id}:${type}` });
          return approve(m.id);
        });
        x.result = `Registrado: movimiento(s) N.º ${made.map((m) => m.n).join(', ')}.`;
      }
      // approve() reemplaza el estado completo: se vuelve a tomar la carga desde el estado vigente
      const cur = S.subs.find((o) => o.id === x.id);
      cur.result = x.result; cur.status = 'aprobado'; cur.apAt = Date.now(); audit(`Aprobó el formulario ${cur.code || '(sin QR)'}`);
    } catch (err) { S = backup; throw err; }
  };

  /* ---------- Exportar ---------- */
  const csv = (rows) => '\ufeff' + rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
  const exportStock = () => G().saveFile(`Inventario ${today()}.csv`, new Blob([csv([['Código', 'Producto', 'Categoría', 'Almacén', 'Cantidad', 'Unidad', 'Costo promedio Bs', 'Valor Bs'], ...S.P.flatMap((p) => S.W.filter((w) => bal(S, p.id, w.id)).map((w) => [p.code, p.name, p.cat, w.name, String(bal(S, p.id, w.id)).replace('.', ','), p.unit, String(p.avg).replace('.', ','), String(Math.round(bal(S, p.id, w.id) * p.avg * 100) / 100).replace('.', ',')]))])], { type: 'text/csv' }));
  const exportMovs = () => G().saveFile(`Movimientos ${today()}.csv`, new Blob([csv([['N.º', 'Fecha', 'Tipo', 'Estado', 'Producto', 'Cantidad registrada', 'Cantidad en stock', 'Unidad', 'Sale de', 'Entra a', 'Registró', 'Aprobó'], ...S.M.slice().sort((a, b) => a.n - b.n).flatMap((m) => m.items.map((i) => [m.n, new Date(m.at).toLocaleString('es-BO'), TYPES[m.type].t, ST[m.status][0], P(i.pid).name, `${i.qty} ${i.unit === 'compra' ? P(i.pid).buyL : i.unit}`, String(i.qb).replace('.', ','), P(i.pid).unit, m.origin ? W(m.origin).name : '', m.dest ? W(m.dest).name : '', m.who, m.by || '']))])], { type: 'text/csv' }));

  /* ---------- Eventos ---------- */
  const rerender = () => { save(); G().rerender(); };
  const inInv = () => document.body.dataset.route === 'admin-inventario';
  document.addEventListener('click', async (ev) => {
    const el = ev.target.closest('[data-inv]'); if (!el || !inInv() && !el.closest('#modalRoot')) return;
    const a = el.dataset.inv, id = el.dataset.id, v = el.dataset.v, i = +el.dataset.i;
    if (a === 'modalbg' && ev.target !== el) return;
    try {
      switch (a) {
        case 'tab': ui.tab = v; ui.err = ''; if (v === 'formularios') ui.sub = null; if (v === 'conteo') ui.count = null; rerender(); break;
        case 'reg': ui.reg = newReg(v); ui.tab = 'registrar'; ui.err = ''; rerender(); break;
        case 'rtype': ui.reg.type = v; ui.err = ''; rerender(); break;
        case 'radd': ui.reg.items.push({ pid: '', qty: '', unit: '', cost: '', exp: '' }); rerender(); break;
        case 'rdel': ui.reg.items.splice(i, 1); rerender(); break;
        case 'mov': movModal(id); break;
        case 'modalx': case 'modalbg': closeModal(); break;
        case 'approve': { const m = approve(id); closeModal(); G().toast(`Movimiento N.º ${m.n} aprobado: inventario actualizado`); rerender(); break; }
        case 'reject': { const n = ask('Motivo del rechazo'); if (n === null) break; reject(id, n); closeModal(); G().toast('Movimiento rechazado: el inventario no cambió', 'info'); rerender(); break; }
        case 'reverse': { const n = ask('¿Por qué se corrige? (queda en el historial)'); if (!n) break; reverse(id, n); closeModal(); G().toast('Movimiento compensado'); rerender(); break; }
        case 'csv-stock': exportStock(); break;
        case 'csv-movs': exportMovs(); break;
        case 'reset': if (confirm('Se borrarán todos los datos de inventario de este navegador y se cargarán los de demostración. ¿Continuar?')) { S = demo(); ui.tab = 'resumen'; ui.sub = null; ui.count = null; G().toast('Datos de demostración restablecidos'); rerender(); } break;
        case 'pdf': { const f = S.forms.find((x) => x.code === v); const { blob } = await buildPdf(f); await G().saveFile(`Formulario ${f.code}.pdf`, blob); break; }
        case 'sub': ui.sub = id; ui.err = ''; rerender(); break;
        case 'subclose': ui.sub = null; ui.err = ''; rerender(); break;
        case 'rowadd': { const x = S.subs.find((s) => s.id === ui.sub); x.rows.push({ pid: '', qty: '', unit: '', type: x.tpl === 'MER' ? '' : undefined }); rerender(); break; }
        case 'rowdel': { const x = S.subs.find((s) => s.id === ui.sub); x.rows.splice(i, 1); rerender(); break; }
        case 'subsave': save(); G().toast('Borrador guardado: nada se registró en el inventario', 'info'); break;
        case 'subok': {
          try { approveSub(); ui.err = ''; G().toast('Formulario registrado'); if (ui.goCount) { ui.tab = 'conteo'; ui.count = ui.goCount; ui.goCount = null; ui.sub = null; } } catch (err) { ui.err = err.message; }
          rerender(); break;
        }
        case 'subphoto': { const n = ask('¿Qué falla en la foto? (borrosa, cortada, con sombra…)'); if (n === null) break; const x = S.subs.find((s) => s.id === ui.sub); x.status = 'nueva_foto'; x.result = `Se pidió una nueva foto: ${n || 'sin detalle'}.`; audit(`Pidió nueva foto del formulario ${x.code || ''}`); rerender(); break; }
        case 'subrej': { const n = ask('Motivo del rechazo del formulario'); if (n === null) break; const x = S.subs.find((s) => s.id === ui.sub); x.status = 'rechazado'; x.result = `Rechazado: ${n || 'sin detalle'}.`; audit(`Rechazó el formulario ${x.code || ''}`); rerender(); break; }
        case 'countopen': ui.count = id; rerender(); break;
        case 'countback': ui.count = null; rerender(); break;
        case 'cscope': ui.cf.scope = v; rerender(); break;
        case 'countreview': { const c = S.counts.find((x) => x.id === ui.count);
          if (!c.rows.some((r) => num(r.counted) != null)) { G().toast('Escribe al menos una cantidad contada.', 'info'); break; }
          const bad = c.rows.find((r) => num(r.counted) != null && (isNaN(num(r.counted)) || num(r.counted) < 0)); if (bad) { G().toast(`${P(bad.pid).name}: la cantidad no es válida.`, 'info'); break; }
          c.step = 'revisar'; rerender(); break; }
        case 'countedit': { const c = S.counts.find((x) => x.id === ui.count); c.step = 'contar'; rerender(); break; }
        case 'countapply': { const c = applyCount(S.counts.find((x) => x.id === ui.count)); G().toast(c.diffs ? 'Inventario corregido con lo contado' : 'Conteo terminado: todo coincide'); rerender(); break; }
        case 'countdel': if (confirm('¿Descartar este conteo? No se modifica nada del inventario.')) { S.counts = S.counts.filter((x) => x.id !== ui.count); ui.count = null; rerender(); } break;
        case 'prod': prodModal(id); break;
        default:
      }
    } catch (err) { G().toast(err.message || 'No se pudo completar la acción.', 'info'); }
  });
  document.addEventListener('input', (ev) => {
    const t = ev.target; if (!inInv() && !t.closest('#modalRoot')) return;
    if (t.dataset.invr && ui.reg) { if (t.type === 'checkbox') { ui.reg.now = t.checked; rerender(); } else { ui.reg[t.dataset.invr] = t.value; if (t.dataset.invr === 'type') rerender(); } }
    if (t.dataset.invi && ui.reg) { const it = ui.reg.items[+t.dataset.i]; it[t.dataset.invi] = t.value; if (t.dataset.invi === 'pid') { const p = P(t.value); it.unit = p ? (p.buyL ? 'compra' : p.unit) : ''; rerender(); } }
    if (t.dataset.invm !== undefined) { ui.mf[t.dataset.invm] = t.value; if (t.tagName === 'SELECT') rerender(); else { clearTimeout(ui.mt); ui.mt = setTimeout(() => { const pos = t.selectionStart; rerender(); const n = document.querySelector('[data-invm="q"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350); } }
    if (t.dataset.invs) { const x = S.subs.find((s) => s.id === ui.sub); x[t.dataset.invs] = t.value; if (t.dataset.invs === 'tpl' || (t.dataset.invs === 'wid' && x.tpl === 'INV')) { x.rows = rowsFor(x); rerender(); } else save(); }
    if (t.dataset.invrow) { const x = S.subs.find((s) => s.id === ui.sub); const r = x.rows[+t.dataset.i]; r[t.dataset.invrow] = t.value; if (t.dataset.invrow === 'pid') { const p = P(t.value); r.unit = p && !unitsFor(p).some(([u]) => u === r.unit) ? '' : r.unit; rerender(); } else save(); }
    if (t.dataset.invc !== undefined) { const c = S.counts.find((x) => x.id === ui.count); c.rows[+t.dataset.invc].counted = t.value; save();
      const pr = document.getElementById('cProg'); if (pr) pr.textContent = `${c.rows.filter((r) => num(r.counted) != null).length} de ${c.rows.length} contados · lo que dejes vacío no se modifica`; }
    if (t.dataset.invcs !== undefined) { const c = S.counts.find((x) => x.id === ui.count); c.showSys = t.checked; rerender(); }
    if (t.dataset.invcf) { ui.cf[t.dataset.invcf] = t.value; rerender(); }
    if (t.dataset.invz !== undefined) { ui.zoom = +t.value; const im = document.querySelector('.inv-rev__scroll img'); if (im) im.style.width = `${ui.zoom}%`; }
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset.invfile === 'photo') { onPhoto(t.files[0]); t.value = ''; }
  });
  document.addEventListener('submit', async (ev) => {
    const f = ev.target.dataset.invform; if (!f) return;
    ev.preventDefault(); const fd = new FormData(ev.target);
    try {
      if (f === 'reg') {
        const r = ui.reg; const backup = clone(S);
        let m;
        try { m = createMovement({ type: r.type, origin: r.origin, dest: r.dest, items: r.items, who: r.who, note: r.note, key: r.key }); if (r.now) m = approve(m.id); }
        catch (err) { S = backup; throw err; } // si no se puede aprobar, no queda nada registrado
        G().toast(r.now ? `Movimiento N.º ${m.n} registrado y aprobado` : `Movimiento N.º ${m.n} enviado: queda por aprobar`);
        ui.reg = newReg(r.type); ui.err = ''; rerender();
      }
      if (f === 'gen') {
        const tpl = fd.get('tpl'), wid = +fd.get('wid');
        const rows = Math.max(5, Math.min(20, +fd.get('rows') || 15));
        if (tpl === 'INV' && !productsFor(wid).length) throw new Error('Ese almacén no tiene productos para contar.');
        const form = { code: newCode(tpl), tpl, wid, date: fd.get('date') || today(), rows, paper: fd.get('paper'), at: Date.now() };
        const { blob } = await buildPdf(form);
        S.forms.push(form); audit(`Generó el formulario ${form.code}`); save();
        await G().saveFile(`Formulario ${form.code}.pdf`, blob); rerender();
      }
      if (f === 'count') {
        const cf = ui.cf, wid = +cf.wid; const ps = scopeProducts(wid, cf.scope, cf.cat);
        if (!ps.length) throw new Error('No hay productos para contar con esta opción.');
        const c = { id: uid(), wid, date: today(), scope: cf.scope, status: 'abierto', step: 'contar', showSys: false, rows: ps.map((p) => ({ pid: p.id, theo: bal(S, p.id, wid), counted: '' })) };
        S.counts.push(c); ui.count = c.id; audit(`Empezó un conteo en ${W(wid).name}`); rerender();
      }
      if (f === 'prod') {
        const id = ev.target.dataset.id; const err = document.getElementById('invProdErr');
        const name = String(fd.get('name')).trim(); const syn = String(fd.get('syn') || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
        const clash = S.P.find((p) => p.id !== +id && (p.name.toLowerCase() === name.toLowerCase() || p.syn.includes(name.toLowerCase())));
        if (clash) { err.textContent = `Ya existe «${clash.name}». Agrega este nombre como sinónimo en lugar de crear un duplicado.`; err.hidden = false; return; }
        const buyL = String(fd.get('buyL') || '').trim(), buyF = Number(String(fd.get('buyF') || '').replace(',', '.')) || 0;
        if (!!buyL !== !!buyF) { err.textContent = 'La unidad de compra necesita su equivalencia (y viceversa).'; err.hidden = false; return; }
        const min = Number(String(fd.get('min') || 0).replace(',', '.')) || 0;
        if (id) { const p = P(id); Object.assign(p, { name, syn, cat: String(fd.get('cat')).trim(), buyL, buyF, min, per: fd.get('per') === 'on', active: fd.get('active') === 'on' }); if (fd.get('unit') && !S.M.some((m) => m.items.some((i) => i.pid === p.id))) p.unit = fd.get('unit'); audit(`Editó el producto ${p.name}`); }
        else { const nid = Math.max(0, ...S.P.map((p) => p.id)) + 1; S.P.push({ id: nid, code: `PROD-${String(nid).padStart(3, '0')}`, name, syn, cat: String(fd.get('cat')).trim(), unit: fd.get('unit'), buyL, buyF, min, avg: Number(String(fd.get('avg') || 0).replace(',', '.')) || 0, per: fd.get('per') === 'on', active: true }); audit(`Creó el producto ${name}`); }
        closeModal(); G().toast('Producto guardado'); rerender();
      }
    } catch (err) { if (f === 'reg') { ui.err = err.message; rerender(); } else G().toast(err.message, 'info'); }
  });

  window.GeradInv = { view, badge: () => { if (!S) load(); return pending().length + subsOpen().length; } };
})();
