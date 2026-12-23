-- 008 · El lunes (y el pedido semanal) se abren el viernes a la hora de apertura: cada día se abre el día hábil anterior.
-- Entre la hora límite (10:30) y la apertura (14:00) no se puede pedir; el resto del tiempo, sí.
create or replace function public.dia_habil_anterior(p_fecha date) returns date
language sql immutable set search_path = public as $$
  select p_fecha - case extract(isodow from p_fecha)::int when 1 then 3 when 7 then 2 else 1 end
$$;

create or replace function public.dia_abierto(p_fecha date, p_semanal boolean default false) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare cfg jsonb; lim time; ap time; ahora timestamp := (now() at time zone 'America/La_Paz');
begin
  select datos into cfg from config where id = 1;
  lim := coalesce(cfg->>'deadline', '10:30')::time; ap := coalesce(cfg->>'apertura', '14:00')::time;
  if ahora >= p_fecha + lim then return false; end if;
  if ahora >= dia_habil_anterior(p_fecha) + ap then return true; end if;
  return p_semanal and ahora >= dia_habil_anterior(date_trunc('week', p_fecha)::date) + ap;
end $$;

create or replace function public.motivo_cerrado(p_fecha date) returns text
language plpgsql stable security definer set search_path = public as $$
declare ap text;
begin
  if not dia_vigente(p_fecha) then return 'Ya pasó la hora límite para el ' || to_char(p_fecha, 'DD/MM') || '.'; end if;
  select coalesce(datos->>'apertura', '14:00') into ap from config where id = 1;
  return 'Los pedidos del ' || to_char(p_fecha, 'DD/MM') || ' se abren el ' || to_char(dia_habil_anterior(p_fecha), 'DD/MM') || ' a las ' || ap || '. Para pedirlo ya, arma tu semana completa.';
end $$;

revoke execute on function public.dia_habil_anterior(date) from anon, public;
grant execute on function public.dia_habil_anterior(date) to authenticated;
