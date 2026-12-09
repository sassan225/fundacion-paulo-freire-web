# Pedido al compañero de backend (Strapi)

Hola. Para terminar el frontend necesito lo siguiente. Todo lo marcado **[bloquea]** es porque el diseño lo muestra y hoy no existe en Strapi.

## 0. Antes de nada
1. **Rama:** mi rama `feat/astro-frontend` no incluye los modelos `programa`, `seccion-institucional` e `item-institucional` (están en `origin/main`, PR #1). Voy a hacer merge de `origin/main`. Confirma que `main` (o `dev`) es la rama base correcta.
2. **Permisos públicos [bloquea]:** en *Settings → Users & Permissions → Roles → Public* activar `find` y `findOne` en: Programa, Proyecto, Seccion Institucional, Item Institucional y `find` en Configuracion Sitio. (Alternativa: darme un API Token de solo lectura.)
3. **Publicar contenido:** todos los tipos tienen *Draft & Publish*; los registros deben estar **Publicados**.
4. Confirmar que `Configuracion Sitio` tiene su registro creado y publicado.

## 1. Secciones institucionales — necesito los `slug` reales
El frontend busca las secciones por `slug`. Dime cuáles existen (o créalas) con estos contenidos:

| Qué muestra el sitio | slug esperado | `contenido` | `items` (titulo / descripcion / orden) |
|---|---|---|---|
| Historia ("Transformar la realidad desde la base") | `historia` | 2 párrafos | — |
| Misión | `mision` | texto | — |
| Visión | `vision` | texto | — |
| Objetivo estratégico | `objetivo-estrategico` | texto | — |
| Objetivos específicos | `objetivos-especificos` | — | 4 ítems (nombre del programa / objetivo) |
| 7 principios | `principios` | subtítulo "Del diálogo de saberes…" | 7 ítems, `orden` 1–7 |
| 4 políticas de acción | `politicas` | subtítulo | 4 ítems |
| Nuestras fortalezas | `fortalezas` | párrafo del equipo | 4 ítems |
| Comunidades de Diálogo (3 pasos) | `metodologia` | subtítulo | 3 ítems |
| Trayectoria (línea de tiempo) | `trayectoria` | — | 6 ítems: titulo = año ("2002", "Próximo"), descripcion = hito |

Si los slugs son otros no pasa nada: se ajustan en `src/config/site.ts` (`SECCIONES`). Corre `npm run check:api` y te muestra los reales.

## 2. Campo nuevo en `item-institucional`
- **`lema`** (string, opcional): frase manuscrita de cada política ("Que la gente decida.", "Aprender cuestionando.", "Nadie se queda atrás.", "Aprender en diversidad."). El frontend ya lo lee si existe.

## 3. Programas: cómo cargar `acciones_clave` (campo blocks)
- Programas 1–3: **una lista con viñetas** (una acción por viñeta).
- Programa 4 ("4 líneas de acción"): una lista donde **cada viñeta empieza con el título en negrita** y sigue la descripción. Ej.: **Apoyo a Familias y Comunidad** Talleres para familias y campañas de sensibilización.
- `orden` debe ser 1, 2, 3, 4 (define color e ícono).
- El modelo no tiene **imagen** del programa: ver punto 5.

## 4. Colecciones nuevas **[bloquea]** (el diseño las muestra y no hay endpoint)
1. **Aliado** — nombre, logo (media), zona (ej. "Zona Los Andes"), municipio (enum: La Paz | El Alto | Coroico | Copacabana), convenio_vigente (boolean), orden. → página Aliados y logos de Inicio.
2. **Documento** — titulo, detalle, categoria (enum: institucional | informes | financiero), anio (int), archivo (media PDF), publicado. → página Transparencia.
3. **Financiador** (o campo en Aliado) — nombre, color. → "Han confiado en nuestro trabajo".
4. **Mensaje de contacto** — nombre, correo, telefono, motivo (Voluntariado | Donaciones | Alianzas), mensaje, aceptó_privacidad; con permiso público de `create` (y límite de tasa). → formulario de Contacto.
5. **Suscriptor boletín** — correo; permiso público de `create`. → pie de página.

## 5. Imágenes (la ruta que quedaste en avisarme)
Necesito: foto por programa (4), foto de "Quiénes somos", galería "memoria fotográfica" (4 fotos con pie de foto) y logos. Indica el endpoint y la estructura (¿una colección "imagen" con `categoria`/`orden`/`pie`?).

## 6. Configuración del sitio — campos que faltan
`configuracion-sitio` hoy tiene: nombre_institucion, sigla, sede_central, correo, telefono, nit, logo. El diseño además usa: **facebook (URL), instagram (URL), horario de atención, dirección corta de la barra superior**. Hoy están fijos en `src/config/site.ts`.
