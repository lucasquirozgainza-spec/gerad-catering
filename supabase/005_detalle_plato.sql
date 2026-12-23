-- Detalle especial por plato (ej.: «sin arroz»): se guarda en cada ítem del pedido
alter table public.pedido_items add column if not exists nota text not null default '';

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
  insert into pedido_items (pedido_id, fecha, cat_id, cantidad, precio, postre, nota)
    select p.id, (x->>'fecha')::date, x->>'cat', (x->>'cant')::int, k.precio, k.tipo = 'postre', left(trim(coalesce(x->>'nota', '')), 80)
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
    insert into pedido_items (pedido_id, fecha, cat_id, cantidad, precio, postre, nota) values (p.id, f, c.id, (it->>'cant')::int, c.precio, c.tipo = 'postre', left(trim(coalesce(it->>'nota', '')), 80));
  end loop;
  if p_usar_saldo then usar := least(saldo_de(auth.uid()), extra); end if;
  update pedidos set subtotal = subtotal + extra, total = total + extra, saldo_usado = saldo_usado + usar,
    editado = true, editado_en = now(), pago = case when usar >= extra and pago = 'ok' then 'ok' else 'pending' end
    where id = p.id returning * into p;
  if usar > 0 then insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por) values (auth.uid(), -usar, 'Usado al agregar al pedido ' || p.numero, p.id, auth.uid()); end if;
  return jsonb_build_object('numero', p.numero, 'extra', extra, 'por_pagar', extra - usar, 'total', p.total);
end $$;

