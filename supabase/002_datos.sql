-- Datos iniciales. El catálogo y las empresas son los de la demostración: edítalos desde el panel.
insert into public.config (id, datos) values (1, '{"deadline": "10:30", "weeklyOn": true, "weeklyOff": 3, "bank": "Banco de ejemplo", "account": {"name": "Gerad Catering", "no": "****8830"}, "qrUrl": "assets/qr-demo.png", "ocr": {"date": true, "account": true, "amount": true, "hour": true, "auto": true}, "hourFrom": "06:00", "aviso": ""}'::jsonb) on conflict (id) do nothing;
insert into public.empresas (id, nombre, codigo, color, entrega, contacto) values
  ('tigo','Tigo','CAMBIAR-CODIGO-1','#141414','Recepción, piso 4 · 12:30','Recursos Humanos'),
  ('fama','Corp Fama','CAMBIAR-CODIGO-2','#8c7f6e','Comedor planta baja · 12:45','Administración')
on conflict (id) do nothing;
insert into public.accesos_especiales (email, rol) values ('lucasquirozgainza@gmail.com','admin') on conflict (email) do nothing;
insert into public.catalogo (id, tipo, nombre, descripcion, precio, etiqueta, imagen) values
  ('pique','plato','Pique macho','Lomo y chorizo salteados con papas fritas, tomate, cebolla, locoto y huevo duro.',38,'Más pedido','assets/platos/pique-macho.jpg'),
  ('milanesa','plato','Milanesa','Milanesa de res apanada con arroz, papas fritas y ensalada fresca.',35,'','assets/platos/milanesa.jpg'),
  ('wrap','plato','Wrap de lomo saltado','Tortilla de trigo rellena de lomo saltado, arroz y lechuga, con salsa de la casa.',32,'','assets/platos/wrap-de-lomo.jpg'),
  ('silpancho','plato','Silpancho','Carne apanada fina sobre arroz y papa, huevo frito y ensalada de tomate y cebolla.',36,'Más pedido','assets/platos/silpancho.jpg'),
  ('mani','plato','Sopa de maní','Crema de maní con verduras, papas fritas crocantes y perejil fresco.',28,'','assets/platos/sopa-de-mani.jpg'),
  ('quinoa','plato','Ensalada de quinoa','Quinoa real con tomate, verduras frescas y vinagreta de limón.',30,'Vegetariano','assets/platos/ensalada-quinoa.jpg'),
  ('majadito','plato','Majadito','Arroz con charque desmenuzado, huevo frito y plátano maduro frito.',33,'','assets/platos/majadito.jpg'),
  ('pollo-plancha','plato','Pollo a la plancha','Pechuga marinada a la plancha con ensalada fresca de pepino y tomate.',34,'Liviano','assets/platos/pollo-plancha.jpg'),
  ('lasana','plato','Lasaña boloñesa','Capas de pasta, salsa boloñesa y bechamel gratinada.',37,'Nuevo','assets/platos/lasana.jpg'),
  ('lomo-saltado','plato','Lomo saltado','Lomo salteado al wok con tomate y cebolla, papas fritas y arroz.',39,'','assets/platos/lomo-saltado.jpg'),
  ('aji-fideo','plato','Ají de fideo','Fideo en ají colorado con carne, papa, arvejas y llajua.',30,'Picante','assets/platos/aji-de-fideo.jpg'),
  ('bowl','plato','Bowl vegetariano','Quinoa, camote asado, frijoles, tomate, hojas verdes y palta.',31,'Vegetariano','assets/platos/bowl-vegetariano.svg'),
  ('pollo-horno','plato','Pollo al horno','Pollo dorado al horno con arroz y ensalada de papa.',35,'','assets/platos/pollo-al-horno.jpg'),
  ('pesto','plato','Pasta al pesto','Pasta corta con pesto de albahaca, tomates cherry y queso rallado.',32,'Vegetariano','assets/platos/pasta-pesto.svg'),
  ('falso-conejo','plato','Falso conejo','Carne apanada en salsa criolla, fideo, arroz y papa.',34,'Nuevo','assets/platos/falso-conejo.svg'),
  ('flan','postre','Flan casero','Con caramelo de la casa.',10,'','assets/postres/flan.svg'),
  ('mousse','postre','Mousse de maracuyá','Suave y ligeramente ácido.',12,'','assets/postres/mousse-maracuya.svg'),
  ('brownie','postre','Brownie de chocolate','Con nueces y azúcar glas.',12,'','assets/postres/brownie.svg'),
  ('gelatina','postre','Gelatina con fruta','Porción individual.',7,'','assets/postres/gelatina.svg'),
  ('frutas','postre','Ensalada de frutas','Fruta de temporada picada.',9,'','assets/postres/ensalada-frutas.svg'),
  ('sajta','plato','Sajta de pollo','Pollo en ají amarillo con chuño, papa y sarza de cebolla.',34,'',''),
  ('charquekan','plato','Charquekan','Charque frito con mote, papa, huevo y queso.',38,'',''),
  ('helado','postre','Copa de helado','Dos bolas con salsa de frutos rojos.',9,'','')
on conflict (id) do nothing;
-- Menú de prueba para la semana del 21 al 25 de diciembre de 2026 (para probar; se puede borrar desde el panel)
insert into public.menu (fecha, cat_id, orden) values
  (date '2026-12-21' + 0, 'pique', 0),
  (date '2026-12-21' + 0, 'milanesa', 1),
  (date '2026-12-21' + 0, 'wrap', 2),
  (date '2026-12-21' + 1, 'silpancho', 3),
  (date '2026-12-21' + 1, 'mani', 4),
  (date '2026-12-21' + 1, 'quinoa', 5),
  (date '2026-12-21' + 2, 'majadito', 6),
  (date '2026-12-21' + 2, 'pollo-plancha', 7),
  (date '2026-12-21' + 2, 'lasana', 8),
  (date '2026-12-21' + 3, 'lomo-saltado', 9),
  (date '2026-12-21' + 3, 'aji-fideo', 10),
  (date '2026-12-21' + 3, 'bowl', 11),
  (date '2026-12-21' + 4, 'pollo-horno', 12),
  (date '2026-12-21' + 4, 'pesto', 13),
  (date '2026-12-21' + 4, 'falso-conejo', 14),
  (date '2026-12-21' + 0, 'flan', 15),
  (date '2026-12-21' + 1, 'mousse', 16),
  (date '2026-12-21' + 2, 'brownie', 17),
  (date '2026-12-21' + 3, 'gelatina', 18),
  (date '2026-12-21' + 4, 'frutas', 19)
on conflict do nothing;
insert into public.menu_dias (fecha, publicado) select date '2026-12-21' + g, true from generate_series(0,4) g on conflict do nothing;
