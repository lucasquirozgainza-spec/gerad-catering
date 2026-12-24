-- 009 · Caja de sugerencias: los reportes pasan a ser sugerencias después de recibir el pedido.
-- Se agregan los temas nuevos y se conservan los anteriores para los registros que ya existen.
alter table public.reportes drop constraint if exists reportes_motivo_check;
alter table public.reportes add constraint reportes_motivo_check
  check (motivo in ('sabor','porcion','temperatura','puntualidad','presentacion','idea','tarde','nollego','mal','distinto','otro'));
