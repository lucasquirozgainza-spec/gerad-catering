-- 011 · Recargas de saldo
-- El cliente paga con el QR o por transferencia y sube la captura. Administración la revisa y,
-- al aprobarla, el monto entra a su saldo (saldo_movimientos). El saldo se usa solo en sus pedidos.

create table if not exists public.recargas (
  id            uuid primary key default gen_random_uuid(),
  usuario_id    uuid not null references public.perfiles(id),
  monto         numeric(10,2) not null check (monto > 0),
  archivo       text not null,
  campos        jsonb not null default '{}',
  revisiones    jsonb not null default '[]',
  estado        text not null default 'pendiente' check (estado in ('pendiente','aprobada','rechazada')),
  acreditado    numeric(10,2),
  motivo        text,
  creado        timestamptz not null default now(),
  revisado_en   timestamptz,
  revisado_por  uuid references public.perfiles(id)
);
create index if not exists recargas_usuario_idx on public.recargas(usuario_id);
create index if not exists recargas_estado_idx on public.recargas(estado, creado);

alter table public.recargas enable row level security;
drop policy if exists rec_ver on public.recargas;
create policy rec_ver on public.recargas for select to authenticated using (usuario_id = auth.uid() or es_admin());
-- Sin políticas de insert/update: solo por las funciones de abajo.
revoke all on public.recargas from anon, authenticated;
grant select on public.recargas to authenticated;

-- Cliente: registrar una recarga con su captura
create or replace function public.solicitar_recarga(p_monto numeric, p_archivo text, p_campos jsonb default '{}', p_revisiones jsonb default '[]')
returns recargas language plpgsql security definer set search_path = public as $$
declare r recargas; txn text; rev jsonb := coalesce(p_revisiones, '[]');
begin
  if auth.uid() is null then raise exception 'Inicia sesión.'; end if;
  if p_monto is null or p_monto < 10 or p_monto > 5000 then raise exception 'El monto debe estar entre 10 y 5000 Bs.'; end if;
  if p_archivo is null or p_archivo not like auth.uid()::text || '/%' or length(p_archivo) > 200 then raise exception 'Archivo no válido.'; end if;
  if pg_column_size(coalesce(p_campos, '{}')) > 4000 or pg_column_size(rev) > 8000 then raise exception 'Datos demasiado grandes.'; end if;
  if (select count(*) from recargas where usuario_id = auth.uid() and estado = 'pendiente') >= 3 then
    raise exception 'Ya tienes 3 recargas en revisión. Espera a que se aprueben.';
  end if;
  txn := nullif(regexp_replace(coalesce(p_campos->>'txn', ''), '[^A-Za-z0-9-]', '', 'g'), '');
  if txn is not null and (exists (select 1 from recargas x where x.campos->>'txn' = txn and x.estado <> 'rechazada')
                      or exists (select 1 from comprobantes x where x.campos->>'txn' = txn and x.estado <> 'no-valido')) then
    rev := rev || jsonb_build_array(jsonb_build_array('N.º de transacción', txn || ' ya se usó antes', 'bad'));
  end if;
  insert into recargas (usuario_id, monto, archivo, campos, revisiones)
    values (auth.uid(), round(p_monto, 2), p_archivo, coalesce(p_campos, '{}'), rev)
    returning * into r;
  return r;
end $$;

-- Administración: aprobar (se puede corregir el monto si la captura dice otra cifra)
create or replace function public.aprobar_recarga(p_id uuid, p_monto numeric default null)
returns numeric language plpgsql security definer set search_path = public as $$
declare r recargas; m numeric;
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  select * into r from recargas where id = p_id for update;
  if r.id is null then raise exception 'Recarga no encontrada.'; end if;
  if r.estado <> 'pendiente' then raise exception 'Esta recarga ya fue revisada.'; end if;
  m := round(coalesce(p_monto, r.monto), 2);
  if m <= 0 or m > 5000 then raise exception 'Monto no válido.'; end if;
  insert into saldo_movimientos (usuario_id, monto, motivo, creado_por)
    values (r.usuario_id, m, 'Recarga de saldo' || case when m <> r.monto then ' (corregida de ' || r.monto || ' Bs)' else '' end, auth.uid());
  update recargas set estado = 'aprobada', acreditado = m, revisado_en = now(), revisado_por = auth.uid() where id = p_id;
  insert into auditoria (usuario_id, accion, tabla, registro, despues)
    values (auth.uid(), 'aprobar_recarga', 'recargas', p_id::text, jsonb_build_object('monto', m, 'usuario', r.usuario_id));
  return saldo_de(r.usuario_id);
end $$;

create or replace function public.rechazar_recarga(p_id uuid, p_motivo text)
returns void language plpgsql security definer set search_path = public as $$
declare r recargas;
begin
  if not es_admin() then raise exception 'Solo administración.'; end if;
  select * into r from recargas where id = p_id for update;
  if r.id is null then raise exception 'Recarga no encontrada.'; end if;
  if r.estado <> 'pendiente' then raise exception 'Esta recarga ya fue revisada.'; end if;
  update recargas set estado = 'rechazada', motivo = left(coalesce(nullif(trim(p_motivo), ''), 'No se pudo verificar el pago'), 200),
    revisado_en = now(), revisado_por = auth.uid() where id = p_id;
  insert into auditoria (usuario_id, accion, tabla, registro, despues)
    values (auth.uid(), 'rechazar_recarga', 'recargas', p_id::text, jsonb_build_object('motivo', p_motivo));
end $$;

revoke execute on function public.solicitar_recarga(numeric, text, jsonb, jsonb) from public, anon;
revoke execute on function public.aprobar_recarga(uuid, numeric) from public, anon;
revoke execute on function public.rechazar_recarga(uuid, text) from public, anon;
grant execute on function public.solicitar_recarga(numeric, text, jsonb, jsonb) to authenticated;
grant execute on function public.aprobar_recarga(uuid, numeric) to authenticated;
grant execute on function public.rechazar_recarga(uuid, text) to authenticated;
