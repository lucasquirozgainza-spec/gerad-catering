# Gerad Catering

Sitio web, portal de almuerzos para trabajadores, panel de administración, pantalla de cocina e inventario.

- `index.html`: sitio web de Gerad.
- `portal.html`: portal y panel (las rutas usan `#`: `#acceso`, `#registro`, `#admin`, `#cocina`).
- `config.js`: dirección del proyecto de Supabase y su clave pública. La clave pública puede estar aquí; la seguridad está en las reglas de la base (RLS). Nunca subas la clave secreta.
- `supabase/`: el esquema de la base de datos (tablas, reglas de seguridad y funciones) y los datos iniciales.
- `.github/workflows/mantener-activo.yml`: tarea diaria que evita que el proyecto gratuito de Supabase se pause.

Publicado con GitHub Pages (rama `main`, carpeta raíz).
