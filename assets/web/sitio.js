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
        <div class="ff-logo">${LOGO_FF}</div>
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
          <img src="${PH.ffAlitas}" alt="Alitas picantes" class="ph absolute bottom-[16%] left-0 aspect-square w-[44%]" style="border-radius:50%;border:10px solid #ECB23A;box-shadow:0 22px 44px -14px rgba(60,30,0,.55)">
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
    ${d.id === 'light' ? renderLightMas(d, ideal) : d.id === 'grill' ? renderGrillMas() : d.id === 'eventos' ? renderEventosMas(ideal) : `<div class="mt-12 border-t pt-10 ${T.line}">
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
  if (d.id === 'grill') playGrillLogo();
}


/* Logo de Gurú Fast Food: el mismo recuadro del logo, con «FAST FOOD» en lugar de «by Gerardo Pedraza» */
const LOGO_FF = `<svg class="gg ff-gg" viewBox="0 0 2576 1921" role="img" aria-label="Gurú Fast Food"><path class="gg-fr" pathLength="1" d="M9,494V9H2567V494"/><path class="gg-fr" pathLength="1" d="M9,1431V1912H2567V1431"/><path class="gg-st" d="M2408,210C2414,192 2415,192 2430,186C2443,181 2443,181 2430,175C2416,170 2413,168 2409,157C2404,143 2404,143 2400,154C2395,168 2392,170 2373,177C2369,178 2365,180 2365,180C2365,180 2370,183 2376,185C2394,192 2394,193 2400,208C2402,213 2404,217 2404,217C2404,217 2406,214 2408,210ZM167,1787C172,1771 172,1771 188,1764C195,1761 201,1758 202,1758C202,1757 199,1756 184,1751L172,1748L171,1742C167,1730 163,1720 162,1721C162,1721 160,1726 158,1732C152,1747 152,1747 134,1753C129,1755 124,1756 124,1757C122,1758 126,1760 136,1763C152,1770 154,1771 159,1790C160,1794 162,1798 162,1798C162,1798 164,1793 167,1787Z"/><path class="gg-fill" d="M290,1239C314,1228 327,1209 348,1160C372,1102 396,1026 410,962C425,895 431,880 458,849C471,834 495,810 502,804C510,798 512,799 534,810C567,826 581,829 620,829C653,830 670,827 695,816C702,813 707,812 707,812C707,813 706,816 705,820C694,858 702,886 727,898C756,913 791,899 839,854C851,842 860,835 863,833C866,831 867,833 873,851C881,874 887,885 899,897C932,930 987,942 1048,929C1091,921 1143,899 1190,869C1235,840 1285,803 1307,783C1315,776 1318,774 1319,774C1321,775 1326,776 1330,778L1340,782L1362,781C1393,781 1406,779 1433,767C1448,761 1448,761 1438,783C1428,806 1428,806 1427,823C1427,844 1429,853 1440,868C1453,887 1482,903 1510,907C1568,917 1664,900 1735,869C1763,856 1795,840 1809,832L1822,824L1822,844C1822,855 1823,865 1824,867C1834,898 1871,908 1907,889C1919,883 1940,869 1945,863C1947,861 1965,846 1969,843C1977,837 1986,838 1992,845C1993,846 1997,853 2000,859C2012,881 2021,893 2036,904C2081,938 2158,937 2239,902C2310,871 2441,779 2454,751C2457,744 2458,730 2455,726C2452,722 2443,718 2436,718C2427,718 2424,720 2407,735C2357,782 2332,800 2268,836C2204,872 2170,883 2122,883C2097,883 2090,882 2078,876C2043,859 2033,829 2043,773C2048,748 2049,738 2049,729L2050,719L2045,714C2037,707 2028,707 2019,712C2014,715 2010,720 1983,756C1943,808 1896,851 1877,853C1858,854 1861,837 1892,771C1911,731 1913,719 1899,712C1883,704 1877,707 1858,732C1833,766 1810,784 1769,805C1695,843 1616,864 1552,864C1507,864 1487,858 1478,839C1471,826 1472,819 1482,798C1499,760 1501,754 1500,739C1499,726 1496,720 1486,713C1474,704 1465,704 1446,712C1441,714 1431,718 1423,721C1397,733 1376,737 1360,736C1352,735 1352,735 1361,714C1377,678 1382,649 1376,631C1372,616 1351,607 1333,612C1292,626 1269,684 1286,732L1288,740L1276,752C1232,795 1124,860 1068,878C1002,900 947,892 927,857C915,837 914,812 924,764C929,739 929,737 929,731C927,723 917,715 907,715C896,715 888,722 869,751C845,785 831,801 804,825C775,850 760,859 751,859L746,858L747,848C747,834 754,811 770,773C786,736 787,727 772,718C762,712 751,716 742,730C725,753 699,771 670,782C658,786 650,787 624,787C584,787 577,785 546,765C509,741 503,742 465,777C456,785 447,793 444,794C438,797 437,796 437,782C436,768 433,748 431,739C429,726 422,719 412,717C405,717 406,716 418,714C429,712 437,708 440,704C443,700 444,685 442,682C436,673 412,670 388,676C327,692 280,735 254,798C246,816 245,824 245,848L244,869L249,878C262,904 292,916 318,904C334,898 352,881 365,863C388,831 388,831 387,841C387,849 383,865 381,870C380,873 375,880 369,887C340,924 335,930 305,980C279,1024 271,1037 261,1057C223,1134 215,1202 243,1229C257,1243 274,1246 290,1239ZM272,1195C268,1183 274,1152 289,1111C305,1070 338,1004 359,973C371,955 370,960 355,1009C326,1102 300,1168 282,1193C277,1199 275,1200 272,1195ZM296,863C292,861 290,857 291,846C291,817 309,781 339,751C358,732 374,722 392,718C401,717 403,717 398,720C392,723 388,730 372,761C333,838 310,869 296,863ZM1963,690C1989,682 2022,646 2031,618C2033,608 2032,589 2029,579C2021,556 2003,539 1989,543C1983,545 1977,549 1975,554C1971,562 1973,567 1983,588C1991,602 1985,618 1962,638C1935,663 1933,665 1933,674C1933,679 1936,685 1942,689C1947,693 1954,693 1963,690Z"/><text x="2440" y="1215" text-anchor="end" class="ff-font" font-size="230" letter-spacing="34" fill="#D42A1E">FAST FOOD</text></svg>`;

/* Logo «gurú by Gerardo Pedraza» animado (la misma animación del portal, en color claro para el fondo oscuro) */
const LOGO_GP = `<img class="gp-logo" src="assets/logo-anim-claro-fin.png?v=1" width="720" height="537" alt="Gurú by Gerardo Pedraza" decoding="async">`;
let gpBlob = null, gpUrl = '';
function playGrillLogo() {
  const img = document.querySelector('.gp-marca .gp-logo');
  if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  img.style.opacity = '0';
  let done = false;
  const show = () => { if (!done) { done = true; img.style.opacity = ''; } };
  const timer = setTimeout(show, 3000);
  (gpBlob ? Promise.resolve(gpBlob) : fetch('assets/logo-anim-claro.webp?v=1').then((r) => (r.ok ? r.blob() : Promise.reject())))
    .then((bl) => {
      gpBlob = bl;
      if (gpUrl) URL.revokeObjectURL(gpUrl);
      gpUrl = URL.createObjectURL(bl); // una URL nueva cada vez: la animación arranca desde el inicio
      const pre = new Image(); pre.src = gpUrl;
      return (pre.decode ? pre.decode() : Promise.resolve()).then(() => {
        if (done || !img.isConnected) return;
        clearTimeout(timer); img.src = gpUrl; done = true; img.style.opacity = '';
      });
    })
    .catch(show);
}

/* Eventos: cada servicio con lo que incluye, sobre un fondo beige, simple y ordenado */
const EVENTOS_SERV = [
  { n: 'Matrimonios y aniversarios', l: 'Un banquete pensado contigo, desde la bienvenida hasta el postre.', inc: ['Bocaditos de bienvenida', 'Entrada, plato de fondo y postre', 'Mesa de postres o torta', 'Vajilla, mantelería y montaje', 'Mozos durante todo el evento'] },
  { n: 'Eventos corporativos', l: 'Lanzamientos, cenas de empresa y fiestas de fin de año.', inc: ['Cóctel o bocaditos de recepción', 'Buffet o servicio a la mesa', 'Bebidas sin alcohol', 'Montaje en tu oficina o en un salón', 'Personal de servicio'] },
  { n: 'Coffee break', l: 'Para reuniones, cursos y conferencias de medio día o día completo.', inc: ['Café, té y jugos naturales', 'Bocaditos dulces y salados', 'Reposición durante la jornada', 'Montaje y retiro'] },
  { n: 'Cumpleaños y celebraciones', l: 'Para festejar en casa, en el jardín o en un salón.', inc: ['Mesa de bocaditos', 'Plato principal', 'Postres', 'Montaje y servicio'] },
  { n: 'Asado con Gurú Grill', l: 'Costillar a la cruz y cortes seleccionados, a cargo de Gerardo Pedraza.', inc: ['Parrillero y equipo', 'Cortes seleccionados', 'Guarniciones y salsas'], link: ['#grill', 'Conocer Grill'] },
];
function renderEventosMas(ideal) {
  return `<section class="ev-serv mt-14">
      <div class="ev-serv__head">
        <h4 class="ttl text-[34px] leading-tight text-tinta sm:text-[42px]">Nuestros servicios</h4>
        <p class="mt-3 max-w-xl text-[16px] leading-relaxed text-tinta-2">Cada evento se arma a tu medida. Estos son nuestros servicios y lo que incluye cada uno.</p>
      </div>
      <div class="ev-serv__list">
        ${EVENTOS_SERV.map((x) => `<article class="ev-row">
          <div><h5 class="ev-row__n">${x.n}</h5><p class="ev-row__l">${x.l}</p>${x.link ? `<a href="${x.link[0]}" class="ev-row__a">${x.link[1]}</a>` : ''}</div>
          <div><p class="ev-row__t">Incluye</p><ul class="ev-row__inc">${x.inc.map((i) => `<li>${i}</li>`).join('')}</ul></div>
        </article>`).join('')}
      </div>
      <div class="ev-serv__foot">
        <p class="text-[15px] text-tinta-2"><span class="font-semibold acc-text">Ideal para:</span> ${ideal}.</p>
        <div class="flex flex-wrap gap-3">
          <a href="#cotizar/reservar" class="${CTA_CLS()}">Cotizar mi evento</a>
          <a href="${waLink('Hola Gurú Eventos, quisiera más información.')}" target="_blank" rel="noopener" class="nm-btn whitespace-nowrap px-7 py-4 text-[15px]">WhatsApp</a>
        </div>
      </div>
    </section>`;
}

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
const VIEW_BG = { inicio: '#F6F1E7', cotizar: '#F6F1E7', catering: '#F2EEE3', grill: '#242424', fastfood: '#ECB23A', light: '#F1F0E6', eventos: '#FBF8F1', nosotros: '#F6F1E7', contacto: '#EFE3CF' };
const TITLES = { inicio: 'Gurú Catering', cotizar: 'Cotizar · Gurú Catering', nosotros: 'Nosotros · Gurú Catering', contacto: 'Contacto · Gurú Catering' };
function route() {
  let [v, sub] = location.hash.slice(1).split('/');
  if (!v) v = 'inicio';
  if (!VIEW_BG[v]) { const el = document.getElementById(v); sub = el ? v : ''; v = el && el.closest('[data-view]') ? el.closest('[data-view]').dataset.view : 'inicio'; }
  const isDiv = DIVS.some((d) => d.id === v);
  document.querySelectorAll('[data-view]').forEach((sec) => { sec.hidden = !(sec.dataset.view === v || (isDiv && sec.dataset.view === 'division')); });
  document.body.dataset.vista = v;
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

/* Guarda el mensaje de Contacto en la base (clave pública; la base solo deja insertar por esta función) */
const SB_WEB = { url: 'https://yvyddztxkwkgsgiggubv.supabase.co', key: 'sb_publishable_hY3uTzhhY0qDYAkIjskJcw_Fmsd1fNs' };
function guardarContacto(datos) {
  return fetch(`${SB_WEB.url}/rest/v1/rpc/enviar_contacto`, { method: 'POST', keepalive: true, headers: { apikey: SB_WEB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(datos) })
    .then(async (r) => { if (!r.ok) { let m = ''; try { m = (await r.json()).message; } catch { /* sin detalle */ } throw new Error(m || 'No se pudo enviar.'); } });
}

/* Envío de formularios por WhatsApp */
document.addEventListener('submit', (e) => {
  const form = e.target; const kind = form.dataset.form || (form.id === 'cForm' ? 'contacto' : null);
  if (!kind) return;
  e.preventDefault();
  const f = new FormData(form); const g = (k) => (f.get(k) || '').toString().trim();
  const err = form.querySelector('.f-err');
  const okMsg = form.querySelector('.f-ok'); if (okMsg) okMsg.classList.add('hidden');
  const correoOk = kind !== 'contacto' || /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(g('correo'));
  const ok = kind === 'catering' ? g('empresa') && g('nombre') : kind === 'evento' ? g('fecha') && g('nombre') : g('nombre') && correoOk;
  if (!ok) { err.textContent = kind === 'contacto' && g('nombre') ? 'Revisa tu correo para continuar.' : kind === 'contacto' ? 'Escribe tu nombre y tu correo para continuar.' : err.textContent; err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  /* Contacto: el mensaje queda guardado con el correo, vaya o no por WhatsApp */
  if (kind === 'contacto') {
    const via = e.submitter?.value === 'correo' ? 'correo' : 'whatsapp';
    const envio = guardarContacto({ p_nombre: g('nombre'), p_correo: g('correo'), p_tel: g('tel') || null, p_tema: form.linea.selectedOptions[0].textContent, p_mensaje: g('mensaje') || null, p_via: via });
    if (via === 'correo') {
      const btns = form.querySelectorAll('button'); btns.forEach((b) => { b.disabled = true; });
      envio.then(() => { okMsg.textContent = `Listo, ${g('nombre').split(' ')[0]}. Te escribiremos a ${g('correo')}.`; okMsg.classList.remove('hidden'); form.reset(); })
        .catch((x) => { err.textContent = x.message || 'No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.'; err.classList.remove('hidden'); })
        .finally(() => btns.forEach((b) => { b.disabled = false; }));
      return;
    }
    envio.catch(() => {}); // si falla el guardado, igual sigue por WhatsApp
  }
  let lines = [];
  if (kind === 'catering') lines = ['Hola Gurú, quiero contratar catering empresarial.', `Empresa: ${g('empresa')}`, `Contacto: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('personas') && `Trabajadores: ${g('personas')}`, g('lugar') && `Entrega en: ${g('lugar')}`, g('hora') && `Hora de entrega: ${g('hora')}`, g('inicio') && `Desde: ${g('inicio')}`, g('mensaje') && `Comentarios: ${g('mensaje')}`];
  else if (kind === 'evento') lines = ['Hola Gurú Eventos, quiero guardar una fecha.', `Fecha: ${g('fecha')}`, `Evento: ${g('tipo')}`, g('personas') && `Invitados: ${g('personas')}`, g('lugar') && `Lugar: ${g('lugar')}`, `Nombre: ${g('nombre')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Detalles: ${g('mensaje')}`];
  else lines = [`Hola Gurú, escribo por: ${form.linea.selectedOptions[0].textContent}.`, `Nombre: ${g('nombre')}`, g('correo') && `Correo: ${g('correo')}`, g('tel') && `Teléfono: ${g('tel')}`, g('mensaje') && `Mensaje: ${g('mensaje')}`];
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

/* Fotos de Nosotros: se bajan en segundo plano apenas la web termina de cargar,
   y cada una aparece entera con un fundido (nunca a pedazos) */
(() => {
  const imgs = () => [...document.querySelectorAll('#v-nosotros img')];
  imgs().forEach((im) => {
    if (im.complete && im.naturalWidth) return;
    im.classList.add('cargando');
    const ok = () => im.classList.remove('cargando');
    im.addEventListener('load', ok, { once: true });
    im.addEventListener('error', ok, { once: true });
  });
  const pre = () => imgs().forEach((im) => { im.loading = 'eager'; const x = new Image(); x.decoding = 'async'; x.src = im.currentSrc || im.src; });
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
  if (document.readyState === 'complete') idle(pre); else window.addEventListener('load', () => idle(pre), { once: true });
})();
