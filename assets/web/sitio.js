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
const LOGO_GP = `<svg class="gg gg--anim" viewBox="0 0 2576 1921" role="img" aria-label="Gurú by Gerardo Pedraza"><path class="gg-fr" pathLength="1" d="M9,494V9H2567V494"/><path class="gg-fr" pathLength="1" d="M9,1431V1912H2567V1431"/><path class="gg-st" d="M2408,210C2414,192 2415,192 2430,186C2443,181 2443,181 2430,175C2416,170 2413,168 2409,157C2404,143 2404,143 2400,154C2395,168 2392,170 2373,177C2369,178 2365,180 2365,180C2365,180 2370,183 2376,185C2394,192 2394,193 2400,208C2402,213 2404,217 2404,217C2404,217 2406,214 2408,210ZM167,1787C172,1771 172,1771 188,1764C195,1761 201,1758 202,1758C202,1757 199,1756 184,1751L172,1748L171,1742C167,1730 163,1720 162,1721C162,1721 160,1726 158,1732C152,1747 152,1747 134,1753C129,1755 124,1756 124,1757C122,1758 126,1760 136,1763C152,1770 154,1771 159,1790C160,1794 162,1798 162,1798C162,1798 164,1793 167,1787Z"/><path class="gg-under" d="M290,1239C314,1228 327,1209 348,1160C372,1102 396,1026 410,962C425,895 431,880 458,849C471,834 495,810 502,804C510,798 512,799 534,810C567,826 581,829 620,829C653,830 670,827 695,816C702,813 707,812 707,812C707,813 706,816 705,820C694,858 702,886 727,898C756,913 791,899 839,854C851,842 860,835 863,833C866,831 867,833 873,851C881,874 887,885 899,897C932,930 987,942 1048,929C1091,921 1143,899 1190,869C1235,840 1285,803 1307,783C1315,776 1318,774 1319,774C1321,775 1326,776 1330,778L1340,782L1362,781C1393,781 1406,779 1433,767C1448,761 1448,761 1438,783C1428,806 1428,806 1427,823C1427,844 1429,853 1440,868C1453,887 1482,903 1510,907C1568,917 1664,900 1735,869C1763,856 1795,840 1809,832L1822,824L1822,844C1822,855 1823,865 1824,867C1834,898 1871,908 1907,889C1919,883 1940,869 1945,863C1947,861 1965,846 1969,843C1977,837 1986,838 1992,845C1993,846 1997,853 2000,859C2012,881 2021,893 2036,904C2081,938 2158,937 2239,902C2310,871 2441,779 2454,751C2457,744 2458,730 2455,726C2452,722 2443,718 2436,718C2427,718 2424,720 2407,735C2357,782 2332,800 2268,836C2204,872 2170,883 2122,883C2097,883 2090,882 2078,876C2043,859 2033,829 2043,773C2048,748 2049,738 2049,729L2050,719L2045,714C2037,707 2028,707 2019,712C2014,715 2010,720 1983,756C1943,808 1896,851 1877,853C1858,854 1861,837 1892,771C1911,731 1913,719 1899,712C1883,704 1877,707 1858,732C1833,766 1810,784 1769,805C1695,843 1616,864 1552,864C1507,864 1487,858 1478,839C1471,826 1472,819 1482,798C1499,760 1501,754 1500,739C1499,726 1496,720 1486,713C1474,704 1465,704 1446,712C1441,714 1431,718 1423,721C1397,733 1376,737 1360,736C1352,735 1352,735 1361,714C1377,678 1382,649 1376,631C1372,616 1351,607 1333,612C1292,626 1269,684 1286,732L1288,740L1276,752C1232,795 1124,860 1068,878C1002,900 947,892 927,857C915,837 914,812 924,764C929,739 929,737 929,731C927,723 917,715 907,715C896,715 888,722 869,751C845,785 831,801 804,825C775,850 760,859 751,859L746,858L747,848C747,834 754,811 770,773C786,736 787,727 772,718C762,712 751,716 742,730C725,753 699,771 670,782C658,786 650,787 624,787C584,787 577,785 546,765C509,741 503,742 465,777C456,785 447,793 444,794C438,797 437,796 437,782C436,768 433,748 431,739C429,726 422,719 412,717C405,717 406,716 418,714C429,712 437,708 440,704C443,700 444,685 442,682C436,673 412,670 388,676C327,692 280,735 254,798C246,816 245,824 245,848L244,869L249,878C262,904 292,916 318,904C334,898 352,881 365,863C388,831 388,831 387,841C387,849 383,865 381,870C380,873 375,880 369,887C340,924 335,930 305,980C279,1024 271,1037 261,1057C223,1134 215,1202 243,1229C257,1243 274,1246 290,1239ZM272,1195C268,1183 274,1152 289,1111C305,1070 338,1004 359,973C371,955 370,960 355,1009C326,1102 300,1168 282,1193C277,1199 275,1200 272,1195ZM296,863C292,861 290,857 291,846C291,817 309,781 339,751C358,732 374,722 392,718C401,717 403,717 398,720C392,723 388,730 372,761C333,838 310,869 296,863ZM1963,690C1989,682 2022,646 2031,618C2033,608 2032,589 2029,579C2021,556 2003,539 1989,543C1983,545 1977,549 1975,554C1971,562 1973,567 1983,588C1991,602 1985,618 1962,638C1935,663 1933,665 1933,674C1933,679 1936,685 1942,689C1947,693 1954,693 1963,690Z"/><clipPath id="ggc0"><path d="M299,810C312,775 346,738 375,724C387,719 408,715 398,720C394,722 394,722 400,721C407,720 408,720 413,723C417,725 424,733 425,737C425,737 427,737 428,737C431,739 432,736 428,729C425,723 419,718 412,717C405,717 406,716 418,714C429,712 437,708 440,704C443,700 444,685 442,682C436,673 412,670 388,676C328,692 282,733 255,795C253,800 251,805 251,806C252,808 256,806 257,803C259,798 268,790 272,790C280,790 292,802 292,811C292,821 295,820 299,810Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc0)" pathLength="1" style="--a:0.200s;--b:0.042s" d="M415,692 372,702 346,715 311,746 286,782"/><clipPath id="ggc1"><path d="M307,908C321,905 334,898 347,885C358,874 370,858 368,857C366,856 365,857 359,860C353,865 349,865 344,861C333,854 331,845 336,834C339,829 339,825 337,825C337,825 335,828 332,832C315,860 300,870 292,860C288,853 290,832 297,815L300,806L297,799C289,783 269,777 259,787C256,790 251,805 247,817C245,826 245,828 245,848L244,869L249,878C260,901 283,912 307,908Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc1)" pathLength="1" style="--a:0.242s;--b:0.042s" d="M287,780 274,807 269,826 267,850 273,873 280,880 297,884 316,880 332,868"/><clipPath id="ggc2"><path d="M356,871C361,869 362,869 372,854C388,830 389,830 387,847C385,860 385,859 387,858C388,858 389,856 391,851C392,848 395,840 397,835C400,830 403,822 405,817C410,803 418,797 431,795L437,795L437,783C436,764 431,734 429,731C429,730 425,731 425,733C424,734 424,736 425,738C427,743 420,753 413,754C402,756 391,747 391,737C391,731 390,729 387,732C387,733 380,745 373,760C358,789 345,811 333,831C324,845 323,847 328,856C334,868 346,874 356,871Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc2)" pathLength="1" style="--a:0.284s;--b:0.041s" d="M330,870 344,854 367,818 394,805 408,737"/><clipPath id="ggc3"><path d="M430,891C433,881 447,861 462,844C471,834 471,833 466,834C465,834 463,835 462,837C455,842 449,842 441,834C430,824 429,815 440,804C446,797 447,794 442,795C439,796 437,795 437,790C437,786 436,786 425,788C409,792 404,798 395,819C394,824 391,830 390,832C389,834 387,840 387,847C384,862 382,869 379,874C376,879 376,880 380,879C380,879 383,877 386,874C397,864 408,863 419,872C425,878 426,881 426,887C425,894 428,897 430,891ZM416,761C432,757 437,743 427,727C424,722 418,718 412,717C407,717 407,715 412,715C417,715 411,713 406,713C403,713 400,713 397,715L392,718L397,718C401,717 401,717 400,718C392,723 383,736 383,742C383,750 392,758 403,761C410,763 409,763 416,761Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc3)" pathLength="1" style="--a:0.325s;--b:0.042s" d="M407,739 410,726 394,805 402,801 409,807 412,819 418,826 411,855"/><clipPath id="ggc4"><path d="M392,1032C399,1010 404,989 410,962C419,922 425,902 431,888L434,881L432,876C423,856 389,852 382,869C380,872 375,880 369,887C344,919 329,939 331,939C334,940 336,939 337,936C338,934 341,931 343,930C351,922 354,922 361,929C371,939 370,944 359,963C354,972 352,976 352,977C353,980 354,980 360,971C368,959 369,960 364,980C362,987 357,1003 353,1015C349,1027 346,1037 347,1037C348,1038 351,1037 352,1035C353,1031 358,1024 362,1021C368,1017 371,1017 377,1021C385,1027 386,1032 384,1041C384,1045 383,1049 384,1050C385,1053 387,1050 392,1032Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc4)" pathLength="1" style="--a:0.367s;--b:0.042s" d="M412,853 401,892 381,933 388,943 384,981 377,1007"/><clipPath id="ggc5"><path d="M335,1188C350,1157 369,1108 388,1046C394,1027 394,1026 386,1018C377,1009 366,1008 357,1015L353,1018L338,1062C319,1117 310,1142 296,1169C293,1174 292,1178 292,1178C295,1178 297,1178 300,1174C311,1165 318,1164 326,1173C331,1179 331,1186 327,1193C326,1196 326,1200 328,1200C329,1200 332,1194 335,1188Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc5)" pathLength="1" style="--a:0.409s;--b:0.042s" d="M377,1005 343,1112 325,1157"/><clipPath id="ggc6"><path d="M290,1239C308,1230 321,1217 333,1192C338,1181 339,1180 337,1175C332,1163 318,1156 306,1161C300,1163 299,1164 292,1176C284,1190 279,1198 276,1198C268,1198 270,1170 279,1140C281,1133 283,1128 282,1128C281,1126 278,1128 276,1132C271,1140 261,1145 254,1143C246,1141 238,1130 240,1124C240,1121 239,1117 238,1117C236,1117 233,1126 231,1140C222,1183 226,1212 243,1229C257,1243 274,1246 290,1239Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc6)" pathLength="1" style="--a:0.450s;--b:0.041s" d="M325,1155 309,1190 295,1210 271,1217 258,1213 253,1205 249,1184 251,1154"/><clipPath id="ggc7"><path d="M267,1149C275,1147 278,1143 282,1130C293,1097 319,1041 342,1000C351,985 350,981 341,992C333,1001 327,1002 320,997C312,991 310,984 314,975C316,970 316,966 314,966C313,966 281,1020 273,1034C256,1065 240,1102 234,1127C232,1134 233,1138 239,1144C247,1151 256,1153 267,1149Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc7)" pathLength="1" style="--a:0.492s;--b:0.042s" d="M250,1156 257,1126 273,1084 313,1007"/><clipPath id="ggc8"><path d="M337,1005C340,1004 341,1001 346,993C354,980 365,963 366,963C366,963 367,964 367,964C368,967 375,950 376,943C377,925 354,908 344,919C341,923 322,951 312,968C303,983 303,984 304,987C308,1003 324,1012 337,1005Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc8)" pathLength="1" style="--a:0.534s;--b:0.042s" d="M312,1009 347,950 381,934 403,884"/><clipPath id="ggc9"><path d="M459,847C459,847 465,841 471,834C484,820 500,805 506,802C511,799 514,800 530,808C537,811 543,814 544,814C545,812 543,809 538,807C532,804 523,795 521,789C513,774 523,759 536,764C539,765 542,764 542,763C542,762 539,760 534,758C509,742 500,745 466,776C448,793 442,797 439,795C435,793 424,809 424,818C424,835 446,854 459,847Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc9)" pathLength="1" style="--a:0.575s;--b:0.042s" d="M403,886 418,827 459,812 491,783 506,779"/><clipPath id="ggc10"><path d="M646,829C667,826 694,819 692,816C692,815 690,813 687,812C673,805 672,794 684,783C687,780 690,776 690,776C690,773 690,774 681,777C662,786 655,787 624,787C583,787 576,785 543,763C529,754 526,753 519,759C508,768 507,787 517,799C524,807 560,823 582,827C598,830 629,831 646,829Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc10)" pathLength="1" style="--a:0.617s;--b:0.042s" d="M504,779 514,778 530,782 559,798 585,805 635,807 664,803"/><clipPath id="ggc11"><path d="M706,839C708,827 711,821 718,814C729,801 734,800 742,808C747,812 747,813 747,817C747,827 750,828 752,819C756,809 763,790 770,773C786,736 787,727 772,718C762,712 751,716 742,730C727,751 704,768 677,779C671,782 666,792 667,799C668,807 675,815 682,819C685,820 686,820 696,816C702,813 707,812 707,812C707,812 706,817 705,822C701,836 700,843 703,842C704,842 705,841 706,839Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc11)" pathLength="1" style="--a:0.659s;--b:0.042s" d="M662,804 730,787 761,739 743,769"/><clipPath id="ggc12"><path d="M766,901C782,897 798,888 824,867C825,867 825,866 825,865C824,864 819,865 818,866C814,871 805,873 800,871C789,864 785,852 792,843C801,831 798,830 786,840C767,854 758,859 751,859L746,858L746,852C746,844 748,835 752,821C755,810 755,808 748,801C738,792 727,793 714,805C705,814 702,825 700,847C698,886 728,911 766,901Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc12)" pathLength="1" style="--a:0.700s;--b:0.042s" d="M744,767 730,787 724,843 728,870 732,875 749,879 772,875 781,870"/><clipPath id="ggc13"><path d="M818,872C823,868 832,860 839,854C858,835 864,831 866,833C868,836 871,843 874,853C876,859 878,863 878,863C880,863 881,860 880,856C877,848 877,837 881,830C886,819 897,809 901,809C904,809 911,815 912,819C913,821 914,822 915,822C917,823 917,822 917,815C917,803 919,787 924,763C927,751 928,742 928,742C927,740 923,743 922,746C919,755 908,760 899,755C888,749 884,740 890,732C892,728 893,725 891,723C890,721 883,730 868,751C842,789 818,814 787,839C781,843 780,847 780,854C780,863 788,874 798,878C806,881 807,881 818,872Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc13)" pathLength="1" style="--a:0.742s;--b:0.042s" d="M779,871 805,853 847,815 885,801 896,766"/><clipPath id="ggc14"><path d="M913,905C913,904 912,902 910,900C903,892 903,889 907,883C913,874 923,870 933,874C942,878 943,876 936,868C924,856 918,842 917,821C917,810 917,810 913,807C902,796 886,803 875,824C870,835 869,838 872,849C880,874 890,890 905,903C911,908 913,908 913,905ZM916,763C924,760 926,757 928,746C930,730 928,723 917,717C905,711 891,717 880,734C871,749 899,771 916,763Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc14)" pathLength="1" style="--a:0.784s;--b:0.041s" d="M895,768 906,741 886,797 892,810 898,850 905,866"/><clipPath id="ggc15"><path d="M1040,931C1062,927 1097,917 1097,914C1097,913 1094,912 1089,914C1078,917 1070,913 1066,903C1063,896 1068,886 1077,880C1081,879 1083,876 1082,874C1082,874 1077,876 1071,878C1014,897 964,894 938,870C931,864 927,863 918,865C905,869 896,879 896,889C896,894 896,895 901,899C918,915 943,927 968,931C973,932 979,933 980,933C988,935 1029,933 1040,931Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc15)" pathLength="1" style="--a:0.825s;--b:0.042s" d="M904,864 911,876 924,889 955,905 995,911 1034,909 1053,905"/><clipPath id="ggc16"><path d="M1092,917C1126,905 1158,889 1190,869C1206,858 1236,838 1238,836C1242,833 1237,833 1230,836C1221,840 1218,840 1211,833C1205,828 1203,824 1205,819C1206,815 1215,804 1217,804C1218,804 1219,800 1219,799C1218,799 1212,802 1205,807C1156,839 1101,868 1072,877C1065,880 1063,881 1059,887C1053,898 1058,915 1070,920C1076,923 1077,923 1092,917ZM1248,829C1250,828 1250,828 1248,827C1245,826 1241,829 1243,832C1243,833 1244,833 1248,829Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc16)" pathLength="1" style="--a:0.867s;--b:0.042s" d="M1051,905 1087,895 1120,881 1197,837"/><clipPath id="ggc17"><path d="M1242,834C1277,809 1292,797 1309,781C1318,773 1317,773 1330,778C1339,781 1355,783 1355,781C1355,779 1353,778 1349,778C1340,777 1330,769 1329,762C1327,753 1338,742 1353,738C1357,737 1359,735 1356,735C1353,735 1354,732 1360,717C1371,692 1371,691 1367,692C1366,692 1364,694 1363,696C1357,712 1333,723 1314,720C1298,717 1285,707 1285,697C1285,692 1284,690 1282,690C1278,690 1280,716 1286,732L1288,740L1280,749C1264,764 1245,780 1216,800C1207,805 1199,811 1198,813C1192,824 1200,840 1214,845C1222,848 1222,848 1242,834Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc17)" pathLength="1" style="--a:0.909s;--b:0.042s" d="M1195,838 1275,782 1320,740 1320,732"/><clipPath id="ggc18"><path d="M1356,736C1357,736 1356,735 1355,735C1355,735 1354,734 1354,733C1354,731 1353,730 1351,731C1349,731 1348,734 1349,736C1349,739 1355,739 1356,736ZM1328,728C1340,726 1355,720 1360,715C1368,706 1378,669 1378,648C1378,632 1376,627 1370,620C1347,599 1310,614 1291,652C1281,673 1277,703 1283,712C1290,723 1312,731 1328,728Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc18)" pathLength="1" style="--a:0.950s;--b:0.042s" d="M1320,734 1319,697 1340,656 1319,697 1320,733"/><clipPath id="ggc19"><path d="M1439,790C1440,788 1439,785 1438,785C1437,785 1434,791 1435,792C1435,793 1439,792 1439,790ZM1445,777C1449,771 1459,760 1465,756C1472,752 1479,752 1484,756C1490,762 1490,765 1488,774C1487,777 1488,780 1490,779C1492,777 1498,761 1499,754C1502,740 1499,726 1493,719C1484,709 1472,705 1461,707C1455,708 1450,710 1423,721C1397,733 1376,737 1360,736C1355,735 1354,735 1354,733C1354,730 1354,730 1349,731C1329,735 1315,755 1322,769C1328,780 1333,782 1363,781C1393,781 1406,779 1433,767C1446,762 1447,762 1442,774C1440,779 1438,783 1439,783C1440,785 1443,782 1445,777Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc19)" pathLength="1" style="--a:0.992s;--b:0.042s" d="M1320,731 1320,740 1334,754 1360,758 1387,756 1426,744 1461,738 1468,741"/><clipPath id="ggc20"><path d="M1526,908C1526,906 1524,905 1521,905C1513,903 1505,895 1505,888C1505,880 1513,871 1522,868C1530,866 1530,864 1524,863C1494,859 1481,851 1475,832C1472,821 1473,816 1486,788C1499,760 1499,761 1492,753C1485,745 1475,743 1464,747C1458,750 1445,761 1445,764C1445,765 1442,774 1438,783C1428,806 1428,806 1427,823C1427,844 1429,853 1440,868C1450,882 1468,894 1490,902C1501,907 1526,911 1526,908Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc20)" pathLength="1" style="--a:1.034s;--b:0.042s" d="M1466,739 1469,747 1462,783 1454,802 1451,832 1460,856 1473,869 1494,879"/><clipPath id="ggc21"><path d="M1574,909C1593,907 1608,905 1627,902C1660,895 1697,885 1697,882C1697,881 1697,881 1686,881L1679,881L1674,876C1665,868 1665,860 1672,853C1675,850 1678,848 1680,847C1683,846 1685,843 1684,841C1684,841 1677,843 1670,845C1643,853 1618,858 1591,862C1572,865 1534,865 1522,863C1513,862 1504,867 1499,878C1494,890 1500,906 1510,908C1523,910 1555,911 1574,909Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc21)" pathLength="1" style="--a:1.075s;--b:0.042s" d="M1492,878 1519,885 1569,886 1613,881 1656,871"/><clipPath id="ggc22"><path d="M1698,883C1726,874 1783,847 1809,832L1822,824L1820,820C1811,803 1812,794 1822,780C1830,768 1829,766 1818,775C1790,798 1728,827 1675,843C1667,846 1666,847 1664,850C1653,865 1661,883 1680,889C1680,889 1688,886 1698,883Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc22)" pathLength="1" style="--a:1.117s;--b:0.042s" d="M1654,872 1726,848 1803,810"/><clipPath id="ggc23"><path d="M1826,845C1827,844 1827,842 1827,840C1830,828 1842,814 1850,814C1856,814 1863,821 1863,827C1863,836 1866,834 1870,824C1874,812 1880,797 1892,771C1911,731 1913,719 1899,712C1883,704 1877,707 1858,732C1845,749 1830,766 1818,775C1804,786 1802,802 1812,823L1815,828L1818,826L1822,824L1822,836C1822,847 1822,848 1824,847C1825,847 1826,846 1826,845Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc23)" pathLength="1" style="--a:1.159s;--b:0.042s" d="M1801,811 1842,800 1885,733 1864,768"/><clipPath id="ggc24"><path d="M1893,895C1910,890 1930,877 1948,861C1950,858 1950,858 1948,858C1945,858 1944,858 1943,860C1942,860 1941,861 1941,861C1940,861 1939,862 1938,862C1936,865 1928,867 1925,867C1922,866 1914,858 1912,854C1910,848 1911,844 1918,833C1922,828 1921,825 1917,828C1896,845 1886,852 1878,853C1865,854 1862,848 1868,828L1870,821L1868,817C1858,800 1838,803 1826,822L1822,828L1822,842C1822,870 1828,882 1844,892C1856,899 1878,900 1893,895Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc24)" pathLength="1" style="--a:1.200s;--b:0.042s" d="M1865,766 1844,798 1843,843 1846,860 1851,868 1867,873 1893,870 1904,865"/><clipPath id="ggc25"><path d="M1938,869C1942,866 1945,863 1945,863C1947,861 1965,846 1969,843C1976,838 1986,838 1991,843C1992,845 1995,849 1997,852C2002,862 2006,862 2003,852C1999,843 2001,836 2008,827C2018,814 2028,814 2035,825C2039,831 2041,831 2041,825C2039,812 2039,809 2040,798C2041,791 2042,779 2044,770C2048,745 2049,744 2046,745C2045,745 2044,747 2043,750C2042,755 2035,762 2031,764C2024,767 2010,761 2004,751C2000,746 2000,744 2004,736C2007,731 2007,727 2005,727C2005,727 2000,734 1994,742C1965,780 1937,811 1914,831C1904,839 1903,841 1903,848C1903,858 1911,869 1921,873C1928,876 1931,875 1938,869Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc25)" pathLength="1" style="--a:1.242s;--b:0.042s" d="M1902,866 1922,853 1960,820 2004,804 2008,808 2004,804 2014,773"/><clipPath id="ggc26"><path d="M2024,886C2023,885 2022,884 2022,884C2020,884 2014,872 2014,869C2014,866 2017,861 2022,857C2028,852 2037,852 2044,856C2052,861 2053,862 2055,861C2056,861 2055,859 2052,855C2045,846 2040,829 2040,820C2040,816 2035,811 2029,810C2017,806 2003,816 1995,831C1992,839 1992,844 1998,854C2000,858 2002,862 2002,862C2002,864 2013,881 2017,886C2022,892 2025,893 2024,886ZM2034,771C2044,768 2045,765 2048,749C2049,742 2049,733 2049,728L2050,719L2045,714C2032,703 2021,707 2003,729C1993,742 1993,743 1993,747C1994,756 2005,767 2018,771C2025,773 2028,773 2034,771Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc26)" pathLength="1" style="--a:1.284s;--b:0.042s" d="M2013,775 2029,734 2004,804 2014,817 2020,843"/><clipPath id="ggc27"><path d="M2150,927C2163,926 2181,922 2190,919C2198,917 2197,915 2187,915C2181,915 2180,915 2177,912C2169,906 2166,898 2169,892C2171,888 2181,880 2184,879C2186,879 2188,876 2187,875C2187,874 2183,875 2178,877C2159,882 2136,885 2114,884C2082,882 2065,874 2049,851C2043,843 2024,844 2014,852C2005,860 2004,867 2010,877C2036,917 2088,935 2150,927Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc27)" pathLength="1" style="--a:1.325s;--b:0.042s" d="M2020,841 2026,858 2036,873 2051,887 2067,896 2110,905 2156,902"/><clipPath id="ggc28"><path d="M2193,919C2234,907 2273,888 2332,850C2349,839 2349,839 2348,838C2347,837 2342,838 2341,839C2340,840 2330,844 2327,844C2320,844 2311,835 2310,827C2310,822 2312,818 2319,811C2328,803 2327,800 2317,807C2290,825 2230,857 2205,867C2193,872 2175,878 2172,878C2170,878 2164,884 2162,888C2157,899 2163,915 2174,921C2179,922 2179,922 2193,919Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc28)" pathLength="1" style="--a:1.367s;--b:0.042s" d="M2154,903 2178,899 2213,888 2250,871 2302,841"/><clipPath id="ggc29"><path d="M2348,839C2404,802 2447,766 2454,751C2457,744 2458,730 2455,726C2452,722 2443,718 2436,718C2427,718 2424,720 2407,735C2369,771 2353,783 2322,804C2304,815 2302,817 2302,826C2302,839 2314,852 2326,852C2328,852 2335,848 2348,839Z"/></clipPath><path class="gg-ink" clip-path="url(#ggc29)" pathLength="1" style="--a:1.408s;--b:0.042s" d="M2300,843 2379,790 2432,742"/><clipPath id="ggca"><path d="M363,864C368,861 371,858 377,849C385,838 388,835 387,839C386,840 386,843 386,846C385,855 387,854 391,844C392,840 395,833 397,828C399,824 402,817 404,814C409,801 416,795 430,793L438,792L438,780C437,768 435,750 433,739C432,734 431,733 429,733C427,733 427,734 428,738C430,744 423,755 414,757C402,760 388,749 388,737C388,733 387,732 387,732C386,732 379,744 371,761C363,777 352,796 347,805C327,839 325,844 330,854C337,869 350,873 363,864ZM387,854C387,854 386,853 386,853C385,853 384,854 384,854C384,855 385,856 386,856C386,856 387,855 387,854Z"/></clipPath><path class="gg-ink" clip-path="url(#ggca)" pathLength="1" style="--a:1.47s;--b:.18s" d="M1991,562 2004,580 2007,595 2004,620 1988,645 1954,673"/><path class="gg-k" style="--i:0" d="M1081,1191C1083,1190 1087,1187 1088,1184L1092,1180L1092,1142L1092,1105L1089,1103C1086,1099 1082,1099 1064,1100C1055,1101 1047,1102 1047,1102C1046,1102 1046,1089 1046,1072L1046,1043L1039,1043L1032,1043L1032,1119L1032,1194L1054,1194C1076,1194 1077,1193 1081,1191ZM1046,1147L1046,1112L1057,1112C1063,1111 1071,1111 1073,1111L1078,1111L1078,1142C1078,1184 1079,1182 1059,1182L1046,1182L1046,1147Z"/><path class="gg-k" style="--i:1" d="M1143,1212C1149,1191 1173,1102 1173,1101C1173,1100 1170,1100 1166,1100L1159,1100L1158,1103C1158,1105 1155,1118 1151,1132C1148,1147 1144,1162 1143,1166C1143,1170 1142,1173 1141,1173C1141,1172 1137,1156 1132,1136C1128,1117 1124,1100 1124,1100C1123,1100 1120,1100 1116,1100L1109,1100L1120,1138C1125,1159 1131,1179 1132,1184L1135,1193L1130,1210C1124,1231 1124,1229 1132,1229L1138,1228L1143,1212Z"/><path class="gg-k" style="--i:2" d="M1296,1193C1303,1190 1303,1190 1303,1152L1303,1118L1287,1118L1271,1118L1271,1124L1271,1129L1280,1129L1288,1129L1288,1156L1288,1182L1269,1182L1250,1182L1250,1118L1250,1055L1269,1055L1288,1055L1288,1072L1288,1088L1296,1088L1303,1088L1303,1070C1303,1042 1305,1043 1270,1043C1242,1043 1240,1043 1237,1048C1236,1050 1236,1068 1236,1119C1236,1194 1236,1190 1242,1193C1247,1195 1292,1195 1296,1193Z"/><path class="gg-k" style="--i:3" d="M1382,1192C1385,1190 1386,1187 1386,1176L1386,1166L1380,1166L1373,1166L1373,1174L1373,1183L1358,1183L1342,1183L1342,1166L1342,1149L1362,1149C1388,1149 1386,1151 1386,1125L1386,1106L1383,1103L1380,1100L1357,1100C1334,1100 1333,1101 1331,1103L1328,1105L1328,1145C1328,1190 1328,1189 1334,1192C1339,1195 1378,1194 1382,1192ZM1342,1124L1342,1110L1357,1110L1372,1110L1372,1124L1372,1138L1357,1139L1342,1139L1342,1124Z"/><path class="gg-k" style="--i:4" d="M1424,1153L1424,1112L1433,1112C1438,1111 1444,1111 1446,1111L1450,1111L1450,1121L1450,1130L1457,1131L1464,1131L1464,1118C1463,1099 1462,1098 1438,1100C1429,1102 1424,1102 1424,1101C1424,1100 1421,1100 1417,1100L1410,1100L1410,1147L1410,1194L1417,1194L1424,1194L1424,1153Z"/><path class="gg-k gg-a" style="--i:5" d="M1533,1193C1538,1192 1543,1192 1545,1191C1547,1191 1548,1191 1548,1192C1548,1194 1549,1194 1555,1194L1562,1194L1562,1150L1562,1105L1559,1103C1557,1101 1557,1100 1533,1100C1503,1100 1505,1100 1504,1116L1504,1126L1511,1126L1518,1126L1518,1118L1518,1110L1533,1110L1548,1110L1548,1124L1548,1139L1529,1139C1502,1139 1503,1138 1503,1168L1503,1188L1506,1191C1509,1194 1517,1195 1533,1193ZM1516,1182C1516,1181 1516,1173 1516,1165L1516,1150L1532,1149L1548,1149L1548,1165L1548,1182L1540,1182C1536,1182 1529,1182 1525,1183C1519,1183 1517,1183 1516,1182Z"/><path class="gg-k" style="--i:6" d="M1625,1153L1625,1112L1628,1112C1630,1112 1636,1112 1641,1111L1651,1111L1651,1121L1652,1130L1658,1130L1664,1130L1665,1118C1665,1098 1663,1097 1630,1102C1626,1102 1625,1102 1625,1101C1625,1100 1623,1100 1618,1100L1611,1100L1611,1147L1611,1194L1618,1194L1625,1194L1625,1153Z"/><path class="gg-k" style="--i:7" d="M1718,1193C1726,1191 1728,1191 1729,1193C1729,1194 1732,1194 1736,1194L1742,1194L1742,1118L1742,1043L1735,1043L1728,1043L1728,1071L1728,1100L1712,1100C1694,1101 1690,1102 1685,1111C1682,1118 1682,1177 1685,1184C1690,1194 1698,1196 1718,1193ZM1702,1182C1700,1181 1699,1179 1698,1178C1697,1176 1697,1120 1698,1117C1700,1112 1704,1111 1717,1111L1728,1112L1729,1146C1729,1165 1729,1181 1728,1181C1726,1183 1705,1183 1702,1182Z"/><path class="gg-k" style="--i:8" d="M1820,1193C1826,1190 1826,1189 1826,1146C1826,1105 1826,1103 1820,1101C1818,1100 1811,1100 1794,1100C1772,1100 1771,1101 1769,1103L1766,1105L1766,1145C1766,1190 1766,1189 1772,1192C1777,1195 1814,1195 1820,1193ZM1780,1146L1780,1111L1796,1111L1812,1111L1812,1146L1812,1182L1796,1182L1780,1182L1780,1146Z"/><path class="gg-k" style="--i:9" d="M1908,1164L1908,1134L1929,1134C1962,1134 1960,1137 1960,1086L1960,1049L1956,1046L1953,1043L1923,1043L1894,1043L1894,1118L1894,1194L1901,1194L1908,1194L1908,1164ZM1908,1088L1908,1055L1926,1055L1945,1055L1945,1088L1945,1122L1926,1122L1908,1122L1908,1088Z"/><path class="gg-k" style="--i:10" d="M2033,1193C2039,1190 2039,1189 2040,1177L2040,1166L2033,1166L2026,1166L2026,1174L2026,1183L2010,1183L1995,1183L1995,1166L1995,1149L2015,1149C2033,1149 2034,1149 2037,1147L2040,1145L2040,1127C2040,1099 2041,1100 2010,1100L1988,1100L1985,1103L1982,1106L1982,1147C1982,1192 1982,1191 1989,1193C1994,1194 2030,1194 2033,1193ZM1995,1125L1996,1110L2011,1110L2026,1110L2026,1124L2026,1139L2010,1139L1995,1139L1995,1125Z"/><path class="gg-k" style="--i:11" d="M2098,1193C2106,1191 2108,1191 2109,1193C2109,1194 2112,1194 2116,1194L2122,1194L2122,1120C2122,1080 2122,1046 2122,1045C2122,1043 2121,1043 2116,1043L2109,1043L2109,1071L2108,1100L2093,1100C2073,1101 2069,1103 2065,1112C2063,1117 2062,1175 2064,1181C2068,1193 2076,1196 2098,1193ZM2082,1181C2077,1179 2077,1177 2077,1147C2077,1110 2076,1111 2097,1111L2109,1111L2109,1146L2109,1182L2103,1182C2093,1183 2085,1183 2082,1181Z"/><path class="gg-k" style="--i:12" d="M2160,1153L2160,1112L2169,1112C2174,1111 2180,1111 2182,1111L2186,1111L2186,1121L2186,1130L2193,1131L2200,1131L2200,1119C2200,1099 2198,1098 2175,1100C2165,1102 2160,1102 2160,1101C2160,1100 2157,1100 2153,1100L2146,1100L2146,1147L2146,1194L2153,1194L2160,1194L2160,1153Z"/><path class="gg-k" style="--i:13" d="M2248,1193C2253,1192 2258,1192 2260,1191C2262,1191 2263,1191 2263,1192C2263,1194 2264,1194 2270,1194L2277,1194L2277,1150L2276,1105L2274,1103C2272,1101 2272,1100 2248,1100C2218,1100 2220,1100 2219,1116L2219,1126L2226,1126L2233,1126L2233,1118L2233,1110L2248,1110L2263,1110L2263,1124L2263,1139L2244,1139C2217,1139 2218,1138 2218,1168L2218,1188L2221,1191C2224,1194 2232,1195 2248,1193ZM2231,1182C2231,1181 2231,1173 2231,1165L2232,1150L2248,1149L2264,1149L2264,1165L2264,1182L2255,1182C2251,1182 2244,1182 2240,1183C2234,1183 2232,1183 2231,1182Z"/><path class="gg-k" style="--i:14" d="M2350,1188L2350,1182L2332,1182C2321,1182 2313,1182 2313,1181C2313,1181 2321,1164 2332,1143C2343,1120 2350,1105 2350,1103L2350,1100L2325,1100L2300,1100L2300,1106L2300,1111L2316,1111C2326,1111 2333,1111 2333,1112C2333,1112 2325,1129 2314,1150C2302,1176 2296,1188 2296,1191L2296,1194L2323,1194L2350,1194L2350,1188Z"/><path class="gg-k" style="--i:15" d="M2404,1193C2413,1191 2415,1191 2415,1193C2416,1194 2418,1194 2423,1194L2429,1194L2429,1150L2429,1106L2426,1103L2423,1100L2401,1100C2372,1100 2371,1100 2371,1118L2371,1126L2378,1126L2385,1126L2385,1118L2385,1110L2400,1110L2416,1110L2416,1125L2416,1139L2397,1139C2369,1139 2370,1138 2370,1167C2370,1193 2371,1194 2384,1194C2389,1194 2397,1193 2404,1193ZM2384,1166L2384,1149L2400,1149L2416,1149L2416,1166L2416,1182L2408,1182C2404,1182 2397,1182 2392,1183L2384,1183L2384,1166Z"/><g class="gg-fl"><path class="gg-f1" d="M1565,1194C1590,1179 1600,1146 1586,1118C1583,1111 1574,1103 1553,1082C1539,1070 1536,1064 1536,1047C1536,1041 1536,1035 1536,1035C1533,1035 1519,1051 1514,1062C1507,1077 1504,1103 1508,1121C1510,1130 1509,1130 1503,1124C1496,1117 1494,1111 1494,1099C1493,1089 1493,1089 1489,1103C1475,1143 1482,1175 1507,1192C1514,1196 1516,1197 1514,1194C1509,1189 1508,1184 1508,1174C1508,1162 1509,1159 1524,1144C1537,1131 1539,1129 1538,1119C1538,1116 1538,1114 1538,1114C1540,1114 1546,1121 1549,1127C1555,1138 1556,1147 1553,1162C1553,1165 1553,1165 1555,1164C1558,1162 1561,1156 1561,1151C1561,1144 1562,1145 1565,1154C1570,1170 1568,1186 1560,1195C1556,1199 1557,1199 1565,1194Z"/></g></svg>`;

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
