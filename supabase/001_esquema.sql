-- =============================================================================
-- GERAD CATERING · Base de datos en Supabase
-- Portal de almuerzos (trabajadores), panel de administración, cocina e inventario.
-- Seguridad: cada tabla tiene RLS. Los trabajadores solo ven y tocan lo suyo; los montos
-- los calcula la base (funciones), nunca el navegador.
-- Se puede ejecutar de nuevo: usa IF NOT EXISTS / OR REPLACE.
-- =============================================================================

create extension if not exists pgcrypto;

-- ---------- Perfiles y roles -------------------------------------------------
create table if not exists public.empresas (
  id          text primary key,
  nombre      text not null,
  codigo      text not null unique,
  color       text not null default '#141414',
  estado      text not null default 'Activa' check (estado in ('Activa','Pausada')),
  entrega     text not null default '',
  contacto    text not null default '',
  creado      timestamptz not null default now()
);

create table if not exists public.perfiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  nombre      text not null,
  apellido    text not null default '',
  email       text not null,
  empresa_id  text references public.empresas(id),
  rol         text not null default 'trabajador' check (rol in ('trabajador','admin','cocina')),
  estado      text not null default 'Activo' check (estado in ('Activo','Inactivo')),
  creado      timestamptz not null default now()
);
create index if not exists perfiles_empresa_idx on public.perfiles(empresa_id);

-- Correos que al registrarse quedan como administración o cocina (sin código de empresa)
create table if not exists public.accesos_especiales (
  email text primary key,
  rol   text not null check (rol in ('admin','cocina'))
);

create or replace function public.mi_rol() returns text
language sql stable security definer set search_path = public as
$$ select rol from perfiles where id = auth.uid() and estado = 'Activo' $$;
create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select rol = 'admin' from perfiles where id = auth.uid() and estado = 'Activo'), false) $$;
create or replace function public.es_staff() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select rol in ('admin','cocina') from perfiles where id = auth.uid() and estado = 'Activo'), false) $$;

-- ---------- Configuración ------------------------------------------------------
create table if not exists public.config (
  id          int primary key default 1 check (id = 1),
  datos       jsonb not null,
  actualizado timestamptz not null default now()
);

-- ---------- Catálogo y menú -----------------------------------------------------
create table if not exists public.catalogo (
  id          text primary key,
  tipo        text not null check (tipo in ('plato','postre')),
  nombre      text not null,
  descripcion text not null default '',
  precio      numeric(10,2) not null check (precio >= 0),
  etiqueta    text not null default '',
  imagen      text not null default '',
  activo      boolean not null default true,
  creado      timestamptz not null default now()
);

create table if not exists public.menu (
  fecha   date not null,
  cat_id  text not null references public.catalogo(id),
  orden   int not null default 0,
  primary key (fecha, cat_id)
);
create table if not exists public.menu_dias (
  fecha      date primary key,
  publicado  boolean not null default true
);

-- ---------- Pedidos ------------------------------------------------------------------
create sequence if not exists public.pedido_numero start 10001;
create table if not exists public.pedidos (
  id          uuid primary key default gen_random_uuid(),
  numero      text not null unique default ('GE-' || nextval('public.pedido_numero')),
  usuario_id  uuid not null references public.perfiles(id),
  empresa_id  text references public.empresas(id),
  creado      timestamptz not null default now(),
  semanal     boolean not null default false,
  editado     boolean not null default false,
  editado_en  timestamptz,
  subtotal    numeric(10,2) not null default 0,
  descuento   numeric(10,2) not null default 0,
  total       numeric(10,2) not null default 0,
  saldo_usado numeric(10,2) not null default 0,
  pago        text not null default 'pending' check (pago in ('ok','flag','invalid','pending','rejected')),
  observacion jsonb,
  reemplazado boolean not null default false,
  obs_anterior text
);
create index if not exists pedidos_usuario_idx on public.pedidos(usuario_id, creado desc);

create table if not exists public.pedido_items (
  id         bigserial primary key,
  pedido_id  uuid not null references public.pedidos(id) on delete cascade,
  fecha      date not null,
  cat_id     text not null references public.catalogo(id),
  cantidad   int not null check (cantidad > 0),
  precio     numeric(10,2) not null,
  postre     boolean not null default false
);
create index if not exists pedido_items_fecha_idx on public.pedido_items(fecha);
create index if not exists pedido_items_pedido_idx on public.pedido_items(pedido_id);

-- ---------- Comprobantes, saldo, reportes, cocina ------------------------------------
create table if not exists public.comprobantes (
  id          uuid primary key default gen_random_uuid(),
  pedido_id   uuid references public.pedidos(id) on delete set null,
  numero      text,
  usuario_id  uuid not null references public.perfiles(id),
  tipo        text not null default 'pedido',
  esperado    numeric(10,2) not null default 0,
  archivo     text,
  campos      jsonb not null default '{}',
  estado      text not null default 'revisar' check (estado in ('leido','revisar','no-valido','aprobado','rechazado')),
  revisiones  jsonb not null default '[]',
  creado      timestamptz not null default now()
);
create index if not exists comprobantes_usuario_idx on public.comprobantes(usuario_id);

create table if not exists public.saldo_movimientos (
  id          bigserial primary key,
  usuario_id  uuid not null references public.perfiles(id),
  monto       numeric(10,2) not null,
  motivo      text not null,
  pedido_id   uuid references public.pedidos(id) on delete set null,
  creado      timestamptz not null default now(),
  creado_por  uuid references public.perfiles(id)
);
create index if not exists saldo_usuario_idx on public.saldo_movimientos(usuario_id);

create table if not exists public.reportes (
  id          uuid primary key default gen_random_uuid(),
  pedido_id   uuid not null references public.pedidos(id) on delete cascade,
  usuario_id  uuid not null references public.perfiles(id),
  motivo      text not null check (motivo in ('tarde','nollego','mal','distinto','otro')),
  nota        text not null default '',
  foto        text,
  estado      text not null default 'abierto' check (estado in ('abierto','resuelto')),
  resolucion  text,
  devuelto    numeric(10,2),
  creado      timestamptz not null default now(),
  resuelto_en timestamptz
);

create table if not exists public.cocina (
  fecha    date not null,
  clave    text not null,
  estado   text not null default 'pend' check (estado in ('pend','prep','listo')),
  cantidad int not null default 0,
  actualizado timestamptz not null default now(),
  primary key (fecha, clave)
);

-- Documentos del panel que hoy se guardan completos (inventario, conciliación bancaria)
create table if not exists public.documentos (
  clave       text primary key,
  datos       jsonb not null,
  version     int not null default 1,
  actualizado timestamptz not null default now(),
  actualizado_por uuid references public.perfiles(id)
);

-- Registro de cambios hechos por administración (quién, qué, cuándo, antes y después)
create table if not exists public.auditoria (
  id          bigserial primary key,
  usuario_id  uuid,
  accion      text not null,
  tabla       text not null,
  registro    text,
  antes       jsonb,
  despues     jsonb,
  creado      timestamptz not null default now()
);

-- =============================================================================
-- Seguridad por fila (RLS)
-- =============================================================================
alter table public.empresas          enable row level security;
alter table public.perfiles          enable row level security;
alter table public.accesos_especiales enable row level security;
alter table public.config            enable row level security;
alter table public.catalogo          enable row level security;
alter table public.menu              enable row level security;
alter table public.menu_dias         enable row level security;
alter table public.pedidos           enable row level security;
alter table public.pedido_items      enable row level security;
alter table public.comprobantes      enable row level security;
alter table public.saldo_movimientos enable row level security;
alter table public.reportes          enable row level security;
alter table public.cocina            enable row level security;
alter table public.documentos        enable row level security;
alter table public.auditoria         enable row level security;

do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- Empresas: cada trabajador ve la suya; administración, todas. Nadie más ve los códigos.
create policy emp_ver on public.empresas for select to authenticated
  using (es_staff() or id = (select empresa_id from perfiles where id = auth.uid()));
create policy emp_admin on public.empresas for all to authenticated using (es_admin()) with check (es_admin());

-- Perfiles: cada uno el suyo; administración y cocina, todos. Solo administración edita.
create policy per_ver on public.perfiles for select to authenticated using (id = auth.uid() or es_staff());
create policy per_admin on public.perfiles for update to authenticated using (es_admin()) with check (es_admin());

create policy acc_admin on public.accesos_especiales for all to authenticated using (es_admin()) with check (es_admin());

-- Configuración, catálogo y menú: todos los usuarios con sesión leen; administración edita.
create policy cfg_ver on public.config for select to authenticated using (true);
create policy cfg_admin on public.config for all to authenticated using (es_admin()) with check (es_admin());
create policy cat_ver on public.catalogo for select to authenticated using (true);
create policy cat_admin on public.catalogo for all to authenticated using (es_admin()) with check (es_admin());
create policy men_ver on public.menu for select to authenticated using (true);
create policy men_admin on public.menu for all to authenticated using (es_admin()) with check (es_admin());
create policy mdi_ver on public.menu_dias for select to authenticated using (true);
create policy mdi_admin on public.menu_dias for all to authenticated using (es_admin()) with check (es_admin());

-- Pedidos: el trabajador ve los suyos (los crea y cambia solo mediante funciones); staff ve todos.
create policy ped_ver on public.pedidos for select to authenticated using (usuario_id = auth.uid() or es_staff());
create policy ped_admin on public.pedidos for update to authenticated using (es_admin()) with check (es_admin());
create policy pit_ver on public.pedido_items for select to authenticated
  using (es_staff() or exists (select 1 from pedidos p where p.id = pedido_id and p.usuario_id = auth.uid()));

-- Comprobantes: el trabajador sube y ve los suyos; administración ve y decide.
create policy cmp_ver on public.comprobantes for select to authenticated using (usuario_id = auth.uid() or es_admin());
create policy cmp_admin on public.comprobantes for update to authenticated using (es_admin()) with check (es_admin());

create policy sal_ver on public.saldo_movimientos for select to authenticated using (usuario_id = auth.uid() or es_admin());

create policy rep_ver on public.reportes for select to authenticated using (usuario_id = auth.uid() or es_staff());
create policy rep_nuevo on public.reportes for insert to authenticated
  with check (usuario_id = auth.uid() and estado = 'abierto' and exists (select 1 from pedidos p where p.id = pedido_id and p.usuario_id = auth.uid()));
create policy rep_admin on public.reportes for update to authenticated using (es_admin()) with check (es_admin());

create policy coc_ver on public.cocina for select to authenticated using (es_staff());
create policy coc_staff on public.cocina for all to authenticated using (es_staff()) with check (es_staff());

create policy doc_admin on public.documentos for all to authenticated using (es_admin()) with check (es_admin());
create policy aud_ver on public.auditoria for select to authenticated using (es_admin());

-- Permisos de las tablas para la API (RLS decide qué filas)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
revoke all on all tables in schema public from anon;

-- =============================================================================
-- Funciones del negocio (los montos se calculan aquí, nunca en el navegador)
-- =============================================================================

-- Saldo a favor de un usuario
create or replace function public.saldo_de(p_usuario uuid) returns numeric
language sql stable security definer set search_path = public as
$$ select coalesce(sum(monto), 0)::numeric(10,2) from saldo_movimientos where usuario_id = p_usuario $$;

create or replace function public.mi_saldo() returns numeric
language sql stable security definer set search_path = public as $$ select saldo_de(auth.uid()) $$;

-- Hora límite de pedidos para un día (hora de Bolivia)
create or replace function public.dia_abierto(p_fecha date) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare lim text; ahora timestamp := (now() at time zone 'America/La_Paz');
begin
  select coalesce(datos->>'deadline', '10:30') into lim from config where id = 1;
  return p_fecha > ahora::date or (p_fecha = ahora::date and ahora::time < lim::time);
end $$;

-- Registro: tras crear la cuenta, la persona completa su perfil con el código de su empresa
create or replace function public.completar_registro(p_nombre text, p_apellido text, p_codigo text)
returns perfiles language plpgsql security definer set search_path = public as $$
declare u auth.users; e empresas; esp accesos_especiales; r perfiles;
begin
  select * into u from auth.users where id = auth.uid();
  if u.id is null then raise exception 'Inicia sesión primero.'; end if;
  select * into r from perfiles where id = u.id;
  if r.id is not null then return r; end if;
  select * into esp from accesos_especiales where lower(email) = lower(u.email);
  if esp.email is null then
    select * into e from empresas where upper(codigo) = upper(trim(p_codigo)) and estado = 'Activa';
    if e.id is null then raise exception 'El código empresarial no es válido. Pídelo a tu empresa.'; end if;
  end if;
  insert into perfiles (id, nombre, apellido, email, empresa_id, rol)
    values (u.id, trim(p_nombre), trim(p_apellido), lower(u.email), e.id, coalesce(esp.rol, 'trabajador'))
    returning * into r;
  return r;
end $$;

-- Crear un pedido. p_items = [{"fecha":"2027-01-26","cat":"pique","cant":1,"postre":false}, ...]
create or replace function public.crear_pedido(p_items jsonb, p_usar_saldo boolean default true)
returns pedidos language plpgsql security definer set search_path = public as $$
declare yo perfiles; it jsonb; c catalogo; sub numeric := 0; dsc numeric := 0; tot numeric; usar numeric := 0;
        p pedidos; cfg jsonb; semana date[]; pub date[]; con_almuerzo date[]; f date;
begin
  select * into yo from perfiles where id = auth.uid() and estado = 'Activo';
  if yo.id is null then raise exception 'Tu cuenta no está activa.'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then raise exception 'El pedido está vacío.'; end if;
  select datos into cfg from config where id = 1;
  for it in select * from jsonb_array_elements(p_items) loop
    f := (it->>'fecha')::date;
    if not dia_abierto(f) then raise exception 'Ya pasó la hora límite para el %.', to_char(f, 'DD/MM'); end if;
    if not exists (select 1 from menu_dias where fecha = f and publicado) then raise exception 'El menú del % no está publicado.', to_char(f, 'DD/MM'); end if;
    select * into c from catalogo where id = it->>'cat' and activo;
    if c.id is null or not exists (select 1 from menu where fecha = f and cat_id = c.id) then
      raise exception 'Un plato del pedido ya no está en el menú del %.', to_char(f, 'DD/MM'); end if;
    if coalesce((it->>'cant')::int, 0) < 1 or (it->>'cant')::int > 20 then raise exception 'Cantidad no válida.'; end if;
    sub := sub + c.precio * (it->>'cant')::int;
  end loop;
  -- Descuento semanal: almuerzo en todos los días publicados de esa semana (lunes a viernes)
  if coalesce((cfg->>'weeklyOn')::boolean, true) then
    select array_agg(distinct (x->>'fecha')::date) into con_almuerzo from jsonb_array_elements(p_items) x
      join catalogo k on k.id = x->>'cat' and k.tipo = 'plato';
    if con_almuerzo is not null then
      select array_agg(d::date) into semana from generate_series(date_trunc('week', con_almuerzo[1])::date, date_trunc('week', con_almuerzo[1])::date + 4, interval '1 day') d;
      select array_agg(fecha) into pub from menu_dias where fecha = any(semana) and publicado;
      if pub is not null and pub <@ con_almuerzo then
        dsc := round(sub * coalesce((cfg->>'weeklyOff')::numeric, 3) / 100, 2);
      end if;
    end if;
  end if;
  tot := round(sub - dsc, 2);
  if p_usar_saldo then usar := least(saldo_de(yo.id), tot); end if;
  insert into pedidos (usuario_id, empresa_id, semanal, subtotal, descuento, total, saldo_usado, pago)
    values (yo.id, yo.empresa_id, dsc > 0, sub, dsc, tot, usar, case when usar >= tot then 'ok' else 'pending' end)
    returning * into p;
  insert into pedido_items (pedido_id, fecha, cat_id, cantidad, precio, postre)
    select p.id, (x->>'fecha')::date, x->>'cat', (x->>'cant')::int, k.precio, k.tipo = 'postre'
      from jsonb_array_elements(p_items) x join catalogo k on k.id = x->>'cat';
  if usar > 0 then insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por) values (yo.id, -usar, 'Usado en el pedido ' || p.numero, p.id, yo.id); end if;
  return p;
end $$;

-- Agregar platos o postres a un pedido existente (se paga solo lo agregado)
create or replace function public.agregar_a_pedido(p_numero text, p_items jsonb, p_usar_saldo boolean default true)
returns jsonb language plpgsql security definer set search_path = public as $$
declare p pedidos; it jsonb; c catalogo; extra numeric := 0; usar numeric := 0; f date;
begin
  select * into p from pedidos where numero = p_numero and usuario_id = auth.uid() for update;
  if p.id is null then raise exception 'Pedido no encontrado.'; end if;
  for it in select * from jsonb_array_elements(p_items) loop
    f := (it->>'fecha')::date;
    if not dia_abierto(f) then raise exception 'Ya pasó la hora límite para el %.', to_char(f, 'DD/MM'); end if;
    select * into c from catalogo where id = it->>'cat' and activo;
    if c.id is null or not exists (select 1 from menu where fecha = f and cat_id = c.id) then raise exception 'Un plato ya no está en el menú.'; end if;
    extra := extra + c.precio * (it->>'cant')::int;
    insert into pedido_items (pedido_id, fecha, cat_id, cantidad, precio, postre) values (p.id, f, c.id, (it->>'cant')::int, c.precio, c.tipo = 'postre');
  end loop;
  if p_usar_saldo then usar := least(saldo_de(auth.uid()), extra); end if;
  update pedidos set subtotal = subtotal + extra, total = total + extra, saldo_usado = saldo_usado + usar,
    editado = true, editado_en = now(), pago = case when usar >= extra and pago = 'ok' then 'ok' else 'pending' end
    where id = p.id returning * into p;
  if usar > 0 then insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por) values (auth.uid(), -usar, 'Usado al agregar al pedido ' || p.numero, p.id, auth.uid()); end if;
  return jsonb_build_object('numero', p.numero, 'extra', extra, 'por_pagar', extra - usar, 'total', p.total);
end $$;

-- Cambiar un plato por otro del mismo día. Más barato: la diferencia va al saldo.
-- Más caro: se descuenta del saldo y, si no alcanza, queda por pagar (se sube comprobante de la diferencia).
create or replace function public.cambiar_plato(p_numero text, p_fecha date, p_de text, p_a text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare p pedidos; a catalogo; b catalogo; it pedido_items; dif numeric; usar numeric := 0; falta numeric := 0;
begin
  select * into p from pedidos where numero = p_numero and usuario_id = auth.uid() for update;
  if p.id is null then raise exception 'Pedido no encontrado.'; end if;
  if not dia_abierto(p_fecha) then raise exception 'Ya pasó la hora límite para cambiar ese día.'; end if;
  select * into it from pedido_items where pedido_id = p.id and fecha = p_fecha and cat_id = p_de limit 1;
  if it.id is null then raise exception 'Ese plato no está en tu pedido.'; end if;
  select * into b from catalogo where id = p_a and activo;
  if b.id is null or not exists (select 1 from menu where fecha = p_fecha and cat_id = p_a) then raise exception 'El plato elegido no está en el menú de ese día.'; end if;
  dif := b.precio - it.precio;
  if it.cantidad > 1 then
    update pedido_items set cantidad = cantidad - 1 where id = it.id;
    insert into pedido_items (pedido_id, fecha, cat_id, cantidad, precio, postre) values (p.id, p_fecha, p_a, 1, b.precio, b.tipo = 'postre');
  else
    update pedido_items set cat_id = p_a, precio = b.precio, postre = b.tipo = 'postre' where id = it.id;
  end if;
  if dif < 0 then
    insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por) values (auth.uid(), -dif, 'Cambio a un plato más barato en ' || p.numero, p.id, auth.uid());
  elsif dif > 0 then
    usar := least(saldo_de(auth.uid()), dif); falta := dif - usar;
    if usar > 0 then insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por) values (auth.uid(), -usar, 'Diferencia por cambio de plato en ' || p.numero, p.id, auth.uid()); end if;
  end if;
  update pedidos set subtotal = subtotal + dif, total = total + dif, editado = true, editado_en = now(),
    pago = case when falta > 0 then 'pending' else pago end where id = p.id returning * into p;
  return jsonb_build_object('numero', p.numero, 'diferencia', dif, 'saldo_usado', usar, 'por_pagar', falta, 'total', p.total);
end $$;

-- Registrar un comprobante subido (el archivo ya está en Storage). Actualiza el estado del pedido.
create or replace function public.registrar_comprobante(p_numero text, p_tipo text, p_esperado numeric, p_archivo text,
  p_campos jsonb, p_estado text, p_revisiones jsonb)
returns comprobantes language plpgsql security definer set search_path = public as $$
declare p pedidos; c comprobantes; st text;
begin
  select * into p from pedidos where numero = p_numero and usuario_id = auth.uid() for update;
  if p.id is null then raise exception 'Pedido no encontrado.'; end if;
  if p_archivo is null or p_archivo not like auth.uid()::text || '/%' then raise exception 'Archivo no válido.'; end if;
  st := case when p_estado in ('leido','revisar','no-valido') then p_estado else 'revisar' end;
  insert into comprobantes (pedido_id, numero, usuario_id, tipo, esperado, archivo, campos, estado, revisiones)
    values (p.id, p.numero, auth.uid(), coalesce(p_tipo, 'pedido'), coalesce(p_esperado, 0), p_archivo, coalesce(p_campos, '{}'), st, coalesce(p_revisiones, '[]'))
    returning * into c;
  update pedidos set
    reemplazado = case when p_tipo = 'reemplazo' then true else reemplazado end,
    obs_anterior = case when p_tipo = 'reemplazo' then coalesce(observacion->>'t', 'El trabajador subió un comprobante nuevo') else obs_anterior end,
    pago = case when st = 'leido' then 'ok' else 'flag' end,
    observacion = case when st = 'leido' then null else
      (select jsonb_build_object('k', 'ocr', 't', coalesce(r->>0, 'Revisión') || ': ' || coalesce(r->>1, '')) from jsonb_array_elements(coalesce(p_revisiones, '[]')) r where r->>2 <> 'ok' limit 1) end
    where id = p.id;
  return c;
end $$;

-- Administración: devolver un monto al saldo de un trabajador (reporte resuelto u otro motivo)
create or replace function public.devolver_saldo(p_usuario uuid, p_monto numeric, p_motivo text, p_reporte uuid default null)
returns numeric language plpgsql security definer set search_path = public as $$
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  if p_monto is null or p_monto <= 0 then raise exception 'El monto debe ser mayor a cero.'; end if;
  insert into saldo_movimientos (usuario_id, monto, motivo, creado_por) values (p_usuario, p_monto, p_motivo, auth.uid());
  if p_reporte is not null then
    update reportes set estado = 'resuelto', devuelto = p_monto, resolucion = p_monto || ' Bs. devueltos a su saldo', resuelto_en = now() where id = p_reporte;
  end if;
  insert into auditoria (usuario_id, accion, tabla, registro, despues) values (auth.uid(), 'devolver_saldo', 'saldo_movimientos', p_usuario::text, jsonb_build_object('monto', p_monto, 'motivo', p_motivo));
  return saldo_de(p_usuario);
end $$;

-- Saldos de todos (solo administración)
create or replace function public.saldos() returns table (usuario_id uuid, saldo numeric)
language sql stable security definer set search_path = public as
$$ select usuario_id, sum(monto)::numeric(10,2) from saldo_movimientos where es_admin() group by usuario_id $$;

-- Señal de vida para que el proyecto gratuito no se pause en vacaciones (la llama una tarea diaria)
create or replace function public.ping() returns text language sql stable as $$ select 'ok ' || now()::text $$;
grant execute on function public.ping() to anon;

-- Auditoría automática de cambios de administración en catálogo, menú, empresas, perfiles y configuración
create or replace function public.auditar() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into auditoria (usuario_id, accion, tabla, registro, antes, despues)
  values (auth.uid(), lower(tg_op), tg_table_name,
          coalesce((to_jsonb(coalesce(new, old))->>'id'), (to_jsonb(coalesce(new, old))->>'fecha')),
          case when tg_op <> 'INSERT' then to_jsonb(old) end, case when tg_op <> 'DELETE' then to_jsonb(new) end);
  return coalesce(new, old);
end $$;
do $$ declare t text; begin
  foreach t in array array['catalogo','menu','menu_dias','empresas','perfiles','config','pedidos','comprobantes','reportes'] loop
    execute format('drop trigger if exists auditar_%1$s on public.%1$s', t);
    execute format('create trigger auditar_%1$s after insert or update or delete on public.%1$s for each row execute function public.auditar()', t);
  end loop;
end $$;

-- La auditoría y los movimientos de saldo no se editan ni se borran
create or replace function public.solo_agregar() returns trigger language plpgsql as $$
begin raise exception 'Este registro no se puede modificar ni borrar.'; end $$;
drop trigger if exists aud_fija on public.auditoria;
create trigger aud_fija before update or delete on public.auditoria for each row execute function public.solo_agregar();
drop trigger if exists sal_fijo on public.saldo_movimientos;
create trigger sal_fijo before update or delete on public.saldo_movimientos for each row execute function public.solo_agregar();

revoke execute on all functions in schema public from anon, public;
grant execute on all functions in schema public to authenticated;
grant execute on function public.ping() to anon;

-- =============================================================================
-- Archivos (Storage): comprobantes y fotos de reportes privados; fotos de platos públicas
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('comprobantes', 'comprobantes', false, 8388608, array['image/jpeg','image/png','image/webp','application/pdf']),
  ('reportes', 'reportes', false, 8388608, array['image/jpeg','image/png','image/webp']),
  ('platos', 'platos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "archivos propios: subir" on storage.objects;
drop policy if exists "archivos propios: ver" on storage.objects;
drop policy if exists "platos: administrar" on storage.objects;
create policy "archivos propios: subir" on storage.objects for insert to authenticated
  with check (bucket_id in ('comprobantes','reportes') and (storage.foldername(name))[1] = auth.uid()::text);
create policy "archivos propios: ver" on storage.objects for select to authenticated
  using (bucket_id in ('comprobantes','reportes') and ((storage.foldername(name))[1] = auth.uid()::text or public.es_staff()));
create policy "platos: administrar" on storage.objects for all to authenticated
  using (bucket_id = 'platos' and public.es_admin()) with check (bucket_id = 'platos' and public.es_admin());

-- =============================================================================
-- Tiempo real: pantalla de cocina y panel se actualizan solos
-- =============================================================================
do $$ declare t text; begin
  foreach t in array array['pedidos','pedido_items','reportes','comprobantes','cocina','menu','menu_dias','catalogo','config'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;
