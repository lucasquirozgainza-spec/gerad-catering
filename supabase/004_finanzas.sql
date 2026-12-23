-- ==========================================================================
-- GERAD · Módulo de Finanzas (control de ingresos y egresos)
-- Tablas con prefijo fin_. Solo las ven las cuentas con rol admin o finanzas.
-- ==========================================================================

-- Rol nuevo: finanzas (solo ve este módulo)
alter table public.perfiles drop constraint if exists perfiles_rol_check;
alter table public.perfiles add constraint perfiles_rol_check check (rol in ('trabajador', 'admin', 'cocina', 'finanzas'));
alter table public.accesos_especiales drop constraint if exists accesos_especiales_rol_check;
alter table public.accesos_especiales add constraint accesos_especiales_rol_check check (rol in ('admin', 'cocina', 'finanzas'));

create or replace function public.es_fin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select rol in ('admin', 'finanzas') from perfiles where id = auth.uid() and estado = 'Activo'), false) $$;

-- Mis cuentas bancarias (para reconocer traspasos entre ellas)
create table if not exists public.fin_cuentas (
  id uuid primary key default gen_random_uuid(),
  banco text not null,
  numero text not null unique,
  alias text not null default '',
  creado timestamptz not null default now()
);

-- Categorías editables. tipo: egreso | ingreso | traspaso | personal
create table if not exists public.fin_categorias (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('egreso', 'ingreso', 'traspaso', 'personal')),
  grupo text not null default '',
  nombre text not null,
  orden int not null default 0,
  activo boolean not null default true,
  unique (tipo, grupo, nombre)
);

-- Proveedores / lugares de compra (también sirven para clientes que pagan)
create table if not exists public.fin_proveedores (
  id uuid primary key default gen_random_uuid(),
  apodo text not null,
  detalle text not null default '',
  cuentas text[] not null default '{}',     -- números de cuenta conocidos (solo dígitos)
  nombres text[] not null default '{}',     -- nombres tal como vienen en el banco (normalizados)
  categoria_id uuid references public.fin_categorias(id) on delete set null,
  usos int not null default 0,
  creado timestamptz not null default now()
);

-- Extractos cargados
create table if not exists public.fin_extractos (
  id uuid primary key default gen_random_uuid(),
  banco text not null,
  cuenta text not null default '',
  desde date, hasta date,
  saldo_inicial numeric(14,2), saldo_final numeric(14,2),
  archivo text not null default '',
  huella text not null unique,               -- huella del contenido: el mismo extracto no se carga dos veces
  movimientos int not null default 0,
  nuevos int not null default 0,
  descuadres int not null default 0,
  creado timestamptz not null default now(),
  creado_por uuid references auth.users(id) default auth.uid()
);

-- Movimientos bancarios
create table if not exists public.fin_movimientos (
  id uuid primary key default gen_random_uuid(),
  extracto_id uuid references public.fin_extractos(id) on delete set null,
  banco text not null,
  cuenta text not null default '',
  fecha date not null,
  hora text not null default '',
  importe numeric(14,2) not null,            -- + ingreso, - egreso
  saldo numeric(14,2),
  glosa text not null default '',
  descripcion text not null default '',
  contraparte text not null default '',
  contraparte_cuenta text not null default '',
  contraparte_banco text not null default '',
  huella text not null unique,               -- evita duplicar el mismo movimiento
  categoria_id uuid references public.fin_categorias(id) on delete set null,
  proveedor_id uuid references public.fin_proveedores(id) on delete set null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'confirmado')),
  sugerencia jsonb,
  nota text not null default '',
  descuadre boolean not null default false,
  creado timestamptz not null default now()
);
create index if not exists fin_mov_fecha on public.fin_movimientos (fecha desc);
create index if not exists fin_mov_cta on public.fin_movimientos (contraparte_cuenta);

-- Palabras de la glosa aprendidas (pesan más que el historial)
create table if not exists public.fin_palabras (
  palabra text primary key,
  categoria_id uuid not null references public.fin_categorias(id) on delete cascade,
  peso int not null default 1,
  actualizado timestamptz not null default now()
);

-- Seguridad: solo admin y finanzas
alter table public.fin_cuentas enable row level security;
alter table public.fin_categorias enable row level security;
alter table public.fin_proveedores enable row level security;
alter table public.fin_extractos enable row level security;
alter table public.fin_movimientos enable row level security;
alter table public.fin_palabras enable row level security;
do $$ declare t text; begin
  foreach t in array array['fin_cuentas','fin_categorias','fin_proveedores','fin_extractos','fin_movimientos','fin_palabras'] loop
    execute format('drop policy if exists %1$s_fin on public.%1$s', t);
    execute format('create policy %1$s_fin on public.%1$s for all to authenticated using (es_fin()) with check (es_fin())', t);
    execute format('grant select, insert, update, delete on public.%s to authenticated', t);
    execute format('revoke all on public.%s from anon', t);
  end loop;
end $$;
grant execute on function public.es_fin() to authenticated;

-- Dar acceso desde el panel: ahora con rol (admin o finanzas)
drop function if exists public.admin_dar_acceso(text, text);
create or replace function public.admin_dar_acceso(p_email text, p_clave text default null, p_rol text default 'admin')
returns text language plpgsql security definer set search_path = public, extensions as $$
declare u auth.users; em text := lower(trim(p_email)); r text := coalesce(nullif(p_rol, ''), 'admin');
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  if r not in ('admin', 'finanzas') then raise exception 'Rol no válido.'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Revisa el correo.'; end if;
  if p_clave is not null and length(p_clave) < 8 then raise exception 'La contraseña debe tener al menos 8 caracteres.'; end if;
  insert into accesos_especiales (email, rol) values (em, r) on conflict (email) do update set rol = r;
  select * into u from auth.users where lower(email) = em;
  if u.id is null then return 'nuevo'; end if;
  update perfiles set rol = r, estado = 'Activo' where id = u.id;
  if p_clave is not null then
    update auth.users set encrypted_password = crypt(p_clave, gen_salt('bf')), updated_at = now() where id = u.id;
  end if;
  return 'existente';
end $$;
revoke all on function public.admin_dar_acceso(text, text, text) from public, anon;
grant execute on function public.admin_dar_acceso(text, text, text) to authenticated;

create or replace function public.admin_quitar_acceso(p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare em text := lower(trim(p_email));
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  if em = (select lower(email) from auth.users where id = auth.uid()) then raise exception 'No puedes quitarte tu propio acceso.'; end if;
  delete from accesos_especiales where lower(email) = em;
  update perfiles set rol = 'trabajador' where lower(email) = em and rol in ('admin', 'finanzas');
end $$;

-- Categorías iniciales
insert into public.fin_categorias (tipo, grupo, nombre, orden) values
  ('egreso', 'Insumos', 'Verduras', 1), ('egreso', 'Insumos', 'Carnes', 2), ('egreso', 'Insumos', 'Abarrotes', 3),
  ('egreso', 'Insumos', 'Lácteos', 4), ('egreso', 'Insumos', 'Bebidas', 5),
  ('egreso', '', 'Gas', 10), ('egreso', '', 'Descartables', 11), ('egreso', '', 'Personal', 12), ('egreso', '', 'Transporte', 13),
  ('egreso', '', 'Alquiler', 14), ('egreso', '', 'Servicios', 15), ('egreso', '', 'Equipos', 16), ('egreso', '', 'Limpieza', 17),
  ('egreso', '', 'Impuestos', 18), ('egreso', '', 'Otros', 19),
  ('ingreso', '', 'Eventos', 30), ('ingreso', '', 'Ventas', 31), ('ingreso', '', 'Pedidos', 32), ('ingreso', '', 'Anticipos', 33), ('ingreso', '', 'Otros', 34),
  ('traspaso', '', 'Entre mis cuentas', 40),
  ('personal', '', 'Personal / retiro del dueño', 50)
on conflict do nothing;

-- Palabras iniciales de la glosa
insert into public.fin_palabras (palabra, categoria_id, peso)
select p, (select id from fin_categorias where nombre = c and tipo = t limit 1), 3 from (values
  ('pollo', 'Carnes', 'egreso'), ('carne', 'Carnes', 'egreso'), ('res', 'Carnes', 'egreso'), ('chorizo', 'Carnes', 'egreso'), ('pescado', 'Carnes', 'egreso'),
  ('verdura', 'Verduras', 'egreso'), ('verduras', 'Verduras', 'egreso'), ('mercado', 'Verduras', 'egreso'), ('tomate', 'Verduras', 'egreso'), ('papa', 'Verduras', 'egreso'), ('cebolla', 'Verduras', 'egreso'),
  ('arroz', 'Abarrotes', 'egreso'), ('aceite', 'Abarrotes', 'egreso'), ('azucar', 'Abarrotes', 'egreso'), ('fideo', 'Abarrotes', 'egreso'), ('harina', 'Abarrotes', 'egreso'), ('abarrotes', 'Abarrotes', 'egreso'),
  ('leche', 'Lácteos', 'egreso'), ('queso', 'Lácteos', 'egreso'), ('huevo', 'Lácteos', 'egreso'), ('huevos', 'Lácteos', 'egreso'),
  ('soda', 'Bebidas', 'egreso'), ('refresco', 'Bebidas', 'egreso'), ('bebidas', 'Bebidas', 'egreso'), ('agua', 'Bebidas', 'egreso'),
  ('gas', 'Gas', 'egreso'), ('garrafa', 'Gas', 'egreso'),
  ('descartable', 'Descartables', 'egreso'), ('descartables', 'Descartables', 'egreso'), ('bandejas', 'Descartables', 'egreso'), ('servilletas', 'Descartables', 'egreso'),
  ('sueldo', 'Personal', 'egreso'), ('adelanto', 'Personal', 'egreso'), ('horas extras', 'Personal', 'egreso'), ('aguinaldo', 'Personal', 'egreso'), ('franqueo', 'Personal', 'egreso'), ('frankeada', 'Personal', 'egreso'),
  ('taxi', 'Transporte', 'egreso'), ('transporte', 'Transporte', 'egreso'), ('pasaje', 'Transporte', 'egreso'), ('gasolina', 'Transporte', 'egreso'), ('combustible', 'Transporte', 'egreso'), ('yango', 'Transporte', 'egreso'),
  ('alquiler', 'Alquiler', 'egreso'), ('expensas', 'Alquiler', 'egreso'),
  ('luz', 'Servicios', 'egreso'), ('cre', 'Servicios', 'egreso'), ('saguapac', 'Servicios', 'egreso'), ('internet', 'Servicios', 'egreso'), ('entel', 'Servicios', 'egreso'), ('tigo', 'Servicios', 'egreso'),
  ('equipo', 'Equipos', 'egreso'), ('cocina', 'Equipos', 'egreso'), ('mantenimiento', 'Equipos', 'egreso'),
  ('limpieza', 'Limpieza', 'egreso'), ('detergente', 'Limpieza', 'egreso'), ('lavandina', 'Limpieza', 'egreso'),
  ('impuestos', 'Impuestos', 'egreso'), ('iva', 'Impuestos', 'egreso'), ('it', 'Impuestos', 'egreso'),
  ('evento', 'Eventos', 'ingreso'), ('banquete', 'Eventos', 'ingreso'), ('matrimonio', 'Eventos', 'ingreso'),
  ('anticipo', 'Anticipos', 'ingreso'), ('pedido', 'Pedidos', 'ingreso'), ('almuerzo', 'Pedidos', 'ingreso'), ('venta', 'Ventas', 'ingreso')
) v(p, c, t)
on conflict (palabra) do nothing;
