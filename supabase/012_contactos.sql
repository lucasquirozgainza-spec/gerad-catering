-- 012 · Mensajes del formulario de Contacto de la web
-- Cada mensaje queda guardado con el correo de la persona, aunque después no siga por WhatsApp.
-- La web (sin sesión) solo puede enviar por la función de abajo; leerlos es solo para administración.

create table if not exists public.contactos (
  id       uuid primary key default gen_random_uuid(),
  creado   timestamptz not null default now(),
  nombre   text not null,
  correo   text not null,
  tel      text,
  tema     text,
  mensaje  text,
  via      text not null default 'correo' check (via in ('whatsapp','correo')),
  visto    boolean not null default false
);
create index if not exists contactos_creado_idx on public.contactos(creado desc);
create index if not exists contactos_correo_idx on public.contactos(lower(correo), creado);

alter table public.contactos enable row level security;
drop policy if exists con_ver on public.contactos;
create policy con_ver on public.contactos for select to authenticated using (es_admin());
revoke all on public.contactos from anon, authenticated;
grant select on public.contactos to authenticated;

-- Web: guardar un mensaje (con límites para que nadie llene la base de basura)
create or replace function public.enviar_contacto(p_nombre text, p_correo text, p_tel text default null, p_tema text default null, p_mensaje text default null, p_via text default 'correo')
returns void language plpgsql security definer set search_path = public as $$
declare c text := lower(trim(coalesce(p_correo, '')));
begin
  if length(trim(coalesce(p_nombre, ''))) < 2 or length(p_nombre) > 80 then raise exception 'Escribe tu nombre.'; end if;
  if c !~ '^[^@\s]+@[^@\s]+\.[a-z]{2,}$' or length(c) > 120 then raise exception 'Revisa tu correo.'; end if;
  if length(coalesce(p_tel, '')) > 30 or length(coalesce(p_tema, '')) > 60 or length(coalesce(p_mensaje, '')) > 2000 then raise exception 'El mensaje es demasiado largo.'; end if;
  if (select count(*) from contactos where lower(correo) = c and creado > now() - interval '1 hour') >= 5 then raise exception 'Ya recibimos tus mensajes. Te responderemos pronto.'; end if;
  if (select count(*) from contactos where creado > now() - interval '1 hour') >= 200 then raise exception 'Intenta de nuevo en unos minutos.'; end if;
  insert into contactos (nombre, correo, tel, tema, mensaje, via)
    values (trim(p_nombre), c, nullif(trim(p_tel), ''), nullif(trim(p_tema), ''), nullif(trim(p_mensaje), ''), case when p_via = 'whatsapp' then 'whatsapp' else 'correo' end);
end $$;

-- Administración: marcar como visto
create or replace function public.contacto_visto(p_id uuid, p_visto boolean default true)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  update contactos set visto = coalesce(p_visto, true) where id = p_id;
end $$;

revoke execute on function public.enviar_contacto(text, text, text, text, text, text) from public;
revoke execute on function public.contacto_visto(uuid, boolean) from public, anon;
grant execute on function public.enviar_contacto(text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.contacto_visto(uuid, boolean) to authenticated;
