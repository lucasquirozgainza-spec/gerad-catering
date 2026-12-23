/* ==========================================================
   DATOS DE CONTACTO · reemplaza estos valores por los reales
   ========================================================== */
const CONTACTO = {
  whatsapp: '59170000000',              // número con código de país, sin + ni espacios
  whatsappTexto: '+591 700 00000',
  email: 'hola@gerad.com',
  ciudad: 'Bolivia',
  instagram: '#', facebook: '#', tiktok: '#',
};

const PH = { // fotos incluidas en el archivo
  hero: 'assets/web/ca6d07bd3d.jpg', quinoa: 'assets/web/51fcddbb02.jpg',
  ffClasica: 'assets/web/ff-clasica.jpg', ffDoble: 'assets/web/ff-doble.jpg', ffAlitas: 'assets/web/ff-alitas.jpg',
  burger: 'assets/web/7963c5d060.jpg', wrap: 'assets/web/6c186616b0.jpg',
  steak: 'assets/web/d9ff7a3232.jpg', fuego: 'assets/web/6a10bbeb64.jpg',
  bowl: 'assets/web/1fa8208cbf.jpg', rollitos: 'assets/web/4f2e1ef32d.jpg',
  canapes: 'assets/web/f2c0929cab.jpg', bocaditos: 'assets/web/9c21a3859e.jpg',
  sopa: 'assets/web/ab67a886c4.jpg', lasana: 'assets/web/8311da05ae.jpg',
};

const VIDEO_FUEGO = 'assets/web/8c81e52557.mp4';

const I = { // íconos de línea
  grill: '<path d="M12 3c1 3.5 4.5 5 4.5 9.2A4.5 4.5 0 0 1 12 16.7a4.5 4.5 0 0 1-4.5-4.5c0-2.3 1.3-3.4 2.2-4.7.4 1.6 1.3 2.4 2.3 2.7C11.6 8 11.2 5.6 12 3z"/><path d="M4 20h16M6.5 20l1.5-3M17.5 20 16 17"/>',
  fastfood: '<path d="M4.5 11a7.5 6 0 0 1 15 0z"/><path d="M3.5 14.5h17"/><path d="M4.5 18h15a1 1 0 0 1-1 2h-13a1 1 0 0 1-1-2z"/><path d="M9 8h.01M12 7h.01M15 8h.01"/>',
  catering: '<path d="M3.5 17.5h17"/><path d="M5 17.5a7 7 0 0 1 14 0"/><path d="M12 8.5V6.5M10.5 6.5h3"/><path d="M5.5 20.5h13"/>',
  eventos: '<path d="M7 3h5l-.4 5.2a2.1 2.1 0 0 1-4.2 0z"/><path d="M9.5 10.4V19M7 19h5"/><path d="M15.5 6h4l-.4 4.6a1.6 1.6 0 0 1-3.2 0z"/><path d="M17.5 12.2V19M15.5 19h4"/>',
  light: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.2a3.5 3.5 0 0 1 0 6.6M18.5 20a6.5 6.5 0 0 0-2.5-5.1"/>',
  truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
};
const ico = (n, cls = 'h-6 w-6') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* Divisiones: una sola fuente de datos para menú, bento, pestañas, formulario y footer */
const DIVS = [
  { id: 'catering', name: 'Catering', label: 'CATERING', l: '#153121', d: '#9FC2AE', icon: 'catering',
    line: 'Almuerzos corporativos para tu empresa, todos los días.',
    title: 'El almuerzo de tu equipo, resuelto cada día.',
    text: 'Publicamos el menú de la semana, cada trabajador elige y paga desde su celular, y nosotros entregamos en tu empresa a la hora acordada.',
    feats: [['phone', 'Pedido desde el celular', 'Menú con fotos, pago con QR y pedido listo en un minuto.'], ['clock', 'Menú semanal', 'Platos distintos cada día y postre del día.'], ['truck', 'Entrega en tu empresa', 'Puntual, en el punto y horario que definas.'], ['star', 'Pedido semanal', 'Quien arma su semana completa recibe un descuento o un regalo.']],
    ideal: ['Empresas', 'Oficinas', 'Equipos de trabajo'], cta: 'Cotizar catering', photos: ['hero', 'quinoa'] },
  { id: 'grill', name: 'Grill', label: 'GRILL', l: '#242424', d: '#CFCFCF', icon: 'grill',
    line: 'Parrilla y cortes a la brasa con carácter.',
    title: 'Fuego lento, cortes con carácter.',
    text: 'Carnes seleccionadas a la brasa, parrilladas para compartir y guarniciones de la casa para reunirse alrededor de la mesa.',
    feats: [['grill', 'Cortes a la brasa', 'Selección de carnes en su punto exacto.'], ['users', 'Parrilladas para grupos', 'Tablas para compartir en familia o con amigos.'], ['star', 'Guarniciones de la casa', 'Acompañamientos y salsas propias.'], ['truck', 'Parrilla para tu evento', 'Llevamos la parrilla a donde estés.']],
    ideal: ['Fines de semana', 'Celebraciones', 'Reuniones'], cta: 'Reservar en Grill', photos: ['steak', 'fuego'] },
  { id: 'fastfood', name: 'Fast Food', label: 'FAST FOOD', l: '#D42A1E', d: '#F6B81F', icon: 'fastfood',
    line: 'Rápido, sabroso y sin vueltas.',
    title: 'Sabor rápido, sin perder la calidad.',
    text: 'Hamburguesas, alitas y combos preparados al momento, para llevar o para tu oficina, con la misma cocina Gerad.',
    feats: [['fastfood', 'Hamburguesas y alitas', 'Recetas propias, preparadas al momento.'], ['clock', 'Listo en minutos', 'Para cuando el hambre no espera.'], ['users', 'Combos para la oficina', 'Pedidos grupales para tu equipo.'], ['truck', 'Para llevar', 'Pide y recoge, o recíbelo donde estés.']],
    ideal: ['Antojos', 'Oficina', 'Para llevar'], cta: 'Hacer pedido', photos: ['ffDoble', 'ffAlitas'] },
  { id: 'eventos', name: 'Eventos', label: 'EVENTOS', l: '#A38349', d: '#D8BA82', icon: 'eventos',
    line: 'Banquetes y montajes para los días importantes.',
    title: 'Los días importantes merecen una mesa a la altura.',
    text: 'Diseñamos el menú, montamos y servimos. Desde un coffee break hasta un matrimonio, con atención a cada detalle.',
    feats: [['star', 'Matrimonios y aniversarios', 'Menús de banquete a tu medida.'], ['users', 'Eventos corporativos', 'Lanzamientos, cenas y fiestas de fin de año.'], ['clock', 'Coffee break y bocaditos', 'Para reuniones, cursos y conferencias.'], ['check', 'Montaje y servicio', 'Vajilla, decoración de mesa y personal de servicio.']],
    ideal: ['Bodas', 'Empresas', 'Celebraciones'], cta: 'Cotizar mi evento', photos: ['canapes', 'bocaditos'] },
  { id: 'light', name: 'Light', label: 'LIGHT', l: '#6B866B', d: '#A9C7A7', icon: 'light',
    line: 'Comida ligera, fresca y balanceada.',
    title: 'Ligero, fresco y con todo el sabor.',
    text: 'Bowls, ensaladas y platos a la plancha pensados para comer bien todos los días, sin renunciar a lo rico.',
    feats: [['light', 'Bowls y ensaladas', 'Ingredientes frescos y de temporada.'], ['clock', 'Planes semanales', 'Tu semana resuelta, plato a plato.'], ['check', 'Opciones vegetarianas', 'Platos completos, sin carne.'], ['star', 'A la plancha', 'Proteínas magras y guarniciones ligeras.']],
    ideal: ['Vida activa', 'Oficina', 'Planes semanales'], cta: 'Ver planes Light', photos: ['bowl', 'rollitos'] },
];
const accStyle = (d) => `data-acc style="--acc-l:${d.l};--acc-d:${d.d}"`;
const sub = (d, size = '13px') => `<span class="sub sub--${d.id} acc-text" style="font-size:${size}">${d.label}</span>`;
const lockup = (d, h = 34, size = '12px', center = false) => `<span class="inline-flex flex-col ${center ? 'items-center' : 'items-start'} gap-1"><span class="gerad text-bosque dark:text-marfil" style="--h:${h}px" aria-hidden="true"></span>${sub(d, size)}</span>`;
const $ = (s, r = document) => r.querySelector(s);
const waLink = (msg) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(msg)}`;
let current = 'catering';

/* ---------- Render ---------- */
function renderNav() {
  const item = (d) => `<button type="button" data-go="${d.id}" ${accStyle(d)} class="div-item">
      <span class="h-10 w-[3px] shrink-0 acc-bg" aria-hidden="true"></span>
      <span class="min-w-0"><span class="block text-[15px] font-semibold text-bosque dark:text-marfil">Gerad ${d.name}</span><span class="block truncate text-[13px] text-tinta-2">${d.line}</span></span>
    </button>`;
  $('#divPopList').innerHTML = DIVS.map(item).join('');
  $('#mobList').innerHTML = DIVS.map(item).join('');
  $('#heroStack').innerHTML = DIVS.map((d) => `<li class="border-b border-marfil/15"><button type="button" data-go="${d.id}" data-acc style="--acc-l:${d.d};--acc-d:${d.d}" class="group flex w-full items-center justify-between gap-3 px-2 py-3.5 text-left transition hover:bg-marfil/[.05]">
      <span class="flex items-center gap-3"><span class="acc-text">${ico(d.icon, 'h-5 w-5')}</span><span class="gerad text-marfil" style="--h:22px" aria-hidden="true"></span>${sub(d, '11px')}<span class="sr-only">Gerad ${d.name}</span></span>
      <span class="text-[13px] text-marfil/55 transition group-hover:text-marfil">Ver</span></button></li>`).join('');
  $('#tape').innerHTML = DIVS.map((d) => `<span>Gerad ${d.name}</span>`).join('');
  $('#footList').innerHTML = DIVS.map((d) => `<li><button type="button" data-go="${d.id}" class="text-[15px] text-white/75 transition hover:text-white">Gerad ${d.name}</button></li>`).join('');
  $('#qDivs').innerHTML = DIVS.map((d) => `<label ${accStyle(d)} class="nm-btn relative cursor-pointer justify-start px-3 py-3 text-sm has-[:checked]:shadow-[var(--g-neu-hundido)]">
      <input type="radio" name="division" value="${d.id}" class="sr-only"><span class="acc-text">${ico(d.icon, 'h-5 w-5')}</span>${d.name}</label>`).join('');
}

const tint = (d, p) => `color-mix(in srgb, ${d.l} ${p}%, #FFFFFF)`;
function renderBento() {
  /* Composición editorial asimétrica: Catering abre con un bloque verde y dos fotos de distinta proporción;
     las demás divisiones alternan la posición y el formato de su foto. Todo en relieve suave, sin fotos circulares. */
  const span = { catering: 'sm:col-span-2 lg:col-span-7 lg:row-span-2', grill: 'lg:col-span-5', fastfood: 'lg:col-span-5', eventos: 'sm:col-span-1 lg:col-span-6', light: 'sm:col-span-1 lg:col-span-6' };
  const shape = { grill: 'aspect-[16/10]', fastfood: 'aspect-[4/5]', eventos: 'aspect-[16/9]', light: 'aspect-[4/5]' };
  $('#bento').innerHTML = DIVS.map((d) => {
    if (d.id === 'catering') return `<article data-acc style="--acc-l:#9FC2AE;--acc-d:#9FC2AE;background:var(--g-bosque)" class="bento-card nm on-dark reveal relative flex cursor-pointer flex-col justify-between p-7 text-marfil sm:p-9 ${span[d.id]}" data-card="${d.id}">
      <span class="inline-flex flex-col items-start gap-1"><span class="gerad text-marfil" style="--h:46px" aria-hidden="true"></span><span class="sub sub--catering" style="font-size:13px;color:#C9DBCF">CATERING</span></span>
      <div class="mt-8 grid grid-cols-5 items-end gap-4">
        <img src="${PH[d.photos[0]]}" alt="Almuerzo del menú semanal" class="ph col-span-3 aspect-[4/5]">
        <div class="col-span-2 grid gap-4"><img src="${PH[d.photos[1]]}" alt="Plato del menú" class="ph aspect-square"><p class="font-serif text-[22px] leading-snug text-marfil/85">Menú nuevo cada semana.</p></div>
      </div>
      <div class="mt-8">
        <h3 class="ttl text-[36px] sm:text-[42px]">Gerad Catering</h3>
        <p class="mt-2 max-w-md text-[15px] leading-relaxed text-marfil/75">${d.line}</p>
        <button type="button" data-go="${d.id}" class="nm-btn mt-6 px-5 py-3 text-sm">Ver detalles<span class="sr-only"> de Gerad Catering</span></button>
      </div>
    </article>`;
    const flip = d.id === 'fastfood' || d.id === 'light';
    return `<article ${accStyle(d)} class="bento-card nm reveal relative flex cursor-pointer flex-col gap-6 p-6 sm:p-7 ${flip ? 'sm:flex-row' : ''} ${span[d.id]}" data-card="${d.id}" style="--acc-l:${d.l};--acc-d:${d.l}">
      <img src="${PH[d.photos[0]]}" alt="" class="ph ${shape[d.id]} ${flip ? 'sm:w-[42%] sm:shrink-0' : ''}">
      <div class="flex min-w-0 flex-1 flex-col">
        ${lockup(d, 32, '12px')}
        <h3 class="ttl mt-5 text-[28px] text-tinta">Gerad <span class="acc-text">${d.name}</span></h3>
        <p class="mt-2 max-w-sm text-[15px] leading-relaxed text-tinta-2">${d.line}</p>
        <button type="button" data-go="${d.id}" class="nm-btn mt-auto self-start px-5 py-3 text-sm acc-text" style="margin-top:22px">Ver detalles<span class="sr-only"> de Gerad ${d.name}</span></button>
      </div>
    </article>`;
  }).join('');
}

function renderTabs() {
  $('#tabs').innerHTML = DIVS.map((d) => `<button type="button" role="tab" id="tab-${d.id}" aria-controls="panel" aria-selected="${d.id === current}" tabindex="${d.id === current ? 0 : -1}" data-tab="${d.id}" ${accStyle(d)}
    class="tab relative shrink-0 pb-2 text-[17px] font-semibold text-carbon/45 transition hover:text-carbon">${d.name}</button>`).join('');
}

/* Contenido de "Explorar": la necesidad, la historia y las imágenes de cada división */
const STORY = {
  catering: {
    need: 'El sabor manda.',
    story: 'En Gerad Catering cocinamos con amor y sazón para que tu equipo coma bien de verdad, esté donde esté. Cada día rotamos el menú con platos distintos; cada persona elige y paga desde su celular, y nosotros lo llevamos a la hora acordada.',
    quote: 'Cocina hecha con dedicación, directo a tu equipo.',
    banner: 'hero', gallery: ['sopa', 'quinoa', 'hero'] },
  grill: {
    need: 'Hay conversaciones que solo se dan alrededor del fuego.',
    story: 'Gerad Grill es nuestra parrilla a leña. Cortes seleccionados, el tiempo justo de fuego y guarniciones de la casa, para compartir en la mesa. También llevamos la parrilla a tu evento con todo lo necesario, para que tú solo pongas a los invitados.',
    quote: 'El fuego no se apura. Nosotros tampoco.',
    banner: 'steak', gallery: ['fuego'], video: true },
  fastfood: {
    need: 'Cuando el hambre aprieta y no hay tiempo, igual quieres comer bien.',
    story: 'Gerad Fast Food lleva la misma cocina a un formato rápido: hamburguesas, alitas y papas preparadas al momento. Para el antojo de la tarde, la reunión que se alargó o el pedido grupal de último minuto.',
    quote: 'Rápido no significa cualquier cosa.',
    banner: 'ffDoble', gallery: ['ffDoble', 'ffClasica', 'ffAlitas'] },
  eventos: {
    need: 'Una fecha importante no da segundas oportunidades.',
    story: 'Gerad Eventos se encarga de la comida y del servicio para que tú te encargues de tus invitados. Armamos el menú contigo, montamos la mesa y servimos: matrimonios, aniversarios, lanzamientos, coffee breaks y fiestas de fin de año.',
    quote: 'Tú disfrutas. Nosotros nos encargamos del resto.',
    banner: 'canapes', gallery: ['canapes', 'bocaditos'] },
  light: {
    need: 'Quieres comer sano, pero sin cocinar y sin una ensalada triste.',
    story: 'Gerad Light son bowls, ensaladas y platos a la plancha pensados para todos los días. Porciones equilibradas, ingredientes frescos y sabor de verdad, también en planes semanales para que tu semana ya esté resuelta.',
    quote: 'Ligero no tiene por qué ser aburrido.',
    banner: 'bowl', gallery: ['bowl', 'rollitos', 'quinoa'] },
};
DIVS.forEach((d) => Object.assign(d, STORY[d.id]));

/* Fast Food: interfaz propia de comida rápida */
const FF_ITEMS = [
  { k: 'ffClasica', name: 'Hamburguesa clásica', line: 'Pan brioche, carne a la plancha, queso, lechuga, tomate y papas fritas.' },
  { k: 'ffDoble', name: 'Hamburguesa doble con tocino', line: 'Doble carne, queso cheddar derretido, tocino crocante, cebolla y pepinillos.' },
  { k: 'ffAlitas', name: 'Alitas picantes', line: 'Alitas bañadas en salsa picante, con apio y salsa de la casa.' },
];
function renderFastFood(d, animate) {
  const tape = ['Hamburguesas', 'Alitas', 'Papas', 'Combos', 'Para llevar', 'Para tu oficina'].map((t) => `<span>${t}</span>`).join('');
  return `<div class="${animate ? 'panel-in' : ''} ff">
    <div class="grid items-center gap-12 lg:grid-cols-12">
      <div class="lg:col-span-6">
        <span class="inline-flex flex-col items-start gap-1"><span class="gerad text-[#1E1A16]" style="--h:40px" aria-hidden="true"></span><span class="ff-font text-[18px] tracking-[.12em] text-[#D42A1E]">FAST FOOD</span></span>
        <h3 class="ff-font mt-6 text-[64px] uppercase leading-[.92] text-[#1E1A16] sm:text-[92px]">¿Hambre?<br><span class="text-[#D42A1E]">Lo resolvemos</span><br>al momento.</h3>
        <p class="mt-6 max-w-md text-[17px] leading-relaxed text-[#1E1A16]/80">Hamburguesas, alitas y papas hechas al momento con la cocina de Gerad. Para el antojo de la tarde, la reunión que se alargó o el pedido de todo el equipo.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <button type="button" data-quote="fastfood" class="ff-font nm-btn px-8 py-4 text-[20px] uppercase tracking-[.04em]" style="background:#D42A1E;color:#fff">Hacer pedido</button>
          <a href="${waLink('Hola Gerad Fast Food, quiero hacer un pedido.')}" target="_blank" rel="noopener" class="ff-font nm-btn px-8 py-4 text-[20px] uppercase tracking-[.04em]">WhatsApp</a>
        </div>
      </div>
      <div class="relative lg:col-span-6">
        <div class="ff-collage relative mx-auto w-full max-w-[540px] pb-6">
          <img src="${PH.ffDoble}" alt="Hamburguesa doble con tocino y queso" class="ph ml-auto aspect-[4/5] w-[78%]" style="border-radius:32px;box-shadow:0 30px 60px -20px rgba(60,30,0,.55)">
          <img src="${PH.ffAlitas}" alt="Alitas picantes" class="ph absolute bottom-[16%] left-0 aspect-square w-[44%]" style="border-radius:50%;border:10px solid #F6B81F;box-shadow:0 22px 44px -14px rgba(60,30,0,.55)">
          <p class="ff-font mt-5 text-right text-[34px] uppercase leading-none text-[#1E1A16] sm:text-[40px]">Hecho <span class="text-[#D42A1E]">al momento</span></p>
        </div>
      </div>
    </div>

    <div class="-mx-5 mt-14 bg-[#1E1A16] py-4 text-[#F6B81F] sm:-mx-8 lg:mx-[calc(50%-50vw)]" aria-hidden="true">
      <div class="ff-font mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-5 text-[22px] uppercase tracking-[.04em]">${tape}</div>
    </div>

    <div class="mt-14">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h4 class="ff-font text-[48px] uppercase leading-none text-[#1E1A16]">El menú</h4>
        <p class="text-[15px] text-[#1E1A16]/75">Precios y combos del día por WhatsApp.</p>
      </div>
      <div class="mt-8 grid gap-5 sm:grid-cols-3">${FF_ITEMS.map((it) => `<article class="nm flex flex-col overflow-hidden" style="--g-neu-bg:#FFF8EA;background:#FFF8EA">
          <img src="${PH[it.k]}" alt="${it.name}" class="ph aspect-[4/3]">
          <div class="flex flex-1 flex-col items-start p-6">
            <h5 class="ff-font text-[28px] uppercase leading-none text-[#242424]">${it.name}</h5>
            <p class="mt-2 mb-5 text-[15px] leading-relaxed text-[#242424]/70">${it.line}</p>
            <a href="${waLink(`Hola Gerad Fast Food, quiero pedir: ${it.name}.`)}" target="_blank" rel="noopener" class="ff-font nm-btn mt-auto px-6 py-3 text-[18px] uppercase tracking-[.04em]" style="background:#D42A1E;color:#fff">Pedir</a>
          </div>
        </article>`).join('')}</div>
    </div>

  </div>`;
}

const CTA_CLS = () => 'nm-pri whitespace-nowrap px-7 py-4 text-[15px]';
function renderPanel(animate = true) {
  const d = DIVS.find((x) => x.id === current);
  const p = $('#panel');
  p.setAttribute('aria-labelledby', `tab-${d.id}`);
  const ideal = d.ideal.map((t, i, a) => (i === 0 ? t : (i === a.length - 1 ? ' y ' : ', ') + t.toLowerCase())).join('');
  if (d.id === 'fastfood') { p.innerHTML = renderFastFood(d, animate); return; }
  const dark = d.id === 'grill';
  const T = dark ? { h: 'text-[#F5F1EA]', b: 'text-[#F5F1EA]/75', m: 'text-[#F5F1EA]/55', line: 'border-white/15', q: 'text-[#F5F1EA]' } : { h: 'text-tinta', b: 'text-tinta-2', m: 'text-tinta-2', line: 'border-linea', q: 'text-bosque' };
  const ph = (k) => PH[k];

  /* Composición visual propia de cada división */
  const V = { // fotografía rectangular, en proporciones distintas por división
    catering: `<div class="grid grid-cols-5 items-end gap-4">
        <img src="${ph('hero')}" alt="Almuerzo de Gerad Catering" class="ph col-span-3 aspect-[4/5]">
        <div class="col-span-2 grid gap-4"><img src="${ph('sopa')}" alt="Sopa de maní" class="ph aspect-square"><img src="${ph('quinoa')}" alt="Plato de quinua" class="ph aspect-[4/3]"></div>
      </div>`,
    grill: `<div class="grid grid-cols-5 items-end gap-4">
        <video class="ph col-span-3 aspect-[4/5]" src="${VIDEO_FUEGO}" autoplay muted loop playsinline aria-label="Fuego de leña de Gerad Grill"></video>
        <img src="${ph('steak')}" alt="Corte con chimichurri" class="ph col-span-2 aspect-[3/4]">
      </div>`,
    fastfood: `<div class="grid grid-cols-5 items-end gap-4">
        <img src="${ph('ffDoble')}" alt="Hamburguesa doble con tocino y queso" class="ph col-span-3 aspect-[4/5]">
        <img src="${ph('ffAlitas')}" alt="Alitas picantes" class="ph col-span-2 aspect-square">
      </div>`,
    light: `<div class="grid grid-cols-5 items-end gap-4">
        <img src="${ph('rollitos')}" alt="Rollitos de lechuga" class="ph col-span-2 aspect-[3/4]">
        <img src="${ph('bowl')}" alt="Bowl de verduras" class="ph col-span-3 aspect-[4/5]">
      </div>`,
    eventos: `<div class="grid grid-cols-5 items-end gap-4">
        <img src="${ph('canapes')}" alt="Mesa de canapés" class="ph col-span-3 aspect-[4/5]">
        <img src="${ph('bocaditos')}" alt="Mesa de bocaditos y postres" class="ph col-span-2 aspect-[3/4]">
      </div>`,
  };
  

  p.innerHTML = `<div data-acc style="--acc-l:${dark ? '#E9D9BF' : d.l};--acc-d:${dark ? '#E9D9BF' : d.l}" class="${animate ? 'panel-in' : ''} relative">
    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
      <div class="lg:col-span-6">
        <span class="inline-flex flex-col items-start gap-1"><span class="gerad ${dark ? 'text-[#F5F1EA]' : 'text-bosque'}" style="--h:40px" aria-hidden="true"></span><span class="sub sub--${d.id}" style="font-size:12px;color:${dark ? '#E9D9BF' : d.l}">${d.label}</span></span>
        <h3 class="ttl mt-7 text-[34px] ${T.h} sm:text-[40px]">${d.need}</h3>
        <p class="mt-5 text-[16px] leading-[1.75] ${T.b}">${d.story}</p>
        <p class="mt-7 font-serif text-[26px] italic leading-snug ${T.q}">${d.quote}</p>
      </div>
      <div class="lg:col-span-6">${V[d.id]}</div>
    </div>
    <div class="mt-12 border-t pt-10 ${T.line}">
      <dl class="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">${d.feats.map(([ic, t, s]) => `<div>
          <dt class="text-[16px] font-semibold ${T.h}">${t}</dt><dd class="mt-2 text-[15px] leading-relaxed ${T.b}">${s}</dd></div>`).join('')}</dl>
      <div class="mt-10 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between ${T.line}">
        <p class="text-[15px] ${T.b}"><span class="font-semibold acc-text">Ideal para:</span> ${ideal}.</p>
        <div class="flex flex-wrap gap-3">
          ${d.id === 'catering' || d.id === 'eventos' ? `<a href="#${d.id}/${d.id === 'catering' ? 'contratar' : 'fecha'}" class="${CTA_CLS(dark)}">${d.id === 'catering' ? 'Contratar catering' : 'Guardar fecha'}</a>` : `<button type="button" data-quote="${d.id}" class="${CTA_CLS()}">${d.cta}</button>`}
          <a href="${waLink(`Hola Gerad ${d.name}, quisiera más información.`)}" target="_blank" rel="noopener" class="nm-btn whitespace-nowrap px-7 py-4 text-[15px]">WhatsApp</a>
        </div>
      </div>
    </div>
  </div>`;
}


/* ---------- Menús ---------- */
const divBtn = $('#divBtn'), divPop = $('#divPop');
const setDiv = (open) => { divPop.hidden = !open; divBtn.setAttribute('aria-expanded', open); $('#divChev').style.transform = open ? 'rotate(180deg)' : ''; };
divBtn.addEventListener('click', () => setDiv(divPop.hidden));
// Se cierra al desplazarse, para no quedar encima del contenido ni del pie de página
addEventListener('scroll', () => { if (!divPop.hidden) setDiv(false); }, { passive: true });
const mobBtn = $('#mobBtn'), mob = $('#mobMenu');
const setMobDiv = (open) => { const l = $('#mobList'), b = $('#mobDivBtn'); if (!l || !b) return; l.hidden = !open; b.setAttribute('aria-expanded', open); };
const setMob = (open) => { mob.hidden = !open; mobBtn.setAttribute('aria-expanded', open); if (!open) setMobDiv(false); };
document.addEventListener('click', (e) => {
  if (e.target.closest('#mobDivBtn')) { setMobDiv($('#mobList').hidden); return; }
  if (!mob.hidden && !e.target.closest('#mobMenu') && !e.target.closest('#mobBtn')) setMob(false); // tocar fuera cierra el menú
  if (e.target.closest('#mobList [data-go]')) setMob(false);
});
mobBtn.addEventListener('click', () => setMob(mob.hidden));

/* ---------- Cotizar ---------- */
const dlg = $('#quote');
function openQuote(id) {
  const r = id && $(`#qDivs input[value="${id}"]`); if (r) r.checked = true;
  $('#qErr').classList.add('hidden');
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
}
$('#qForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const nombre = (f.get('nombre') || '').trim();
  if (!nombre) { $('#qErr').classList.remove('hidden'); e.target.nombre.focus(); return; }
  const d = DIVS.find((x) => x.id === f.get('division'));
  const lines = [`Hola${d ? ' Gerad ' + d.name : ' Gerad'}, quiero una cotización.`, `Nombre: ${nombre}`];
  if (f.get('empresa')) lines.push(`Empresa: ${f.get('empresa')}`);
  if (f.get('fecha')) lines.push(`Fecha: ${f.get('fecha')}`);
  if (f.get('personas')) lines.push(`Personas: ${f.get('personas')}`);
  if ((f.get('mensaje') || '').trim()) lines.push(`Detalle: ${f.get('mensaje').trim()}`);
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  dlg.close(); e.target.reset();
});
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

/* ---------- Clics delegados ---------- */
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  const card = e.target.closest('[data-card]');
  const q = e.target.closest('[data-quote]');
  const tab = e.target.closest('[data-tab]');
  if (q) { e.preventDefault(); setDiv(false); setMob(false); openQuote(q.dataset.quote); return; }
  if (go || card) { e.preventDefault(); location.hash = (go || card).dataset.go || card.dataset.card; return; }
  if (tab) { location.hash = tab.dataset.tab; return; }
  if (e.target.closest('[data-close-quote]')) { dlg.close(); return; }
  if (e.target.closest('[data-close-mob]')) setMob(false);
  if (!e.target.closest('#divMenu')) setDiv(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setDiv(false); setMob(false); }
  const t = e.target.closest('[role="tab"]');
  if (t && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const i = DIVS.findIndex((d) => d.id === t.dataset.tab);
    const n = DIVS[(i + (e.key === 'ArrowRight' ? 1 : DIVS.length - 1)) % DIVS.length];
    location.hash = n.id; e.preventDefault();
  }
});

/* ---------- Formularios propios: Catering empresarial y Guardar fecha ---------- */
const field = (lbl, inner, cls = '') => `<label class="f-lbl ${cls}">${lbl}${inner}</label>`;
const formCatering = () => `<div id="contratar" class="mt-20 grid scroll-mt-28 gap-12 border-t pt-16 lg:grid-cols-12 lg:items-center lg:gap-16" data-line>
      <div class="lg:col-span-5">
        <h2 class="ttl mt-3 text-[40px] text-bosque">Almuerzo diario para tu equipo</h2>
      </div>
      <form data-form="catering" class="nm p-7 sm:p-10 lg:col-span-7" novalidate>
        <div class="grid gap-5 sm:grid-cols-2">
          ${field('Empresa', '<input name="empresa" required autocomplete="organization" class="f-in" placeholder="Nombre de la empresa">')}
          ${field('Persona de contacto', '<input name="nombre" required autocomplete="name" class="f-in" placeholder="Tu nombre">')}
          ${field('Teléfono', '<input name="tel" type="tel" autocomplete="tel" class="f-in" placeholder="Para coordinar">')}
          ${field('Cantidad de trabajadores', '<input name="personas" type="number" min="1" inputmode="numeric" class="f-in" placeholder="Aproximado">')}
          ${field('Zona o dirección de entrega', '<input name="lugar" class="f-in" placeholder="Barrio, avenida o edificio">', 'sm:col-span-2')}
          ${field('Hora de entrega', '<input name="hora" type="time" class="f-in" value="12:30">')}
          ${field('Desde cuándo', '<input name="inicio" type="date" class="f-in">')}
          ${field('Comentarios', '<textarea name="mensaje" rows="3" class="f-in resize-none" placeholder="Turnos, dietas especiales, lo que debamos saber"></textarea>', 'sm:col-span-2')}
        </div>
        <p class="f-err mt-4 hidden text-sm font-semibold text-tomate" role="alert">Escribe el nombre de la empresa y tu nombre.</p>
        <button class="nm-pri mt-6 w-full px-6 py-4 text-[15px]">Enviar por WhatsApp</button>
      </form>
    </div>`;
const formEvento = () => `<div id="fecha" class="mt-20 grid scroll-mt-28 gap-12 border-t pt-16 lg:grid-cols-12 lg:items-center lg:gap-16" data-line>
      <div class="lg:col-span-5">
        <h2 class="ttl mt-3 text-[40px] text-bosque">Catering para tu evento</h2>
      </div>
      <form data-form="evento" class="nm p-7 sm:p-10 lg:col-span-7" novalidate>
        <div class="grid gap-5 sm:grid-cols-2">
          ${field('Fecha del evento', '<input name="fecha" type="date" required class="f-in">')}
          ${field('Tipo de evento', '<select name="tipo" class="f-in"><option>Matrimonio</option><option>Aniversario</option><option>Cumpleaños</option><option>Evento corporativo</option><option>Coffee break</option><option>Otro</option></select>')}
          ${field('Cantidad de invitados', '<input name="personas" type="number" min="1" inputmode="numeric" class="f-in" placeholder="Aproximado">')}
          ${field('Lugar', '<input name="lugar" class="f-in" placeholder="Salón, casa, empresa">')}
          ${field('Tu nombre', '<input name="nombre" required autocomplete="name" class="f-in" placeholder="Nombre y apellido">')}
          ${field('Teléfono', '<input name="tel" type="tel" autocomplete="tel" class="f-in" placeholder="Para confirmarte">')}
          ${field('Detalles', '<textarea name="mensaje" rows="3" class="f-in resize-none" placeholder="Horario, estilo, lo que imaginas"></textarea>', 'sm:col-span-2')}
        </div>
        <p class="f-err mt-4 hidden text-sm font-semibold text-tomate" role="alert">Elige la fecha y escribe tu nombre.</p>
        <button class="nm-pri mt-6 w-full px-6 py-4 text-[15px]">Enviar por WhatsApp</button>
      </form>
    </div>`;
function renderExtra() {
  const box = $('#extra');
  box.innerHTML = current === 'catering' ? formCatering() : current === 'eventos' ? formEvento() : '';
}
const COT_BG = { cat: 'var(--g-crema)', evt: 'var(--g-hueso)' };
let cotShown = null;
function renderCotizar(sub) {
  const res = sub === 'reservar'; const key = res ? 'evt' : 'cat';
  const bg = COT_BG[key];
  document.body.style.backgroundColor = bg; document.body.style.setProperty('--g-neu-bg', bg);
  [['tabCot', !res], ['tabRes', res]].forEach(([id, on]) => { const t = $('#' + id); t.className = `nm-btn px-5 py-3 text-sm${on ? '' : ' !shadow-none'}`; t.setAttribute('aria-selected', String(on)); });
  const box = $('#cotBox');
  if (cotShown === key && box.innerHTML) return;
  const put = () => { box.innerHTML = res ? formEvento() : formCatering(); requestAnimationFrame(() => box.classList.remove('is-out')); };
  if (cotShown === null || !box.innerHTML) put(); else { box.classList.add('is-out'); setTimeout(put, 220); }
  cotShown = key;
}
// Las pestañas cambian el formulario sin mover la página
document.addEventListener('click', (e) => {
  const t = e.target.closest('#tabCot, #tabRes'); if (!t) return;
  e.preventDefault();
  const res = t.id === 'tabRes';
  history.replaceState(null, '', res ? '#cotizar/reservar' : '#cotizar');
  renderCotizar(res ? 'reservar' : '');
});

/* ---------- Secciones: cada botón abre su propia vista con su fondo ---------- */
const VIEW_BG = { inicio: '#F6F1E7', cotizar: '#F6F1E7', catering: '#F2EEE3', grill: '#242424', fastfood: '#F6B81F', light: '#F1F0E6', eventos: '#FBF8F1', nosotros: '#F6F1E7', contacto: '#FBF8F1' };
const TITLES = { inicio: 'Gerad Catering', cotizar: 'Cotizar · Gerad Catering', nosotros: 'Nosotros · Gerad Catering', contacto: 'Contacto · Gerad Catering' };
function route() {
  let [v, sub] = location.hash.slice(1).split('/');
  if (!v) v = 'inicio';
  if (!VIEW_BG[v]) { const el = document.getElementById(v); sub = el ? v : ''; v = el && el.closest('[data-view]') ? el.closest('[data-view]').dataset.view : 'inicio'; }
  const isDiv = DIVS.some((d) => d.id === v);
  document.querySelectorAll('[data-view]').forEach((sec) => { sec.hidden = !(sec.dataset.view === v || (isDiv && sec.dataset.view === 'division')); });
  document.body.style.backgroundColor = VIEW_BG[v]; document.body.style.setProperty('--g-neu-bg', VIEW_BG[v]);
  document.body.dataset.page = v;
  if (isDiv) { current = v; renderTabs(); renderPanel(true); renderExtra(); }
  if (v === 'cotizar') { renderCotizar(sub); sub = ''; } else { cotShown = null; }
  const d = DIVS.find((x) => x.id === v);
  document.title = d ? `Gerad ${d.name}` : TITLES[v];
  document.querySelectorAll('[data-nav]').forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === v || (a.dataset.nav === 'divisiones' && isDiv && v !== 'catering'))));
  setDiv(false); setMob(false);
  document.querySelectorAll('[data-view]:not([hidden]) .reveal').forEach((el) => el.classList.add('is-in'));
  const target = sub && document.getElementById(sub);
  if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }));
  else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
function select(id) { location.hash = id; }

/* Envío de formularios por WhatsApp */
document.addEventListener('submit', (e) => {
  const form = e.target; const kind = form.dataset.form || (form.id === 'cForm' ? 'contacto' : null);
  if (!kind) return;
  e.preventDefault();
  const f = new FormData(form); const g = (k) => (f.get(k) || '').toString().trim();
  const err = form.querySelector('.f-err');
  const ok = kind === 'catering' ? g('empresa') && g('nombre') : kind === 'evento' ? g('fecha') && g('nombre') : g('nombre');
  if (!ok) { err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  let lines = [];
  if (kind === 'catering') lines = ['Hola Gerad, quiero contratar catering empresarial.', `Empresa: ${g('empresa')}`, `Contacto: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('personas') && `Trabajadores: ${g('personas')}`, g('lugar') && `Entrega en: ${g('lugar')}`, g('hora') && `Hora de entrega: ${g('hora')}`, g('inicio') && `Desde: ${g('inicio')}`, g('mensaje') && `Comentarios: ${g('mensaje')}`];
  else if (kind === 'evento') lines = ['Hola Gerad Eventos, quiero guardar una fecha.', `Fecha: ${g('fecha')}`, `Evento: ${g('tipo')}`, g('personas') && `Invitados: ${g('personas')}`, g('lugar') && `Lugar: ${g('lugar')}`, `Nombre: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Detalles: ${g('mensaje')}`];
  else lines = [`Hola Gerad, escribo por: ${form.linea.selectedOptions[0].textContent}.`, `Nombre: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Mensaje: ${g('mensaje')}`];
  window.open(waLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener');
  form.reset();
});

/* ---------- Inicio ---------- */
renderNav(); renderBento();
$('#cLinea').innerHTML = '<option>Catering empresarial</option>' + DIVS.filter((d) => d.id !== 'catering').map((d) => `<option>Gerad ${d.name}</option>`).join('') + '<option>Otro tema</option>';
$('#cWa').href = waLink('Hola Gerad, quisiera más información.'); $('#cWa').textContent = CONTACTO.whatsappTexto;
$('#cMail').href = `mailto:${CONTACTO.email}`; $('#cMail').textContent = CONTACTO.email; $('#cCity').textContent = CONTACTO.ciudad;
route();
$('#year').textContent = new Date().getFullYear();
$('#footWa').href = waLink('Hola Gerad, quisiera más información.'); $('#footWa').textContent = CONTACTO.whatsappTexto;
$('#footMail').href = `mailto:${CONTACTO.email}`; $('#footMail').textContent = CONTACTO.email;
$('#footCity').textContent = CONTACTO.ciudad;
$('#footIg').href = CONTACTO.instagram; $('#footFb').href = CONTACTO.facebook; $('#footTk').href = CONTACTO.tiktok;
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12 }) : null;
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));
