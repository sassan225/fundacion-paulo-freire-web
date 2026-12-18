# Frontend · Fundación Paulo Freire (Astro)

Sitio público construido con **Astro 5** (estático, SSG). Lee su contenido del CMS **Strapi** (`../cms-strapi`).
Supabase es la base de datos y el almacenamiento de archivos **de Strapi**: el frontend no se conecta a Supabase directamente.

## 1. Dónde va todo

```
fundacion-paulo-freire-web/
├─ cms-strapi/            ← backend (ya existía)
└─ frontend-astro/        ← ESTA carpeta (nueva, al mismo nivel que cms-strapi)
   ├─ .env.example        → copiar a .env
   ├─ astro.config.mjs · tsconfig.json · package.json
   ├─ docs/PEDIDO-BACKEND.md   → lo que falta pedir al backend
   ├─ scripts/check-api.mjs    → `npm run check:api`
   ├─ public/img/              → imágenes de respaldo (sacadas del prototipo) + favicon
   └─ src/
      ├─ pages/               ← LAS VISTAS (una por ruta)
      │   index · nosotros · programas · proyectos · aliados · transparencia · contacto (.astro)
      ├─ layouts/BaseLayout.astro      → HTML base, fuentes, barra superior, header, footer
      ├─ components/
      │   ├─ layout/  TopBar · Header (+menú móvil) · Footer · PageHero · CtaBanner · StickyCta
      │   ├─ ui/      Icon · Leaf · Rainbow · Button · Chip · SectionHeading · Foto · icons.ts
      │   └─ cards/   StatCard · ProgramaCard · ProyectoCard · AliadoCard
      ├─ lib/
      │   ├─ strapi.ts        → cliente HTTP (único lugar que usa STRAPI_URL / token)
      │   ├─ media.ts · blocks.ts · types.ts
      │   └─ api/             → una función por endpoint: programas · institucional · proyectos · sitio · imagenes
      ├─ data/
      │   ├─ respaldo.ts      → contenido del prototipo, SOLO si Strapi falla/vacío
      │   └─ estatico.ts      → copias locales para respaldo visual
      ├─ config/site.ts       → menú, redes, mapeo de slugs de secciones
      ├─ styles/tokens.css    → sistema de diseño (colores, tipografía, espacios, radios, sombras)
      └─ styles/base.css      → botón, chip, tarjeta, tipografía
```
Para agregar una vista nueva: crear `src/pages/<ruta>.astro` usando `BaseLayout` (y `activo="..."` del menú).

## 2. Instalar y levantar (paso a paso)

Requisitos: Node ≥ 22 (el mismo que pide Strapi) y npm.

```bash
# 0) Rama y código
# trabaja en la rama feat/integracion-lista-video

# 1) Backend (Strapi)
cd cms-strapi
cp .env.example .env            # completa los valores (sección 3)
npm ci                          # usa el lockfile del CMS sin reescribirlo
npm run develop                 # http://localhost:1337/admin  (crea tu usuario admin la 1ª vez)

# 2) Frontend (otra terminal)
cd frontend-astro
cp .env.example .env            # STRAPI_URL=http://localhost:1337
npm ci                          # usa el lockfile del frontend sin reescribirlo
npm run check:api               # solo GET de lectura; no lee .env ni inserta datos
npm run dev                     # http://localhost:4321
```
Si Strapi no está disponible, el sitio igual se ve (usa el contenido de respaldo y avisa en la consola en amarillo).

## 3. Variables de entorno

**`frontend-astro/.env`**
| Variable | Valor | Para qué |
|---|---|---|
| `STRAPI_URL` | `http://localhost:1337` (producción: URL pública de Strapi) | Dónde está Strapi (sin `/api`) |
| `STRAPI_API_TOKEN` | opcional | Token de solo lectura si no abres permisos al rol Public |
| `PUBLIC_SITE_URL` | `http://localhost:4321` | URL canónica |
| `STRICT_API` | `false` en desarrollo, `true` en producción | `true` = si Strapi falla, el build falla (no publica respaldo) |
| `PUBLIC_STRAPI_URL` | `http://localhost:1337` | URL pública que usa el navegador para enviar formularios |
| `PUBLIC_CONTACT_ENDPOINT` | vacío | Opcional; usa `/api/mensajes-contacto` en `PUBLIC_STRAPI_URL` |
| `PUBLIC_NEWSLETTER_ENDPOINT` | vacío | Opcional; usa `/api/suscriptores-boletin` en `PUBLIC_STRAPI_URL` |

**`cms-strapi/.env`** (ya definido en `cms-strapi/.env.example`; Strapi es quien usa Supabase)
- `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY`: valores aleatorios (`node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"`; `APP_KEYS` lleva 2 separados por coma).
- Base de datos (Supabase → Connect → *Session pooler*): `DATABASE_HOST` (`aws-…pooler.supabase.com`), `DATABASE_PORT=5432`, `DATABASE_NAME=postgres`, `DATABASE_USERNAME` (`postgres.<ref-proyecto>`), `DATABASE_PASSWORD`, `DATABASE_SSL=true`.
- Archivos (Supabase → Storage → S3 connection): `SUPABASE_S3_ACCESS_KEY_ID`, `SUPABASE_S3_SECRET_ACCESS_KEY`, `SUPABASE_S3_REGION`, `SUPABASE_S3_ENDPOINT`, `SUPABASE_S3_BUCKET` y `SUPABASE_STORAGE_PUBLIC_URL` (`https://<ref>.supabase.co/storage/v1/object/public/<bucket>`).
- Estos valores te los da quien administra Supabase; **no se suben al repositorio**.
- Las rutas públicas del sitio permiten lectura para visitantes. Si cambias la configuración de autenticación, revisa *Settings → Users & Permissions → Roles → Public* para `find` de programas, proyectos, secciones/items institucionales, configuración del sitio, aliados, voluntarios, centros de servicio, documentos, financiadores, imágenes y noticias. Publica los registros que quieras mostrar.
- Para recibir formularios, revisa `create` en Mensaje Contacto y Suscriptor Boletín. Ambos endpoints son públicos y tienen límite de envíos en el backend. Un envío válido crea un registro en la base de Strapi.
- Para ensayar los formularios, usa una base local o de prueba. No los envíes con una configuración que apunte a la base compartida.

## 4. Endpoints y cómo se usan

| Endpoint | Función (`src/lib/api`) | Se usa en |
|---|---|---|
| `/api/programas?populate=*&sort=orden` | `getProgramas()` | Inicio (tarjetas), Programas |
| `/api/seccion-institucionales?populate=items` | `getInstitucional()` | Inicio (misión/visión, metodología), Nosotros, Proyectos (trayectoria) |
| `/api/items-institucionales?populate=*` | `getInstitucional()` (completa secciones sin ítems) | ídem |
| `/api/proyectos?populate=*` | `getProyectos()` | Inicio, Programas y proyectos, Historial |
| `/api/configuracion-sitio?populate=*` | `getSitio()` | Barra superior, header, footer, Nosotros, Transparencia, Contacto |
| `/api/imagenes?populate=*&sort=orden:asc` | `getImagenes()` | Portada y Nosotros (solo imágenes consentidas) |
| `/api/aliados?populate=*&sort=orden` | `getAliados()` | Aliados y portada |
| `/api/voluntarios?populate=*&sort=orden` | `getVoluntarios()` | Voluntariado y vínculos con centros/aliados |
| `/api/documentos?populate=*&sort=anio:desc` | `getDocumentos()` | Transparencia |
| `/api/financiadores?populate=*&sort=orden` | `getFinanciadores()` | Aliados |
| `/api/noticias?populate=*&sort=fecha_publicacion:desc` | `getNoticias()` | Noticias, talleres, actividades, portada y detalle |
| `POST /api/mensajes-contacto` | Formulario con `{ data: ... }` | Contacto |
| `POST /api/suscriptores-boletin` | Formulario con `{ data: { correo } }` | Pie de página |

Se añade `pagination[pageSize]=100` (el máximo que permite `config/api.js`) para no perder registros más allá de 25. La página es estática; después de publicar contenido nuevo en Strapi hay que reconstruir el sitio para actualizarlo.

Uso dentro de una página (ejemplo real de `src/pages/programas.astro`):
```astro
---
import { getProgramas } from '../lib/api/programas';
const programas = await getProgramas();      // se ejecuta en el servidor / build
---
{programas.map((p) => <h2>{p.nombre}</h2>)}
```
Reglas que el frontend deriva (porque el modelo no tiene esos campos): color/ícono del programa por `orden`; "Recientes" = `anio_inicio` en los últimos 5 años; chip de estado por `estado`; "líneas de acción" del Programa 4 = viñetas que empiezan en **negrita**.

## 5. Probar cada página
`npm run dev` y abrir: `/` · `/nosotros` · `/programas` (incluye proyectos) · `/proyectos` (historial) · `/aliados` · `/voluntarios` · `/noticias` · `/transparencia` · `/contacto`.
- Responsive: DevTools → 1440 / 768 / 390 px. En móvil: menú hamburguesa, barra fija "Escríbenos / Súmate".
- Accesibilidad: A− / A / A+ y Alto contraste (se recuerdan al recargar), teclado (Tab) y "Saltar al contenido".
- Proyectos: buscador y filtros Todos/Recientes/Histórico. Aliados: filtro por municipio. Transparencia: buscador, año, categorías. Contacto: validación del formulario.
- Datos de Strapi: cambia un texto en el panel → `Ctrl+C` no hace falta; en `dev` se refleja al recargar.
- Build: `npm run build && npm run preview` (genera `dist/`; en producción se debe reconstruir cuando cambie el contenido, p. ej. con un webhook de Strapi).

## 6. Subir los cambios
```bash
git status                        # solo debe aparecer frontend-astro/ (NO .env, NO node_modules, NO dist)
git add frontend-astro
git commit -m "feat: frontend Astro (inicio, nosotros, programas, proyectos, aliados, transparencia, contacto)"
git push -u origin feat/astro-frontend
```
Luego abre el Pull Request hacia `dev`. No agregues `package-lock.json`, `cms-strapi/types/generated` ni archivos `.env`.

## 7. Pendientes / decisiones abiertas
Ver `docs/PEDIDO-BACKEND.md` y la lista de confirmaciones con diseño que acompaña la entrega.
