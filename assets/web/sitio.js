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
// Gurú Grill by Gerardo Pedraza: contacto directo con el chef (reemplaza por sus datos reales)
const GERARDO = {
  whatsapp: '',            // su número, con código de país, sin + ni espacios (vacío = usa el de Gurú)
  // Enlaces provisorios: búsqueda de «Gerardo Pedraza» en cada red. Reemplázalos por los perfiles exactos.
  instagram: 'https://www.instagram.com/explore/search/keyword/?q=Gerardo%20Pedraza',
  tiktok: 'https://www.tiktok.com/search/user?q=Gerardo%20Pedraza',
  facebook: 'https://www.facebook.com/search/top?q=Gerardo%20Pedraza',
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
const VIDEO_ASADOR = 'assets/web/asador-gp.mp4'; // costillar a la cruz del chef Gerardo Pedraza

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
  { id: 'grill', name: 'Grill', label: 'GRILL', by: 'by Gerardo Pedraza', l: '#242424', d: '#CFCFCF', icon: 'grill',
    line: 'Parrilla y cortes a la brasa con carácter.',
    title: 'Fuego lento, cortes con carácter.',
    text: 'Carnes seleccionadas a la brasa, parrilladas para compartir y guarniciones de la casa para reunirse alrededor de la mesa.',
    feats: [['grill', 'Cortes a la brasa', 'Selección de carnes en su punto exacto.'], ['users', 'Parrilladas para grupos', 'Tablas para compartir en familia o con amigos.'], ['star', 'Guarniciones de la casa', 'Acompañamientos y salsas propias.'], ['truck', 'Parrilla para tu evento', 'Llevamos la parrilla a donde estés.']],
    ideal: ['Fines de semana', 'Celebraciones', 'Reuniones'], cta: 'Reservar en Grill', photos: ['steak', 'fuego'] },
  { id: 'fastfood', name: 'Fast Food', label: 'FAST FOOD', l: '#D42A1E', d: '#F6B81F', icon: 'fastfood',
    line: 'Rápido, sabroso y sin vueltas.',
    title: 'Sabor rápido, sin perder la calidad.',
    text: 'Hamburguesas, alitas y combos preparados al momento, para llevar o para tu oficina, con la misma cocina Gurú.',
    feats: [['fastfood', 'Hamburguesas y alitas', 'Recetas propias, preparadas al momento.'], ['clock', 'Listo en minutos', 'Para cuando el hambre no espera.'], ['users', 'Combos para la oficina', 'Pedidos grupales para tu equipo.'], ['truck', 'Para llevar', 'Pide y recoge, o recíbelo donde estés.']],
    ideal: ['Antojos', 'Oficina', 'Para llevar'], cta: 'Hacer pedido', photos: ['ffDoble', 'ffAlitas'] },
  { id: 'eventos', name: 'Eventos', label: 'EVENTOS', l: '#A38349', d: '#D8BA82', icon: 'eventos',
    line: 'Banquetes y montajes para los días importantes.',
    title: 'Los días importantes merecen una mesa a la altura.',
    text: 'Diseñamos el menú, montamos y servimos. Desde un coffee break hasta un matrimonio, con atención a cada detalle.',
    feats: [['star', 'Matrimonios y aniversarios', 'Menús de banquete a tu medida.'], ['users', 'Eventos corporativos', 'Lanzamientos, cenas y fiestas de fin de año.'], ['clock', 'Coffee break y bocaditos', 'Para reuniones, cursos y conferencias.'], ['check', 'Montaje y servicio', 'Vajilla, decoración de mesa y personal de servicio.']],
    ideal: ['Bodas', 'Empresas', 'Celebraciones'], cta: 'Cotizar mi evento', photos: ['canapes', 'bocaditos'] },
  { id: 'light', name: 'Light', label: 'LIGHT', l: '#6B866B', d: '#A9C7A7', icon: 'light',
    line: 'Dietas a domicilio: control, clásica o alta en proteína.',
    title: 'Tu dieta, en la puerta de tu casa.',
    text: 'Dietas a domicilio en tres perfiles, con porciones pensadas para tu objetivo y entrega en tu casa la noche anterior.',
    feats: [['light', 'Control', 'Porciones medidas, proteína magra y más vegetales. Menos frituras y salsas pesadas.'], ['check', 'Clásica', 'El plato de casa de siempre, bien servido y balanceado. Sin disfrazarlo de light.'], ['star', 'Alta en proteína', 'Más proteína y carbohidratos complejos: arroz, papa, camote o pasta. Para entrenamiento o trabajo físico.'], ['clock', 'Entrega nocturna', 'Tu dieta de mañana llega a tu casa la noche anterior, en cadena de frío, en envase apto para microondas y con instrucciones para recalentar.']],
    ideal: ['Quien quiere cuidarse', 'Quien entrena', 'Quien no tiene tiempo para cocinar'], cta: 'Ver planes Light', photos: ['bowl', 'rollitos'] },
];
const accStyle = (d) => `data-acc style="--acc-l:${d.l};--acc-d:${d.d}"`;
const sub = (d, size = '13px') => `<span class="sub sub--${d.id} acc-text" style="font-size:${size}">${d.label}</span>`;
const lockup = (d, h = 34, size = '12px', center = false) => `<span class="inline-flex flex-col ${center ? 'items-center' : 'items-start'} gap-1"><span class="gerad text-bosque dark:text-marfil" style="--h:${h}px" aria-hidden="true"></span>${sub(d, size)}</span>`;
const $ = (s, r = document) => r.querySelector(s);
const waLink = (msg) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(msg)}`;
let current = 'catering';

/* ---------- Render ---------- */
function renderNav() {
  $('#tape').innerHTML = DIVS.map((d) => `<button type="button" data-go="${d.id}" class="tape-go">Gurú ${d.name}</button>`).join('');
  $('#footList').innerHTML = DIVS.map((d) => `<li><button type="button" data-go="${d.id}" class="text-left text-[13px] text-white/75 transition hover:text-white lg:text-[15px]"><span class="hidden sm:inline">Gurú </span>${d.name}</button></li>`).join('');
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
      <div class="mt-8">
        <div class="duo duo--der" style="--duo-borde:var(--g-bosque)">
          <img src="${PH[d.photos[0]]}" alt="Almuerzo del menú semanal" class="ph duo-a">
          <img src="${PH[d.photos[1]]}" alt="Plato del menú" class="ph duo-b">
        </div>
        <p class="duo-pie font-serif text-[22px] leading-snug text-marfil/85">Menú nuevo cada semana.</p>
      </div>
      <div class="mt-8">
        <h3 class="ttl text-[36px] sm:text-[42px]">Gurú Catering</h3>
        <p class="mt-2 max-w-md text-[15px] leading-relaxed text-marfil/75">${d.line}</p>
        <button type="button" data-go="${d.id}" class="nm-btn mt-6 px-5 py-3 text-sm">Ver detalles<span class="sr-only"> de Gurú Catering</span></button>
      </div>
    </article>`;
    const flip = d.id === 'fastfood' || d.id === 'light';
    return `<article ${accStyle(d)} class="bento-card nm reveal relative flex cursor-pointer flex-col gap-6 p-6 sm:p-7 ${flip ? 'sm:flex-row' : ''} ${span[d.id]}" data-card="${d.id}" style="--acc-l:${d.l};--acc-d:${d.l}">
      <img src="${PH[d.photos[0]]}" alt="" class="ph ${shape[d.id]} ${flip ? 'sm:w-[42%] sm:shrink-0' : ''}">
      <div class="flex min-w-0 flex-1 flex-col">
        ${lockup(d, 32, '12px')}
        <h3 class="ttl mt-5 text-[28px] text-tinta">Gurú <span class="acc-text">${d.name}</span></h3>
        <p class="mt-2 max-w-sm text-[15px] leading-relaxed text-tinta-2">${d.line}</p>
        <button type="button" data-go="${d.id}" class="nm-btn mt-auto self-start px-5 py-3 text-sm acc-text" style="margin-top:22px">Ver detalles<span class="sr-only"> de Gurú ${d.name}</span></button>
      </div>
    </article>`;
  }).join('');
}

function renderTabs() {
  // Color de la línea: el de la cocina abierta, ajustado a su fondo (Grill es oscuro)
  const tc = (d) => current === 'grill' ? d.d : d.l;
  $('#tabs').innerHTML = DIVS.map((d) => `<button type="button" role="tab" id="tab-${d.id}" aria-controls="panel" aria-selected="${d.id === current}" tabindex="${d.id === current ? 0 : -1}" data-tab="${d.id}" data-acc
    class="tab relative shrink-0 text-[16px] font-semibold" style="--acc-l:${d.l};--acc-d:${d.d};--tc:${tc(d)}">${d.name}</button>`).join('');
  moveInk();
}
// La línea baja se desliza hasta la pestaña elegida y toma su color
function moveInk(instant) {
  const t = $('#tabs [aria-selected="true"]'), ink = $('#tabInk');
  if (!t || !ink) return;
  if (instant || !ink.offsetWidth) ink.classList.add('sin-anim');
  ink.style.left = t.offsetLeft + 'px'; ink.style.width = t.offsetWidth + 'px';
  ink.style.backgroundColor = getComputedStyle(t).getPropertyValue('--tc');
  if (ink.classList.contains('sin-anim')) requestAnimationFrame(() => requestAnimationFrame(() => ink.classList.remove('sin-anim')));
  // En celular solo se desliza la barra de pestañas de costado; nunca se mueve la página
  const wrap = t.closest('.tabs-wrap');
  if (wrap && wrap.scrollWidth > wrap.clientWidth) wrap.scrollTo({ left: t.offsetLeft - (wrap.clientWidth - t.offsetWidth) / 2, behavior: instant ? 'auto' : 'smooth' });
}
// En iPhone, al hacer scroll aparece y desaparece la barra del navegador y eso dispara «resize»:
// solo recolocamos la línea cuando cambia el ancho real de la pantalla
let anchoPrevio = innerWidth;
addEventListener('resize', () => { if (innerWidth !== anchoPrevio) { anchoPrevio = innerWidth; moveInk(true); } });
if (document.fonts) document.fonts.ready.then(() => moveInk(true));

/* Contenido de "Explorar": la necesidad, la historia y las imágenes de cada división */
const STORY = {
  catering: {
    need: 'El sabor manda.',
    story: 'En Gurú Catering cocinamos con amor y sazón para que tu equipo coma bien de verdad, esté donde esté. Cada día rotamos el menú con platos distintos; cada persona elige y paga desde su celular, y nosotros lo llevamos a la hora acordada.',
    quote: 'Cocina hecha con dedicación, directo a tu equipo.',
    banner: 'hero', gallery: ['sopa', 'quinoa', 'hero'] },
  grill: {
    need: 'Hay conversaciones que solo se dan alrededor del fuego.',
    story: 'Gurú Grill es el asador del chef Gerardo Pedraza. Costillar a la cruz, cortes seleccionados, el tiempo justo de fuego y guarniciones de la casa, para compartir en la mesa. También llevamos el asador a tu evento con todo lo necesario, para que tú solo pongas a los invitados.',
    quote: 'El fuego no se apura. Nosotros tampoco.',
    banner: 'steak', gallery: ['fuego'], video: true },
  fastfood: {
    need: 'Cuando el hambre aprieta y no hay tiempo, igual quieres comer bien.',
    story: 'Gurú Fast Food lleva la misma cocina a un formato rápido: hamburguesas, alitas y papas preparadas al momento. Para el antojo de la tarde, la reunión que se alargó o el pedido grupal de último minuto.',
    quote: 'Rápido no significa cualquier cosa.',
    banner: 'ffDoble', gallery: ['ffDoble', 'ffClasica', 'ffAlitas'] },
  eventos: {
    need: 'Una fecha importante no da segundas oportunidades.',
    story: 'Gurú Eventos se encarga de la comida y del servicio para que tú te encargues de tus invitados. Armamos el menú contigo, montamos la mesa y servimos: matrimonios, aniversarios, lanzamientos, coffee breaks y fiestas de fin de año.',
    quote: 'Tú disfrutas. Nosotros nos encargamos del resto.',
    banner: 'canapes', gallery: ['canapes', 'bocaditos'] },
  light: {
    need: 'Tu dieta a domicilio, lista para cada día. Sin cocinar y sin una ensalada triste.',
    story: 'Gurú Light son dietas a domicilio en tres perfiles. Control, con porciones medidas y más vegetales. Clásica, el plato de casa bien balanceado. Alta en proteína, para quien entrena o tiene un trabajo de desgaste. La recibes en tu casa la noche anterior, lista para el día siguiente.',
    quote: 'Comer bien no tiene por qué ser aburrido.',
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
        <p class="mt-6 max-w-md text-[17px] leading-relaxed text-[#1E1A16]/80">Hamburguesas, alitas y papas hechas al momento con la cocina de Gurú. Para el antojo de la tarde, la reunión que se alargó o el pedido de todo el equipo.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <button type="button" data-quote="fastfood" class="ff-font nm-btn px-8 py-4 text-[20px] uppercase tracking-[.04em]" style="background:#D42A1E;color:#fff">Hacer pedido</button>
          <a href="${waLink('Hola Gurú Fast Food, quiero hacer un pedido.')}" target="_blank" rel="noopener" class="ff-font nm-btn px-8 py-4 text-[20px] uppercase tracking-[.04em]">WhatsApp</a>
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
            <a href="${waLink(`Hola Gurú Fast Food, quiero pedir: ${it.name}.`)}" target="_blank" rel="noopener" class="ff-font nm-btn mt-auto px-6 py-3 text-[18px] uppercase tracking-[.04em]" style="background:#D42A1E;color:#fff">Pedir</a>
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
  const duo = (a, b, der = false) => `<div class="duo${der ? ' duo--der' : ''}">${a.replace('class="', 'class="ph duo-a ')}${b.replace('class="', 'class="ph duo-b ')}</div>`;
  const V = { // una foto principal y otra superpuesta en la esquina, alternando el lado
    catering: duo(`<img src="${ph('hero')}" alt="Almuerzo de Gurú Catering" class="">`, `<img src="${ph('sopa')}" alt="Sopa de maní" class="">`),
    grill: `<div class="gp-hero">
      <picture><source srcset="assets/web/gerardo-pedraza.webp" type="image/webp"><img src="assets/web/gerardo-pedraza.png" alt="Chef Gerardo Pedraza" class="gp-chef"></picture>
    </div>`,
    fastfood: duo(`<img src="${ph('ffDoble')}" alt="Hamburguesa doble con tocino y queso" class="">`, `<img src="${ph('ffAlitas')}" alt="Alitas picantes" class="">`),
    light: duo(`<img src="${ph('bowl')}" alt="Bowl de verduras" class="">`, `<img src="${ph('rollitos')}" alt="Rollitos de lechuga" class="">`, true),
    eventos: duo(`<img src="${ph('canapes')}" alt="Mesa de canapés" class="">`, `<img src="${ph('bocaditos')}" alt="Mesa de bocaditos y postres" class="">`),
  };

  

  p.innerHTML = `<div data-acc style="--acc-l:${dark ? '#E9D9BF' : d.l};--acc-d:${dark ? '#E9D9BF' : d.l}" class="${animate ? 'panel-in' : ''} relative">
    <div class="${d.id === 'grill' ? 'gp-portada ' : ''}grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
      ${d.id === 'grill' ? '<div class="gp-bg" aria-hidden="true"></div>' : ''}
      <div class="${d.id === 'grill' ? 'lg:col-span-7' : 'lg:col-span-6'}">
${d.id === 'grill' ? `        <span class="gp-marca">${LOGO_GP}</span>
        <h3 class="gp-h ttl mt-9 text-[40px] leading-[1.06] text-[#F5F1EA] sm:text-[58px] xl:text-[66px]">Carne de primera, al fuego de leña.</h3>
        <p class="gp-p mt-6 max-w-2xl text-[19px] leading-[1.75] text-[#F5F1EA]/80">Costillar a la cruz y cortes seleccionados, con servicio completo en tu evento.</p>
        <div class="gp-acc mt-9 flex flex-wrap gap-3">
          <a href="https://wa.me/${GERARDO.whatsapp || CONTACTO.whatsapp}?text=${encodeURIComponent('Hola Gerardo, quiero cotizar un asado para mi evento.')}" target="_blank" rel="noopener" class="nm-pri gp-cta px-8 py-4 text-[16px]">Escribirle por WhatsApp</a>
        </div>
` : `        <span class="inline-flex flex-col items-start gap-1"><span class="gerad ${dark ? 'text-[#F5F1EA]' : 'text-bosque'}" style="--h:40px" aria-hidden="true"></span><span class="sub sub--${d.id}" style="font-size:12px;color:${dark ? '#E9D9BF' : d.l}">${d.label}</span>${d.by ? `<span class="mt-1 font-serif text-[19px] italic leading-none" style="color:${dark ? '#E9D9BF' : d.l}">${d.by}</span>` : ''}</span>
        <h3 class="ttl mt-7 text-[34px] ${T.h} sm:text-[40px]">${d.need}</h3>
        <p class="mt-5 text-[16px] leading-[1.75] ${T.b}">${d.story}</p>
        <p class="mt-7 font-serif text-[26px] italic leading-snug ${T.q}">${d.quote}</p>
`}
      </div>
      <div class="${d.id === 'grill' ? 'order-first lg:col-span-5' : 'lg:col-span-6'}">${V[d.id]}</div>
    </div>
    ${d.id === 'light' ? renderLightMas(d, ideal) : d.id === 'grill' ? renderGrillMas() : `<div class="mt-12 border-t pt-10 ${T.line}">
      <dl class="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">${d.feats.map(([ic, t, s]) => `<div>
          <dt class="text-[16px] font-semibold ${T.h}">${t}</dt><dd class="mt-2 text-[15px] leading-relaxed ${T.b}">${s}</dd></div>`).join('')}</dl>
      ${`      <div class="mt-10 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between ${T.line}">
        <p class="text-[15px] ${T.b}"><span class="font-semibold acc-text">Ideal para:</span> ${ideal}.</p>
        <div class="flex flex-wrap gap-3">
          ${d.id === 'catering' || d.id === 'eventos' ? `<a href="#cotizar${d.id === 'eventos' ? '/reservar' : ''}" class="${CTA_CLS()}">Cotizar</a>` : `<button type="button" data-quote="${d.id}" class="${CTA_CLS()}">${d.cta}</button>`}
          <a href="${waLink(`Hola Gurú ${d.name}, quisiera más información.`)}" target="_blank" rel="noopener" class="nm-btn whitespace-nowrap px-7 py-4 text-[15px]">WhatsApp</a>
        </div>
      </div>`}
    </div>`}
  </div>`;
}


/* Logo «gurú by Gerardo Pedraza»: «gurú» se escribe, «by Gerardo Pedraza» sale como en máquina de escribir y la «a» de Gerardo se vuelve la llamita */
const LOGO_GP = `<svg class="gg gg--anim" viewBox="0 0 2576 1921" role="img" aria-label="Gurú by Gerardo Pedraza"><defs><mask id="ggm" maskUnits="userSpaceOnUse" x="0" y="0" width="2576" height="1921"><path class="gg-pen" pathLength="1" d="M415,692 L412,693 L407,694 L399,696 L388,698 L378,702 L367,706 L357,711 L347,716 L337,723 L327,732 L318,741 L308,752 L300,763 L292,773 L286,784 L281,794 L277,804 L273,813 L271,822 L269,829 L268,837 L268,844 L268,852 L270,858 L271,864 L272,869 L274,873 L277,876 L279,878 L282,880 L286,882 L290,882 L294,883 L299,883 L304,882 L308,882 L313,880 L317,879 L320,877 L323,876 L326,873 L330,870 L333,866 L338,861 L342,855 L347,848 L353,840 L359,831 L366,823 L373,816 L380,811 L389,807 L395,804 L401,804 L405,804 L407,806 L409,808 L411,810 L411,813 L412,815 L412,818 L413,820 L414,823 L416,825 L416,831 L414,840 L412,853 L407,868 L403,883 L398,896 L394,907 L388,918 L385,926 L384,932 L384,937 L385,939 L386,944 L387,950 L386,957 L386,967 L384,975 L383,983 L382,990 L380,995 L376,1008 L370,1029 L360,1056 L349,1091 L338,1120 L330,1143 L323,1161 L317,1172 L312,1182 L308,1191 L304,1198 L300,1202 L296,1207 L292,1210 L288,1213 L282,1214 L278,1216 L273,1216 L269,1216 L266,1215 L262,1214 L260,1213 L258,1212 L256,1210 L255,1208 L253,1204 L252,1199 L251,1193 L250,1187 L250,1180 L249,1174 L250,1166 L250,1160 L251,1153 L252,1147 L253,1142 L255,1134 L258,1125 L262,1115 L266,1102 L272,1089 L279,1074 L286,1057 L296,1040 L305,1022 L314,1006 L323,989 L333,974 L340,962 L346,953 L349,948 L351,947 L354,945 L358,943 L363,941 L370,939 L376,934 L382,928 L388,919 L393,908 L398,896 L403,882 L407,868 L412,851 L417,838 L425,828 L433,821 L444,818 L453,813 L462,808 L471,801 L479,794 L486,788 L492,784 L497,781 L501,780 L505,779 L510,779 L516,780 L521,780 L528,782 L534,785 L541,788 L548,792 L555,795 L562,798 L569,801 L575,802 L583,804 L593,805 L604,806 L616,806 L627,806 L637,806 L646,806 L652,805 L659,804 L666,802 L673,801 L680,798 L687,796 L696,794 L705,792 L715,790 L724,786 L733,778 L742,769 L749,757 L753,751 L753,751 L749,757 L742,769 L735,782 L731,794 L728,808 L726,822 L725,834 L725,845 L726,854 L727,861 L730,867 L733,872 L738,875 L743,876 L749,877 L756,877 L762,876 L770,874 L777,871 L784,867 L792,862 L799,857 L807,850 L816,843 L824,836 L834,827 L843,820 L852,814 L861,810 L871,806 L878,802 L884,796 L888,790 L890,783 L892,776 L895,768 L898,760 L901,753 L903,749 L903,749 L901,753 L898,760 L895,768 L892,776 L890,783 L889,790 L888,796 L888,801 L888,804 L890,807 L891,811 L893,817 L894,825 L896,835 L898,844 L900,852 L903,860 L906,866 L910,872 L914,878 L920,884 L925,888 L932,893 L939,897 L946,900 L954,904 L962,906 L969,908 L977,909 L984,910 L992,910 L1000,910 L1010,910 L1019,910 L1030,908 L1042,906 L1054,904 L1067,900 L1080,896 L1093,892 L1106,886 L1119,881 L1132,874 L1145,867 L1159,860 L1172,852 L1188,842 L1205,831 L1224,818 L1244,804 L1262,790 L1278,778 L1292,766 L1303,756 L1312,745 L1317,735 L1320,724 L1319,713 L1320,702 L1323,692 L1327,682 L1332,671 L1335,666 L1335,666 L1332,671 L1327,682 L1323,692 L1320,702 L1319,713 L1320,724 L1321,733 L1323,740 L1325,745 L1329,749 L1333,752 L1339,754 L1346,756 L1354,756 L1362,757 L1370,757 L1378,756 L1385,756 L1393,754 L1400,752 L1408,750 L1415,748 L1423,746 L1432,744 L1441,742 L1451,741 L1459,740 L1464,740 L1467,740 L1468,742 L1467,747 L1465,758 L1462,774 L1457,795 L1454,811 L1452,824 L1451,832 L1452,836 L1453,840 L1454,844 L1456,847 L1457,851 L1460,854 L1462,858 L1465,861 L1468,864 L1472,867 L1477,870 L1483,874 L1490,876 L1497,879 L1504,881 L1512,883 L1519,884 L1528,885 L1539,886 L1550,886 L1564,885 L1577,885 L1591,883 L1606,881 L1620,879 L1635,876 L1650,872 L1665,869 L1679,864 L1694,860 L1708,855 L1722,849 L1737,843 L1750,837 L1763,831 L1775,825 L1787,818 L1798,813 L1808,809 L1818,806 L1828,803 L1838,798 L1848,788 L1858,775 L1869,758 L1874,750 L1875,749 L1870,757 L1859,774 L1852,789 L1846,802 L1844,815 L1843,826 L1843,836 L1844,843 L1844,849 L1845,854 L1846,857 L1847,860 L1848,863 L1849,865 L1851,867 L1854,868 L1857,870 L1861,871 L1866,872 L1871,872 L1877,872 L1883,871 L1889,870 L1895,868 L1901,866 L1906,863 L1913,859 L1921,852 L1931,844 L1943,835 L1954,826 L1965,819 L1976,814 L1988,810 L1996,807 L2002,806 L2006,806 L2006,806 L2007,807 L2007,807 L2006,806 L2006,806 L2005,803 L2006,800 L2007,795 L2008,788 L2011,781 L2014,772 L2018,762 L2022,751 L2024,747 L2023,750 L2020,760 L2013,778 L2009,792 L2007,802 L2008,809 L2010,812 L2013,817 L2016,825 L2019,834 L2023,845 L2026,855 L2030,863 L2035,870 L2039,875 L2044,880 L2049,884 L2054,888 L2059,891 L2065,894 L2072,897 L2079,899 L2088,901 L2096,903 L2104,904 L2113,904 L2122,905 L2132,904 L2144,903 L2158,901 L2173,898 L2189,894 L2206,889 L2223,882 L2240,874 L2260,864 L2281,853 L2303,839 L2328,824 L2348,811 L2364,800 L2376,792 L2384,785 L2392,779 L2401,771 L2410,763 L2418,755 L2425,748 L2430,744 L2432,742"/><path class="gg-pen gg-pen2" pathLength="1" d="M1991,562 L1992,563 L1993,565 L1996,569 L1999,573 L2002,578 L2004,582 L2005,586 L2006,589 L2006,594 L2006,599 L2006,604 L2005,611 L2004,617 L2001,623 L1998,629 L1994,636 L1989,642 L1983,649 L1975,656 L1967,662 L1960,668 L1956,671 L1954,673"/></mask></defs><path class="gg-fr" pathLength="1" d="M9,494V9H2567V494"/><path class="gg-fr" pathLength="1" d="M9,1431V1912H2567V1431"/><path class="gg-st" d="M2407.6,209.8C2411.6,199.0 2414.7,193.2 2417.4,191.5C2418.7,190.6 2424.4,188.2 2430.1,186.2C2436.9,183.7 2440.5,181.9 2440.5,181.0C2440.5,180.0 2436.6,178.0 2429.5,175.2C2423.1,172.7 2417.2,169.6 2415.5,168.0C2413.7,166.3 2411.1,161.6 2409.2,156.8C2403.9,143.4 2403.8,143.3 2400.0,153.7C2398.8,157.2 2396.5,162.0 2394.9,164.6C2391.7,169.5 2388.7,171.2 2373.2,176.5C2368.7,178.1 2365.0,179.7 2365.0,180.0C2365.0,180.4 2369.8,182.6 2375.8,185.0C2381.7,187.3 2387.7,189.9 2389.3,190.7C2393.0,192.6 2396.3,197.9 2400.0,208.2C2401.8,213.1 2403.6,217.0 2404.0,217.0C2404.5,217.0 2406.1,213.7 2407.6,209.8ZM166.6,1786.8C172.1,1770.7 172.2,1770.6 187.8,1763.9C195.2,1760.7 201.4,1757.9 201.7,1757.6C202.5,1756.9 198.8,1755.5 184.4,1751.3L172.3,1747.7L170.5,1742.1C166.7,1730.0 162.7,1719.9 162.0,1720.7C161.6,1721.1 159.6,1726.3 157.5,1732.2C152.4,1746.9 151.9,1747.3 134.5,1753.0C129.0,1754.8 124.1,1756.5 123.7,1756.7C122.3,1757.5 126.5,1759.9 135.9,1763.5C140.8,1765.3 146.3,1767.6 148.0,1768.5C151.7,1770.4 155.6,1777.9 159.1,1790.0C160.3,1794.4 161.7,1798.0 162.1,1798.0C162.5,1798.0 164.5,1793.0 166.6,1786.8Z"/><g mask="url(#ggm)"><path d="M290.2,1238.8C303.6,1232.4 315.6,1221.4 324.7,1207.3C337.3,1187.6 358.9,1135.4 375.8,1084.0C392.6,1032.8 400.8,1003.6 410.0,962.0C424.8,895.3 431.3,879.8 457.8,849.0C470.5,834.2 494.8,809.9 502.5,804.2C507.8,800.3 508.9,799.9 512.4,800.3C514.6,800.6 524.5,804.9 534.4,809.9C554.1,819.7 565.5,823.8 582.5,827.2C592.2,829.2 596.7,829.5 619.5,829.5C636.8,829.5 648.0,829.1 653.0,828.2C666.8,825.7 682.9,821.1 695.0,816.1C701.6,813.4 707.0,811.6 707.0,812.1C707.0,812.6 706.1,816.3 705.0,820.3C702.5,829.2 700.0,844.7 700.0,851.8C700.0,872.4 710.0,889.9 726.7,898.2C755.6,912.7 790.8,898.7 838.5,853.9C851.4,841.8 859.6,834.8 862.9,833.0C866.4,831.2 867.3,832.8 873.4,851.4C880.8,873.7 887.4,885.5 899.0,897.1C915.5,913.6 939.1,925.6 965.9,931.2C978.3,933.7 1011.1,934.8 1026.1,933.1C1060.8,929.1 1098.3,917.2 1140.0,896.7C1172.7,880.7 1201.7,862.4 1255.0,824.4C1280.0,806.5 1293.6,795.8 1307.5,783.0C1314.9,776.2 1318.0,774.0 1319.5,774.3C1320.6,774.6 1325.5,776.3 1330.5,778.2L1339.5,781.5L1362.5,781.5C1380.7,781.5 1387.4,781.1 1394.5,779.7C1406.0,777.3 1419.4,773.0 1432.6,767.4C1442.6,763.1 1445.0,762.7 1445.0,765.2C1445.0,765.9 1441.8,773.8 1437.9,782.9C1428.2,805.5 1427.9,806.4 1427.3,823.0C1426.6,843.9 1429.0,852.7 1439.6,867.6C1453.1,886.7 1481.8,903.0 1510.0,907.5C1531.9,910.9 1567.5,910.5 1598.6,906.5C1626.0,902.9 1669.0,892.7 1697.9,883.1C1726.3,873.6 1783.1,847.3 1809.0,831.6L1821.5,824.1L1822.1,843.8C1822.5,854.6 1823.2,864.9 1823.7,866.5C1827.3,877.4 1834.6,886.4 1844.3,891.9C1852.8,896.7 1858.9,898.0 1872.8,898.0C1883.3,898.0 1886.2,897.6 1892.6,895.5C1907.0,890.7 1924.3,880.7 1937.6,869.4C1941.4,866.2 1944.7,863.3 1945.0,863.0C1946.8,860.8 1964.7,845.7 1968.5,843.2C1977.1,837.5 1986.4,838.0 1991.7,844.5C1993.3,846.4 1997.1,853.0 2000.4,859.2C2008.7,875.1 2013.8,882.7 2022.1,891.5C2032.0,901.9 2040.5,908.1 2053.5,914.5C2066.3,920.8 2072.8,923.1 2086.5,926.0C2099.4,928.8 2129.4,929.8 2144.9,928.0C2185.8,923.3 2226.6,909.9 2268.5,887.3C2330.7,853.8 2407.1,800.9 2439.2,769.0C2453.9,754.4 2456.4,749.8 2456.5,737.0C2456.5,726.5 2455.3,724.3 2447.3,720.3C2442.9,718.2 2440.1,717.5 2435.5,717.5C2427.4,717.5 2423.6,719.9 2407.1,735.2C2377.9,762.3 2366.4,772.1 2347.5,786.0C2311.9,812.3 2242.6,852.0 2207.4,866.4C2175.3,879.5 2155.9,883.4 2122.5,883.3C2096.8,883.3 2090.4,882.2 2077.9,876.0C2062.5,868.3 2053.8,860.2 2047.6,847.5C2038.3,828.7 2037.1,807.3 2043.5,772.8C2048.1,747.8 2049.3,738.5 2049.4,728.6L2049.5,718.8L2044.7,714.5C2036.9,707.4 2028.3,706.7 2018.6,712.4C2014.2,715.0 2010.3,719.7 1983.0,755.5C1964.3,780.1 1944.7,801.9 1923.5,821.8C1901.8,842.1 1887.3,851.8 1877.1,852.7C1870.1,853.4 1867.5,852.2 1866.0,847.5C1863.0,838.5 1870.0,818.4 1892.4,771.1C1907.7,739.0 1910.8,726.8 1906.1,718.0C1904.0,714.0 1896.0,709.4 1889.3,708.4C1879.6,707.0 1873.3,711.7 1858.3,731.8C1845.6,748.8 1830.9,764.7 1819.0,774.3C1782.9,803.5 1705.8,837.6 1641.0,852.9C1605.8,861.2 1581.5,864.3 1551.5,864.3C1527.0,864.3 1514.9,863.0 1502.7,858.9C1486.8,853.6 1477.0,843.1 1473.8,827.8C1472.3,820.6 1473.9,814.5 1481.7,797.6C1499.2,759.5 1500.7,754.5 1499.7,738.9C1498.9,726.3 1495.8,720.3 1486.5,713.3C1474.5,704.2 1465.0,703.9 1445.6,712.0C1440.6,714.0 1430.5,718.3 1423.2,721.4C1415.8,724.5 1404.9,728.5 1398.9,730.5C1380.5,736.3 1354.0,737.8 1354.0,733.0C1354.0,732.0 1357.3,723.3 1361.4,713.8C1373.9,684.5 1378.1,667.9 1378.1,648.1C1378.1,632.4 1376.5,627.1 1369.6,620.4C1351.5,602.7 1321.0,609.6 1301.2,635.8C1280.6,663.2 1274.7,699.6 1285.6,732.2L1288.3,740.4L1275.8,752.5C1261.9,766.0 1249.5,775.9 1226.9,791.7C1172.2,830.0 1105.8,866.2 1068.1,878.4C1043.0,886.5 1023.1,890.0 1000.9,890.0C971.7,890.0 952.5,883.9 937.3,869.7C924.7,857.9 918.3,842.1 917.3,820.5C916.6,806.0 918.4,790.8 924.0,763.5C929.0,738.7 929.3,736.7 928.5,731.4C927.2,722.8 917.0,715.0 907.0,715.0C896.0,715.0 888.5,722.0 868.5,750.9C851.3,775.9 840.3,789.6 826.8,803.2C807.7,822.2 779.6,845.8 766.5,853.6C759.1,858.1 755.8,859.2 750.9,858.8L746.5,858.5L746.6,848.5C746.7,840.2 747.3,836.4 750.3,826.3C754.8,811.0 761.0,794.4 770.4,772.6C780.1,750.1 783.4,739.5 782.8,733.0C782.2,727.0 778.7,722.1 772.4,718.4C768.5,716.1 767.1,715.8 761.5,716.2C753.2,716.7 748.4,719.9 741.5,729.6C735.1,738.7 730.2,744.1 721.5,751.9C703.3,768.0 674.1,782.8 654.3,785.9C643.8,787.5 603.6,787.3 591.9,785.5C576.0,783.1 569.8,780.3 546.0,765.0C523.7,750.6 514.6,747.0 505.5,749.0C494.3,751.5 487.8,756.0 465.1,776.8C456.1,785.1 446.8,792.9 444.5,794.1C438.1,797.5 437.4,796.4 436.6,782.2C435.8,768.3 433.4,748.3 431.4,738.5C428.7,725.7 422.3,718.8 411.6,717.4C409.1,717.0 407.2,716.5 407.4,716.2C407.7,716.0 412.3,714.9 417.7,713.8C428.8,711.7 437.5,707.8 440.5,703.7C442.0,701.5 442.6,698.9 442.9,692.4C443.3,682.1 442.3,680.3 434.6,676.5C413.4,666.1 365.1,678.4 326.5,704.1C314.6,711.9 294.6,730.9 285.5,742.9C267.8,766.2 253.7,793.5 247.4,816.6C244.9,825.8 244.7,828.0 244.6,847.6L244.5,868.7L249.2,878.2C257.2,894.3 269.9,904.1 287.5,907.7C308.0,911.9 329.5,902.7 350.1,881.2C355.3,875.8 362.0,867.8 365.1,863.4C368.1,859.1 373.9,850.9 377.9,845.2C381.9,839.5 385.7,835.1 386.3,835.3C388.8,836.1 385.0,861.7 381.2,870.3C380.2,872.6 374.6,880.4 368.9,887.4C353.3,906.7 340.5,923.5 333.8,933.3C326.9,943.6 285.7,1011.7 275.3,1030.0C242.6,1087.9 226.8,1136.1 226.6,1178.5C226.5,1195.6 228.2,1205.2 233.3,1216.0C237.5,1224.9 246.6,1233.8 256.2,1238.4C265.1,1242.6 266.6,1242.9 275.7,1242.6C281.4,1242.4 284.2,1241.6 290.2,1238.8ZM272.4,1194.5C267.5,1182.8 273.8,1151.7 289.2,1111.0C304.7,1070.2 338.0,1004.0 358.7,972.8C362.2,967.4 365.5,963.0 366.1,963.0C367.6,963.0 367.1,967.0 364.4,977.0C356.5,1006.4 329.1,1090.0 318.7,1116.5C304.2,1153.6 291.8,1179.4 281.8,1192.8C277.1,1199.1 274.6,1199.6 272.4,1194.5ZM296.3,863.0C291.7,861.1 290.5,857.4 290.6,846.0C290.7,833.8 292.4,826.0 298.0,811.7C306.6,789.7 319.9,770.0 339.0,751.0C353.4,736.6 362.0,730.2 375.3,724.0C382.7,720.5 399.4,716.1 400.6,717.3C400.9,717.5 399.5,718.7 397.6,719.8C392.1,723.1 388.0,729.6 372.0,761.0C342.6,818.8 319.1,855.3 307.5,861.2C303.3,863.4 298.9,864.1 296.3,863.0Z"/><path d="M1962.8,690.1C1988.9,682.0 2022.2,646.4 2030.5,617.5C2033.2,608.5 2032.2,589.2 2028.6,578.5C2020.8,555.5 2002.9,539.2 1989.5,542.9C1983.0,544.6 1977.2,549.0 1974.8,553.8C1971.1,561.6 1972.5,567.3 1983.4,587.5C1986.9,593.9 1987.2,595.0 1986.7,600.5C1985.8,612.2 1978.1,624.1 1962.5,638.1C1934.7,662.9 1933.1,664.9 1933.0,673.9C1933.0,679.3 1936.3,684.6 1942.4,689.0C1947.3,692.6 1953.6,693.0 1962.8,690.1Z"/></g><path class="gg-k" style="--i:0" d="M1081.0,1191.0C1083.4,1189.6 1086.8,1186.5 1088.5,1184.2L1091.5,1179.8L1091.5,1142.5L1091.5,1105.2L1089.1,1102.6C1085.6,1098.9 1081.9,1098.6 1063.7,1100.4C1054.8,1101.3 1047.2,1102.0 1046.8,1102.0C1046.3,1102.0 1046.0,1088.7 1046.0,1072.5L1046.0,1043.0L1039.0,1043.0L1032.0,1043.0L1032.0,1118.6L1032.0,1194.2L1054.2,1193.8C1075.8,1193.5 1076.6,1193.4 1081.0,1191.0ZM1046.0,1147.2L1046.0,1112.3L1057.2,1111.7C1063.4,1111.3 1070.6,1111.0 1073.2,1111.0L1078.0,1111.0L1078.0,1142.0C1078.0,1175.0 1077.6,1178.6 1073.2,1180.9C1072.0,1181.5 1065.7,1182.0 1058.6,1182.0L1046.0,1182.0L1046.0,1147.2Z"/><path class="gg-k" style="--i:1" d="M1143.3,1211.5C1149.1,1191.1 1173.0,1101.9 1173.0,1100.8C1173.0,1100.4 1169.9,1100.0 1166.1,1100.0L1159.2,1100.0L1158.5,1103.2C1158.1,1105.0 1155.0,1118.2 1151.5,1132.5C1148.0,1146.8 1144.4,1161.8 1143.5,1165.8C1142.5,1169.8 1141.6,1172.9 1141.4,1172.7C1141.1,1172.5 1137.1,1156.2 1132.4,1136.4C1127.7,1116.7 1123.7,1100.4 1123.5,1100.2C1123.4,1100.0 1120.1,1100.0 1116.3,1100.2L1109.3,1100.5L1119.7,1138.0C1125.3,1158.6 1131.0,1179.4 1132.4,1184.1L1134.7,1192.7L1129.9,1209.6C1127.2,1218.9 1125.1,1227.1 1125.0,1227.8C1125.0,1228.8 1126.7,1229.0 1131.7,1228.8L1138.5,1228.5L1143.3,1211.5Z"/><path class="gg-k" style="--i:2" d="M1296.4,1192.6C1303.1,1189.8 1303.0,1190.3 1303.0,1152.3L1303.0,1118.0L1287.0,1118.0L1271.0,1118.0L1271.0,1123.5L1271.0,1129.0L1279.5,1129.0L1288.0,1129.0L1288.0,1155.5L1288.0,1182.0L1269.0,1182.0L1250.0,1182.0L1250.0,1118.5L1250.0,1055.0L1269.0,1055.0L1288.0,1055.0L1288.0,1071.5L1288.0,1088.0L1295.5,1088.0L1303.0,1088.0L1303.0,1069.5C1303.0,1057.4 1302.6,1050.2 1301.8,1048.5C1299.5,1043.4 1297.3,1043.0 1269.5,1043.0C1241.7,1043.0 1239.5,1043.4 1237.2,1048.5C1236.3,1050.4 1236.0,1068.4 1236.0,1118.8C1236.0,1193.7 1235.6,1189.6 1242.4,1192.6C1246.9,1194.5 1291.7,1194.6 1296.4,1192.6Z"/><path class="gg-k" style="--i:3" d="M1381.7,1192.1C1385.1,1189.8 1386.0,1186.6 1386.0,1176.0L1386.0,1166.0L1379.5,1166.0L1373.0,1166.0L1373.0,1174.5L1373.0,1183.0L1357.5,1183.0L1342.0,1183.0L1342.0,1166.0L1342.0,1149.0L1361.7,1149.0C1388.0,1149.0 1386.0,1150.9 1386.0,1125.2L1386.0,1105.8L1383.0,1102.9L1380.1,1099.9L1356.6,1100.2C1333.6,1100.5 1333.0,1100.6 1330.8,1102.8L1328.5,1105.1L1328.2,1145.3C1328.0,1189.5 1327.9,1189.2 1334.0,1192.3C1337.1,1193.9 1339.9,1194.0 1358.5,1193.8C1374.8,1193.6 1380.0,1193.2 1381.7,1192.1ZM1342.0,1124.5L1342.0,1109.9L1357.2,1110.2L1372.5,1110.5L1372.5,1124.5L1372.5,1138.5L1357.2,1138.8L1342.0,1139.1L1342.0,1124.5Z"/><path class="gg-k" style="--i:4" d="M1424.0,1153.1L1424.0,1112.3L1433.2,1111.6C1438.2,1111.3 1444.0,1111.0 1446.1,1111.0L1449.9,1111.0L1450.2,1120.8L1450.5,1130.5L1457.3,1130.8L1464.2,1131.1L1463.8,1118.1C1463.5,1106.0 1463.3,1105.0 1461.1,1102.6C1457.6,1098.9 1453.5,1098.5 1438.2,1100.4C1428.7,1101.6 1424.4,1101.8 1424.2,1101.1C1424.0,1100.4 1421.0,1100.0 1416.9,1100.0L1410.0,1100.0L1410.0,1147.0L1410.0,1194.0L1417.0,1194.0L1424.0,1194.0L1424.0,1153.1Z"/><path class="gg-k gg-a" style="--i:5" d="M1537.0,1193.0C1541.7,1192.5 1547.0,1191.8 1548.8,1191.5C1551.2,1191.0 1552.0,1191.3 1552.0,1192.5C1552.0,1193.7 1553.4,1194.0 1559.0,1194.0L1566.1,1194.0L1565.8,1149.5L1565.5,1105.1L1563.2,1102.8C1561.0,1100.5 1560.6,1100.5 1537.0,1100.5C1507.2,1100.5 1508.7,1099.7 1508.2,1115.5L1507.8,1126.0L1514.9,1126.0L1522.0,1126.0L1522.0,1118.0L1522.0,1110.0L1537.0,1110.0L1552.0,1110.0L1552.0,1124.5L1552.0,1139.0L1533.5,1139.0C1513.2,1139.0 1509.8,1139.7 1508.0,1144.6C1507.4,1146.0 1507.0,1156.4 1507.0,1167.6L1507.0,1188.2L1509.9,1191.1C1512.7,1193.8 1513.4,1194.0 1520.7,1194.0C1525.0,1194.0 1532.4,1193.6 1537.0,1193.0ZM1520.5,1181.9C1520.2,1181.1 1520.1,1173.5 1520.2,1165.0L1520.5,1149.5L1536.5,1149.2L1552.5,1149.0L1552.5,1165.5L1552.5,1182.0L1544.4,1182.0C1539.9,1182.0 1532.9,1182.3 1528.7,1182.6C1522.5,1183.2 1520.9,1183.0 1520.5,1181.9Z"/><path class="gg-k" style="--i:6" d="M1625.0,1153.0L1625.0,1112.0L1628.2,1112.0C1630.0,1112.0 1635.9,1111.7 1641.2,1111.3L1650.9,1110.7L1651.2,1120.6L1651.5,1130.5L1658.0,1130.5L1664.5,1130.5L1664.8,1118.1C1665.1,1103.9 1664.3,1101.8 1658.2,1099.9C1654.5,1098.8 1646.4,1099.3 1629.8,1101.6C1626.5,1102.1 1625.0,1101.9 1625.0,1101.1C1625.0,1100.4 1622.6,1100.0 1618.0,1100.0L1611.0,1100.0L1611.0,1147.0L1611.0,1194.0L1618.0,1194.0L1625.0,1194.0L1625.0,1153.0Z"/><path class="gg-k" style="--i:7" d="M1718.0,1192.5C1726.4,1191.2 1727.6,1191.2 1728.6,1192.5C1729.4,1193.5 1731.6,1194.0 1735.9,1194.0L1742.0,1194.0L1742.0,1118.5L1742.0,1043.0L1735.2,1043.0L1728.5,1043.0L1728.5,1071.2L1728.5,1099.5L1712.3,1100.0C1696.3,1100.5 1696.1,1100.5 1691.8,1103.5C1689.3,1105.3 1686.6,1108.4 1685.2,1111.0C1683.1,1115.3 1683.0,1116.2 1683.0,1147.4C1683.0,1178.0 1683.1,1179.6 1685.1,1183.8C1686.6,1186.7 1688.8,1189.2 1691.8,1191.1C1697.2,1194.5 1702.9,1194.8 1718.0,1192.5ZM1701.8,1181.5C1700.3,1180.7 1698.6,1179.1 1698.0,1178.0C1696.7,1175.6 1696.6,1120.1 1698.0,1116.6C1699.7,1112.1 1703.7,1110.9 1716.8,1111.2L1728.5,1111.5L1728.8,1145.9C1728.9,1164.9 1728.6,1180.8 1728.2,1181.2C1727.7,1181.7 1722.2,1182.3 1715.9,1182.6C1706.7,1183.0 1704.0,1182.8 1701.8,1181.5Z"/><path class="gg-k" style="--i:8" d="M1819.6,1192.5C1825.8,1189.9 1826.0,1188.7 1826.0,1146.5C1826.0,1105.2 1825.8,1103.4 1820.3,1101.1C1818.2,1100.2 1810.8,1100.0 1794.2,1100.2C1771.6,1100.5 1771.0,1100.6 1768.8,1102.8L1766.5,1105.1L1766.2,1145.3C1766.0,1189.5 1765.9,1189.2 1772.0,1192.2C1775.0,1193.7 1778.5,1194.0 1795.8,1194.0C1811.3,1194.0 1816.9,1193.7 1819.6,1192.5ZM1780.0,1146.5L1780.0,1111.0L1796.0,1111.0L1812.0,1111.0L1812.0,1146.5L1812.0,1182.0L1796.0,1182.0L1780.0,1182.0L1780.0,1146.5Z"/><path class="gg-k" style="--i:9" d="M1908.0,1164.0L1908.0,1134.0L1929.1,1134.0C1952.9,1134.0 1955.6,1133.4 1958.5,1127.4C1959.9,1124.4 1960.1,1119.4 1959.8,1086.4L1959.5,1048.8L1956.2,1045.9L1953.0,1043.0L1923.5,1043.0L1894.0,1043.0L1894.0,1118.5L1894.0,1194.0L1901.0,1194.0L1908.0,1194.0L1908.0,1164.0ZM1908.0,1088.5L1908.0,1055.0L1926.5,1055.0L1945.0,1055.0L1945.0,1088.5L1945.0,1122.0L1926.5,1122.0L1908.0,1122.0L1908.0,1088.5Z"/><path class="gg-k" style="--i:10" d="M2033.3,1192.7C2038.8,1190.4 2039.4,1188.8 2039.8,1176.9L2040.2,1166.0L2033.1,1166.0L2026.0,1166.0L2026.0,1174.5L2026.0,1183.0L2010.5,1183.0L1995.0,1183.0L1995.0,1166.0L1995.0,1149.0L2014.6,1149.0C2032.8,1149.0 2034.4,1148.9 2037.1,1146.9L2040.0,1144.9L2040.0,1127.1C2040.0,1116.6 2039.5,1108.0 2038.9,1106.1C2036.9,1100.5 2034.6,1100.0 2010.0,1100.0L1987.8,1100.0L1984.9,1102.9L1982.0,1105.8L1982.0,1146.7C1982.0,1191.8 1981.9,1191.0 1988.5,1192.9C1993.6,1194.4 2029.6,1194.2 2033.3,1192.7ZM1995.2,1124.8L1995.5,1110.5L2010.8,1110.2L2026.0,1109.9L2026.0,1124.5L2026.0,1139.0L2010.5,1139.0L1994.9,1139.0L1995.2,1124.8Z"/><path class="gg-k" style="--i:11" d="M2098.5,1192.5C2106.2,1191.4 2107.7,1191.4 2108.6,1192.7C2109.5,1193.7 2111.5,1194.0 2115.9,1193.8L2122.0,1193.5L2122.0,1120.2C2122.0,1080.0 2122.0,1046.1 2122.0,1045.0C2122.0,1043.2 2121.3,1043.0 2115.5,1043.0L2109.0,1043.0L2108.8,1071.2L2108.5,1099.5L2093.0,1100.0C2079.7,1100.4 2076.9,1100.8 2073.5,1102.6C2068.6,1105.3 2066.5,1107.5 2064.5,1112.3C2063.3,1115.3 2063.0,1121.3 2063.0,1146.8C2063.0,1167.5 2063.4,1178.8 2064.2,1181.1C2068.2,1193.0 2076.5,1195.8 2098.5,1192.5ZM2081.7,1181.4C2080.2,1180.6 2078.5,1178.8 2078.0,1177.4C2077.4,1176.0 2077.0,1162.3 2077.0,1146.9C2077.0,1116.5 2077.3,1114.5 2082.5,1112.2C2084.0,1111.5 2089.9,1111.0 2097.0,1111.0L2109.0,1111.0L2109.0,1146.4L2109.0,1181.7L2102.9,1182.4C2092.8,1183.4 2084.7,1183.0 2081.7,1181.4Z"/><path class="gg-k" style="--i:12" d="M2160.0,1153.1L2160.0,1112.3L2169.2,1111.6C2174.2,1111.3 2180.0,1111.0 2182.1,1111.0L2185.9,1111.0L2186.2,1120.8L2186.5,1130.5L2193.2,1130.8L2200.0,1131.1L2200.0,1118.8C2200.0,1104.3 2199.2,1102.1 2193.3,1100.1C2189.7,1098.8 2187.5,1098.8 2174.9,1100.4C2165.0,1101.6 2160.4,1101.8 2160.2,1101.1C2160.0,1100.4 2156.9,1100.0 2152.9,1100.0L2146.0,1100.0L2146.0,1147.0L2146.0,1194.0L2153.0,1194.0L2160.0,1194.0L2160.0,1153.1Z"/><path class="gg-k" style="--i:13" d="M2248.0,1193.0C2252.7,1192.5 2258.0,1191.8 2259.8,1191.5C2262.2,1191.0 2263.0,1191.3 2263.0,1192.5C2263.0,1193.7 2264.4,1194.0 2270.0,1194.0L2277.1,1194.0L2276.8,1149.5L2276.5,1105.1L2274.2,1102.8C2272.0,1100.5 2271.6,1100.5 2248.0,1100.5C2218.2,1100.5 2219.7,1099.7 2219.2,1115.5L2218.8,1126.0L2225.9,1126.0L2233.0,1126.0L2233.0,1118.0L2233.0,1110.0L2248.0,1110.0L2263.0,1110.0L2263.0,1124.5L2263.0,1139.0L2244.5,1139.0C2224.2,1139.0 2220.8,1139.7 2219.0,1144.6C2218.4,1146.0 2218.0,1156.4 2218.0,1167.6L2218.0,1188.2L2220.9,1191.1C2223.7,1193.8 2224.4,1194.0 2231.7,1194.0C2236.0,1194.0 2243.4,1193.6 2248.0,1193.0ZM2231.5,1181.9C2231.2,1181.1 2231.1,1173.5 2231.2,1165.0L2231.5,1149.5L2247.5,1149.2L2263.5,1149.0L2263.5,1165.5L2263.5,1182.0L2255.4,1182.0C2250.9,1182.0 2243.9,1182.3 2239.7,1182.6C2233.5,1183.2 2231.9,1183.0 2231.5,1181.9Z"/><path class="gg-k" style="--i:14" d="M2350.0,1188.0L2350.0,1182.0L2331.5,1182.0C2321.3,1182.0 2313.0,1181.6 2313.0,1181.2C2313.0,1180.7 2321.3,1163.6 2331.5,1143.1C2342.7,1120.4 2350.0,1104.7 2350.0,1102.9L2350.0,1100.0L2325.0,1100.0L2300.0,1100.0L2300.0,1105.5L2300.0,1111.0L2316.5,1111.0C2325.6,1111.0 2333.0,1111.2 2333.0,1111.5C2333.0,1111.8 2324.7,1129.0 2314.5,1149.7C2301.6,1175.8 2296.0,1188.3 2296.0,1190.6L2296.0,1194.0L2323.0,1194.0L2350.0,1194.0L2350.0,1188.0Z"/><path class="gg-k" style="--i:15" d="M2403.5,1192.6C2413.0,1191.4 2414.6,1191.4 2415.3,1192.6C2415.9,1193.6 2418.0,1194.0 2422.5,1194.0L2429.0,1194.0L2429.0,1149.9L2429.0,1105.8L2426.1,1102.9L2423.2,1100.0L2401.0,1100.0C2376.4,1100.0 2374.1,1100.5 2372.1,1106.1C2371.5,1107.9 2371.0,1113.1 2371.0,1117.6L2371.0,1126.0L2378.0,1126.0L2385.0,1126.0L2385.0,1118.0L2385.0,1109.9L2400.2,1110.2L2415.5,1110.5L2415.8,1124.8L2416.1,1139.0L2397.0,1139.0C2375.6,1139.0 2373.0,1139.6 2371.1,1145.1C2370.4,1147.0 2370.0,1155.9 2370.0,1167.2C2370.0,1192.8 2370.6,1193.9 2384.5,1193.9C2388.9,1193.9 2397.4,1193.3 2403.5,1192.6ZM2384.0,1166.1L2384.0,1149.0L2400.0,1149.0L2416.0,1149.0L2416.0,1165.5L2416.0,1182.0L2408.2,1182.0C2404.0,1182.0 2396.8,1182.3 2392.2,1182.7L2384.0,1183.3L2384.0,1166.1Z"/><g class="gg-fl"><path class="gg-fl2" d="M1564.6,1194.4C1582.2,1183.9 1592.0,1166.4 1592.0,1145.3C1592.0,1135.0 1590.2,1127.1 1585.8,1118.0C1582.5,1111.3 1574.3,1102.5 1552.8,1082.5C1544.8,1075.1 1542.5,1072.3 1539.8,1066.5C1536.6,1059.8 1536.5,1059.0 1536.5,1047.2C1536.5,1040.5 1536.3,1035.0 1536.1,1035.0C1535.9,1035.0 1533.5,1036.9 1530.7,1039.2C1520.5,1047.8 1512.6,1061.3 1508.8,1076.8C1506.2,1087.3 1505.7,1110.3 1507.9,1121.3C1508.6,1125.0 1509.0,1128.4 1508.6,1128.7C1508.3,1129.1 1505.6,1126.9 1502.6,1123.8C1495.8,1116.8 1493.6,1110.7 1493.5,1098.8C1493.5,1094.0 1493.2,1090.7 1492.9,1091.3C1491.3,1094.2 1484.8,1114.6 1483.5,1120.7C1481.5,1129.8 1481.6,1149.9 1483.5,1157.5C1487.2,1171.9 1495.8,1184.4 1507.3,1191.8C1514.1,1196.3 1516.3,1197.1 1513.8,1194.2C1509.2,1189.1 1507.5,1183.7 1507.5,1174.5C1507.5,1161.6 1509.2,1158.5 1523.9,1144.1C1537.0,1131.3 1538.5,1128.6 1537.9,1119.2C1537.7,1116.3 1537.8,1114.0 1538.2,1114.0C1540.4,1114.0 1546.5,1121.1 1549.5,1127.3C1554.6,1137.8 1555.7,1147.1 1553.4,1161.8C1552.9,1164.9 1553.0,1165.0 1554.9,1163.8C1558.2,1161.8 1561.0,1155.7 1561.0,1150.6C1561.0,1148.1 1561.4,1146.0 1561.8,1146.0C1562.3,1146.0 1563.7,1149.5 1565.1,1153.7C1568.5,1164.6 1568.5,1179.3 1565.2,1186.5C1563.9,1189.2 1561.5,1193.0 1559.8,1194.8C1555.7,1199.0 1557.2,1198.9 1564.6,1194.4Z"/></g></svg>`;

/* Gurú Grill by Gerardo Pedraza: el espacio de su marca personal */
function renderGrillMas() {
  const wa = `https://wa.me/${GERARDO.whatsapp || CONTACTO.whatsapp}?text=${encodeURIComponent('Hola Gerardo, quiero cotizar un asado para mi evento.')}`;
  const C = 'text-[#F5F1EA]', B = 'text-[#F5F1EA]/75', L = 'border-white/15', A = 'text-[#E9D9BF]';
  const h4 = (t) => `<h4 class="ttl text-[36px] leading-tight ${C} sm:text-[46px]">${t}</h4>`;
  const red = (n, u) => `<a href="${u}" target="_blank" rel="noopener" aria-label="Gerardo Pedraza en ${n}" class="nm-btn px-6 py-3.5 text-[15px]">${n}</a>`;
  return `
    <section class="mt-20 grid items-center gap-12 border-t pt-16 ${L} lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-6">
        <img src="assets/web/gp-vaca.jpg" alt="Gerardo Pedraza asando una vaca entera" class="ph aspect-[4/3] w-full" style="border-radius:28px;object-position:42% 30%;box-shadow:0 30px 60px -26px rgba(0,0,0,.7)">
      </div>
      <div class="lg:col-span-6">
        <p class="font-serif text-[20px] italic ${A}">El chef asador</p>
        ${h4('Gerardo Pedraza')}
        <p class="mt-6 text-[17px] leading-[1.8] ${B}">Gerardo vive el fuego como un oficio. Elige cada corte, prende la leña con tiempo y cuida cada pieza hasta que está en su punto. Asado a la cruz, a la parrilla o al disco, siempre con carne de primera y el sabor de las brasas.</p>
        <p class="mt-5 text-[17px] leading-[1.8] ${B}">Cuando lo llevas a tu evento, no contratas solo comida: contratas a un asador que se encarga de todo y convierte el fuego en el centro de la reunión.</p>
      </div>
    </section>

    <section class="mt-24">
      ${h4('Una experiencia premium')}
      <div class="mt-10 grid gap-y-10 border-y py-10 ${L} md:grid-cols-3 md:gap-y-0">
        ${[['Carne de primera', 'Cortes seleccionados uno por uno, con la grasa y la maduración justas para que cada pieza salga jugosa y sabrosa.'],
           ['Fuego a la vista', 'Costillar a la cruz, parrilla y brasas de leña frente a tus invitados. El asado también es el espectáculo.'],
           ['Servicio completo', 'Llegamos, armamos el asador, cocinamos, servimos y dejamos todo limpio. Tú solo disfrutas con tu gente.']]
          .map(([t, x], i) => `<div class="${i ? `md:border-l md:pl-10 ${L}` : ''} md:pr-10"><h5 class="ttl text-[28px] ${C}">${t}</h5><p class="mt-3 text-[16px] leading-relaxed ${B}">${x}</p></div>`).join('')}
      </div>
      <p class="mt-8 text-[16px] ${B}"><span class="font-semibold ${A}">Ideal para:</span> eventos privados, cumpleaños, reuniones de empresa, bodas y celebraciones al aire libre.</p>
    </section>

    <section class="mt-24 overflow-hidden border ${L} p-8 sm:p-12" style="border-radius:32px;background:linear-gradient(135deg,rgba(255,255,255,.05),rgba(255,255,255,0))">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <picture class="mx-auto block w-40 sm:w-44 lg:col-span-2 lg:mx-0 lg:w-full lg:max-w-[150px]"><source srcset="assets/web/gp-logo.webp" type="image/webp"><img src="assets/web/gp-logo.png" alt="Logo de Gerardo Pedraza Asador" class="block h-auto w-full"></picture>
        <div class="text-center lg:col-span-5 lg:pl-4 lg:text-left">
          ${h4('Sigue a Gerardo')}
          <p class="mt-4 text-[17px] leading-relaxed ${B}">Mira sus asados, sus cortes y los eventos que arma cada semana.</p>
          <p class="mt-3 text-[15px] ${A}">Búscalo como <span class="font-serif text-[19px] italic">Gerardo Pedraza</span> en Instagram, TikTok y Facebook.</p>
        </div>
        <div class="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div class="flex flex-wrap justify-center gap-3 lg:flex-nowrap lg:justify-end">${red('Instagram', GERARDO.instagram)}${red('TikTok', GERARDO.tiktok)}${red('Facebook', GERARDO.facebook)}</div>
        </div>
      </div>
    </section>`;
}

/* Gurú Light ampliado: perfiles, entrega nocturna, conservación y planes */
const LIGHT_PERFILES = [
  { k: 'bowl', n: 'Control', s: 'Para quien quiere comer más liviano sin pasar hambre.',
    mix: [25, 25, 50], ej: ['Bowl de pollo a la plancha con quinua y verduras', 'Pescado al horno con ensalada tibia', 'Wrap integral de pavo y vegetales'],
    ideal: 'Quieres bajar porciones, comer más vegetales y dejar las frituras.' },
  { k: 'hero', n: 'Clásica', s: 'El plato de casa de siempre, bien servido y balanceado.',
    mix: [25, 35, 40], ej: ['Lomo saltado con arroz y papas', 'Milanesa con arroz y ensalada', 'Pique con su porción justa'],
    ideal: 'Quieres tu comida de siempre, ordenada y a la hora. Sin disfrazarla de light.' },
  { k: 'steak', n: 'Alta en proteína', s: 'Más proteína y energía para entrenar o trabajar con desgaste.',
    mix: [35, 40, 25], ej: ['Carne a la plancha con camote y arroz', 'Pollo doble con pasta integral', 'Huevos, carne y papa al horno'],
    ideal: 'Entrenas, haces trabajo físico o necesitas porciones más altas.' },
];
const LIGHT_MIX = [['Proteína', 'var(--g-bosque)'], ['Carbohidratos', 'var(--g-oro)'], ['Vegetales', '#8FAE8B']];
function renderLightMas(d, ideal) {
  const barra = (mix) => `<div class="flex h-3 overflow-hidden rounded-full" role="img" aria-label="${LIGHT_MIX.map(([n], i) => `${n} ${mix[i]}%`).join(', ')}">${mix.map((v, i) => `<span style="width:${v}%;background:${LIGHT_MIX[i][1]}"></span>`).join('')}</div>`;
  const tit = (t, s) => `<div class="max-w-2xl"><h4 class="ttl text-[34px] text-tinta sm:text-[44px]">${t}</h4>${s ? `<p class="mt-4 text-[17px] leading-relaxed text-tinta-2">${s}</p>` : ''}</div>`;
  return `
    <section class="lm mt-20 border-t pt-16 border-linea">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        ${tit('Elige tu perfil', 'Tres tipos de dieta para tu objetivo. Cambias de perfil cuando quieras, sin contratos largos.')}
      </div>
      <div class="mt-10 grid gap-6 lg:grid-cols-3">${LIGHT_PERFILES.map((pf) => `<article class="nm flex flex-col overflow-hidden">
          <img src="${PH[pf.k]}" alt="Plato del perfil ${pf.n}" class="ph aspect-[4/3]" style="border-radius:0">
          <div class="flex flex-1 flex-col p-7">
            <h5 class="ttl text-[32px] text-bosque">${pf.n}</h5>
            <p class="mt-2 text-[16px] leading-relaxed text-tinta-2">${pf.s}</p>
            <p class="mt-6 text-[13px] font-semibold text-tinta">Así se arma tu plato</p>
            <div class="mt-2">${barra(pf.mix)}</div>
            <ul class="mt-2.5 grid gap-1 text-[14px] text-tinta-2">${LIGHT_MIX.map(([n, c], i) => `<li class="flex items-center gap-2"><span class="inline-block h-2.5 w-5 shrink-0 rounded-full" style="background:${c}"></span><span class="flex-1">${n}</span><span class="font-semibold text-tinta">${pf.mix[i]}%</span></li>`).join('')}</ul>
            <p class="mt-6 text-[13px] font-semibold text-tinta">Por ejemplo</p>
            <ul class="mt-2 grid gap-1.5 text-[15px] leading-snug text-tinta-2">${pf.ej.map((e) => `<li>${e}</li>`).join('')}</ul>
            <p class="mt-auto border-t pt-5 text-[15px] leading-relaxed text-tinta-2 border-linea" style="margin-top:28px"><span class="font-semibold acc-text">Ideal si:</span> ${pf.ideal}</p>
          </div>
        </article>`).join('')}</div>
      <p class="mt-6 max-w-3xl text-[13px] leading-relaxed text-tinta-2">Proporciones del plato según el Plato para Comer Saludable de la Escuela de Salud Pública de Harvard y las guías de plato para deportistas usadas por nutricionistas deportivos. Son una referencia general; cada persona puede necesitar ajustes.</p>
    </section>

    <section class="mt-24 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-5">
        ${tit('Entrega nocturna', 'Tu dieta de mañana llega a tu casa la noche anterior. La guardas en el refrigerador y al día siguiente solo la calientas.')}
      </div>
      <ol class="lm-ruta lg:col-span-7">
        <li><h5>Por la tarde</h5><p>Eliges tu perfil y tus platos desde el celular.</p></li>
        <li><h5>Por la noche</h5><p>La llevamos a tu domicilio en cadena de frío, en envases sellados y aptos para microondas.</p></li>
        <li><h5>Al día siguiente</h5><p>La calientas en minutos, en casa o donde estés, y comes a tu hora.</p></li>
      </ol>
    </section>

    <section class="mt-24 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-5"><div class="duo duo--der" style="max-width:460px">
        <img src="${PH.quinoa}" alt="Plato listo para recalentar" class="ph duo-a">
        <img src="${PH.rollitos}" alt="Rollitos de lechuga" class="ph duo-b">
      </div></div>
      <div class="lg:col-span-7">
        ${tit('Conservación y recalentado', 'Cada envase lleva sus instrucciones impresas. Así de simple:')}
        <dl class="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          <div><dt class="text-[16px] font-semibold text-tinta">Al recibirlo</dt><dd class="mt-1.5 text-[15px] leading-relaxed text-tinta-2">Guárdalo en el refrigerador de inmediato, sin abrir.</dd></div>
          <div><dt class="text-[16px] font-semibold text-tinta">Cuándo comerlo</dt><dd class="mt-1.5 text-[15px] leading-relaxed text-tinta-2">Al día siguiente de la entrega. No lo vuelvas a congelar.</dd></div>
          <div><dt class="text-[16px] font-semibold text-tinta">En microondas</dt><dd class="mt-1.5 text-[15px] leading-relaxed text-tinta-2">Levanta una esquina de la tapa y calienta 2 a 3 minutos, revolviendo a la mitad.</dd></div>
          <div><dt class="text-[16px] font-semibold text-tinta">En horno</dt><dd class="mt-1.5 text-[15px] leading-relaxed text-tinta-2">Pasa el plato a una fuente y calienta unos 10 minutos, tapado.</dd></div>
        </dl>
      </div>
    </section>

    <section class="mt-24 border-t pt-16 border-linea">
      ${tit('Planes mensuales', 'Toca el plan que va con tu objetivo y déjanos tus datos. El precio es por mes.')}
      <div class="mt-10 grid gap-5 md:grid-cols-3">${PLANES_LIGHT.map((p) => `<button type="button" data-plan="${p.id}" class="l-plan nm flex flex-col p-8 text-left${p.osc ? ' l-plan--osc' : ''}" style="--g-neu-bg:${p.c};background:${p.c};text-align:left;align-items:stretch">
          <span class="ttl block text-[28px] ${p.osc ? 'text-marfil' : 'text-bosque'}">${p.n}</span>
          <span class="mt-2 block text-[15px] leading-relaxed ${p.osc ? 'text-marfil/80' : 'text-tinta-2'}">${p.s}</span>
          <span class="mt-auto block pt-6"><span class="ttl text-[44px] leading-none ${p.osc ? 'text-marfil' : 'text-bosque'}">${bs(p.bs)}</span> <span class="text-[15px] ${p.osc ? 'text-marfil/75' : 'text-tinta-2'}">al mes</span></span>
        </button>`).join('')}</div>
      <div class="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-[15px] text-tinta-2"><span class="font-semibold acc-text">Ideal para:</span> ${ideal}.</p>
        <div class="flex flex-wrap gap-3">
          <a href="${waLink('Hola Gurú Light, quisiera información de las dietas a domicilio.')}" target="_blank" rel="noopener" class="nm-btn whitespace-nowrap px-7 py-4 text-[15px]">WhatsApp</a>
        </div>
      </div>
    </section>`;
}

/* ---------- Menús ---------- */
const mobBtn = $('#mobBtn'), mob = $('#mobMenu');
const setMob = (open) => { mob.hidden = !open; mobBtn.setAttribute('aria-expanded', open); };
document.addEventListener('click', (e) => {
  if (!mob.hidden && !e.target.closest('#mobMenu') && !e.target.closest('#mobBtn')) setMob(false); // tocar fuera cierra el menú
});
mobBtn.addEventListener('click', () => setMob(mob.hidden));

/* ---------- Cotizar ---------- */
const dlg = $('#quote');
// Planes de Gurú Light: aparecen al elegir Light en la ventana
const PLANES_LIGHT = [
  { id: 'normal', n: 'Plan Normal', s: 'Porciones normales o recomendadas.', bs: 1250, c: '#1B3A2A', osc: true },
  { id: 'light', n: 'Plan Light o dieta', s: 'Porciones de adelgazamiento.', bs: 900, c: '#FFFFFF' },
  { id: 'proteina', n: 'Plan Alto en proteína', s: 'Proteínas y carbohidratos para aumentar masa muscular.', bs: 1350, c: '#E4D3B4' },
];
const bs = (n) => 'Bs ' + n.toLocaleString('es-BO');
$('#qPlanList').innerHTML = PLANES_LIGHT.map((p, i) => `<label class="q-plan"><input type="radio" name="plan" value="${p.id}" class="sr-only"${i === 0 ? ' checked' : ''}>
  <span><b>${p.n}</b><small>${p.s}</small></span><span class="q-precio">${bs(p.bs)}<small class="q-mes">al mes</small></span></label>`).join('');
const syncPlanes = () => { const on = !!$('#qDivs input[value="light"]:checked'); $('#qPlanes').hidden = !on; $('#qFechaLbl').textContent = on ? '¿Desde cuándo quieres empezar?' : 'Fecha'; };
$('#qDivs').addEventListener('change', syncPlanes);
// Vibración cortita al elegir plan (en Android), para que se sienta como apretar una burbuja
$('#qPlanList').addEventListener('change', () => { try { navigator.vibrate && navigator.vibrate(12); } catch (_) {} });
function openQuote(id, plan) {
  const r = id && $(`#qDivs input[value="${id}"]`); if (r) r.checked = true;
  const pr = plan && $(`#qPlanList input[value="${plan}"]`); if (pr) pr.checked = true;
  syncPlanes();
  $('#qErr').classList.add('hidden');
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
}
$('#qForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const nombre = (f.get('nombre') || '').trim();
  if (!nombre) { $('#qErr').classList.remove('hidden'); e.target.nombre.focus(); return; }
  const d = DIVS.find((x) => x.id === f.get('division'));
  const lines = [`Hola${d ? ' Gurú ' + d.name : ' Gurú'}, quiero una cotización.`, `Nombre: ${nombre}`];
  const plan = d && d.id === 'light' && PLANES_LIGHT.find((p) => p.id === f.get('plan'));
  if (plan) lines.push(`Plan: ${plan.n} (${bs(plan.bs)} al mes)`);
  if (f.get('fecha')) lines.push(`${plan ? 'Empezar desde' : 'Fecha'}: ${f.get('fecha')}`);
  if (f.get('personas')) lines.push(`Personas: ${f.get('personas')}`);
  if ((f.get('ubicacion') || '').trim()) lines.push(`Ubicación: ${f.get('ubicacion').trim()}`);
  if ((f.get('mensaje') || '').trim()) lines.push(`Detalle: ${f.get('mensaje').trim()}`);
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  dlg.close(); e.target.reset(); syncPlanes();
});
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

/* ---------- Clics delegados ---------- */
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  const card = e.target.closest('[data-card]');
  const q = e.target.closest('[data-quote]');
  const tab = e.target.closest('[data-tab]');
  const pl = e.target.closest('[data-plan]');
  if (pl) { e.preventDefault(); openQuote('light', pl.dataset.plan); return; }
  if (q) { e.preventDefault(); setMob(false); openQuote(q.dataset.quote); return; }
  if (go || card) { e.preventDefault(); location.hash = (go || card).dataset.go || card.dataset.card; return; }
  if (tab) { location.hash = tab.dataset.tab; return; }
  if (e.target.closest('[data-close-quote]')) { dlg.close(); return; }
  if (e.target.closest('[data-close-mob]')) setMob(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setMob(false); }
  const t = e.target.closest('[role="tab"]');
  if (t && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const i = DIVS.findIndex((d) => d.id === t.dataset.tab);
    const n = DIVS[(i + (e.key === 'ArrowRight' ? 1 : DIVS.length - 1)) % DIVS.length];
    location.hash = n.id; e.preventDefault();
  }
});

/* ---------- Formularios propios: Catering empresarial y Guardar fecha ---------- */
const field = (lbl, inner, cls = '') => `<label class="f-lbl ${cls}">${lbl}${inner}</label>`;
const idealDe = (id) => { const d = DIVS.find((x) => x.id === id); return d.ideal.map((t, i, a) => (i === 0 ? t : (i === a.length - 1 ? ' y ' : ', ') + t.toLowerCase())).join(''); };
const idealP = (id) => `<p class="mt-5 text-[16px] leading-relaxed text-tinta-2"><span class="font-semibold text-bosque">Ideal para:</span> ${idealDe(id)}.</p>`;
const formCatering = () => `<div id="contratar" class="mt-20 grid scroll-mt-28 gap-12 border-t pt-16 lg:grid-cols-12 lg:items-center lg:gap-16" data-line>
      <div class="lg:col-span-5">
        <h2 class="ttl mt-3 text-[40px] text-bosque">Almuerzo diario para tu equipo</h2>
        ${idealP('catering')}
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
        ${idealP('eventos')}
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
  box.innerHTML = ''; // los formularios viven solo en Cotizar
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
  const side = $('#cotSide');
  const put = () => {
    box.innerHTML = res ? formEvento() : formCatering();
    side.innerHTML = box.firstElementChild.firstElementChild.innerHTML; // título e «Ideal para» del formulario
    requestAnimationFrame(() => { box.classList.remove('is-out'); side.classList.remove('is-out-side'); });
  };
  if (cotShown === null || !box.innerHTML) put(); else { box.classList.add('is-out'); side.classList.add('is-out-side'); setTimeout(put, 220); }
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
const TITLES = { inicio: 'Gurú Catering', cotizar: 'Cotizar · Gurú Catering', nosotros: 'Nosotros · Gurú Catering', contacto: 'Contacto · Gurú Catering' };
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
  document.title = d ? `Gurú ${d.name}` : TITLES[v];
  document.querySelectorAll('[data-nav]').forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === v || (a.dataset.nav === 'divisiones' && isDiv))));
  setMob(false);
  document.querySelectorAll('[data-view]:not([hidden]) .reveal').forEach((el) => el.classList.add('is-in'));
  const target = sub && document.getElementById(sub);
  // Al cambiar de vista se va al inicio de esa sección (sin animación, para que en iPhone no quede a medio camino)
  const top = (y) => { const de = document.documentElement, prev = de.style.scrollBehavior; de.style.scrollBehavior = 'auto'; window.scrollTo(0, y); de.style.scrollBehavior = prev; };
  if (target) requestAnimationFrame(() => top(target.getBoundingClientRect().top + scrollY - (document.querySelector('header')?.offsetHeight || 0)));
  else { top(0); requestAnimationFrame(() => top(0)); }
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
  if (kind === 'catering') lines = ['Hola Gurú, quiero contratar catering empresarial.', `Empresa: ${g('empresa')}`, `Contacto: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('personas') && `Trabajadores: ${g('personas')}`, g('lugar') && `Entrega en: ${g('lugar')}`, g('hora') && `Hora de entrega: ${g('hora')}`, g('inicio') && `Desde: ${g('inicio')}`, g('mensaje') && `Comentarios: ${g('mensaje')}`];
  else if (kind === 'evento') lines = ['Hola Gurú Eventos, quiero guardar una fecha.', `Fecha: ${g('fecha')}`, `Evento: ${g('tipo')}`, g('personas') && `Invitados: ${g('personas')}`, g('lugar') && `Lugar: ${g('lugar')}`, `Nombre: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Detalles: ${g('mensaje')}`];
  else lines = [`Hola Gurú, escribo por: ${form.linea.selectedOptions[0].textContent}.`, `Nombre: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Mensaje: ${g('mensaje')}`];
  window.open(waLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener');
  form.reset();
});

/* ---------- Inicio ---------- */
renderNav(); renderBento();
$('#cLinea').innerHTML = '<option>Catering empresarial</option>' + DIVS.filter((d) => d.id !== 'catering').map((d) => `<option>Gurú ${d.name}</option>`).join('') + '<option>Otro tema</option>';
$('#cWa').href = waLink('Hola Gurú, quisiera más información.'); $('#cWa').textContent = CONTACTO.whatsappTexto;
$('#cMail').href = `mailto:${CONTACTO.email}`; $('#cMail').textContent = CONTACTO.email; $('#cCity').textContent = CONTACTO.ciudad;
route();
$('#year').textContent = new Date().getFullYear();
$('#footWa').href = waLink('Hola Gurú, quisiera más información.'); $('#footWa').textContent = CONTACTO.whatsappTexto;
$('#footMail').href = `mailto:${CONTACTO.email}`; $('#footMail').textContent = CONTACTO.email;
$('#footCity').textContent = CONTACTO.ciudad;
$('#footIg').href = CONTACTO.instagram; $('#footFb').href = CONTACTO.facebook; $('#footTk').href = CONTACTO.tiktok;
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12 }) : null;
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));
