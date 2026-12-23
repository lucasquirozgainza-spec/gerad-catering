-- =============================================================================
-- 007 · Refuerzo de seguridad (auditoría del 23/12/2026)
-- =============================================================================

-- 1) Saldo: cada persona solo puede consultar el suyo (administración, todos)
create or replace function public.saldo_de(p_usuario uuid) returns numeric
language sql stable security definer set search_path = public as $$
  select case when p_usuario = auth.uid() or es_admin()
    then (select coalesce(sum(monto), 0)::numeric(10,2) from saldo_movimientos where usuario_id = p_usuario)
    else 0::numeric end
$$;

-- 2) Reportes: el trabajador no puede escribir la resolución ni el monto devuelto al crear su reporte
drop policy if exists rep_nuevo on public.reportes;
create policy rep_nuevo on public.reportes for insert to authenticated
  with check (usuario_id = auth.uid() and estado = 'abierto' and resolucion is null and devuelto is null and resuelto_en is null
              and length(nota) <= 500
              and exists (select 1 from pedidos p where p.id = pedido_id and p.usuario_id = auth.uid()));

-- 3) Comprobantes: el servidor vuelve a revisar lo que dice el celular
--    · el monto esperado lo calcula la base (no el navegador)
--    · un n.º de transacción ya usado en otro pedido se marca «no válido»
--    · si el monto leído es menor que lo que se debe, queda «revisar»
create or replace function public.registrar_comprobante(p_numero text, p_tipo text, p_esperado numeric, p_archivo text,
  p_campos jsonb, p_estado text, p_revisiones jsonb)
returns comprobantes language plpgsql security definer set search_path = public as $$
declare p pedidos; c comprobantes; st text; debe numeric; monto numeric; txn text; rev jsonb := coalesce(p_revisiones, '[]');
begin
  select * into p from pedidos where numero = p_numero and usuario_id = auth.uid() for update;
  if p.id is null then raise exception 'Pedido no encontrado.'; end if;
  if p_archivo is null or p_archivo not like auth.uid()::text || '/%' or length(p_archivo) > 200 then raise exception 'Archivo no válido.'; end if;
  if p_tipo is not null and p_tipo not in ('pedido', 'reemplazo', 'diferencia') then raise exception 'Tipo no válido.'; end if;
  if pg_column_size(coalesce(p_campos, '{}')) > 4000 or pg_column_size(rev) > 8000 then raise exception 'Datos demasiado grandes.'; end if;

  debe := greatest(p.total - p.saldo_usado, 0);
  if coalesce(p_tipo, 'pedido') = 'diferencia' then debe := least(greatest(coalesce(p_esperado, 0), 0), p.total); end if;
  st := case when p_estado in ('leido', 'revisar', 'no-valido') then p_estado else 'revisar' end;

  txn := nullif(regexp_replace(coalesce(p_campos->>'txn', ''), '[^A-Za-z0-9-]', '', 'g'), '');
  if txn is not null and exists (select 1 from comprobantes x where x.campos->>'txn' = txn and x.pedido_id is distinct from p.id and x.estado <> 'no-valido') then
    st := 'no-valido';
    rev := rev || jsonb_build_array(jsonb_build_array('N.º de transacción', txn || ' ya se usó en otro pedido', 'bad'));
  end if;
  begin monto := nullif(p_campos->>'amount', '')::numeric; exception when others then monto := null; end;
  if st = 'leido' and (monto is null or monto + 0.009 < debe) then
    st := 'revisar';
    rev := rev || jsonb_build_array(jsonb_build_array('Monto', 'No coincide con lo que se debe (' || debe || ' Bs)', 'warn'));
  end if;

  insert into comprobantes (pedido_id, numero, usuario_id, tipo, esperado, archivo, campos, estado, revisiones)
    values (p.id, p.numero, auth.uid(), coalesce(p_tipo, 'pedido'), debe, p_archivo, coalesce(p_campos, '{}'), st, rev)
    returning * into c;
  update pedidos set
    reemplazado = case when p_tipo = 'reemplazo' then true else reemplazado end,
    obs_anterior = case when p_tipo = 'reemplazo' then coalesce(observacion->>'t', 'El trabajador subió un comprobante nuevo') else obs_anterior end,
    pago = case when st = 'leido' then 'ok' else 'flag' end,
    observacion = case when st = 'leido' then null else
      (select jsonb_build_object('k', 'ocr', 't', coalesce(r->>0, 'Revisión') || ': ' || coalesce(r->>1, '')) from jsonb_array_elements(rev) r where r->>2 <> 'ok' limit 1) end
    where id = p.id;
  return c;
end $$;

-- 4) Límite de peticiones por persona (evita que alguien llene la base con un script)
create or replace function public.limitar_por_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int; maxn int := tg_argv[0]::int; ventana interval := tg_argv[1]::interval;
begin
  if es_staff() then return new; end if;
  execute format('select count(*) from public.%I where usuario_id = $1 and creado > now() - $2', tg_table_name)
    into n using new.usuario_id, ventana;
  if n >= maxn then raise exception 'Demasiados intentos seguidos. Espera unos minutos y vuelve a intentar.'; end if;
  return new;
end $$;
drop trigger if exists lim_pedidos on public.pedidos;
create trigger lim_pedidos before insert on public.pedidos for each row execute function public.limitar_por_usuario('15', '1 hour');
drop trigger if exists lim_comprobantes on public.comprobantes;
create trigger lim_comprobantes before insert on public.comprobantes for each row execute function public.limitar_por_usuario('20', '1 hour');
drop trigger if exists lim_reportes on public.reportes;
create trigger lim_reportes before insert on public.reportes for each row execute function public.limitar_por_usuario('10', '1 day');

-- 5) Textos que escribe la gente: largo máximo
alter table public.perfiles drop constraint if exists perfiles_largo;
alter table public.perfiles add constraint perfiles_largo check (length(nombre) <= 60 and length(apellido) <= 60) not valid;
alter table public.pedido_items drop constraint if exists items_nota_largo;
alter table public.pedido_items add constraint items_nota_largo check (length(nota) <= 80) not valid;

-- 6) Nadie sin sesión puede ejecutar funciones (salvo la señal diaria «ping»), tampoco las que se creen en el futuro
revoke execute on all functions in schema public from anon, public;
grant execute on all functions in schema public to authenticated;
grant execute on function public.ping() to anon;
alter default privileges in schema public revoke execute on functions from anon, public;
alter default privileges in schema public grant execute on functions to authenticated;
-- las funciones internas de los disparadores no se llaman desde fuera
revoke execute on function public.limitar_por_usuario() from authenticated;
revoke execute on function public.auditar() from authenticated;
revoke execute on function public.solo_agregar() from authenticated;
