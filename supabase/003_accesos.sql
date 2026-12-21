-- Dar acceso de administración desde el panel (con contraseña) y quitarlo.
create or replace function public.admin_dar_acceso(p_email text, p_clave text default null)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare u auth.users; em text := lower(trim(p_email));
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Revisa el correo.'; end if;
  if p_clave is not null and length(p_clave) < 8 then raise exception 'La contraseña debe tener al menos 8 caracteres.'; end if;
  insert into accesos_especiales (email, rol) values (em, 'admin') on conflict (email) do update set rol = 'admin';
  select * into u from auth.users where lower(email) = em;
  if u.id is null then return 'nuevo'; end if;
  update perfiles set rol = 'admin', estado = 'Activo' where id = u.id;
  if p_clave is not null then
    update auth.users set encrypted_password = crypt(p_clave, gen_salt('bf')), updated_at = now() where id = u.id;
  end if;
  return 'existente';
end $$;

create or replace function public.admin_quitar_acceso(p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare em text := lower(trim(p_email));
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  if em = (select lower(email) from auth.users where id = auth.uid()) then raise exception 'No puedes quitarte tu propio acceso.'; end if;
  delete from accesos_especiales where lower(email) = em;
  update perfiles set rol = 'trabajador' where lower(email) = em and rol = 'admin';
end $$;

revoke all on function public.admin_dar_acceso(text, text) from public, anon;
revoke all on function public.admin_quitar_acceso(text) from public, anon;
grant execute on function public.admin_dar_acceso(text, text) to authenticated;
grant execute on function public.admin_quitar_acceso(text) to authenticated;

-- Karen ya se había registrado como trabajadora y luego se le dio acceso de administración
update perfiles set rol = 'admin' where lower(email) = 'karenochoarosas@gmail.com';
