/* ==========================================================================
   GERAD · Finanzas · Lector de extractos bancarios
   Lee PDF (Ganadero, Económico, Mercantil Santa Cruz, IDEPRO, BCP, BancoSol y formatos
   parecidos con columnas Fecha / Descripción / Débito-Crédito o Monto / Saldo), CSV y Excel.
   Devuelve { banco, cuenta, desde, hasta, saldoInicial, saldoFinal, movimientos[], descuadres }.
   Cada movimiento: { fecha (AAAA-MM-DD), hora, importe (+/-), saldo, descripcion, glosa,
   contraparte, contraparteCuenta, contraparteBanco, huella, descuadre }.
   ========================================================================== */
(function (root) {
  'use strict';

  /* ---------- Utilidades ---------- */
  const MES = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, jan: 1, apr: 4, aug: 8, dec: 12 };
  const RX_DATE = /^(\d{1,2})[\/\-.]([A-Za-zÁÉÍÓÚáéíóú]{3}|\d{1,2})[\/\-.](\d{2,4})$/;
  const RX_TIME = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
  const RX_MONEY = /^[+\-−]?\s*(?:Bs\.?\s*)?[+\-−]?\d{1,3}(?:[.,\s]\d{3})*(?:[.,]\d{2})$|^[+\-−]?\s*(?:Bs\.?\s*)?[+\-−]?\d+(?:[.,]\d{2})$/i;
  const NOISE = /p[áa]gina\s*\d|page \d|www\.|supervisad|sujeta a verificaci|fonosol|carece de valor|sin valor legal|información del extracto|^\d{1,2} de \w+ de \d{4}|santa cruz: \d|la paz: \d|tarija: \d|oruro: \d/i;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const digits = (s) => String(s || '').replace(/\D/g, '');

  const parseDate = (t) => {
    const m = RX_DATE.exec(String(t).trim()); if (!m) return null;
    let d = +m[1], mo = /\d/.test(m[2]) ? +m[2] : MES[norm(m[2]).slice(0, 3)], y = +m[3];
    if (!mo) return null; if (y < 100) y += 2000;
    if (mo > 12 && d <= 12) [d, mo] = [mo, d];
    if (d < 1 || d > 31 || mo < 1 || mo > 12) return null;
    return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };
  const parseMoney = (raw) => {
    let s = String(raw).replace(/Bs\.?/gi, '').replace(/−/g, '-').replace(/\s/g, '');
    let neg = /^-|-$/.test(s) || /^\+?-/.test(s); s = s.replace(/[+\-]/g, '');
    const lastDot = s.lastIndexOf('.'), lastCom = s.lastIndexOf(',');
    const dec = Math.max(lastDot, lastCom);
    if (dec >= 0 && s.length - dec - 1 === 2) s = s.slice(0, dec).replace(/[.,]/g, '') + '.' + s.slice(dec + 1);
    else s = s.replace(/[.,]/g, '');
    const n = parseFloat(s); if (!isFinite(n)) return null;
    return Math.round((neg ? -n : n) * 100) / 100;
  };
  const r2 = (n) => Math.round(n * 100) / 100;
  const hash = (str) => { // FNV-1a 64 en dos mitades, suficiente para detectar duplicados
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822519) >>> 0; }
    return h1.toString(36) + h2.toString(36);
  };

  /* ---------- Bancos conocidos ---------- */
  const BANKS = [
    ['Banco Ganadero', /banco ganadero|ganam[oó]vil/i],
    ['Banco Económico', /baneco|banco econ[oó]mico/i],
    ['BancoSol', /bancosol|banco sol\b|solnet/i],
    ['Banco Mercantil Santa Cruz', /mercantil santa cruz|makrobanx/i],
    ['IDEPRO', /idepro/i],
    ['Banco de Crédito (BCP)', /bcp|banco de cr[eé]dito|extracto de cuenta por mes/i],
    ['Banco Unión', /banco uni[oó]n/i], ['Banco Nacional de Bolivia', /banco nacional de bolivia|bnb/i],
    ['Banco Bisa', /banco bisa/i], ['Banco FIE', /banco fie/i], ['Banco Fassil', /fassil/i], ['Banco Prodem', /prodem/i],
  ];
  const BANK_WORDS = /^(banco (nacional de bolivia( s\.a\.)?|de credito|ganadero|economico|union|bisa|fie|solidario|mercantil santa cruz|sol|fortaleza|prodem|pyme)|idepro ifd|linkser s\.a\.|adm tarjetas de credito a\.t\.c\.|billetera|bcp)/i;
  // Señales propias de cada extracto (no los nombres de bancos que aparecen en los movimientos)
  const SIGN = [
    ['Banco Ganadero', /banco ganadero s\.a\. - ganam|verificaci[oó]n del banco ganadero/i],
    ['BancoSol', /bancosol\.com|fonosol/i], ['Banco Económico', /baneco\.com|premium digital/i],
    ['Banco Mercantil Santa Cruz', /makrobanx|bank statement\s+banco mercantil/i], ['IDEPRO', /idepro digital|app\/techreo/i],
    ['Banco de Crédito (BCP)', /extracto de cuenta por mes|bcp\.com/i],
  ];
  const detectBank = (text, head) => { for (const [n, rx] of SIGN) if (rx.test(text)) return n; for (const [n, rx] of BANKS) if (rx.test(head || text.slice(0, 600))) return n; return 'Banco'; };

  /* ---------- Contraparte y glosa a partir de la descripción ---------- */
  const SKIP_GLOSA = /^(sin referencia|sin glosa|sin concepto|transferencia qr|transferencia|bm qr interbancaria|interbancaria)$/i;
  function counterpart(lines, bank) {
    const L = lines.map(clean).filter(Boolean); const all = clean(L.join(' '));
    const out = { contraparte: '', contraparteCuenta: '', contraparteBanco: '', glosa: '' };
    let m;
    // Ganadero: TRANSF. QR ACH Nro. N / banco / cuenta / nombre / glosa
    if (L.length >= 4 && /^TRANSF\.( QR)? ACH Nro\./i.test(L[0])) {
      out.contraparteBanco = L[1]; out.contraparteCuenta = digits(L[2]); out.contraparte = L[3]; out.glosa = L.slice(4).join(' ');
    } else if ((m = /^D[ée]bito Transf\. ACH \d+ (.+?) (\d{6,}) (.+)$/i.exec(all))) {
      out.contraparteBanco = m[1]; out.contraparteCuenta = m[2]; out.contraparte = m[3]; out.glosa = m[3];
    } else if ((m = /^Transferencia (a|de) (\d{5,})\.?$/i.exec(L[0] || ''))) {
      out.contraparteCuenta = m[2]; out.contraparteBanco = bank; out.contraparte = L[1] || ''; out.glosa = L.slice(2).join(' ');
    } else if ((m = /(Remitente|Beneficiario):\s*(.+?)\s+Cuenta:\s*([\d\-]+)\s+Banco:\s*(?:\w+\s*-\s*)?(.+?)\s+Glosa:\s*(.*)$/i.exec(all))) {
      out.contraparte = m[2]; out.contraparteCuenta = digits(m[3]); out.contraparteBanco = m[4]; out.glosa = m[5];
    } else if ((m = /(Remitente|Beneficiario):\s*([\d\-]{6,})\s+(.+?)(?:\s+Glosa:\s*(.*))?$/i.exec(all))) {
      out.contraparteCuenta = digits(m[2]); out.contraparte = m[3]; out.glosa = m[4] || ''; out.contraparteBanco = bank;
    } else if ((m = /Empresa:\s*(\S+)/i.exec(all))) {
      out.contraparte = m[1]; out.glosa = all;
    } else if ((m = /Nota:\s*(?:--\s*)?(?:BWeb:\s*|TRASP\.CTAS\.TERCEROS\s+)?(.+?)\s*\(([^)]+)\)\s*(.*)$/i.exec(all))) {
      out.contraparte = m[1].replace(/</g, 'Ñ'); out.contraparteBanco = m[2]; out.glosa = m[3];
    } else if ((m = /Nota:\s*TRASP\.CTAS\.TERCEROS\s+(.+)$/i.exec(all))) {
      out.contraparte = m[1].replace(/</g, 'Ñ'); out.contraparteBanco = bank;
    } else if ((m = /\s-\s/.test(all) && all.split(/\s+-\s+/))) {
      // BCP: «Transferencia Qr Bm Qr Glosa - Banco X - Nombre - Cuenta»
      const parts = m.map(clean); const acct = parts.findIndex((p) => /^[\d\-\s]{7,}$/.test(p));
      const bi = parts.findIndex((p, i) => i > 0 && BANK_WORDS.test(p));
      if (acct > 0) { out.contraparteCuenta = digits(parts[acct]); out.contraparte = parts[acct - 1]; out.contraparteBanco = bi > 0 ? parts[bi] : ''; }
      out.glosa = parts[0].replace(/^(transferencia\s+)?(qr\s+)?(bm\s+)?(ach\s+)?(qr\s+)?/i, '').replace(/^interbancaria$/i, '');
      if (!out.contraparte && bi > 0) out.contraparte = parts[bi + 1] || '';
    } else if ((m = /\b(?:A|De):\s*(\d{7,})\s+(.+)$/i.exec(all))) {
      out.contraparteCuenta = m[1]; out.contraparte = m[2]; out.glosa = all.slice(0, all.search(/\b(?:A|De):/i)).replace(/^transferencia\s+qr\s*/i, '');
    } else if ((m = /\bACH\s+(\d{7,})\s+(.+)$/i.exec(all))) {
      out.contraparteCuenta = m[1]; out.contraparte = m[2];
    } else if ((m = /^(?:PAGO POS|COMPRA|POS)\s+(.+?)(?:\s+Tarj:|\s+\d{4,}|$)/i.exec(all))) {
      out.contraparte = m[1]; out.glosa = all;
    } else {
      out.glosa = all;
    }
    out.contraparte = clean(out.contraparte); out.contraparteBanco = clean(out.contraparteBanco);
    // la glosa sin las palabras de trámite del banco (BM, ACH, QR, Interbancaria…)
    out.glosa = clean(out.glosa.replace(/\b(bm|ach|qr|bcp|interbancaria|bweb:?)\b/gi, ' ').replace(/^\s*(transferencia|transf\.?)\s*$/i, ''));
    if (SKIP_GLOSA.test(out.glosa)) out.glosa = '';
    return out;
  }

  /* ---------- Tabla a partir de los textos con posición ---------- */
  const HEAD = [
    ['date', /^(fecha( y hora)?|date)$/i], ['time', /^(hora|\+ora|time)$/i],
    ['desc', /^(descripci[oó]n( de la transacci[oó]n)?|description|detalle|concepto|glosa)$/i],
    ['debit', /^(d[ée]bito|debit|d[ée]bitos|cargo|retiros?)$/i], ['credit', /^(cr[ée]dito|credit|cr[ée]ditos|abono|dep[oó]sitos?)$/i],
    ['amount', /^(monto|importe|0onto)( \(bs\))?$/i], ['balance', /^(saldo|balance)( \(bs\))?$/i],
    ['skip', /^(oficina\/canal|transacci[oó]n|medio de atenci[oó]n|lugar|suc|agencia|1ro trn\.\/chetue|nro\.? doc|referencia|canal)$/i],
  ];
  function headerOf(lines) {
    for (const ln of lines) {
      const cols = [];
      ln.items.forEach((it) => { const h = HEAD.find(([, rx]) => rx.test(clean(it.s))); if (h) cols.push({ k: h[0], x: it.x, r: it.x + it.w, y: it.y }); });
      if (cols.some((c) => c.k === 'date') && cols.some((c) => c.k === 'balance') && (cols.some((c) => c.k === 'amount') || cols.some((c) => c.k === 'debit'))) return { y: ln.y, cols };
    }
    return null;
  }
  function toLines(items) {
    const sorted = items.slice().sort((a, b) => a.y - b.y || a.x - b.x); const lines = [];
    sorted.forEach((it) => { const ln = lines.length && Math.abs(lines[lines.length - 1].y - it.y) <= 2.5 ? lines[lines.length - 1] : null; if (ln) ln.items.push(it); else lines.push({ y: it.y, items: [it] }); });
    lines.forEach((ln) => ln.items.sort((a, b) => a.x - b.x));
    return lines;
  }

  function extractTable(pages) {
    // pages: [{ items: [{x,y,w,s}] }] con y creciendo hacia abajo
    let H = null; const out = []; let mode = null;
    pages.forEach((pg, pi) => {
      const lines = toLines(pg.items.filter((i) => !NOISE.test(i.s)));
      const h = headerOf(lines); if (h) H = h; if (!H) return;
      const C = H.cols; const descH = C.find((c) => c.k === 'desc'); const dateH = C.find((c) => c.k === 'date');
      const numH = C.filter((c) => ['debit', 'credit', 'amount', 'balance'].includes(c.k)).sort((a, b) => a.x - b.x);
      const firstNum = numH[0].x; const afterDesc = C.filter((c) => descH && c.x > descH.x && c.k === 'skip').map((c) => c.x);
      const descEnd = Math.min(firstNum - 25, ...afterDesc.map((x) => x - 45));
      const top = h ? h.y + 3 : -1e9;
      let body = lines.filter((l) => l.y > top);
      const stop = body.findIndex((l) => /^(saldo (inicial|final|actual|anterior)\b|retenciones judiciales|fondos reservados|cantidad d[ée]bitos|period summary|previous balance)/i.test(clean(l.items.map((i) => i.s).join(' '))));
      if (stop >= 0) body = body.slice(0, stop);
      // anclas: líneas con una fecha en la columna de fecha
      const anchors = [];
      body.forEach((l) => { const d = l.items.find((i) => i.x < (descH ? descH.x : firstNum) && parseDate(i.s.trim()) && Math.abs(i.x - dateH.x) < 70); if (d) anchors.push({ y: l.y, date: parseDate(d.s.trim()) }); });
      if (!anchors.length) { if (out.length && mode === 'top') body.forEach((l) => attach(out[out.length - 1], l)); return; }
      if (mode === null) { // ¿la descripción empieza arriba de la fecha (centrada) o en la misma línea?
        const pre = body.filter((l) => l.y < anchors[0].y - 1 && l.items.some((i) => isDesc(i)));
        mode = pre.length ? 'center' : 'top';
      }
      function isDesc(i) { return descH && i.x + 100 >= descH.x && i.x < descEnd; }
      function attach(row, l) {
        l.items.forEach((i) => {
          const s = i.s.trim(); if (!s) return;
          if (i.x >= firstNum - 60 && RX_MONEY.test(s)) row.money.push({ x: i.x + i.w / 2, v: parseMoney(s), raw: s });
          else if (!row.time && RX_TIME.test(s) && i.x < (descH ? descH.x : firstNum)) row.time = s.length === 5 ? s + ':00' : s;
          else if (isDesc(i)) { if (!row.descLines.length || Math.abs(row._ly - l.y) > 2.5) { row.descLines.push(s); row._ly = l.y; } else row.descLines[row.descLines.length - 1] += ' ' + s; }
        });
      }
      const rows = anchors.map((a) => ({ date: a.date, y: a.y, time: '', money: [], descLines: [], page: pi }));
      if (mode === 'top') {
        // líneas antes de la primera fecha: continúan la fila de la página anterior
        const prev = out[out.length - 1];
        body.forEach((l) => {
          let idx = -1; for (let k = 0; k < rows.length; k++) if (l.y >= rows[k].y - 2.5) idx = k;
          if (idx < 0) { if (prev && l.items.some(isDesc)) { const txt = l.items.filter(isDesc).map((i) => i.s.trim()).join(' '); if (!prev.descLines.join(' ').includes(txt)) attach(prev, l); } return; }
          const r = rows[idx]; const last = r._lastY ?? r.y;
          if (l.y - last > 40) return; // demasiado lejos: pie de página u otro bloque
          attach(r, l); r._lastY = l.y;
        });
      } else {
        // centrada: bloques separados por espacios mayores; cada bloque tiene una fecha
        const gaps = []; for (let k = 1; k < body.length; k++) gaps.push(body[k].y - body[k - 1].y);
        const med = gaps.slice().sort((a, b) => a - b)[Math.floor(gaps.length / 2)] || 10;
        let block = [], blocks = [];
        body.forEach((l, k) => { if (k && l.y - body[k - 1].y > med * 1.6) { blocks.push(block); block = []; } block.push(l); });
        if (block.length) blocks.push(block);
        blocks.forEach((b) => {
          const inA = rows.filter((r) => r.y >= b[0].y - 2.5 && r.y <= b[b.length - 1].y + 2.5);
          if (inA.length === 1) b.forEach((l) => attach(inA[0], l));
          else if (inA.length > 1) b.forEach((l) => { let best = inA[0]; inA.forEach((r) => { if (Math.abs(r.y - l.y) < Math.abs(best.y - l.y)) best = r; }); attach(best, l); });
        });
      }
      rows.forEach((r) => out.push(r));
      H.lastCols = { numH };
    });
    if (!H) return null;
    const numH = H.cols.filter((c) => ['debit', 'credit', 'amount', 'balance'].includes(c.k)).sort((a, b) => a.x - b.x);
    return out.map((r) => {
      const ms = r.money.sort((a, b) => a.x - b.x); if (!ms.length) return null;
      const bal = ms[ms.length - 1]; const rest = ms.slice(0, -1);
      let importe = null;
      const has = (k) => numH.some((c) => c.k === k);
      if (has('amount')) importe = rest.length ? rest[rest.length - 1].v : null;
      else {
        const dH = numH.find((c) => c.k === 'debit'), cH = numH.find((c) => c.k === 'credit');
        rest.forEach((m) => { if (!m.v) return; const cx = (c) => (c.x + c.r) / 2; const isDeb = Math.abs(m.x - cx(dH)) < Math.abs(m.x - cx(cH)); importe = isDeb ? -Math.abs(m.v) : Math.abs(m.v); });
        if (importe === null && rest.length) importe = 0;
      }
      if (importe === null) return null;
      return { fecha: r.date, hora: r.time, importe: r2(importe), saldo: bal.v, descLines: r.descLines };
    }).filter(Boolean);
  }

  /* ---------- Datos de cabecera ---------- */
  function headerInfo(text) {
    const info = {};
    const acc = /(?:n[ºro°.]*\s*(?:de\s*)?cuenta|account|cuenta)\s*:?\s*(?:CA:\s*)?([\d][\d\- ]{5,}\d)/i.exec(text); if (acc) info.cuenta = acc[1].replace(/\s/g, '');
    const prev = /(saldo anterior|saldo inicial|previous balance)\s*:?\s*(?:Bs\.?\s*)?([\-\d.,]+)/i.exec(text); if (prev) info.saldoInicial = parseMoney(prev[2]);
    const tit = /(?:cliente|titular|owner)\s*:?\s*(?:\d+\s*-\s*)?([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ ]{5,}?)(?=\s{2,}|\s+(?:moneda|cuenta|date|estado|periodo|expresado|fecha|n[ºo°]|$))/im.exec(text); if (tit) info.titular = clean(tit[1]);
    const fin = /(saldo actual|saldo final|current balance)\s*:?\s*(?:Bs\.?\s*)?([\-\d.,]+)/i.exec(text); if (fin) info.saldoFinal = parseMoney(fin[2]);
    return info;
  }

  /* ---------- Ensamble final ---------- */
  function finish(raw, meta) {
    if (!raw.length) return { ...meta, movimientos: [], descuadres: 0 };
    // orden cronológico: si viene del más nuevo al más viejo, se invierte
    const asc = raw.length < 2 || raw[0].fecha + raw[0].hora <= raw[raw.length - 1].fecha + raw[raw.length - 1].hora;
    const rows = asc ? raw : raw.slice().reverse();
    let descuadres = 0; let prevSaldo = meta.saldoInicial ?? (rows[0].saldo != null ? r2(rows[0].saldo - rows[0].importe) : null);
    const seen = {};
    const movimientos = rows.map((r) => {
      const desc = clean((r.descLines || []).join(' '));
      const cp = r.cp || counterpart(r.descLines || [], meta.banco);
      let descuadre = false;
      if (r.saldo != null && prevSaldo != null && Math.abs(r2(prevSaldo + r.importe) - r.saldo) > 0.011) { descuadre = true; descuadres++; }
      if (r.saldo != null) prevSaldo = r.saldo; else if (prevSaldo != null) prevSaldo = r2(prevSaldo + r.importe);
      const base = [meta.banco, meta.cuenta || '', r.fecha, r.hora || '', r.importe.toFixed(2), r.saldo == null ? '' : r.saldo.toFixed(2), norm(desc).slice(0, 80)].join('|');
      seen[base] = (seen[base] || 0) + 1;
      return { fecha: r.fecha, hora: r.hora || '', importe: r.importe, saldo: r.saldo, descripcion: desc, ...cp, huella: hash(base + '#' + seen[base]), descuadre };
    });
    const desde = movimientos[0].fecha, hasta = movimientos[movimientos.length - 1].fecha;
    const saldoInicial = meta.saldoInicial ?? (movimientos[0].saldo != null ? r2(movimientos[0].saldo - movimientos[0].importe) : null);
    const saldoFinal = meta.saldoFinal ?? movimientos[movimientos.length - 1].saldo ?? null;
    if (meta.saldoFinal != null && movimientos[movimientos.length - 1].saldo != null && Math.abs(meta.saldoFinal - movimientos[movimientos.length - 1].saldo) > 0.011) descuadres++;
    return { ...meta, desde, hasta, saldoInicial, saldoFinal, movimientos, descuadres };
  }

  /* ---------- PDF ---------- */
  async function parsePdf(data, pdfjsLib) {
    const doc = await pdfjsLib.getDocument({ data, verbosity: 0, isEvalSupported: false }).promise;
    const pages = []; let text = '';
    for (let p = 1; p <= doc.numPages; p++) {
      const pg = await doc.getPage(p); const vp = pg.getViewport({ scale: 1 }); const tc = await pg.getTextContent();
      const items = [];
      tc.items.forEach((i) => { if (!i.str || !i.str.trim()) return; const m = pdfjsLib.Util.transform(vp.transform, i.transform); items.push({ x: m[4], y: m[5], w: i.width, s: i.str }); });
      pages.push({ items }); text += toLines(items).map((l) => l.items.map((i) => i.s).join(' ')).join('\n') + '\n';
    }
    if (!text.trim()) throw new Error('El PDF no tiene texto (parece una foto escaneada). Descarga el extracto desde la banca por internet.');
    const banco = detectBank(text);
    const raw = extractTable(pages);
    if (!raw || !raw.length) throw new Error('No se reconocieron movimientos en este PDF.');
    return finish(raw, { banco, ...headerInfo(text) });
  }

  /* ---------- CSV / Excel (filas ya separadas en celdas) ---------- */
  function parseRows(rows, fileName) {
    const H = rows.findIndex((r) => r.some((c) => /fecha|date/i.test(String(c))) && r.some((c) => /saldo|balance|monto|importe|d[ée]bito|cr[ée]dito/i.test(String(c))));
    if (H < 0) throw new Error('No se encontró la fila de títulos (Fecha, Descripción, Monto o Débito/Crédito, Saldo).');
    const head = rows[H].map((c) => norm(c));
    const col = (rx) => head.findIndex((h) => rx.test(h));
    const ci = { date: col(/^fecha|^date/), time: col(/^hora|^time/), desc: col(/descrip|detalle|concepto|glosa|description/), debit: col(/debito|debit|cargo|retiro/), credit: col(/credito|credit|abono|deposito/), amount: col(/^monto|^importe|amount/), balance: col(/saldo|balance/) };
    const raw = [];
    rows.slice(H + 1).forEach((r) => {
      let d = r[ci.date]; if (d instanceof Date) { const u = new Date(d.getTime() + 12 * 36e5); d = `${u.getUTCDate()}/${u.getUTCMonth() + 1}/${u.getUTCFullYear()}`; }
      const ds = String(d || '').trim(); const dm = ds.split(/\s+/); const fecha = parseDate(dm[0]); if (!fecha) return;
      const num = (v) => (typeof v === 'number' ? v : v == null || v === '' ? null : parseMoney(String(v)));
      let importe = ci.amount >= 0 ? num(r[ci.amount]) : null;
      if (importe == null) { const db = num(r[ci.debit]), cr = num(r[ci.credit]); importe = (cr ? Math.abs(cr) : 0) - (db ? Math.abs(db) : 0); }
      const desc = ci.desc >= 0 ? String(r[ci.desc] || '') : r.filter((c, k) => ![ci.date, ci.time, ci.amount, ci.debit, ci.credit, ci.balance].includes(k)).join(' ');
      raw.push({ fecha, hora: ci.time >= 0 ? String(r[ci.time] || '') : (dm[1] || ''), importe: r2(importe), saldo: ci.balance >= 0 ? num(r[ci.balance]) : null, descLines: desc.split(/\n/) });
    });
    if (!raw.length) throw new Error('El archivo no tiene movimientos con fecha.');
    const text = rows.slice(0, H).map((r) => r.join(' ')).join('\n');
    return finish(raw, { banco: detectBank(text + ' ' + (fileName || '')), ...headerInfo(text) });
  }
  function parseCsv(text, fileName) {
    const first = text.split(/\r?\n/).find((l) => l.trim()) || '';
    const sep = [';', ',', '\t', '|'].sort((a, b) => first.split(b).length - first.split(a).length)[0];
    const rows = text.split(/\r?\n/).map((line) => { const out = []; let cur = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === sep && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map((c) => c.trim()); });
    return parseRows(rows, fileName);
  }

  const api = { parsePdf, parseRows, parseCsv, counterpart, parseMoney, parseDate, norm, digits, hash };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GeradFinLector = api;
})(typeof window !== 'undefined' ? window : globalThis);
