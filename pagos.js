/* ==========================================================================
   GERAD · Comprobantes y conciliación bancaria
   - Lee de verdad cada comprobante (foto o PDF) dentro del navegador: Tesseract (OCR, español) y pdf.js.
     Nada se envía a un servidor.
   - Extrae: monto, fecha, hora, remitente, número de transacción, banco, destinatario, cuenta y glosa.
   - Controles básicos: monto = pedido, fecha del pedido, destino Gerad, número no repetido, remitente.
   - Un pago NO queda confirmado por el comprobante: se confirma al cruzarlo con el extracto del banco.
   - Lee el extracto (PDF con texto o CSV), cruza ambos y entrega los reportes en PDF.
   ========================================================================== */
(() => {
  'use strict';
  const G = () => window.__gerad;
  const e = (s) => G().esc(s);
  const r2 = (n) => Math.round(n * 100) / 100;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const pad = (n) => String(n).padStart(2, '0');
  const isoToday = () => new Date().toLocaleDateString('en-CA');
  const fmtD = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
  const bs = (n) => (n == null ? '-' : `Bs ${n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

  /* ---------------- Lectura (OCR y PDF) ---------------- */
  let ocrP = null; let progressCb = null;
  const blobURL = async (src, type) => URL.createObjectURL(new Blob([await (await fetch(src)).arrayBuffer()], { type }));
  const getOCR = () => (ocrP ||= (async () => {
    await G().loadScript('assets/vendor/ocr/tesseract.min.js');
    if (!window.GeradSpaData) await G().loadScript('assets/vendor/ocr/spa-data.js');
    const bin = atob(window.GeradSpaData); const data = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
    const workerPath = await blobURL('assets/vendor/ocr/ocr-worker.js', 'text/javascript');
    // El diccionario de español va incluido y se entrega directo al lector: no necesita internet ni almacenamiento.
    // (ocr-worker.js = núcleo de Tesseract 5.1.1 + worker, con una corrección: usa el código del idioma al iniciar)
    return window.Tesseract.createWorker([{ code: 'spa', data }], 1, { workerPath, workerBlobURL: false, corePath: workerPath, cacheMethod: 'none', logger: (m) => progressCb && progressCb(m) });
  })().catch((err) => { ocrP = null; throw err; }));
  let pdfP = null;
  const getPdf = () => (pdfP ||= (async () => {
    await G().loadScript('assets/vendor/pdf.min.js');
    const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = await blobURL('assets/vendor/pdf.worker.min.js', 'text/javascript');
    return lib;
  })().catch((err) => { pdfP = null; throw err; }));
  const toCanvas = (src, max = 2000) => new Promise((ok, ko) => {
    const im = new Image(); const u = src instanceof Blob ? URL.createObjectURL(src) : src;
    im.onload = () => { const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c); };
    im.onerror = () => ko(new Error('No se pudo abrir la imagen del comprobante.')); im.src = u;
  });
  const thumb = (c, max = 900) => { const k = Math.min(1, max / Math.max(c.width, c.height)); const t = document.createElement('canvas'); t.width = Math.round(c.width * k); t.height = Math.round(c.height * k); t.getContext('2d').drawImage(c, 0, 0, t.width, t.height); return t.toDataURL('image/jpeg', 0.62); };
  const pdfDoc = async (file) => (await getPdf()).getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const renderPage = async (doc, n = 1, scale = 2) => { const p = await doc.getPage(n); const v = p.getViewport({ scale }); const c = document.createElement('canvas'); c.width = v.width; c.height = v.height; await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; return c; };
  const pdfItems = async (doc) => {
    const out = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const tc = await (await doc.getPage(n)).getTextContent();
      tc.items.forEach((it) => { if (it.str && it.str.trim()) out.push({ p: n, x: it.transform[4], y: it.transform[5], w: it.width, s: it.str.trim() }); });
    }
    return out;
  };
  const toLines = (items) => {
    const lines = [];
    items.slice().sort((a, b) => a.p - b.p || b.y - a.y || a.x - b.x).forEach((it) => {
      const L = lines.find((l) => l.p === it.p && Math.abs(l.y - it.y) <= 3);
      if (L) L.items.push(it); else lines.push({ p: it.p, y: it.y, items: [it] });
    });
    lines.forEach((l) => { l.items.sort((a, b) => a.x - b.x); l.text = l.items.map((i) => i.s).join(' '); });
    return lines.sort((a, b) => a.p - b.p || b.y - a.y);
  };
  /** Lee un comprobante (imagen o PDF). Devuelve el texto, los datos extraídos y una miniatura. */
  const read = async (file, onProgress) => {
    progressCb = onProgress || null;
    let canvas;
    if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '')) {
      const doc = await pdfDoc(file);
      const text = toLines(await pdfItems(doc)).map((l) => l.text).join('\n');
      canvas = await renderPage(doc, 1, 1.6);
      if (text.replace(/\s/g, '').length > 40) return { text, conf: 99, source: 'pdf', fields: parseReceipt(text), img: thumb(canvas) };
    } else canvas = await toCanvas(file);
    const w = await getOCR();
    const r = await w.recognize(canvas);
    return { text: r.data.text, conf: Math.round(r.data.confidence), source: 'ocr', fields: parseReceipt(r.data.text), img: thumb(canvas) };
  };

  /* ---------------- Extracción de datos ---------------- */
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const BANKS = [['banco nacional de bolivia', 'BNB'], ['bnb', 'BNB'], ['banco de credito', 'BCP'], ['bcp', 'BCP'], ['mercantil', 'Banco Mercantil Santa Cruz'], ['banco union', 'Banco Unión'], ['bisa', 'Banco BISA'],
    ['economico', 'Banco Económico'], ['ganadero', 'Banco Ganadero'], ['banco fie', 'Banco FIE'], ['bancosol', 'BancoSol'], ['banco sol', 'BancoSol'], ['fortaleza', 'Banco Fortaleza'], ['prodem', 'Banco Prodem'],
    ['pyme', 'Banco PYME'], ['tigo money', 'Tigo Money'], ['soli', 'Soli'], ['banco de ejemplo', 'Banco de Ejemplo (demo)']];
  const parseMoney = (raw) => {
    let s = String(raw).replace(/[^\d.,]/g, '');
    if (!s) return null;
    if (/[.,]\d{2}$/.test(s)) { const dec = s.slice(-2); s = s.slice(0, -3).replace(/[.,]/g, '') + '.' + dec; } else s = s.replace(/[.,]/g, '');
    const n = parseFloat(s); return isFinite(n) ? n : null;
  };
  const MONEY_RE = /(?:bs\.?|bob)?\s*(\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2}|\d+[.,]\d{2}|\d+)/i;
  const parseDate = (t) => {
    let m = t.match(/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})\b/);
    if (m) { let y = +m[3]; if (y < 100) y += 2000; return `${y}-${pad(+m[2])}-${pad(+m[1])}`; }
    m = norm(t).match(/\b(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic)[a-z]*\.?\s*(?:de\s+|del\s+)?(\d{4})\b/);
    if (m) { const mi = m[2] === 'set' ? 8 : MESES.indexOf(m[2]); return `${m[3]}-${pad(mi + 1)}-${pad(+m[1])}`; }
    return null;
  };
  const parseTime = (t) => {
    const m = norm(t).match(/\b(\d{1,2})[:h](\d{2})(?::(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/);
    if (!m) return null;
    let h = +m[1]; const ap = m[4] ? m[4][0] : '';
    if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0;
    if (h > 23 || +m[2] > 59) return null;
    return `${pad(h)}:${m[2]}${m[3] ? ':' + m[3] : ''}`;
  };
  const LABELS = {
    sender: ['nombre del originante', 'originante', 'ordenante', 'remitente', 'nombre del pagador', 'pagador', 'enviado por', 'titular origen', 'titular de origen', 'de la cuenta de', 'desde', 'de:', 'origen:'],
    dest: ['nombre del destinatario', 'destinatario', 'beneficiario', 'a nombre de', 'para:', 'enviado a', 'destino:'],
    txn: ['nro. de transaccion', 'nro de transaccion', 'n° de transaccion', 'numero de transaccion', 'no. de transaccion', 'codigo de transaccion', 'id de transaccion', 'transaccion n', 'nro. de operacion', 'numero de operacion', 'nro de operacion', 'operacion n', 'nro. de comprobante', 'numero de comprobante', 'comprobante n', 'referencia', 'nro. ref', 'cod. transaccion', 'id transaccion'],
    account: ['cuenta destino', 'cuenta de destino', 'cuenta abonada', 'cuenta de abono', 'cuenta beneficiario', 'nro. de cuenta destino'],
    glosa: ['glosa', 'concepto', 'descripcion', 'motivo', 'detalle', 'referencia del pago'],
  };
  const after = (line, label) => { const i = norm(line).indexOf(label); if (i < 0) return ''; return line.slice(i + label.length).replace(/^[\s:.\-–#°ºN]*(?:o\.?\s)?/, '').trim(); };
  const byLabel = (lines, key, test = () => true) => {
    for (const lab of LABELS[key]) {
      for (let i = 0; i < lines.length; i++) {
        const n = norm(lines[i]);
        if (!n.includes(lab)) continue;
        if (key === 'sender' && /cuenta|destin|benefici/.test(n) && !/originante|ordenante|remitente/.test(n)) continue;
        if (key === 'account' && /origen/.test(n)) continue;
        let v = after(lines[i], lab);
        if (v.replace(/[^a-z0-9]/gi, '').length < 2) v = (lines[i + 1] || '').trim();
        if (v && test(v)) return v;
      }
    }
    return null;
  };
  const parseReceipt = (text) => {
    const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const f = { amount: null, date: null, time: null, sender: null, dest: null, txn: null, account: null, bank: null, glosa: null };
    // Monto: primero junto a «monto/importe/total», luego cualquier «Bs 00,00»
    const amtLine = lines.findIndex((l) => /monto|importe|total|valor/.test(norm(l)) && !/comision|saldo/.test(norm(l)));
    const cand = [];
    if (amtLine >= 0) cand.push(lines[amtLine], lines[amtLine + 1] || '');
    lines.forEach((l) => { if (/\b(bs|bob)\b/i.test(l)) cand.push(l); });
    for (const c of cand) { const m = c.match(/(?:bs\.?|bob)\s*(\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2}|\d+[.,]\d{2}|\d+)/i) || (/monto|importe|total/.test(norm(c)) || /^\s*[\d.,]+\s*$/.test(c) ? c.match(MONEY_RE) : null); if (m) { const v = parseMoney(m[1]); if (v && v > 0 && v < 100000) { f.amount = v; break; } } }
    const full = lines.join('\n');
    f.date = parseDate(full);
    f.time = parseTime(full.replace(/\b\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}\b/g, ' '));
    f.sender = byLabel(lines, 'sender', (v) => /[a-záéíóúñ]{3}/i.test(v) && !/^\d/.test(v));
    f.dest = byLabel(lines, 'dest', (v) => /[a-z]{3}/i.test(v));
    f.txn = (byLabel(lines, 'txn', (v) => /[a-z0-9]{5,}/i.test(v.replace(/[\s-]/g, ''))) || '').replace(/[^a-z0-9-]/gi, '') || null;
    f.account = byLabel(lines, 'account', (v) => /\d{3,}/.test(v));
    f.glosa = byLabel(lines, 'glosa');
    const nf = norm(full); const b = BANKS.find(([k]) => nf.includes(k)); f.bank = b ? b[1] : null;
    ['sender', 'dest', 'glosa'].forEach((k) => { if (f[k]) f[k] = f[k].replace(/\s{2,}/g, ' ').slice(0, 60); });
    return f;
  };

  /* ---------------- Controles básicos ---------------- */
  const tokens = (s) => norm(s).split(/[^a-z]+/).filter((t) => t.length >= 3);
  const nameScore = (a, b) => { const A = tokens(a), B = new Set(tokens(b)); if (!A.length) return 0; return A.filter((t) => B.has(t) || [...B].some((x) => x.startsWith(t.slice(0, 5)) && t.length >= 5)).length / A.length; };
  /** ctx: { expected, who, dates: ['AAAA-MM-DD'], account: {name, no}, otherTxns: Map(txn → pedido) } */
  const evaluate = (f, ctx) => {
    const c = [];
    if (f.amount == null) c.push(['Monto', 'No se pudo leer el monto', 'warn']);
    else if (Math.abs(f.amount - ctx.expected) < 0.01) c.push(['Monto', `${bs(f.amount)} = importe a pagar`, 'ok']);
    else c.push(['Monto', `${bs(f.amount)} ≠ ${bs(ctx.expected)}`, 'bad']);
    if (!f.date) c.push(['Fecha', 'No se pudo leer la fecha', 'warn']);
    else if (ctx.dates.includes(f.date)) c.push(['Fecha', `${fmtD(f.date)}${f.time ? ' · ' + f.time : ''}`, 'ok']);
    else c.push(['Fecha', `${fmtD(f.date)} · no es la fecha del pedido`, 'bad']);
    const last4 = String(ctx.account.no).replace(/\D/g, '').slice(-4);
    const destOk = (f.dest && norm(f.dest).includes(norm(ctx.account.name).split(' ')[0])) || (f.account && f.account.replace(/\D/g, '').endsWith(last4));
    if (destOk) c.push(['Destino', f.dest || `${ctx.account.name} · ${f.account}`, 'ok']);
    else if (!f.dest && !f.account) c.push(['Destino', 'No se pudo leer a quién se pagó', 'warn']);
    else c.push(['Destino', `${f.dest || f.account} · no es la cuenta de ${ctx.account.name}`, 'bad']);
    if (!f.txn) c.push(['N.º de transacción', 'No se pudo leer', 'warn']);
    else if (ctx.otherTxns.has(f.txn)) c.push(['N.º de transacción', `${f.txn} · ya se usó en ${ctx.otherTxns.get(f.txn)}`, 'bad']);
    else c.push(['N.º de transacción', f.txn, 'ok']);
    if (!f.sender) c.push(['Remitente', 'No se pudo leer', 'warn']);
    else if (nameScore(ctx.who, f.sender) >= 0.5 || nameScore(f.sender, ctx.who) >= 0.5) c.push(['Remitente', f.sender, 'ok']);
    else c.push(['Remitente', `${f.sender} · pagó otra persona`, 'warn']);
    const status = c.some((x) => x[2] === 'bad') ? 'no-valido' : c.some((x) => x[2] === 'warn') ? 'revisar' : 'leido';
    return { status, checks: c };
  };

  /* ---------------- Comprobante de ejemplo (imagen real que luego se lee con OCR) ---------------- */
  const sample = ({ amount, who, date, time, txn, dest = 'GERAD CATERING', acct = '******8830' }) => new Promise((ok) => {
    const W = 720, H = 1180, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = '#f3f5f7'; x.fillRect(0, 0, W, H); x.fillStyle = '#1f4e79'; x.fillRect(0, 0, W, 150);
    x.fillStyle = '#fff'; x.font = 'bold 38px Arial, sans-serif'; x.fillText('Banco de Ejemplo', 40, 70); x.font = '26px Arial, sans-serif'; x.fillStyle = '#dfe8f1'; x.fillText('Transferencia QR exitosa', 40, 115);
    x.fillStyle = '#555'; x.font = '26px Arial, sans-serif'; x.fillText('Monto transferido', 40, 210);
    x.fillStyle = '#111'; x.font = 'bold 60px Arial, sans-serif'; x.fillText(`Bs ${amount.toFixed(2).replace('.', ',')}`, 40, 280);
    const rows = [['Fecha', fmtD(date)], ['Hora', time], ['Nombre del originante', who.toUpperCase()], ['Destinatario', dest], ['Cuenta destino', acct], ['Nro. de transacción', txn], ['Glosa', 'Almuerzo Gerad']];
    let y = 350; rows.forEach(([k, v]) => { x.fillStyle = '#666'; x.font = '24px Arial, sans-serif'; x.fillText(k, 40, y); x.fillStyle = '#111'; x.font = 'bold 30px Arial, sans-serif'; x.fillText(v, 40, y + 38); y += 98; });
    x.fillStyle = '#9aa3ab'; x.font = '18px Arial, sans-serif'; x.fillText('Comprobante de demostración', 40, H - 30);
    c.toBlob((b) => ok(new File([b], 'comprobante-ejemplo.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.85);
  });

  /* ---------------- Extracto del banco ---------------- */
  const MONEY_TOKEN = /^-?\(?\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2}\)?$|^-?\d+[.,]\d{2}$/;
  const DATE_TOKEN = /^\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}$/;
  const TIME_TOKEN = /^\d{1,2}:\d{2}(:\d{2})?$/;
  const parseStatementLines = (lines) => {
    // Encabezado con columnas (si existe)
    const hi = lines.findIndex((l) => /fecha/.test(norm(l.text)) && /(credito|abono|haber|deposito|ingreso|debito|cargo|saldo)/.test(norm(l.text)));
    const col = {};
    if (hi >= 0) lines[hi].items.forEach((it) => { const n = norm(it.s); const cx = it.x + it.w / 2;
      if (/credito|abono|haber|deposito|ingreso/.test(n)) col.credit = cx; else if (/debito|cargo|debe|retiro|egreso/.test(n)) col.debit = cx; else if (/saldo/.test(n)) col.saldo = cx; });
    const bank = (() => { const t = norm(lines.slice(0, 12).map((l) => l.text).join(' ')); const b = BANKS.find(([k]) => t.includes(k)); return b ? b[1] : null; })();
    const rows = []; let prevSaldo = null;
    lines.forEach((l, i) => {
      if (i <= hi) return;
      const its = l.items.flatMap((it) => it.s.split(/\s{2,}/).map((s, k) => ({ ...it, s, x: it.x + k * 0.01 })));
      const first = its[0]?.s || '';
      const dm = first.match(/^(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4})/);
      if (!dm) { // continuación de la descripción de la fila anterior
        const last = rows[rows.length - 1]; if (last && !its.some((t) => MONEY_TOKEN.test(t.s)) && its.length) last.desc = `${last.desc} ${l.text}`.trim();
        return;
      }
      const date = parseDate(dm[1]); let time = null; const money = []; const desc = [];
      its.forEach((t, k) => {
        if (k === 0) { const rest = t.s.slice(dm[1].length).trim(); if (rest) { if (TIME_TOKEN.test(rest)) time = rest; else desc.push(rest); } return; }
        if (!time && TIME_TOKEN.test(t.s)) time = t.s; else if (MONEY_TOKEN.test(t.s)) money.push({ v: parseMoney(t.s), neg: /^-|\(/.test(t.s), cx: t.x + t.w / 2 }); else desc.push(t.s);
      });
      if (!money.length) return;
      let credit = 0, debit = 0, saldo = null;
      if (col.credit || col.debit) {
        money.forEach((m) => { const d = (k) => (col[k] == null ? Infinity : Math.abs(m.cx - col[k])); const best = ['credit', 'debit', 'saldo'].sort((a, b) => d(a) - d(b))[0];
          if (best === 'credit') credit = m.v; else if (best === 'debit') debit = m.v; else saldo = m.v; });
      } else {
        if (money.length >= 2) { saldo = money[money.length - 1].v; const mv = money[money.length - 2]; if (prevSaldo != null) (saldo >= prevSaldo ? (credit = mv.v) : (debit = mv.v)); else (mv.neg ? (debit = mv.v) : (credit = mv.v)); }
        else { const mv = money[0]; if (mv.neg) debit = mv.v; else credit = mv.v; }
      }
      if (saldo != null) prevSaldo = saldo;
      const d = desc.join(' ').replace(/\s{2,}/g, ' ').trim();
      const ref = (d.match(/\b\d{6,}\b/) || [])[0] || null;
      rows.push({ id: `L${rows.length + 1}`, date, time: time ? time.slice(0, 5) : null, desc: d, ref, credit: r2(credit), debit: r2(debit), saldo });
    });
    const ds = rows.map((r) => r.date).filter(Boolean).sort();
    return { bank, rows, from: ds[0] || null, to: ds[ds.length - 1] || null };
  };
  const parseCsv = (text) => {
    const first = text.split(/\r?\n/)[0] || ''; const sep = (first.match(/;/g) || []).length >= (first.match(/,/g) || []).length ? ';' : ',';
    const parseRow = (line) => { const out = []; let cur = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === sep && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map((s) => s.trim()); };
    const all = text.split(/\r?\n/).filter((l) => l.trim()).map(parseRow);
    const hi = all.findIndex((r) => r.some((c) => /fecha/.test(norm(c))));
    if (hi < 0) throw new Error('El CSV no tiene una columna «Fecha».');
    const H = all[hi].map(norm); const find = (re) => H.findIndex((h) => re.test(h));
    const c = { date: find(/fecha/), time: find(/hora/), desc: find(/descrip|detalle|concepto|glosa|transac/), ref: find(/referencia|nro|numero|comprobante/), credit: find(/credito|abono|haber|deposito|ingreso/), debit: find(/debito|cargo|debe|retiro|egreso/), amount: find(/monto|importe/), saldo: find(/saldo/) };
    const rows = all.slice(hi + 1).map((r, i) => {
      const date = parseDate(r[c.date] || ''); if (!date) return null;
      let credit = c.credit >= 0 ? parseMoney(r[c.credit]) || 0 : 0, debit = c.debit >= 0 ? parseMoney(r[c.debit]) || 0 : 0;
      if (c.credit < 0 && c.amount >= 0) { const raw = r[c.amount] || ''; const v = parseMoney(raw) || 0; if (/^-|\(/.test(raw.trim())) debit = v; else credit = v; }
      return { id: `L${i + 1}`, date, time: c.time >= 0 ? (r[c.time] || '').slice(0, 5) || null : null, desc: c.desc >= 0 ? r[c.desc] : '', ref: c.ref >= 0 ? r[c.ref] || null : null, credit: r2(credit), debit: r2(debit), saldo: c.saldo >= 0 ? parseMoney(r[c.saldo]) : null };
    }).filter(Boolean);
    const ds = rows.map((r) => r.date).sort();
    return { bank: null, rows, from: ds[0] || null, to: ds[ds.length - 1] || null };
  };
  const readStatement = async (file) => {
    if (/\.csv$/i.test(file.name) || file.type === 'text/csv') return parseCsv(await file.text());
    if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
      const doc = await pdfDoc(file);
      const items = await pdfItems(doc);
      if (items.length < 10) throw new Error('El PDF no tiene texto (parece escaneado). Descarga el extracto digital desde la banca por internet, en PDF o CSV.');
      return parseStatementLines(toLines(items));
    }
    throw new Error('Carga el extracto en PDF o CSV.');
  };

  /* ---------------- Cruce comprobantes ↔ extracto ---------------- */
  const minutes = (t) => (t ? +t.slice(0, 2) * 60 + +t.slice(3, 5) : null);
  const dayDiff = (a, b) => Math.abs((new Date(a) - new Date(b)) / 864e5);
  const reconcile = (pays, st) => {
    const credits = st.rows.filter((r) => r.credit > 0);
    const pairs = [];
    pays.forEach((p) => {
      const amt = p.f.amount ?? p.expected; const date = p.f.date;
      credits.forEach((l) => {
        if (Math.abs(l.credit - amt) >= 0.01) return;
        if (date && dayDiff(l.date, date) > 1) return;
        let s = 10; const why = [];
        if (date && l.date === date) { s += 20; why.push('fecha'); }
        if (p.f.txn && norm(`${l.desc} ${l.ref || ''}`).includes(norm(p.f.txn))) { s += 60; why.push('n.º de transacción'); }
        const ns = Math.max(nameScore(p.f.sender || p.who, l.desc), nameScore(p.who, l.desc)); if (ns >= 0.5) { s += 35 * ns; why.push('remitente'); }
        const tm = minutes(p.f.time), tl = minutes(l.time); if (tm != null && tl != null && Math.abs(tm - tl) <= 15) { s += 15; why.push('hora'); }
        // monto y fecha iguales no bastan: hace falta algo que identifique al pagador (n.º, nombre u hora)
        if (!why.some((w) => w !== 'fecha')) return;
        pairs.push({ p, l, s, why });
      });
    });
    pairs.sort((a, b) => b.s - a.s);
    const usedP = new Map(), usedL = new Set();
    pairs.forEach((x) => { if (usedP.has(x.p.id) || usedL.has(x.l.id)) return; usedP.set(x.p.id, x); usedL.add(x.l.id); });
    const res = pays.map((p) => {
      const m = usedP.get(p.id);
      if (m) return { p, line: m.l, score: Math.round(m.s), why: m.why, state: m.s >= 55 ? 'conciliado' : 'revisar' };
      // ¿hay un ingreso del mismo remitente y fecha con otro monto?
      const near = credits.find((l) => !usedL.has(l.id) && p.f.date && l.date === p.f.date && nameScore(p.f.sender || p.who, l.desc) >= 0.5);
      if (near) return { p, line: near, state: 'diferencia', why: [`en el banco ingresaron ${bs(near.credit)}`] };
      return { p, line: null, state: 'no-encontrado', why: [] };
    });
    const extras = credits.filter((l) => !usedL.has(l.id) && !res.some((r) => r.line === l));
    return { res, extras };
  };

  /* ---------------- Reportes PDF ---------------- */
  const pdfHead = (doc, title, sub) => {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(21, 49, 33); doc.rect(0, 0, W, 22, 'F');
    doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.text('GERAD CATERING', 12, 14);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(`Generado el ${new Date().toLocaleString('es-BO')}`, W - 12, 14, { align: 'right' });
    doc.setTextColor(21, 49, 33); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(title, 12, 34);
    doc.setTextColor(90); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.text(doc.splitTextToSize(sub, W - 24), 12, 41);
  };
  const STATE_TXT = { conciliado: 'Ingresó al banco', revisar: 'Revisar coincidencia', diferencia: 'Monto distinto en el banco', 'no-encontrado': 'No aparece en el extracto', pendiente: 'Pendiente de extracto', manual: 'Confirmado manualmente' };
  const READ_TXT = { leido: 'Leído OK', revisar: 'Revisar', 'no-valido': 'No válido' };
  const reportRead = async (pays, recon) => {
    const jsPDF = await G().libsPDF(); const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const tot = r2(pays.reduce((a, p) => a + (p.f.amount ?? 0), 0));
    pdfHead(doc, 'Comprobantes leídos', `Datos extraídos de ${pays.length} comprobantes subidos por los trabajadores (total leído ${bs(tot)}). Úsalos para cruzar con el extracto del banco: fecha, hora, monto, remitente y número de transacción.`);
    doc.autoTable({ startY: 50, styles: { fontSize: 7.6, cellPadding: 1.6 }, headStyles: { fillColor: [21, 49, 33] }, alternateRowStyles: { fillColor: [244, 247, 250] },
      head: [['#', 'Fecha', 'Hora', 'Monto leído', 'Remitente', 'N.º transacción', 'Banco', 'Trabajador', 'Empresa', 'Pedido', 'A pagar', 'Lectura', 'Extracto']],
      body: pays.map((p, i) => { const r = recon && recon.res.find((x) => x.p.id === p.id); return [i + 1, fmtD(p.f.date) || '-', p.f.time || '-', p.f.amount != null ? bs(p.f.amount) : '-', p.f.sender || '-', p.f.txn || '-', p.f.bank || '-', p.who, p.company, `${p.no}${p.kind !== 'pedido' ? ' (' + p.kind + ')' : ''}`, bs(p.expected), READ_TXT[p.status] || p.status, r ? STATE_TXT[r.manual ? 'manual' : r.state] : STATE_TXT.pendiente]; }) });
    return doc.output('blob');
  };
  const reportRecon = async (pays, recon, st) => {
    const jsPDF = await G().libsPDF(); const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const S = summary(recon);
    pdfHead(doc, 'Conciliación bancaria', `Extracto: ${st.name}${st.bank ? ' · ' + st.bank : ''} · del ${fmtD(st.from)} al ${fmtD(st.to)}. Ingresaron: ${S.ok.n} (${bs(S.ok.v)}) · Revisar: ${S.rev.n} (${bs(S.rev.v)}) · No aparecen: ${S.miss.n} (${bs(S.miss.v)}) · Ingresos sin comprobante: ${recon.extras.length} (${bs(recon.extras.reduce((a, l) => a + l.credit, 0))}).`);
    const order = { 'no-encontrado': 0, diferencia: 1, revisar: 2, conciliado: 3 };
    doc.autoTable({ startY: 52, styles: { fontSize: 7.6, cellPadding: 1.6 }, headStyles: { fillColor: [21, 49, 33] },
      head: [['Resultado', 'Trabajador', 'Pedido', 'Monto', 'Fecha y hora', 'Remitente leído', 'N.º transacción', 'Movimiento en el extracto']],
      body: recon.res.slice().sort((a, b) => (a.manual ? 3 : order[a.state]) - (b.manual ? 3 : order[b.state])).map((r) => [STATE_TXT[r.manual ? 'manual' : r.state], `${r.p.who} · ${r.p.company}`, r.p.no, bs(r.p.f.amount ?? r.p.expected), `${fmtD(r.p.f.date)} ${r.p.f.time || ''}`, r.p.f.sender || '-', r.p.f.txn || '-', r.line ? `${fmtD(r.line.date)} ${r.line.time || ''} · ${bs(r.line.credit)} · ${r.line.desc}` : '-']),
      didParseCell: (d) => { if (d.section === 'body' && d.column.index === 0) { const t = d.cell.raw; d.cell.styles.textColor = /Ingresó|manual/.test(t) ? [47, 107, 71] : /No aparece|distinto/.test(t) ? [168, 67, 47] : [138, 106, 46]; d.cell.styles.fontStyle = 'bold'; } } });
    if (recon.extras.length) {
      doc.addPage(); pdfHead(doc, 'Ingresos del extracto sin comprobante', 'Dinero que entró a la cuenta y que no corresponde a ningún comprobante subido en el portal.');
      doc.autoTable({ startY: 50, styles: { fontSize: 8 }, headStyles: { fillColor: [21, 49, 33] }, head: [['Fecha', 'Hora', 'Descripción', 'Referencia', 'Monto']], body: recon.extras.map((l) => [fmtD(l.date), l.time || '-', l.desc, l.ref || '-', bs(l.credit)]) });
    }
    return doc.output('blob');
  };
  // Extracto de ejemplo (ficticio) para probar la herramienta
  const sampleStatement = async (pays) => {
    const jsPDF = await G().libsPDF(); const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.text('BANCO DE EJEMPLO S.A.', 14, 18);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text('Extracto de cuenta corriente · DOCUMENTO DE DEMOSTRACIÓN, NO VÁLIDO', 14, 24);
    doc.text('Titular: GERAD CATERING   Cuenta: ******8830   Moneda: Bolivianos', 14, 30);
    const rows = []; let saldo = 1250;
    const usable = pays.filter((p) => p.status !== 'no-valido');
    usable.forEach((p, i) => {
      if (i === 3 || i === 11) return; // no ingresaron
      let amt = p.f.amount ?? p.expected; if (i === 7) amt = r2(amt - 5); // ingresó otro monto
      const who = (p.f.sender || p.who).toUpperCase();
      const desc = i % 3 === 0 ? `TRANSF QR DE ${who}` : i % 3 === 1 ? `ABONO QR ${who} REF ${p.f.txn || ''}`.trim() : `TRANSFERENCIA ${who}`;
      rows.push([p.f.date || '2026-12-07', p.f.time ? p.f.time.slice(0, 5) : '12:00', desc, p.f.txn && i % 2 ? p.f.txn : '', 0, amt]);
    });
    rows.push(['2026-12-07', '11:58', 'TRANSF QR DE ROSARIO VILLCA', '77120934', 0, 35], ['2026-12-07', '12:20', 'DEPOSITO EN EFECTIVO', '', 0, 120]);
    rows.push(['2026-12-07', '08:15', 'PAGO PROVEEDOR VERDURAS', '', 480, 0], ['2026-12-07', '16:40', 'COMISION MANTENIMIENTO', '', 12, 0]);
    rows.sort((a, b) => (a[0] + a[1] < b[0] + b[1] ? -1 : 1));
    const money = (n) => (n ? n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '');
    const body = rows.map(([d, t, desc, ref, deb, cre]) => { saldo = r2(saldo - deb + cre); return [fmtD(d), t, desc, ref, money(deb), money(cre), money(saldo)]; });
    doc.autoTable({ startY: 36, styles: { fontSize: 7.5, cellPadding: 1.4 }, headStyles: { fillColor: [60, 60, 60] }, head: [['Fecha', 'Hora', 'Descripción', 'Referencia', 'Débito', 'Crédito', 'Saldo']], body,
      columnStyles: { 4: { halign: 'right' }, 5: { halign: 'right' }, 6: { halign: 'right' } } });
    doc.setFontSize(8); doc.setTextColor(120); doc.text('Documento ficticio generado por el prototipo para probar la conciliación.', 14, doc.internal.pageSize.getHeight() - 10);
    void W;
    return doc.output('blob');
  };

  /* ---------------- Vista: Comprobantes → Conciliación bancaria ---------------- */
  const summary = (recon) => {
    const sum = (arr) => ({ n: arr.length, v: r2(arr.reduce((a, r) => a + (r.p.f.amount ?? r.p.expected), 0)) });
    return { ok: sum(recon.res.filter((r) => r.manual || r.state === 'conciliado')), rev: sum(recon.res.filter((r) => !r.manual && (r.state === 'revisar' || r.state === 'diferencia'))), miss: sum(recon.res.filter((r) => !r.manual && r.state === 'no-encontrado')) };
  };
  const ui = { filter: 'todos', busy: '' };
  const computeRecon = (pays) => {
    const L = G().live(); const st = L.recon; if (!st) return null;
    const rc = reconcile(pays, st); rc.res.forEach((r) => { if (st.manual && st.manual[r.p.id]) r.manual = true; }); return rc;
  };
  const stateChip = (r) => (r ? (r.manual ? G().chip(['Confirmado a mano', 'ok']) : G().chip({ conciliado: ['Ingresó', 'ok'], revisar: ['Revisar', 'warn'], diferencia: ['Monto distinto', 'bad'], 'no-encontrado': ['No aparece', 'bad'] }[r.state])) : G().chip(['Pendiente', 'info']));
  const view = (tabs) => {
    const pays = G().pays(); const L = G().live(); const st = L.recon; const recon = computeRecon(pays);
    const read = r2(pays.reduce((a, p) => a + (p.f.amount ?? 0), 0));
    const S = recon ? summary(recon) : null;
    const rowsAll = pays.map((p) => ({ p, r: recon ? recon.res.find((x) => x.p.id === p.id) : null }));
    const flt = { todos: () => true, ok: (x) => x.r && (x.r.manual || x.r.state === 'conciliado'), rev: (x) => x.r && !x.r.manual && (x.r.state === 'revisar' || x.r.state === 'diferencia'), miss: (x) => x.r && !x.r.manual && x.r.state === 'no-encontrado' }[ui.filter] || (() => true);
    const rows = rowsAll.filter(flt);
    const ico = G().ico;
    return `
    ${G().aTop('Comprobantes', 'Conciliación bancaria', `<button class="btn btn--sm" data-pg="pdf-read">${ico('download')} Datos leídos (PDF)</button>`)}
    ${tabs}
    <div class="note">${ico('info')}<span>Un pago queda <b>confirmado</b> solo cuando aparece en el extracto del banco. El comprobante sirve para leer los datos y hacer los controles básicos.</span></div>
    <section class="stats pg-stats">
      <div class="card stat stat--hero"><span class="stat__k">Comprobantes leídos ${ico('receipt')}</span><span class="stat__v num">${pays.length}</span><span class="stat__s">${bs(read)} según los comprobantes</span></div>
      <div class="card stat"><span class="stat__k">Ingresaron ${ico('check')}</span><span class="stat__v num">${S ? S.ok.n : '-'}</span><span class="stat__s">${S ? bs(S.ok.v) : 'Falta el extracto'}</span></div>
      <div class="card stat"><span class="stat__k">Por revisar ${ico('info')}</span><span class="stat__v num">${S ? S.rev.n : '-'}</span><span class="stat__s">${S ? bs(S.rev.v) : 'Falta el extracto'}</span></div>
      <div class="card stat"><span class="stat__k">No aparecen ${ico('x')}</span><span class="stat__v num">${S ? S.miss.n : '-'}</span><span class="stat__s">${S ? bs(S.miss.v) : 'Falta el extracto'}</span></div>
      <div class="card stat"><span class="stat__k">Sin comprobante ${ico('wallet')}</span><span class="stat__v num">${recon ? recon.extras.length : '-'}</span><span class="stat__s">${recon ? bs(recon.extras.reduce((a, l) => a + l.credit, 0)) + ' en el banco' : 'Falta el extracto'}</span></div>
    </section>
    <section class="card pad pg-stmt">
      ${st ? `<div class="pg-stmt__in"><span class="pg-stmt__ico">${ico('receipt')}</span><div><b>${e(st.name)}</b><span class="small muted">${st.bank ? e(st.bank) + ' · ' : ''}del ${fmtD(st.from)} al ${fmtD(st.to)} · ${st.rows.filter((r) => r.credit > 0).length} ingresos y ${st.rows.filter((r) => r.debit > 0).length} egresos leídos</span></div>
          <label class="btn btn--ghost btn--sm">${ico('upload')} Cargar otro extracto<input type="file" accept=".pdf,.csv,application/pdf,text/csv" data-pgfile="stmt" class="sr"></label>
          <button class="btn btn--sm" data-pg="pdf-recon">${ico('download')} Resultado (PDF)</button></div>`
        : `<label class="drop pg-drop">${ico('upload')}<b>${ui.busy || 'Cargar el extracto del banco'}</b><span>PDF descargado de la banca por internet o CSV · se lee en este equipo</span><input type="file" accept=".pdf,.csv,application/pdf,text/csv" data-pgfile="stmt"></label>
           <p class="hint" style="margin-top:10px">¿Quieres probar? <button class="inv-link" data-pg="sample-stmt">Descarga un extracto de ejemplo</button> y cárgalo aquí.</p>`}
      ${st && ui.busy ? `<p class="hint">${e(ui.busy)}</p>` : ''}
    </section>
    <section class="card" style="overflow:hidden">
      <div class="filters">
        <div class="seg" role="group" aria-label="Filtro">${[['todos', 'Todos', pays.length], ['ok', 'Ingresaron', S?.ok.n], ['rev', 'Por revisar', S?.rev.n], ['miss', 'No aparecen', S?.miss.n]].map(([k, t, n]) => `<button data-pg="filter" data-v="${k}" aria-pressed="${ui.filter === k}">${t}${n != null ? ' · ' + n : ''}</button>`).join('')}</div>
      </div>
      <div class="tbl-wrap"><table class="tbl tbl--min pg-table" style="min-width:1080px"><thead><tr><th>Extracto</th><th>Trabajador y pedido</th><th class="r">Monto leído</th><th>Fecha y hora</th><th>Remitente</th><th>N.º transacción</th><th>Lectura</th><th>Movimiento en el banco</th></tr></thead>
      <tbody>${rows.length ? rows.map(({ p, r }) => `<tr>
        <td>${stateChip(r)}${r && !r.manual && (r.state === 'revisar' || r.state === 'diferencia') ? `<br><button class="inv-link small" data-pg="confirm" data-id="${p.id}">Confirmar</button>` : ''}</td>
        <td><b>${e(p.who)}</b><br><small class="muted">${e(p.company)} · ${e(p.no)}${p.kind !== 'pedido' ? ' · ' + e(p.kind) : ''}${p.demo ? ' · demo' : ''}</small></td>
        <td class="r">${p.f.amount != null ? bs(p.f.amount) : '-'}${p.f.amount != null && Math.abs(p.f.amount - p.expected) >= 0.01 ? `<br><small style="color:var(--bad)">a pagar ${bs(p.expected)}</small>` : ''}</td>
        <td style="white-space:nowrap">${fmtD(p.f.date) || '-'} ${p.f.time || ''}</td>
        <td>${e(p.f.sender || '-')}</td><td>${e(p.f.txn || '-')}</td>
        <td>${G().chip([READ_TXT[p.status] || p.status, p.status === 'leido' ? 'ok' : p.status === 'revisar' ? 'warn' : 'bad'])}</td>
        <td class="pg-bank">${r && r.line ? `<b>${bs(r.line.credit)}</b> · ${fmtD(r.line.date)} ${r.line.time || ''}<small>${e(r.line.desc)}</small>${r.why?.length ? `<small>Coincide: ${e(r.why.join(', '))}</small>` : ''}` : r ? '<span class="muted">No está en el extracto</span>' : '<span class="muted">-</span>'}</td>
      </tr>`).join('') : `<tr><td colspan="8" class="muted" style="text-align:center;padding:34px">Nada con este filtro.</td></tr>`}</tbody></table></div>
    </section>
    ${recon && recon.extras.length ? `<section class="card" style="overflow:hidden"><div class="panel-head" style="padding:18px 20px 6px"><h2 class="h3">Ingresos del extracto sin comprobante</h2><span class="small muted">Entraron a la cuenta pero nadie subió el comprobante</span></div>
      <div class="tbl-wrap"><table class="tbl tbl--min"><thead><tr><th>Fecha</th><th>Hora</th><th>Descripción</th><th>Referencia</th><th class="r">Monto</th></tr></thead><tbody>${recon.extras.map((l) => `<tr><td>${fmtD(l.date)}</td><td>${l.time || '-'}</td><td>${e(l.desc)}</td><td>${e(l.ref || '-')}</td><td class="r"><b>${bs(l.credit)}</b></td></tr>`).join('')}</tbody></table></div></section>` : ''}
    `;
  };

  /* ---------------- Eventos ---------------- */
  document.addEventListener('click', async (ev) => {
    const el = ev.target.closest('[data-pg]'); if (!el) return;
    const a = el.dataset.pg;
    try {
      if (a === 'filter') { ui.filter = el.dataset.v; G().rerender(); }
      if (a === 'pdf-read') { const pays = G().pays(); await G().saveFile(`Comprobantes leidos ${isoToday()}.pdf`, await reportRead(pays, computeRecon(pays))); }
      if (a === 'pdf-recon') { const pays = G().pays(); const L = G().live(); await G().saveFile(`Conciliacion bancaria ${isoToday()}.pdf`, await reportRecon(pays, computeRecon(pays), L.recon)); }
      if (a === 'sample-stmt') await G().saveFile('Extracto de ejemplo (demo).pdf', await sampleStatement(G().pays()));
      if (a === 'confirm') { const L = G().live(); L.recon.manual = { ...(L.recon.manual || {}), [el.dataset.id]: true }; G().liveSave(); G().toast('Coincidencia confirmada'); G().rerender(); }
    } catch (err) { G().toast(err.message || 'No se pudo completar la acción', 'info'); }
  });
  document.addEventListener('change', async (ev) => {
    const t = ev.target; if (t.dataset.pgfile !== 'stmt' || !t.files[0]) return;
    const file = t.files[0]; t.value = '';
    ui.busy = 'Leyendo el extracto…'; G().rerender();
    try {
      const st = await readStatement(file);
      if (!st.rows.length) throw new Error('No se encontraron movimientos con fecha y monto en el extracto.');
      const L = G().live(); L.recon = { name: file.name, at: Date.now(), ...st, manual: {} }; G().liveSave();
      ui.busy = ''; ui.filter = 'todos'; G().toast(`Extracto leído: ${st.rows.filter((r) => r.credit > 0).length} ingresos`); G().rerender();
    } catch (err) { ui.busy = ''; G().toast(err.message || 'No se pudo leer el extracto', 'info'); G().rerender(); }
  });

  window.GeradPagos = { read, parseReceipt, evaluate, sample, readStatement, reconcile, view, warm: () => getOCR().catch(() => {}) };
})();
