/* ==========================================================================
   GERAD · Finanzas: control de ingresos y egresos
   - Carga de extractos bancarios (PDF, Excel, CSV) con control de saldos y sin duplicados.
   - Memoria de lugares de compra: proveedor por número de cuenta y por nombre (en cualquier orden).
   - Sugerencias con % de confianza y motivo. Nunca se confirman solas.
   Datos en Supabase (tablas fin_*). Solo administración y la cuenta de finanzas.
   ========================================================================== */
(() => {
  'use strict';
  const G = () => window.__gerad;
  const LX = () => window.GeradFinLector;
  const e = (s) => G().esc(s);
  const ico = (n) => G().ico(n);
  const r2 = (n) => Math.round(n * 100) / 100;
  const money = (n) => `Bs ${Number(n).toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtD = (iso) => { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${y}`; };
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const norm = (s) => LX().norm(s);
  const digits = (s) => LX().digits(s);
  const tokens = (s) => norm(s).replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter((t) => t.length > 1 && !STOP.has(t));
  const STOP = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'en', 'por', 'para', 'con', 'sa', 's.a', 'srl', 'ltda', 'a', 'al', 'pago', 'nro', 'banco']);
  const mask = (acct) => (acct ? `…${String(acct).slice(-4)}` : '');

  const D = { loaded: false, loading: null, error: '', cats: [], provs: [], cuentas: [], palabras: [], movs: [], extractos: [] };
  const ui = { tab: 'movimientos', estado: 'pendiente', mes: '', q: '', preview: null, busy: '' };

  /* ---------- Datos ---------- */
  const sb = () => G().sb;
  const must = (r) => { if (r.error) throw r.error; return r.data; };
  async function load() {
    const [cats, provs, cuentas, palabras, movs, extractos] = await Promise.all([
      sb().from('fin_categorias').select('*').order('orden'),
      sb().from('fin_proveedores').select('*').order('apodo'),
      sb().from('fin_cuentas').select('*').order('creado'),
      sb().from('fin_palabras').select('*'),
      sb().from('fin_movimientos').select('*').order('fecha', { ascending: false }).order('hora', { ascending: false }).limit(5000),
      sb().from('fin_extractos').select('*').order('creado', { ascending: false }),
    ]);
    D.cats = must(cats); D.provs = must(provs); D.cuentas = must(cuentas); D.palabras = must(palabras); D.movs = must(movs); D.extractos = must(extractos);
    D.loaded = true; D.error = '';
  }
  const refresh = () => (D.loading = load().catch((er) => { console.error(er); D.error = er.message || 'No se pudieron leer los datos de finanzas'; }).finally(() => { D.loading = null; G().rerender(); }));
  const cat = (id) => D.cats.find((c) => c.id === id);
  const catName = (c) => (c ? (c.grupo ? `${c.grupo} · ${c.nombre}` : c.nombre) : '');
  const prov = (id) => D.provs.find((p) => p.id === id);
  const ownAccts = () => D.cuentas.map((c) => digits(c.numero)).filter(Boolean);
  const ownNames = () => D.cuentas.map((c) => tokens(c.alias)).filter((t) => t.length >= 2);

  /* ---------- Memoria y sugerencias ---------- */
  const acctMatch = (a, b) => { a = digits(a); b = digits(b); if (!a || !b) return false; if (a === b) return true; const s = a.length < b.length ? a : b, l = a.length < b.length ? b : a; return s.length >= 7 && l.endsWith(s); };
  const nameScore = (provNames, movName) => {
    const mt = new Set(tokens(movName)); if (!mt.size) return 0; let best = 0;
    (provNames || []).forEach((n) => { const pt = tokens(n); if (pt.length < 2) return; const hit = pt.filter((t) => mt.has(t)).length / pt.length; if (hit > best) best = hit; });
    return best;
  };
  const typeOk = (c, importe) => c && (c.tipo === 'traspaso' || c.tipo === 'personal' || (importe < 0 ? c.tipo === 'egreso' : c.tipo === 'ingreso'));
  function findProvider(m) {
    let best = null;
    D.provs.forEach((p) => {
      if (m.contraparte_cuenta && (p.cuentas || []).some((a) => acctMatch(a, m.contraparte_cuenta))) { if (!best || best.by !== 'cuenta') best = { p, by: 'cuenta', score: 1 }; return; }
      const ns = nameScore(p.nombres, m.contraparte || m.descripcion);
      if (ns >= 0.67 && (!best || (best.by === 'nombre' && ns > best.score))) best = { p, by: 'nombre', score: ns };
    });
    return best;
  }
  function suggest(m) {
    const why = []; let catId = null, conf = 0, provId = null;
    // 1. Traspaso entre mis cuentas
    const own = ownAccts();
    if (m.contraparte_cuenta && own.some((a) => acctMatch(a, m.contraparte_cuenta))) {
      const c = D.cats.find((x) => x.tipo === 'traspaso'); return c ? { catId: c.id, conf: 95, why: [`la cuenta ${mask(m.contraparte_cuenta)} es tuya`], provId: null } : null;
    }
    if (ownNames().some((t) => t.every((w) => tokens(m.contraparte).includes(w)))) {
      const c = D.cats.find((x) => x.tipo === 'traspaso'); if (c) return { catId: c.id, conf: 80, why: ['el nombre es el del titular de tus cuentas'], provId: null };
    }
    // 2. Proveedor conocido
    const fp = findProvider(m);
    if (fp) {
      provId = fp.p.id;
      why.push(fp.by === 'cuenta' ? `cuenta ${mask(m.contraparte_cuenta)} = ${fp.p.apodo}` : `el nombre coincide con ${fp.p.apodo}`);
      const pc = cat(fp.p.categoria_id);
      if (pc && typeOk(pc, m.importe)) { catId = pc.id; conf = Math.min(90, (fp.by === 'cuenta' ? 70 : 55) + 4 * Math.min(fp.p.usos || 0, 5)); if (fp.p.usos) why.push(`${fp.p.usos} ${fp.p.usos === 1 ? 'vez confirmada' : 'veces confirmadas'}`); }
    }
    // 3. La glosa pesa más que el historial
    const g = ` ${tokens(m.glosa || '').join(' ')} `; const gd = ` ${tokens(m.descripcion || '').join(' ')} `;
    let gw = null;
    D.palabras.forEach((w) => {
      const c = cat(w.categoria_id); if (!typeOk(c, m.importe)) return;
      const k = ` ${tokens(w.palabra).join(' ')} `; if (k.trim() === '') return;
      const inG = g.includes(k), inD = !inG && !m.glosa && gd.includes(k);
      if ((inG || inD) && (!gw || w.peso > gw.w.peso || (w.peso === gw.w.peso && k.length > gw.k.length))) gw = { w, c, k };
    });
    if (gw) {
      const base = 72 + 4 * Math.min(gw.w.peso, 6);
      if (catId && catId !== gw.c.id) why.unshift(`la glosa dice «${gw.w.palabra}» (pesa más que el historial)`); else why.unshift(`la glosa dice «${gw.w.palabra}»`);
      conf = Math.min(97, catId === gw.c.id ? base + 6 : base); catId = gw.c.id;
    }
    if (!catId && !provId) return null;
    return { catId, conf: catId ? conf : 0, why, provId };
  }

  /* ---------- Búsqueda ---------- */
  function matches(m, q) {
    q = q.trim(); if (!q) return true;
    const imp = Math.abs(m.importe);
    let r;
    if ((r = /^(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)$/.exec(q))) { const a = +r[1].replace(',', '.'), b = +r[2].replace(',', '.'); return imp >= Math.min(a, b) && imp <= Math.max(a, b); }
    if ((r = /^([<>]=?)\s*(\d+(?:[.,]\d+)?)$/.exec(q))) { const v = +r[2].replace(',', '.'); return r[1] === '>' ? imp > v : r[1] === '>=' ? imp >= v : r[1] === '<' ? imp < v : imp <= v; }
    if (/^\d+(?:[.,]\d{1,2})?$/.test(q)) { const v = +q.replace(',', '.'); if (Math.abs(imp - v) < 0.005) return true; }
    const p = prov(m.proveedor_id), c = cat(m.categoria_id);
    const hay = new Set(tokens([m.contraparte, m.glosa, m.descripcion, p?.apodo, p?.detalle, c?.nombre, c?.grupo, m.contraparte_cuenta, m.nota].join(' ')));
    const qt = tokens(q); if (!qt.length) return true;
    return qt.every((t) => [...hay].some((h) => h.startsWith(t)) || (m.contraparte_cuenta || '').endsWith(t));
  }
  const filtered = () => D.movs.filter((m) => (!ui.mes || m.fecha.slice(0, 7) === ui.mes) && (ui.q ? matches(m, ui.q) : m.estado === ui.estado));

  /* ---------- Vistas ---------- */
  const TABS = [['movimientos', 'Movimientos', 'list'], ['extractos', 'Extractos', 'upload'], ['proveedores', 'Proveedores', 'building'], ['ajustes', 'Ajustes', 'sliders']];
  const view = () => {
    if (!D.loaded) {
      if (D.error) return `${G().aTop('Finanzas', 'Movimientos')}<div class="card empty"><p class="fin-warn">${ico('info')} ${e(D.error)}</p><button class="btn btn--ghost" data-fin="retry">Volver a intentar</button></div>`;
      if (!D.loading) refresh(); return `${G().aTop('Finanzas', 'Movimientos')}<div class="card empty"><p class="muted">Cargando finanzas…</p></div>`;
    }
    const pend = D.movs.filter((m) => m.estado === 'pendiente').length;
    const title = { movimientos: 'Movimientos', extractos: 'Extractos del banco', proveedores: 'Proveedores y lugares de compra', ajustes: 'Ajustes' }[ui.tab];
    const act = `<label class="btn btn--sm">${ico('upload')} Cargar extracto<input type="file" accept=".pdf,.csv,.xlsx,.xls,application/pdf,text/csv" data-fin-file multiple hidden></label>`;
    return `${G().aTop('Finanzas', title, act)}
      <div class="seg me-tabs" role="tablist">${TABS.map(([k, t, i]) => `<button role="tab" data-fin="tab" data-v="${k}" aria-pressed="${ui.tab === k}">${ico(i)} ${t}${k === 'movimientos' && pend ? ` · ${pend}` : ''}</button>`).join('')}</div>
      ${ui.busy ? `<div class="card fin-busy"><span class="fin-spin" aria-hidden="true"></span><b>${e(ui.busy)}</b></div>` : ''}
      ${ui.preview ? vPreview() : ''}
      ${{ movimientos: vMovs, extractos: vExtractos, proveedores: vProvs, ajustes: vAjustes }[ui.tab]()}`;
  };

  const months = () => [...new Set(D.movs.map((m) => m.fecha.slice(0, 7)))].sort().reverse();
  const mesTxt = (ym) => { const [y, mo] = ym.split('-'); return `${MESES[+mo - 1]} ${y}`; };
  function vMovs() {
    const list = filtered();
    const scope = D.movs.filter((m) => !ui.mes || m.fecha.slice(0, 7) === ui.mes);
    const tipoOf = (m) => cat(m.categoria_id)?.tipo;
    const ing = scope.filter((m) => m.estado === 'confirmado' && tipoOf(m) === 'ingreso').reduce((a, m) => a + m.importe, 0);
    const egr = scope.filter((m) => m.estado === 'confirmado' && tipoOf(m) === 'egreso').reduce((a, m) => a + m.importe, 0);
    const per = scope.filter((m) => m.estado === 'confirmado' && tipoOf(m) === 'personal').reduce((a, m) => a + m.importe, 0);
    const pend = scope.filter((m) => m.estado === 'pendiente').length;
    const nP = D.movs.filter((m) => m.estado === 'pendiente' && (!ui.mes || m.fecha.slice(0, 7) === ui.mes)).length;
    const nC = D.movs.filter((m) => m.estado === 'confirmado' && (!ui.mes || m.fecha.slice(0, 7) === ui.mes)).length;
    if (!D.movs.length) return `<div class="card empty"><span class="empty__ico">${ico('upload')}</span><h2 class="h3">Todavía no hay movimientos</h2><p class="muted">Arrastra aquí el extracto de tu banco (PDF, Excel o CSV) o usa «Cargar extracto» arriba. Cada pago se clasifica con una sugerencia que tú confirmas.</p></div>`;
    return `
      <section class="stats fin-stats">
        <div class="card stat"><span class="stat__k">Ingresos ${ico('download')}</span><span class="stat__v num">${money(ing)}</span><span class="stat__s">Confirmados</span></div>
        <div class="card stat"><span class="stat__k">Egresos ${ico('upload')}</span><span class="stat__v num">${money(Math.abs(egr))}</span><span class="stat__s">Confirmados</span></div>
        <div class="card stat"><span class="stat__k">Resultado ${ico('chart')}</span><span class="stat__v num">${money(ing + egr)}</span><span class="stat__s">Sin traspasos ni gastos personales</span></div>
        <div class="card stat"><span class="stat__k">Por revisar ${ico('info')}</span><span class="stat__v num">${pend}</span><span class="stat__s">Personal / retiros: ${money(Math.abs(per))}</span></div>
      </section>
      <div class="fin-bar">
        <div class="seg" role="group" aria-label="Estado"><button data-fin="estado" data-v="pendiente" aria-pressed="${!ui.q && ui.estado === 'pendiente'}">Por revisar · ${nP}</button><button data-fin="estado" data-v="confirmado" aria-pressed="${!ui.q && ui.estado === 'confirmado'}">Confirmados · ${nC}</button></div>
        <select class="select fin-mes" data-fin-mes aria-label="Mes"><option value="">Todos los meses</option>${months().map((ym) => `<option value="${ym}"${ui.mes === ym ? ' selected' : ''}>${mesTxt(ym)}</option>`).join('')}</select>
        <span class="fin-q">${ico('search')}<input class="input" data-fin-q value="${e(ui.q)}" placeholder="Nombre, monto, 400-600, >1000, categoría o proveedor" aria-label="Buscar"></span>
      </div>
      ${list.length ? `<div class="card fin-list">${list.slice(0, 400).map(row).join('')}</div>${list.length > 400 ? `<p class="hint">Se muestran 400 de ${list.length}. Usa el buscador o elige un mes.</p>` : ''}`
        : `<div class="card empty"><p class="muted">${ui.q ? 'Nada coincide con la búsqueda.' : ui.estado === 'pendiente' ? 'No hay movimientos por revisar.' : 'Todavía no confirmaste movimientos.'}</p></div>`}`;
  }
  function row(m) {
    const p = prov(m.proveedor_id), c = cat(m.categoria_id);
    const s = m.estado === 'pendiente' ? suggest(m) : null;
    const who = p ? `<b>${e(p.apodo)}</b><small>${e(m.contraparte || '')}</small>` : `<b>${e(m.contraparte || (m.glosa || m.descripcion).slice(0, 48) || 'Sin nombre')}</b>${m.contraparte_cuenta ? `<small>Cuenta ${e(mask(m.contraparte_cuenta))}${m.contraparte_banco ? ` · ${e(m.contraparte_banco)}` : ''}</small>` : ''}`;
    const sp = s && prov(s.provId);
    const right = m.estado === 'confirmado'
      ? `<span class="fin-cat">${e(catName(c) || 'Sin categoría')}</span><button class="linkbtn" data-fin="edit" data-id="${m.id}">Cambiar</button>`
      : `${s && s.catId ? `<span class="fin-sug"><b>${e(catName(cat(s.catId)))}</b> <span class="fin-conf">${s.conf}%</span><small>${e(s.why.join(' · '))}</small></span>` : `<span class="fin-sug muted">${sp ? `${e(sp.apodo)}: sin categoría` : 'Sin sugerencia'}</span>`}
         <span class="fin-acts">${s && s.catId ? `<button class="btn btn--sm" data-fin="ok" data-id="${m.id}">${ico('check')} Confirmar</button>` : ''}<button class="btn btn--ghost btn--sm" data-fin="edit" data-id="${m.id}">${s && s.catId ? 'Corregir' : 'Clasificar'}</button></span>`;
    return `<article class="fin-row${m.descuadre ? ' is-warn' : ''}">
      <div class="fin-row__d"><b>${fmtD(m.fecha)}</b><small>${e(m.hora.slice(0, 5))}</small></div>
      <div class="fin-row__w">${who}${m.glosa ? `<span class="fin-glosa">${e(m.glosa)}</span>` : ''}${m.descuadre ? `<span class="fin-warn">${ico('info')} El saldo de esta línea no cuadra con la anterior</span>` : ''}</div>
      <div class="fin-row__a ${m.importe < 0 ? 'neg' : 'pos'}">${m.importe < 0 ? '−' : '+'}${money(Math.abs(m.importe)).replace('Bs ', 'Bs ')}<small>${e(m.banco)}</small></div>
      <div class="fin-row__c">${right}</div>
    </article>`;
  }

  function vPreview() {
    const P = ui.preview;
    return `<section class="card fin-prev">
      ${P.items.map((it, k) => `<div class="fin-prev__i">
        <div><b>${e(it.file)}</b><span class="muted">${it.error ? '' : `${e(it.r.banco)}${it.r.cuenta ? ` · cuenta ${e(mask(it.r.cuenta))}` : ''} · ${fmtD(it.r.desde)} al ${fmtD(it.r.hasta)}`}</span></div>
        ${it.error ? `<p class="fin-warn">${ico('info')} ${e(it.error)}</p>` : `
        <ul class="fin-prev__n">
          <li><b>${it.r.movimientos.length}</b> movimientos leídos</li>
          <li><b>${it.nuevos}</b> nuevos${it.r.movimientos.length - it.nuevos ? `, ${it.r.movimientos.length - it.nuevos} ya estaban cargados` : ''}</li>
          <li>Saldo inicial <b>${it.r.saldoInicial == null ? '-' : money(it.r.saldoInicial)}</b>, saldo final <b>${it.r.saldoFinal == null ? '-' : money(it.r.saldoFinal)}</b></li>
        </ul>
        ${it.dup ? `<p class="fin-warn">${ico('info')} Este extracto ya se cargó el ${fmtD(it.dup.creado)}.</p>` : ''}
        ${it.r.descuadres ? `<p class="fin-warn">${ico('info')} ${it.r.descuadres === 1 ? 'Hay 1 línea' : `Hay ${it.r.descuadres} líneas`} donde el saldo no cuadra con el movimiento anterior. Se marcarán para revisar.</p>` : `<p class="fin-ok">${ico('check')} Los saldos cuadran línea por línea.</p>`}`}
      </div>`).join('')}
      <div class="fin-prev__f"><button class="btn btn--ghost" data-fin="prev-x">Descartar</button>${P.items.some((it) => !it.error && it.nuevos) ? `<button class="btn" data-fin="prev-ok">${ico('check')} Guardar ${P.items.reduce((a, it) => a + (it.error ? 0 : it.nuevos), 0)} movimientos</button>` : ''}</div>
    </section>`;
  }

  function vExtractos() {
    return `<label class="drop fin-drop">${ico('upload')}<b>${e(ui.busy || 'Cargar extractos del banco')}</b><span>Arrastra aquí los archivos o tócalo para elegirlos. PDF de la banca por internet, Excel o CSV.</span><input type="file" accept=".pdf,.csv,.xlsx,.xls" data-fin-file multiple hidden></label>
      ${D.extractos.length ? `<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>Banco</th><th>Cuenta</th><th>Periodo</th><th class="r">Movimientos</th><th class="r">Saldo final</th><th>Control</th><th>Cargado</th></tr></thead><tbody>
        ${D.extractos.map((x) => `<tr><td>${e(x.banco)}</td><td>${e(mask(x.cuenta))}</td><td>${fmtD(x.desde)} al ${fmtD(x.hasta)}</td><td class="r">${x.nuevos} de ${x.movimientos}</td><td class="r">${x.saldo_final == null ? '-' : money(x.saldo_final)}</td><td>${x.descuadres ? `<span class="fin-warn">${x.descuadres} sin cuadrar</span>` : 'Cuadra'}</td><td>${fmtD(x.creado)}</td></tr>`).join('')}
      </tbody></table></div>` : ''}`;
  }

  function vProvs() {
    return `<div class="fin-bar"><button class="btn btn--sm" data-fin="prov-new">${ico('plus')} Nuevo proveedor</button></div>
      ${D.provs.length ? `<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>Apodo</th><th>Qué se compra</th><th>Categoría</th><th>Cuentas</th><th>Nombres en el banco</th><th class="r">Usos</th><th></th></tr></thead><tbody>
        ${D.provs.map((p) => `<tr><td><b>${e(p.apodo)}</b></td><td>${e(p.detalle)}</td><td>${e(catName(cat(p.categoria_id)))}</td><td>${(p.cuentas || []).map((a) => e(mask(a))).join(', ')}</td><td class="muted">${(p.nombres || []).map(e).join(' · ')}</td><td class="r">${p.usos}</td><td><button class="linkbtn" data-fin="prov-edit" data-id="${p.id}">Editar</button></td></tr>`).join('')}
      </tbody></table></div>` : `<div class="card empty"><p class="muted">La primera vez que clasifiques un pago a una cuenta nueva, le pones un apodo y qué compras ahí. Desde entonces se sugiere solo.</p></div>`}`;
  }

  function vAjustes() {
    const groups = [['egreso', 'Egresos'], ['ingreso', 'Ingresos'], ['traspaso', 'Traspasos (ni ingreso ni egreso)'], ['personal', 'Personal / retiro del dueño']];
    return `<div class="grid-2 fin-aj"><div class="fin-col">
      <section class="card pad"><div class="panel-head"><h2 class="h3">Mis cuentas</h2><button class="btn btn--ghost btn--sm" data-fin="cta-new">${ico('plus')} Agregar</button></div>
        <p class="hint">Los pagos entre estas cuentas se marcan como traspaso. Se agregan solas al cargar un extracto.</p>
        ${D.cuentas.length ? `<ul class="fin-ctas">${D.cuentas.map((c) => `<li><b>${e(c.banco)}</b> ${e(mask(c.numero))}<span class="muted">${e(c.alias)}</span><button class="linkbtn" data-fin="cta-rm" data-id="${c.id}">Quitar</button></li>`).join('')}</ul>` : '<p class="muted">Todavía no hay cuentas.</p>'}
      </section>
      <section class="card pad"><div class="panel-head"><h2 class="h3">Palabras de la glosa</h2></div>
        <p class="hint">Si la glosa del banco trae una de estas palabras, se sugiere su categoría aunque el proveedor diga otra cosa. Se aprenden al corregir.</p>
        <p class="fin-words">${D.palabras.slice().sort((a, b) => a.palabra.localeCompare(b.palabra)).map((w) => `<span>${e(w.palabra)} <small>${e(cat(w.categoria_id)?.nombre || '')}</small></span>`).join('')}</p>
      </section>
      </div>
      <section class="card pad"><div class="panel-head"><h2 class="h3">Categorías</h2><button class="btn btn--ghost btn--sm" data-fin="cat-new">${ico('plus')} Nueva</button></div>
        ${groups.map(([t, lbl]) => `<h3 class="fin-cg">${lbl}</h3><ul class="fin-cats">${D.cats.filter((c) => c.tipo === t).map((c) => `<li${c.activo ? '' : ' class="muted"'}>${e(catName(c))}<button class="linkbtn" data-fin="cat-edit" data-id="${c.id}">Editar</button></li>`).join('')}</ul>`).join('')}
      </section>
    </div>`;
  }

  /* ---------- Formularios ---------- */
  const catOptions = (sel, importe) => {
    const groups = [['egreso', 'Egresos'], ['ingreso', 'Ingresos'], ['traspaso', 'Traspasos'], ['personal', 'Personal']];
    return groups.map(([t, l]) => { const cs = D.cats.filter((c) => c.tipo === t && c.activo && (importe == null || typeOk(c, importe))); return cs.length ? `<optgroup label="${l}">${cs.map((c) => `<option value="${c.id}"${c.id === sel ? ' selected' : ''}>${e(catName(c))}</option>`).join('')}</optgroup>` : ''; }).join('');
  };
  function editMov(m) {
    const s = suggest(m) || {}; const fp = findProvider(m);
    const curProv = m.proveedor_id || s.provId || '';
    const words = [...new Set(tokens(m.glosa))].filter((w) => w.length > 2);
    G().openModal({ title: m.importe < 0 ? 'Clasificar egreso' : 'Clasificar ingreso', submit: 'Confirmar',
      body: `<p class="fin-mhead"><b>${m.importe < 0 ? '−' : '+'}${money(Math.abs(m.importe))}</b> · ${fmtD(m.fecha)}<br><span class="muted">${e(m.contraparte || m.descripcion)}${m.contraparte_cuenta ? ` · cuenta ${e(mask(m.contraparte_cuenta))}` : ''}</span>${m.glosa ? `<br><span class="muted">Glosa: ${e(m.glosa)}</span>` : ''}</p>
        <div class="field"><label for="fCat">Categoría</label><select id="fCat" name="cat" class="select" required><option value="">Elegir…</option>${catOptions(m.categoria_id || s.catId, m.importe)}</select></div>
        <div class="field"><label for="fProv">Proveedor o lugar</label><select id="fProv" name="prov" class="select"><option value="">Sin proveedor</option><option value="__new"${!curProv && (m.contraparte_cuenta || m.contraparte) ? ' selected' : ''}>Nuevo proveedor…</option>${D.provs.map((p) => `<option value="${p.id}"${p.id === curProv ? ' selected' : ''}>${e(p.apodo)}</option>`).join('')}</select></div>
        <div class="fin-new" data-fin-new ${!curProv && (m.contraparte_cuenta || m.contraparte) ? '' : 'hidden'}>
          <div class="field"><label for="fAp">Apodo</label><input id="fAp" name="apodo" class="input" placeholder="Ej.: Doña Lidia, mercado" value="${e(fp ? '' : '')}"></div>
          <div class="field"><label for="fDet">Qué compras ahí</label><input id="fDet" name="detalle" class="input" placeholder="Ej.: verduras"></div>
        </div>
        ${words.length ? `<div class="field"><label for="fW">Aprender palabra de la glosa</label><select id="fW" name="palabra" class="select"><option value="">No aprender</option>${words.map((w) => `<option>${e(w)}</option>`).join('')}</select><span class="hint">La próxima vez que la glosa diga esa palabra se sugiere esta categoría.</span></div>` : ''}
        <div class="field"><label for="fNota">Nota</label><input id="fNota" name="nota" class="input" value="${e(m.nota)}"></div>`,
      onSubmit: (fd) => {
        const catId = String(fd.get('cat') || ''); if (!catId) { G().toast('Elige una categoría', 'info'); return false; }
        let provSel = String(fd.get('prov') || ''); const apodo = String(fd.get('apodo') || '').trim();
        if (provSel === '__new' && !apodo) { G().toast('Ponle un apodo al proveedor', 'info'); return false; }
        save(m, { catId, provSel, apodo, detalle: String(fd.get('detalle') || '').trim(), palabra: String(fd.get('palabra') || ''), nota: String(fd.get('nota') || '').trim() });
      } });
  }
  async function save(m, { catId, provSel, apodo, detalle, palabra, nota }) {
    try {
      let provId = provSel && provSel !== '__new' ? provSel : null;
      const nameN = m.contraparte ? m.contraparte.trim() : '';
      if (provSel === '__new') {
        const row = must(await sb().from('fin_proveedores').insert({ apodo, detalle, cuentas: m.contraparte_cuenta ? [digits(m.contraparte_cuenta)] : [], nombres: nameN ? [nameN] : [], categoria_id: catId, usos: 1 }).select().single());
        provId = row.id;
      } else if (provId) {
        const p = prov(provId); const cuentas = new Set(p.cuentas || []), nombres = new Set(p.nombres || []);
        if (m.contraparte_cuenta) cuentas.add(digits(m.contraparte_cuenta)); if (nameN && nameScore([...nombres], nameN) < 0.67) nombres.add(nameN);
        // Si se corrige la categoría, el proveedor aprende la nueva
        must(await sb().from('fin_proveedores').update({ cuentas: [...cuentas], nombres: [...nombres], categoria_id: catId, usos: (p.usos || 0) + 1 }).eq('id', provId));
      }
      if (palabra) {
        const w = D.palabras.find((x) => x.palabra === palabra);
        must(await sb().from('fin_palabras').upsert({ palabra, categoria_id: catId, peso: w && w.categoria_id === catId ? w.peso + 1 : 2, actualizado: new Date().toISOString() }));
      }
      must(await sb().from('fin_movimientos').update({ categoria_id: catId, proveedor_id: provId, estado: 'confirmado', nota }).eq('id', m.id));
      G().toast('Movimiento confirmado'); await refresh();
    } catch (er) { G().toast(er.message || 'No se pudo guardar', 'info'); }
  }
  async function confirmSuggestion(m) {
    const s = suggest(m); if (!s || !s.catId) return;
    await save(m, { catId: s.catId, provSel: s.provId || '', apodo: '', detalle: '', palabra: '', nota: m.nota || '' });
  }
  function editProv(p) {
    G().openModal({ title: p ? 'Editar proveedor' : 'Nuevo proveedor', submit: 'Guardar',
      body: `<div class="field"><label for="pAp">Apodo</label><input id="pAp" name="apodo" class="input" required value="${e(p?.apodo || '')}" placeholder="Ej.: Doña Lidia, mercado"></div>
        <div class="field"><label for="pDet">Qué se compra</label><input id="pDet" name="detalle" class="input" value="${e(p?.detalle || '')}" placeholder="Ej.: verduras"></div>
        <div class="field"><label for="pCat">Categoría habitual</label><select id="pCat" name="cat" class="select"><option value="">Sin categoría</option>${catOptions(p?.categoria_id)}</select></div>
        <div class="field"><label for="pCtas">Números de cuenta</label><input id="pCtas" name="cuentas" class="input" value="${e((p?.cuentas || []).join(', '))}" placeholder="Separados por coma"></div>
        <div class="field"><label for="pNom">Nombres como aparecen en el banco</label><input id="pNom" name="nombres" class="input" value="${e((p?.nombres || []).join(', '))}" placeholder="Separados por coma"><span class="hint">Se reconocen aunque el banco cambie el orden de los nombres.</span></div>`,
      onSubmit: (fd) => {
        const row = { apodo: String(fd.get('apodo') || '').trim(), detalle: String(fd.get('detalle') || '').trim(), categoria_id: String(fd.get('cat') || '') || null,
          cuentas: String(fd.get('cuentas') || '').split(',').map(digits).filter(Boolean), nombres: String(fd.get('nombres') || '').split(',').map((s) => s.trim()).filter(Boolean) };
        if (!row.apodo) { G().toast('El apodo es obligatorio', 'info'); return false; }
        (p ? sb().from('fin_proveedores').update(row).eq('id', p.id) : sb().from('fin_proveedores').insert(row)).then((r) => { must(r); G().toast('Proveedor guardado'); return refresh(); }).catch((er) => G().toast(er.message, 'info'));
      } });
  }
  function editCat(c) {
    G().openModal({ title: c ? 'Editar categoría' : 'Nueva categoría', submit: 'Guardar',
      body: `<div class="field"><label for="cTipo">Tipo</label><select id="cTipo" name="tipo" class="select">${[['egreso', 'Egreso'], ['ingreso', 'Ingreso'], ['traspaso', 'Traspaso'], ['personal', 'Personal']].map(([k, l]) => `<option value="${k}"${c?.tipo === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="cGr">Grupo (opcional)</label><input id="cGr" name="grupo" class="input" value="${e(c?.grupo || '')}" placeholder="Ej.: Insumos"></div>
        <div class="field"><label for="cNom">Nombre</label><input id="cNom" name="nombre" class="input" required value="${e(c?.nombre || '')}"></div>
        ${c ? `<label class="check"><input type="checkbox" name="activo"${c.activo ? ' checked' : ''}> Activa</label>` : ''}`,
      onSubmit: (fd) => {
        const row = { tipo: String(fd.get('tipo')), grupo: String(fd.get('grupo') || '').trim(), nombre: String(fd.get('nombre') || '').trim() };
        if (c) row.activo = fd.get('activo') === 'on'; else row.orden = 100 + D.cats.length;
        if (!row.nombre) { G().toast('Escribe un nombre', 'info'); return false; }
        (c ? sb().from('fin_categorias').update(row).eq('id', c.id) : sb().from('fin_categorias').insert(row)).then((r) => { must(r); G().toast('Categoría guardada'); return refresh(); }).catch((er) => G().toast(er.message, 'info'));
      } });
  }

  /* ---------- Carga de archivos ---------- */
  let pdfP = null;
  const blobURL = async (src, type) => URL.createObjectURL(new Blob([await (await fetch(src)).arrayBuffer()], { type }));
  const getPdf = () => (pdfP ||= (async () => { await G().loadScript('assets/vendor/pdf.min.js'); const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = new URL('assets/vendor/pdf.worker.min.js', location.href).href; return lib; })().catch((er) => { pdfP = null; throw er; }));
  const withTimeout = (p, ms, msg) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error(msg)), ms))]);
  async function readFile(file) {
    if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') return withTimeout(LX().parsePdf(new Uint8Array(await file.arrayBuffer()), await getPdf()), 90000, 'El PDF tardó demasiado en leerse. Prueba de nuevo o descárgalo otra vez desde la banca.');
    if (/\.csv$/i.test(file.name) || file.type === 'text/csv') return LX().parseCsv(await file.text(), file.name);
    if (/\.xlsx?$/i.test(file.name)) {
      await G().loadScript('assets/vendor/xlsx.full.min.js');
      const wb = window.XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true });
      const rows = window.XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
      return LX().parseRows(rows, file.name);
    }
    throw new Error('Formato no soportado: usa PDF, Excel o CSV.');
  }
  async function handleFiles(files) {
    ui.busy = 'Leyendo…'; ui.preview = null; ui.tab = ui.tab === 'movimientos' || ui.tab === 'extractos' ? ui.tab : 'extractos'; G().rerender();
    const items = [];
    for (const [n, file] of files.entries()) {
      ui.busy = files.length > 1 ? `Leyendo ${n + 1} de ${files.length}: ${file.name}` : `Leyendo ${file.name}…`; G().toast(ui.busy, 'download');
      try {
        const r = await readFile(file);
        const huellas = r.movimientos.map((m) => m.huella);
        const known = new Set();
        for (let i = 0; i < huellas.length; i += 80) { const got = must(await sb().from('fin_movimientos').select('huella').in('huella', huellas.slice(i, i + 80))); got.forEach((g) => known.add(g.huella)); }
        const hx = LX().hash(huellas.join(','));
        const dup = D.extractos.find((x) => x.huella === hx);
        items.push({ file: file.name, r, hx, dup, known, nuevos: r.movimientos.filter((m) => !known.has(m.huella)).length });
      } catch (er) { console.error(er); items.push({ file: file.name, error: er.message || 'No se pudo leer el archivo' }); }
    }
    ui.busy = ''; ui.preview = { items }; G().rerender();
  }
  async function savePreview() {
    const P = ui.preview; if (!P) return;
    try {
      let total = 0;
      for (const it of P.items) {
        if (it.error || !it.nuevos) continue;
        const r = it.r;
        if (r.cuenta && !D.cuentas.some((c) => acctMatch(c.numero, r.cuenta))) must(await sb().from('fin_cuentas').upsert({ banco: r.banco, numero: digits(r.cuenta), alias: r.titular || '' }, { onConflict: 'numero' }));
        const x = it.dup || must(await sb().from('fin_extractos').insert({ banco: r.banco, cuenta: digits(r.cuenta || ''), desde: r.desde, hasta: r.hasta, saldo_inicial: r.saldoInicial, saldo_final: r.saldoFinal, archivo: it.file, huella: it.hx, movimientos: r.movimientos.length, nuevos: it.nuevos, descuadres: r.descuadres }).select().single());
        const rows = r.movimientos.filter((m) => !it.known.has(m.huella)).map((m) => ({ extracto_id: x.id, banco: r.banco, cuenta: digits(r.cuenta || ''), fecha: m.fecha, hora: m.hora, importe: m.importe, saldo: m.saldo, glosa: m.glosa, descripcion: m.descripcion,
          contraparte: m.contraparte, contraparte_cuenta: digits(m.contraparteCuenta), contraparte_banco: m.contraparteBanco, huella: m.huella, descuadre: m.descuadre }));
        for (let i = 0; i < rows.length; i += 200) must(await sb().from('fin_movimientos').upsert(rows.slice(i, i + 200), { onConflict: 'huella', ignoreDuplicates: true }));
        total += rows.length;
      }
      ui.preview = null; ui.tab = 'movimientos'; ui.estado = 'pendiente';
      G().toast(`${total} movimientos guardados. Revisa y confirma las sugerencias.`); await refresh();
    } catch (er) { console.error(er); G().toast(er.message || 'No se pudo guardar el extracto', 'info'); }
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-fin]'); if (!el) return;
    const k = el.dataset.fin, id = el.dataset.id, m = D.movs.find((x) => x.id === id);
    if (k === 'tab') { ui.tab = el.dataset.v; G().rerender(); }
    if (k === 'retry') { D.error = ''; refresh(); G().rerender(); }
    if (k === 'estado') { ui.estado = el.dataset.v; ui.q = ''; G().rerender(); }
    if (k === 'ok' && m) confirmSuggestion(m);
    if (k === 'edit' && m) editMov(m);
    if (k === 'prev-x') { ui.preview = null; G().rerender(); }
    if (k === 'prev-ok') savePreview();
    if (k === 'prov-new') editProv(null);
    if (k === 'prov-edit') editProv(prov(id));
    if (k === 'cat-new') editCat(null);
    if (k === 'cat-edit') editCat(cat(id));
    if (k === 'cta-rm') sb().from('fin_cuentas').delete().eq('id', id).then((r) => { must(r); return refresh(); }).catch((er) => G().toast(er.message, 'info'));
    if (k === 'cta-new') G().openModal({ title: 'Agregar cuenta propia', submit: 'Agregar',
      body: '<div class="field"><label for="aB">Banco</label><input id="aB" name="banco" class="input" required></div><div class="field"><label for="aN">Número de cuenta</label><input id="aN" name="numero" class="input" inputmode="numeric" required></div><div class="field"><label for="aT">Titular (opcional)</label><input id="aT" name="alias" class="input"></div>',
      onSubmit: (fd) => { const numero = digits(fd.get('numero')); if (!numero) { G().toast('Escribe el número de cuenta', 'info'); return false; }
        sb().from('fin_cuentas').upsert({ banco: String(fd.get('banco') || '').trim(), numero, alias: String(fd.get('alias') || '').trim() }, { onConflict: 'numero' }).then((r) => { must(r); return refresh(); }).catch((er) => G().toast(er.message, 'info')); } });
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.matches('[data-fin-file]') && t.files.length) { handleFiles([...t.files]); t.value = ''; }
    if (t.matches('[data-fin-mes]')) { ui.mes = t.value; G().rerender(); }
    if (t.id === 'fProv') { const box = document.querySelector('[data-fin-new]'); if (box) box.hidden = t.value !== '__new'; }
  });
  // Arrastrar y soltar el extracto sobre la pantalla de Finanzas (sin que el navegador abra el PDF)
  const onFin = () => /admin-finanzas/.test(location.hash);
  ['dragenter', 'dragover'].forEach((t) => addEventListener(t, (ev) => { if (!onFin() || !ev.dataTransfer || ![...ev.dataTransfer.types].includes('Files')) return; ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; document.body.classList.add('fin-dragging'); }));
  ['dragleave', 'dragend'].forEach((t) => addEventListener(t, (ev) => { if (t === 'dragleave' && ev.relatedTarget) return; document.body.classList.remove('fin-dragging'); }));
  addEventListener('drop', (ev) => { if (!onFin()) return; ev.preventDefault(); document.body.classList.remove('fin-dragging'); const fs = [...(ev.dataTransfer?.files || [])]; if (fs.length) handleFiles(fs); });
  let qT = 0;
  document.addEventListener('input', (ev) => {
    if (!ev.target.matches('[data-fin-q]')) return;
    clearTimeout(qT); const v = ev.target.value;
    qT = setTimeout(() => { ui.q = v; G().rerender(); const i = document.querySelector('[data-fin-q]'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } }, 250);
  });

  window.GeradFin = { view, badge: () => D.movs.filter((m) => m.estado === 'pendiente').length, suggest, _D: D };
  if (/admin-finanzas/.test(location.hash) && G()) setTimeout(() => G().rerender(), 0); // el panel se dibujó antes de cargar este archivo
})();
