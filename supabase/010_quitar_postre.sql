-- 010 · Quitar el postre de un pedido (hasta la hora límite del día): el precio del postre vuelve al saldo del cliente.
create or replace function public.quitar_postre(p_numero text, p_fecha date, p_cat text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare p pedidos; it pedido_items;
begin
  select * into p from pedidos where numero = p_numero and usuario_id = auth.uid() for update;
  if p.id is null then raise exception 'Pedido no encontrado.'; end if;
  if not dia_vigente(p_fecha) then raise exception 'Ya pasó la hora límite para cambiar ese día.'; end if;
  select * into it from pedido_items where pedido_id = p.id and fecha = p_fecha and cat_id = p_cat and postre limit 1;
  if it.id is null then raise exception 'Ese postre no está en tu pedido.'; end if;
  if it.cantidad > 1 then update pedido_items set cantidad = cantidad - 1 where id = it.id;
  else delete from pedido_items where id = it.id; end if;
  insert into saldo_movimientos (usuario_id, monto, motivo, pedido_id, creado_por)
    values (auth.uid(), it.precio, 'Postre quitado de ' || p.numero, p.id, auth.uid());
  update pedidos set subtotal = subtotal - it.precio, total = total - it.precio, editado = true, editado_en = now()
    where id = p.id returning * into p;
  return jsonb_build_object('numero', p.numero, 'devuelto', it.precio, 'total', p.total);
end $$;
revoke all on function public.quitar_postre(text, date, text) from public, anon;
grant execute on function public.quitar_postre(text, date, text) to authenticated;
