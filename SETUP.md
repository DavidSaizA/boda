# David & Nana · cómo dejar la web lista

La página es un sitio estático: HTML, CSS y JavaScript. No hay que compilar nada. GitHub Pages la publica tal cual, desde la rama `main`, carpeta raíz (`/`).

Cuando fusiones los cambios, en uno o dos minutos estará en:

- Invitación: https://davidsaiza.github.io/boda/
- Panel: https://davidsaiza.github.io/boda/admin.html

Si algún día deja de verse, entra en el repositorio → **Settings → Pages** y deja **Deploy from a branch**, rama **main**, carpeta **/ (root)**. El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.

Hasta que completes la configuración de Supabase, la web no se rompe. El formulario sigue visible y explica, en español y en japonés, que la confirmación en línea todavía no está activa.

## Idiomas

Arriba a la derecha está el selector **ES / 日本語**. El idioma por defecto es el español. Si alguien cambia a japonés, el navegador lo recuerda. No hace falta configurar nada.

## Fechas

Hay una sola fecha límite de confirmación, en `js/config.js`:

```js
rsvpDeadline: "2027-07-31"
```

Esa fecha es el **31 de julio de 2027** (2027年7月31日まで), la de la invitación impresa. La usan el aviso del formulario, las preguntas frecuentes y el texto en japonés. Si algún día hubiera que cambiarla, se cambia solo ahí.

La ceremonia es el **domingo 28 de noviembre de 2027 a las 11:30**, hora de Japón. El contador lee `ceremonyAt` en el mismo archivo.

## Recordatorios

Hay dos fechas para escribir a quien todavía no haya respondido:

- 15 de junio de 2027
- 13 de julio de 2027

Están en `reminderDates`, dentro de `js/config.js`. La invitación las menciona junto al formulario. **La web no envía correos.** En el panel, el bloque «Recordatorios» muestra las dos fechas y permite copiar o exportar el nombre y el correo de quienes siguen pendientes. El envío lo haces tú, desde tu correo.

## Activar las confirmaciones (Supabase)

La clave que va en la web es la clave **anon** (pública). La seguridad no está en esconderla: está en las reglas de la base de datos. Un visitante solo puede **enviar** una respuesta. No puede leerlas, ni modificarlas, ni borrarlas.

No pegues nunca la clave `service_role` en `js/config.js`. Esa clave ignora todas las reglas.

### 1. Crear el proyecto

1. Entra en [https://supabase.com](https://supabase.com) y crea un proyecto. Elige una contraseña de base de datos y guárdala en un sitio seguro (no en este repositorio).
2. Espera a que el proyecto termine de crearse.

### 2. Crear las tablas y las reglas

1. Abre **SQL Editor → New query**.
2. Pega el SQL de más abajo, entero, y pulsa **Run**.
3. Tiene que terminar sin errores. Si lo ejecutas otra vez en un proyecto ya preparado, las políticas se vuelven a crear; las tablas no se borran.

El script crea tres tablas:

- `rsvps`: cada respuesta del formulario.
- `invitados`: la lista de personas invitadas. Sirve para saber quién no ha contestado. Es opcional, pero sin ella el panel no puede decir quién está pendiente.
- `admins`: qué cuentas pueden abrir el panel. Una cuenta normal, aunque entre con contraseña, no ve nada si no está en esta tabla.

### 3. Cerrar el registro público

Esto es importante. Si cualquiera puede crearse una cuenta, no debe poder leer las respuestas.

1. Ve a **Authentication → Sign In / Providers** (o **Providers → Email**).
2. Deja el acceso con correo y contraseña activado.
3. Desactiva el registro de usuarios nuevos (**Allow new users to sign up** / **Enable sign ups**, el nombre cambia según la versión).
4. No actives otros proveedores (Google, etc.) si no los vas a usar.

### 4. Crear tu usuario de administrador

1. Ve a **Authentication → Users → Add user**.
2. Escribe tu correo y una contraseña larga. Esa contraseña no se guarda en la web.
3. Marca **Auto Confirm User** para poder entrar sin un correo de verificación.
4. Vuelve al **SQL Editor** y ejecuta esto, cambiando el correo por el tuyo:

```sql
insert into public.admins (user_id)
select id
from auth.users
where lower(email) = lower('PON_TU_CORREO')
on conflict (user_id) do nothing;
```

5. Comprueba que has quedado como administrador. `user_id` no debe salir vacío:

```sql
select u.email, a.user_id
from auth.users u
left join public.admins a on a.user_id = u.id
where lower(u.email) = lower('PON_TU_CORREO');
```

Puedes repetir el `insert` con otro correo si quieres un segundo administrador. No des de alta a nadie más en Authentication.

### 5. Copiar la URL y la clave pública

1. Ve a **Project Settings → API** (en proyectos nuevos puede llamarse **API Keys**).
2. Copia la **Project URL**. Se parece a `https://abcdefgh.supabase.co`.
3. Copia la clave **anon** / **public**. No copies `service_role`.
4. Ábrelas en `js/config.js` y pégalas entre las comillas:

```js
supabaseUrl: "https://abcdefgh.supabase.co",
supabaseAnonKey: "eyJhbGciOi...",
```

5. Guarda el archivo, súbelo a `main` y espera a que Pages se actualice. Si estás probando en tu ordenador, recarga la página.

### 6. Probar que un visitante no puede leer

1. Abre la invitación en una ventana de incógnito y envía una respuesta de prueba.
2. Debe aparecer «ありがとうございます» y el agradecimiento. No debe haber un error en la página.
3. Entra en `admin.html` con el correo y la contraseña del paso 4. Tienes que ver esa respuesta.
4. Cierra sesión al terminar si el ordenador no es solo tuyo.

Para comprobar la regla desde fuera, esta petición **no** debe devolver nombres ni correos. Tiene que responder con un error de permiso o con una lista vacía:

```bash
curl "https://TU-PROYECTO.supabase.co/rest/v1/rsvps?select=*" \
  -H "apikey: TU_CLAVE_ANON" \
  -H "Authorization: Bearer TU_CLAVE_ANON"
```

En el **Table Editor** de Supabase sí ves las filas: ese editor entra como propietario y no usa la clave pública. Eso no significa que la web las esté enseñando.

No actives Realtime para `rsvps` ni para `invitados` con el rol anónimo.

## El panel

`admin.html` pide correo y contraseña de Supabase. No hay ninguna contraseña escrita en JavaScript.

Cuando entras ves:

- Confirmaciones (quien ha dicho que sí).
- Pendientes (invitados sin respuesta).
- Cancelaciones.
- Total de asistentes, sumando a los acompañantes.
- Acompañantes (las personas de más, aparte de quien rellena el formulario).
- Restricciones alimentarias, alergias y necesidades especiales.
- Todas las respuestas, con opción de borrar una fila de prueba.
- La lista de invitados: nombre, correo y una nota. Se puede añadir y borrar desde el panel.
- Recordatorios: las dos fechas, un botón para copiar los pendientes y otro para exportarlos.
- Exportar todo a Excel (`.xlsx`). Si la librería no carga, se descarga un CSV con BOM UTF-8, que Excel abre bien, separado por punto y coma.

Cómo se decide que alguien está pendiente:

- Si el invitado tiene correo, se compara solo el correo, sin distinguir mayúsculas.
- Si no tiene correo, se compara el nombre.
- Quien ya dijo que no viene no está pendiente: ya contestó. El recordatorio es para quien no ha contestado.

Conviene poner el correo. Si dos personas se llaman igual y no tienen correo, las dos parecerán confirmadas cuando responda una.

El número de asistentes del formulario **incluye** a quien confirma. Si viene con una persona más, elige 2. Esa persona de más cuenta como acompañante.

## SQL listo para pegar

```sql
-- David & Nana. Ejecutar en el SQL Editor de Supabase.
-- La clave anon solo puede insertar en rsvps. No puede leer nada.

create extension if not exists pgcrypto;

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  email text not null,
  pais text,
  num_asistentes integer not null default 0,
  restricciones text,
  alergias text,
  necesidades text,
  asistira boolean not null,
  mensaje text,
  constraint rsvps_nombre_len check (char_length(btrim(nombre)) between 2 and 160),
  constraint rsvps_email_len check (char_length(btrim(email)) between 5 and 200),
  constraint rsvps_pais_len check (pais is null or char_length(pais) <= 80),
  constraint rsvps_count check (num_asistentes between 0 and 12),
  constraint rsvps_diet_len check (restricciones is null or char_length(restricciones) <= 500),
  constraint rsvps_allergy_len check (alergias is null or char_length(alergias) <= 500),
  constraint rsvps_needs_len check (necesidades is null or char_length(necesidades) <= 500),
  constraint rsvps_msg_len check (mensaje is null or char_length(mensaje) <= 1000),
  constraint rsvps_coherente check (
    (asistira = true and num_asistentes >= 1)
    or (asistira = false and num_asistentes = 0)
  )
);

create table if not exists public.invitados (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  email text,
  notas text,
  constraint invitados_nombre_len check (char_length(btrim(nombre)) between 2 and 160),
  constraint invitados_email_len check (email is null or char_length(email) <= 200),
  constraint invitados_notas_len check (notas is null or char_length(notas) <= 300)
);

create unique index if not exists invitados_email_unique
  on public.invitados (lower(email))
  where email is not null and btrim(email) <> '';

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;
alter table public.invitados enable row level security;
alter table public.admins enable row level security;

revoke all on public.rsvps from anon, authenticated;
revoke all on public.invitados from anon, authenticated;
revoke all on public.admins from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant insert on public.rsvps to anon;
grant select, delete on public.rsvps to authenticated;
grant select, insert, delete on public.invitados to authenticated;
grant select on public.admins to authenticated;

drop policy if exists "anon inserta confirmaciones" on public.rsvps;
create policy "anon inserta confirmaciones"
  on public.rsvps
  for insert
  to anon
  with check (true);

drop policy if exists "admin lee confirmaciones" on public.rsvps;
create policy "admin lee confirmaciones"
  on public.rsvps
  for select
  to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admin borra confirmaciones" on public.rsvps;
create policy "admin borra confirmaciones"
  on public.rsvps
  for delete
  to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admin lee invitados" on public.invitados;
create policy "admin lee invitados"
  on public.invitados
  for select
  to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admin crea invitados" on public.invitados;
create policy "admin crea invitados"
  on public.invitados
  for insert
  to authenticated
  with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admin borra invitados" on public.invitados;
create policy "admin borra invitados"
  on public.invitados
  for delete
  to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

drop policy if exists "admin ve su fila" on public.admins;
create policy "admin ve su fila"
  on public.admins
  for select
  to authenticated
  using (user_id = auth.uid());
```

El formulario envía la respuesta con `returning: minimal`. Así no hace falta permiso de lectura para guardar. No cambies eso por un `.select()` después del insert: sin permiso de lectura, el envío fallaría.

Si algún día quieres vaciar las pruebas, bórralas desde el panel o, sabiendo que se pierde todo, desde el SQL Editor:

```sql
-- drop table if exists public.rsvps;
-- drop table if exists public.invitados;
-- drop table if exists public.admins;
```

Esas tres líneas están comentadas a propósito.

## Fotos de muestra

Las fotos de David y Nana ya están en la web. El resto son imágenes de muestra, con licencia libre de Pexels, marcadas con la etiqueta «Foto de muestra» / 「サンプル写真」. No son el santuario, ni el restaurante, ni vuestras fotos de Barcelona o Japón.

| Archivo | Dónde sale | Qué es | Autor |
| --- | --- | --- | --- |
| `img/placeholders/kyoto-templo.jpg` (y `.webp`) | Fondo de la portada y `img/og.jpg` | Kiyomizu-dera en otoño. No es la ceremonia. | Natsuko Aoyama, [Pexels](https://www.pexels.com/photo/the-kiyomizu-temple-during-autumn-in-kyoto-japan-10453082/) |
| `img/placeholders/santuario.jpg` | Ceremonia | Un santuario de Kioto (東北神社). No es Toyokuni. | Acres of Film, [Pexels](https://www.pexels.com/photo/traditional-torii-gate-at-kyoto-shrine-31385483/) |
| `img/placeholders/kaiseki.jpg` | Banquete | Una comida japonesa de muestra. No es el menú de Tōkansō. | [Pexels 20802555](https://www.pexels.com/photo/top-view-of-a-tray-with-gourmet-food-20802555/) |
| `img/placeholders/momiji.jpg` | Historia y galería | Hojas de momiji en Kioto. | Emiliano Lara, [Pexels](https://www.pexels.com/photo/vibrant-red-japanese-maple-leaves-in-kyoto-35279031/) |
| `img/placeholders/barcelona.jpg` | Historia y galería | Atardecer en Barcelona. | Aleksandar Pasaric, [Pexels](https://www.pexels.com/photo/aerial-photography-of-city-1388030/) |
| `img/placeholders/japon.jpg` | Historia y galería | Una calle de Kioto. No es un lugar de la boda. | Ryutaro Tsukata, [Pexels](https://www.pexels.com/photo/narrow-paved-street-with-wooden-houses-5472379/) |
| `img/og.jpg` | Vista previa al compartir el enlace | Recorte de la foto del templo. | La misma que la portada |

Para sustituir una foto, guarda la tuya con el mismo nombre y los dos formatos si puedes (`.jpg` y `.webp`), alrededor de 1600 px de ancho. Si cambias la portada, sustituye también `img/og.jpg` por una imagen de 1200×630 para que WhatsApp y similares enseñen la foto nueva. Quita la etiqueta «Foto de muestra» de esa imagen en `index.html` (el elemento con la clase `badge` que esté encima) y reescribe el texto alternativo en `js/i18n.js` (`altHero`, `altShrine`, `altFood`, `altBarcelona`, `altJapon`, `altMomiji`), en español y en japonés.

Estas sí son vuestras y no llevan etiqueta:

- `img/desierto.jpg` — Pinnacles, Australia Occidental
- `img/muelle.jpg` — muelle de Busselton
- `img/noche.jpg` — Perth de noche
- `img/bali.jpg` — un viaje juntos

Los códigos QR de la ceremonia y del banquete están en `img/qr/` y abren los enlaces de Google Maps de la invitación.

## Regalos

Transferencia, QR de regalo y lista de bodas están marcados como **PLACEHOLDER**. No hay ningún IBAN inventado. Cuando tengáis los datos, sustituid la palabra PLACEHOLDER en la sección Regalos de `index.html`. El concepto «Boda David y Nana» / 「David & Nana 結婚式」 sí se puede dejar o cambiar.

## Qué revisar antes de compartirla

1. Pegar la URL y la clave anon en `js/config.js`, con el SQL y el usuario administrador ya creados.
2. Sustituir las fotos de muestra.
3. Sustituir los datos de la transferencia, el QR y la lista de bodas.
4. La fecha límite ya está en el 31 de julio de 2027. Solo habría que tocarla en `js/config.js` si la invitación cambiara.
5. Fusionar a `main` para que GitHub Pages publique la web.
