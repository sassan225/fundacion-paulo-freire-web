// Estilos extra del panel con los colores y las letras de la Fundación.
// Los colores principales los pone el tema (colores-tema.js). Aquí van los detalles:
// letras, casillas más claras, animaciones, ayuda flotante y la pantalla de entrada.
// Todo se adapta solo al modo claro y al modo oscuro (<html data-fpf-modo="claro|oscuro">).

const estilos = `
/* ---------- Colores propios de cada modo ---------- */
:root, html[data-fpf-modo='claro'] {
  --fpf-acento: #6e3fb0;
  --fpf-acento-fuerte: #55308c;
  --fpf-acento-suave: #f3edfb;
  --fpf-superficie: #ffffff;
  --fpf-texto: #1b1a1f;
  --fpf-texto-suave: #5e5b68;
  --fpf-borde-campo: #9a86bd;
  --fpf-fondo-campo: #ffffff;
  --fpf-hover-fila: #f3edfb;
  --fpf-sombra: rgba(46, 26, 77, .22);
  --fpf-placeholder: #8a8594;
  --fpf-aviso: #fbf3e8;
}
html[data-fpf-modo='oscuro'] {
  --fpf-acento: #b99aea;
  --fpf-acento-fuerte: #cdb6f2;
  --fpf-acento-suave: #3a2268;
  --fpf-superficie: #241438;
  --fpf-texto: #f6f2fa;
  --fpf-texto-suave: #c4b8d9;
  --fpf-borde-campo: #7c68a8;
  --fpf-fondo-campo: #1a0f2b;
  --fpf-hover-fila: #3a2268;
  --fpf-sombra: rgba(0, 0, 0, .5);
  --fpf-placeholder: #a99bc4;
  --fpf-aviso: #33204f;
}
:root {
  --fpf-fuente: 'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif;
  --fpf-fuente-titulo: 'Gluten', 'Trebuchet MS', system-ui, sans-serif;
  --fpf-fuente-mano: 'Caveat', 'Segoe Print', cursive;
}

/* ---------- Letras de la Fundación (menos en el código) ---------- */
#strapi, #strapi *:not(code):not(pre):not(kbd) { font-family: var(--fpf-fuente) !important; }
#strapi h1 { font-family: var(--fpf-fuente-titulo) !important; font-weight: 800; }

/* ---------- Franja de colores arriba, igual que en la página ---------- */
body::before {
  content: ''; position: fixed; inset: 0 0 auto 0; height: 5px; z-index: 2147483000; pointer-events: none;
  background: linear-gradient(90deg, #e23b3b, #f27a1a, #f7c21b, #3fa45b, #16a2b3, #2c4fa3, #6e3fb0, #d6408a);
}
::selection { background: #e4d7f6; color: #2e1a4d; }
input[type='checkbox'], input[type='radio'] { accent-color: var(--fpf-acento); }

/* ---------- Movimiento suave ---------- */
a, button, [role='tab'], [role='menuitem'], [role='combobox'], input, textarea, tbody tr {
  transition: background-color .2s ease, color .2s ease, border-color .2s ease, box-shadow .2s ease, transform .15s ease;
}
button:not(:disabled):active { transform: scale(.97); }
main { animation: fpf-entrada .4s ease both; }
@keyframes fpf-entrada { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* Indicador de foco en el color de la Fundación, sin resaltes amarillos en los formularios. */
:focus-visible { outline: 2px solid var(--fpf-acento) !important; outline-offset: 2px; }
#strapi input[type='search']:focus-visible { outline: none !important; outline-offset: 0 !important; }

/* ---------- Campos claros, espaciados y fáciles de reconocer ---------- */
input[name]:not([type]):not([readonly]),
input[name][type='text']:not([readonly]),
input[name][type='email']:not([readonly]),
input[name][type='url']:not([readonly]),
input[name][type='tel']:not([readonly]),
input[name][type='number']:not([readonly]),
textarea[name]:not([readonly]) {
  border: 2px solid var(--fpf-borde-campo) !important; border-radius: 10px !important; background: var(--fpf-fondo-campo) !important;
  font-size: 16px !important; line-height: 1.5 !important; padding: 12px 14px !important; min-height: 48px; color: var(--fpf-texto);
}
input[name]:not([type]):focus,
input[name][type='text']:focus,
input[name][type='email']:focus,
input[name][type='url']:focus,
input[name][type='tel']:focus,
input[name][type='number']:focus,
textarea[name]:focus {
  border-color: var(--fpf-acento) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fpf-acento) 25%, transparent) !important;
}
textarea[name] { min-height: 120px; }
::placeholder { color: var(--fpf-placeholder) !important; opacity: 1 !important; font-style: normal; }
label { font-weight: 700; }

/* Los selectores y filtros deben destacar del fondo tanto en modo claro como oscuro. */
[role='listbox'] {
  background: var(--fpf-superficie) !important; color: var(--fpf-texto) !important;
  border: 1px solid var(--fpf-borde-campo) !important; border-radius: 12px !important;
  box-shadow: 0 8px 24px var(--fpf-sombra) !important;
}
[role='listbox'] [role='option'] {
  min-height: 40px; background: transparent !important; color: var(--fpf-texto) !important;
}
[role='listbox'] [role='option']:hover,
[role='listbox'] [role='option'][data-highlighted],
[role='listbox'] [role='option'][aria-selected='true'] {
  background: var(--fpf-acento-suave) !important; color: var(--fpf-texto) !important;
}
[role='listbox'] [role='option'][data-fpf-filtro-oculto='si'] { display: none !important; }
[role='dialog'].fpf-filtro-simple [aria-label='Seleccionar filtro'],
[role='dialog'].fpf-filtro-simple button[type='submit'],
[role='dialog'].fpf-filtro-simple [data-fpf-valor-oculto='si'] { display: none !important; }
.fpf-filtro-simple__opciones { display: flex; flex-wrap: wrap; gap: 10px; }
.fpf-filtro-simple__opcion,
.fpf-filtro-simple__select {
  min-height: 44px; padding: 9px 14px; border: 1px solid var(--fpf-borde-campo) !important;
  border-radius: 10px !important; background: var(--fpf-superficie) !important;
  color: var(--fpf-texto) !important; font-size: 15px; font-weight: 700;
}
.fpf-filtro-simple__opcion:hover,
.fpf-filtro-simple__select:focus { background: var(--fpf-acento-suave) !important; }
.fpf-filtro-simple__select { width: 100%; }

.fpf-campo-ayuda {
  display: inline-grid; place-items: center; width: 21px; height: 21px; min-width: 21px; padding: 0;
  margin-left: 7px; border: 1px solid var(--fpf-acento) !important; border-radius: 50% !important;
  background: var(--fpf-acento-suave) !important; color: var(--fpf-acento) !important; font-size: 13px; font-weight: 800;
  line-height: 1; vertical-align: middle; cursor: help; transform: none !important; flex: none;
}
.fpf-campo-ayuda-tooltip {
  position: fixed; z-index: 2147482000; max-width: calc(100vw - 24px);
  max-height: calc(100dvh - 24px); overflow: auto; padding: 10px 12px;
  border: 1px solid var(--fpf-borde-campo); border-radius: 9px;
  background: var(--fpf-superficie); color: var(--fpf-texto);
  box-shadow: 0 6px 18px var(--fpf-sombra); font-size: 14px; font-weight: 400;
  line-height: 1.4; text-align: left; white-space: normal; overflow-wrap: anywhere;
}
.fpf-estado-conexion {
  position: fixed; top: max(16px, env(safe-area-inset-top)); left: 50%; z-index: 2147483001;
  width: min(560px, calc(100vw - 32px)); padding: 14px 18px; transform: translateX(-50%);
  border: 2px solid var(--fpf-borde-campo); border-radius: 12px;
  background: var(--fpf-superficie); color: var(--fpf-texto);
  box-shadow: 0 8px 24px var(--fpf-sombra); font-size: 15px; font-weight: 700; text-align: center;
}
.fpf-estado-conexion[data-estado='sin-conexion'] {
  border-color: #b42318; background: #fff1f0; color: #7a1712;
}
.fpf-estado-conexion[data-estado='restablecida'] {
  border-color: #27864a; background: #effaf2; color: #155b2c;
}
input[aria-invalid='true'] {
  border-color: #b42318 !important; box-shadow: 0 0 0 2px rgba(180, 35, 24, .2) !important;
}

/* Botones con esquinas suaves (los de tipo casilla, pestaña o lista quedan igual) */
button:not([role]):not([class*='fpf']) { border-radius: 12px; }

/* Los nombres largos de las colecciones se leen en varias líneas, sin recortarse. */
a[href*='/content-manager/collection-types/'] {
  height: auto !important; min-height: 40px; white-space: normal !important;
}
a[href*='/content-manager/collection-types/'] * {
  max-width: 100%; overflow: visible !important; overflow-wrap: anywhere;
  text-overflow: clip !important; white-space: normal !important;
}

/* ---------- Listas: al pasar el mouse el texto sigue leyéndose ---------- */
tbody tr:hover, tbody tr:hover td { background-color: var(--fpf-hover-fila) !important; }
tbody tr:hover, tbody tr:hover * { color: var(--fpf-texto) !important; }
tbody tr:hover a { color: var(--fpf-acento) !important; }

/* ---------- Pantalla de entrada (login) ---------- */
html[data-fpf-pagina='entrada'] body {
  background:
    radial-gradient(circle at 12% 18%, color-mix(in srgb, var(--fpf-acento) 22%, transparent) 0, transparent 42%),
    radial-gradient(circle at 88% 82%, rgba(242, 122, 26, .16) 0, transparent 42%),
    var(--fpf-superficie) !important;
  background-attachment: fixed !important; background-repeat: no-repeat !important;
}
html[data-fpf-pagina='entrada'] #strapi,
html[data-fpf-pagina='entrada'] #strapi > div,
html[data-fpf-pagina='entrada'] #strapi > div > div { background: transparent !important; }
#strapi { position: relative; z-index: 1; padding-bottom: 80px; }
html[data-fpf-pagina='entrada'] main img { border-radius: 50%; box-shadow: 0 10px 30px var(--fpf-sombra); animation: fpf-aparecer .7s ease both; }
@keyframes fpf-aparecer { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: none; } }

/* Hojas de colores que flotan de fondo (solo en la entrada) */
.fpf-hojas { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; display: none; }
html[data-fpf-pagina='entrada'] .fpf-hojas { display: block; }
.fpf-hojas span {
  position: absolute; width: var(--t); height: calc(var(--t) * 2.3); background: var(--c); opacity: .85;
  border-radius: 100% 0 100% 0; rotate: var(--r); animation: fpf-flotar var(--d) ease-in-out infinite alternate;
}
@keyframes fpf-flotar { from { translate: 0 0; } to { translate: 0 -24px; } }
@media (max-width: 700px) {
  .fpf-hojas span { --t: 22px !important; opacity: .6; }
  .fpf-hojas span:nth-child(n + 5) { display: none; }
}

/* ---------- Botones de modo y ayuda: junto al menú, sin tapar el contenido ---------- */
.fpf-flotante {
  position: fixed; left: auto; right: max(16px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom)); z-index: 1100;
  display: flex; flex-direction: column-reverse; align-items: center; gap: 10px;
}
.fpf-flotante button, .fpf-ayuda__panel, .fpf-ayuda__panel * { font-family: var(--fpf-fuente); }
.fpf-menu-toggle {
  position: fixed; z-index: 1200; display: grid; place-items: center; width: 40px; height: 40px; max-width: none !important;
  padding: 0; border: 1px solid var(--fpf-borde-campo) !important; border-radius: 12px !important; font-size: 0; touch-action: manipulation;
  background: var(--fpf-superficie) !important; color: var(--fpf-texto) !important;
  box-shadow: 0 2px 8px var(--fpf-sombra); line-height: 1; cursor: pointer;
}
.fpf-menu-toggle svg { display: block; width: 20px; height: 20px; }
.fpf-menu-toggle:hover { background: var(--fpf-acento-suave) !important; }
[data-fpf-menu-contenido='si'] ul,
[data-fpf-menu-contenido='si'] li { list-style: none !important; }
[data-fpf-menu-contenido='si'] ul { padding-inline-start: 0 !important; }
.fpf-menu-paginas {
  display: block !important; visibility: visible !important; opacity: 1 !important;
  width: 100%; padding: 8px 0;
}
.fpf-menu-paginas__grupo {
  display: block; margin: 5px 8px; overflow: hidden;
  border: 1px solid var(--fpf-borde-campo); border-radius: 10px;
  background: var(--fpf-superficie);
}
.fpf-menu-paginas__grupo[hidden],
[data-fpf-menu-original-oculto='si'],
[data-fpf-menu-original-titulo='si'] { display: none !important; }
.fpf-menu-paginas__grupo > summary {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 42px;
  padding: 9px 12px; border-left: 4px solid var(--fpf-acento);
  color: var(--fpf-texto); font-weight: 700;
  cursor: pointer; list-style: none;
}
.fpf-menu-paginas__grupo > summary::-webkit-details-marker { display: none; }
.fpf-menu-paginas__grupo > summary::after { content: '+'; color: var(--fpf-acento); font-size: 19px; line-height: 1; }
.fpf-menu-paginas__grupo[open] > summary::after { content: '−'; }
.fpf-menu-paginas__grupo > summary:hover { background: var(--fpf-acento-suave); }
.fpf-menu-paginas__grupo ul {
  display: block; margin: 0; padding: 2px 8px 8px 12px !important;
  list-style: none !important;
}
.fpf-menu-paginas__grupo li {
  display: block; margin: 3px 0; padding: 0; list-style: none !important; list-style-type: none !important;
}
.fpf-menu-paginas__grupo a {
  display: block; min-height: 40px; padding: 9px 10px; border-radius: 8px;
  color: var(--fpf-texto); line-height: 1.35; text-decoration: none;
}
.fpf-menu-paginas__grupo a:hover,
.fpf-menu-paginas__grupo a[aria-current='page'] {
  background: var(--fpf-acento-suave); color: var(--fpf-acento-fuerte) !important;
}
.fpf-destino-foto {
  display: block; width: 100%; min-height: 48px; margin-top: 8px; padding: 10px 14px;
  border: 2px solid var(--fpf-borde-campo) !important; border-radius: 10px !important;
  background: var(--fpf-fondo-campo) !important; color: var(--fpf-texto) !important;
  font-size: 16px; line-height: 1.4;
}
.fpf-destino-foto:focus-visible { outline: 2px solid var(--fpf-acento) !important; outline-offset: 2px; }
.fpf-modo, .fpf-ayuda__boton {
  position: relative; display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; padding: 0;
  border-radius: 50%; cursor: pointer; font-size: 15px; font-weight: 700; line-height: 1; box-shadow: 0 6px 16px var(--fpf-sombra);
}
.fpf-modo { background: var(--fpf-superficie); color: var(--fpf-texto); border: 2px solid var(--fpf-acento); }
.fpf-modo:hover { background: var(--fpf-acento-suave); transform: scale(1.1) rotate(12deg); }
.fpf-modo__icono { display: grid; place-items: center; color: var(--fpf-acento); }
.fpf-ayuda__boton { border: 0; background: #6e3fb0; color: #fff; animation: fpf-brillo 1.8s ease-in-out infinite; }
.fpf-ayuda__boton:hover { background: #55308c; transform: scale(1.1); }
.fpf-ayuda__boton[aria-expanded='true'] { animation: none; }
.fpf-ayuda__boton[aria-expanded='true'] .fpf-ayuda__texto { display: none; }
.fpf-ayuda__signo {
  display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%;
  background: #f7c21b; color: #2e1a4d; font-size: 20px; font-weight: 800;
}
/* Los nombres salen en una burbuja al lado del botón */
.fpf-modo__texto, .fpf-ayuda__texto {
  position: absolute; right: calc(100% + 12px); top: 50%; translate: 6px -50%; white-space: nowrap; pointer-events: none;
  padding: 8px 14px; border-radius: 999px; background: #2e1a4d; color: #fff; font-size: 14px; font-weight: 700;
  opacity: 0; transition: opacity .2s ease, translate .2s ease;
}
.fpf-modo:hover .fpf-modo__texto, .fpf-modo:focus-visible .fpf-modo__texto { opacity: 1; translate: 0 -50%; }
/* Al entrar, la burbuja de ayuda se muestra unos segundos para que se note */
.fpf-ayuda__texto { animation: none; background: #6e3fb0; opacity: 0; translate: 6px -50%; }
.fpf-ayuda__texto[data-visible='true'] { opacity: 1; translate: 0 -50%; animation: fpf-burbuja 7s ease both; }
@keyframes fpf-burbuja { 0%, 100% { opacity: 0; translate: 6px -50%; } 10%, 85% { opacity: 1; translate: 0 -50%; } }
/* Luz que parpadea para llamar la atención */
@keyframes fpf-brillo {
  0%, 100% { box-shadow: 0 6px 16px var(--fpf-sombra), 0 0 0 0 rgba(247,194,27,.75), 0 0 10px 2px rgba(247,194,27,.5); }
  50% { box-shadow: 0 6px 16px var(--fpf-sombra), 0 0 0 11px rgba(247,194,27,0), 0 0 22px 6px rgba(247,194,27,.9); }
}

/* Cambio de modo con colores que se mezclan suave */
html.fpf-cambiando *, html.fpf-cambiando *::before, html.fpf-cambiando *::after {
  transition: background-color .45s ease, color .45s ease, border-color .45s ease, fill .45s ease !important;
}

/* ---------- Botones de colores según lo que hacen ---------- */
button[data-fpf-accion]:not(:disabled), a[data-fpf-accion] { color: #fff !important; border-color: transparent !important; }
button[data-fpf-accion] *, a[data-fpf-accion] * { color: inherit !important; }
button[data-fpf-accion] svg { color: inherit; fill: currentColor; }
button[data-fpf-accion='publicar']:not(:disabled) { background: #2f8a4a !important; }
button[data-fpf-accion='publicar']:not(:disabled):hover { background: #256f3b !important; }
button[data-fpf-accion='guardar']:not(:disabled) { background: #6e3fb0 !important; }
button[data-fpf-accion='guardar']:not(:disabled):hover { background: #55308c !important; }
button[data-fpf-accion='crear']:not(:disabled), a[data-fpf-accion='crear'] { background: #0f8896 !important; }
button[data-fpf-accion='crear']:not(:disabled):hover, a[data-fpf-accion='crear']:hover { background: #0b6b77 !important; }
button[data-fpf-accion='despublicar']:not(:disabled) { background: #d9690f !important; }
button[data-fpf-accion='despublicar']:not(:disabled):hover { background: #b2550b !important; }
button[data-fpf-accion='borrar']:not(:disabled) { background: #d12f2f !important; }
button[data-fpf-accion='borrar']:not(:disabled):hover { background: #aa2424 !important; }
button[data-fpf-accion]:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 8px 18px var(--fpf-sombra); }
/* Cancelar y volver quedan tranquilos, sin color fuerte */
button[data-fpf-accion='cancelar']:not(:disabled) {
  background: var(--fpf-superficie) !important; color: var(--fpf-texto) !important;
  border: 2px solid var(--fpf-borde-campo) !important; box-shadow: 0 2px 6px var(--fpf-sombra) !important;
}
button[data-fpf-accion='cancelar']:not(:disabled):hover { background: var(--fpf-acento-suave) !important; color: var(--fpf-texto) !important; }

/* ---------- Panel de ayuda ---------- */
.fpf-ayuda__panel {
  position: fixed; left: auto; right: 18px; bottom: 76px; z-index: 1100; width: min(420px, calc(100vw - 36px));
  max-height: min(640px, calc(100dvh - 110px)); overflow: auto; background: var(--fpf-superficie); color: var(--fpf-texto);
  border-radius: 22px; box-shadow: 0 24px 60px var(--fpf-sombra);
  opacity: 0; visibility: hidden; transform: translateY(14px) scale(.97); transform-origin: bottom right;
  transition: opacity .25s ease, transform .25s ease, visibility .25s;
}
.fpf-ayuda__panel[data-abierto='true'] { opacity: 1; visibility: visible; transform: none; }
.fpf-ayuda__franja { height: 8px; background: linear-gradient(90deg, #e23b3b, #f27a1a, #f7c21b, #3fa45b, #16a2b3, #2c4fa3, #6e3fb0, #d6408a); }
.fpf-ayuda__cabeza { padding: 18px 24px 0; }
.fpf-ayuda__mano { margin: 0; color: var(--fpf-acento); font-family: var(--fpf-fuente-mano) !important; font-size: 22px; font-weight: 600; }
.fpf-ayuda__titulo { margin: 0; font-family: var(--fpf-fuente-titulo) !important; font-size: 26px; font-weight: 800; line-height: 1.15; color: var(--fpf-texto); }
.fpf-ayuda__seccion { margin: 14px 24px 0; padding: 16px 18px; border-radius: 16px; background: var(--fpf-acento-suave); }
.fpf-ayuda__donde { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--fpf-texto-suave); }
.fpf-ayuda__nombre { margin: 2px 0 6px; font-size: 21px; font-weight: 800; color: var(--fpf-texto); }
.fpf-ayuda__sirve { margin: 0 0 10px; font-size: 16px; line-height: 1.45; }
.fpf-ayuda__etiqueta { margin: 0 0 4px; font-size: 14px; font-weight: 800; color: var(--fpf-acento); }
.fpf-ayuda__puedes { margin: 0 0 10px; padding-left: 20px; list-style: disc; font-size: 15.5px; line-height: 1.5; }
.fpf-ayuda__sevee { margin: 0; font-size: 15px; line-height: 1.45; color: var(--fpf-texto-suave); }
.fpf-ayuda__sevee strong { color: var(--fpf-texto); }
.fpf-ayuda__subtitulo { margin: 20px 24px 0; font-size: 17px; font-weight: 800; }
.fpf-ayuda__pasos { list-style: none; margin: 4px 0 0; padding: 0 24px; }
.fpf-ayuda__paso { display: flex; gap: 14px; padding: 12px 0; opacity: 0; animation: fpf-paso .4s ease both; }
.fpf-ayuda__paso + .fpf-ayuda__paso { border-top: 1px solid var(--fpf-borde-campo); }
.fpf-ayuda__panel[data-abierto='true'] .fpf-ayuda__paso { animation-delay: calc(var(--n) * 70ms + 120ms); }
@keyframes fpf-paso { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
.fpf-ayuda__numero {
  flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%;
  border: 2px solid var(--c); background: color-mix(in srgb, var(--c) 22%, transparent);
  font-weight: 800; font-size: 17px; color: var(--fpf-texto);
}
.fpf-ayuda__paso h4 { margin: 0 0 2px; font-size: 17px; font-weight: 700; line-height: 1.25; }
.fpf-ayuda__paso p { margin: 0; font-size: 15.5px; line-height: 1.45; color: var(--fpf-texto-suave); }
.fpf-ayuda__aviso { margin: 8px 24px 0; padding: 14px 16px; border-radius: 14px; background: var(--fpf-aviso); font-size: 15.5px; line-height: 1.45; }
.fpf-ayuda__cerrar {
  display: block; margin: 16px 24px 22px; width: calc(100% - 48px); height: 48px; border: 0; border-radius: 999px;
  background: #6e3fb0; color: #fff; font-size: 16px; font-weight: 700; cursor: pointer;
}
.fpf-ayuda__cerrar:hover { background: #55308c; }
html[data-fpf-pagina='entrada'] .fpf-flotante, html[data-fpf-pagina='entrada'] .fpf-ayuda__panel { display: none; }
body:has([role='dialog']:not(.fpf-ayuda__panel)) .fpf-flotante,
body:has([role='dialog']:not(.fpf-ayuda__panel)) .fpf-ayuda__panel[data-abierto='true'] {
  visibility: hidden; pointer-events: none;
}

/* Celulares y tabletas: se conserva espacio para los controles y la barra de acciones. */
@media (max-width: 1023px) {
  .fpf-flotante {
    top: max(12px, env(safe-area-inset-top)); right: max(72px, calc(env(safe-area-inset-right) + 72px));
    bottom: auto; flex-direction: row; gap: 8px;
  }
  .fpf-menu-toggle { display: none !important; }
  .fpf-modo__texto { display: none; }
  #strapi { padding-bottom: 72px; }
  .fpf-ayuda__panel {
    left: 12px; right: 12px; top: max(64px, calc(env(safe-area-inset-top) + 58px)); bottom: auto;
    width: auto; max-height: calc(100dvh - 160px); transform-origin: top right;
  }
  .fpf-ayuda__titulo { font-size: 23px; }
}
html[data-fpf-menu-contenido-oculto='si'] [data-fpf-menu-contenido='si'] { display: none !important; }
html[data-fpf-menu-contenido-oculto='si'] #strapi main { padding-top: 46px; }
/* Ninguna letra se monta sobre otra */
h1, h2, h3, label, td, th { overflow-wrap: anywhere; }
@media (max-width: 600px) {
  main h1 { font-size: 26px !important; line-height: 1.2 !important; }
  button { max-width: 100%; }
}
/* Casillas: el texto de ayuda se corta con "…" en vez de pisar las flechitas, y los números dejan sitio */
input[name]::placeholder { text-overflow: ellipsis; }
input[type='number'][name] { padding-right: 36px !important; }

/* ---------- Opciones técnicas escondidas ---------- */
[data-fpf-oculto='si'] { display: none !important; }

/* ---------- Notas cortas debajo de los campos ---------- */
.fpf-nota {
  margin: 6px 0 0; padding: 8px 12px; border-radius: 10px; font-size: 14px; line-height: 1.4;
  background: var(--fpf-aviso); color: var(--fpf-texto); border-left: 4px solid #f7c21b;
}
.fpf-colores__titulo { margin: 0 0 8px; color: var(--fpf-texto); font-size: 14px; font-weight: 700; }

/* ---------- Selector de colores ---------- */
#strapi input[name='color'].fpf-color-original { display: none !important; }
.fpf-color-field {
  border: 0 !important; outline: 0 !important; box-shadow: none !important; background: transparent !important;
}
.fpf-colores {
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; width: 100%; min-width: 0;
  padding: 8px 0 2px; border: 0 !important; outline: 0 !important; background: transparent !important; box-shadow: none !important;
}
.fpf-colores__fila {
  display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
  width: 100%; max-width: 100%; min-width: 0;
}
.fpf-colores__personalizado {
  display: grid; grid-template-columns: minmax(0, 1fr) 48px; align-items: center; gap: 10px;
  width: 100%; max-width: 100%; min-width: 0; color: var(--fpf-texto); font-size: 14px; font-weight: 700;
}
.fpf-colores__rueda {
  display: grid; place-items: center; width: 48px; height: 48px; padding: 0 !important;
  border: 0 !important; border-radius: 50% !important;
  background: conic-gradient(#e23b3b, #f27a1a, #f7c21b, #3fa45b, #16a2b3, #2c4fa3, #6e3fb0, #d6408a, #e23b3b) !important;
  cursor: pointer;
}
.fpf-colores__rueda::after {
  content: ''; width: 20px; height: 20px; border: 3px solid #fff; border-radius: 50%;
  background: var(--color-elegido); box-shadow: 0 1px 5px var(--fpf-sombra);
}
.fpf-colores__rueda:disabled { opacity: .5; cursor: not-allowed; }
.fpf-colores__selector-nativo {
  position: absolute !important; width: 1px !important; height: 1px !important; padding: 0 !important;
  margin: -1px !important; overflow: hidden !important; clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important; opacity: 0 !important; pointer-events: none !important;
}
.fpf-color {
  justify-self: start; width: 34px; height: 34px; padding: 0; border-radius: 50%; cursor: pointer; background: var(--c);
  border: 3px solid var(--fpf-superficie); box-shadow: 0 0 0 2px var(--fpf-borde-campo); position: relative;
  transition: transform .15s ease, box-shadow .15s ease;
}
.fpf-color:hover:not(:disabled) { transform: scale(1.15); box-shadow: 0 0 0 3px var(--c), 0 6px 14px var(--fpf-sombra); }
.fpf-color[aria-pressed='true'] { transform: scale(1.04); box-shadow: 0 0 0 3px var(--fpf-acento), 0 4px 10px var(--fpf-sombra); }
.fpf-color[aria-pressed='true']::after {
  content: ''; position: absolute; left: 9px; top: 4px; width: 7px; height: 14px; border: solid #fff; border-width: 0 3px 3px 0;
  rotate: 45deg; filter: drop-shadow(0 1px 1px rgba(0,0,0,.5));
}
.fpf-color:disabled { opacity: .5; cursor: not-allowed; }
.fpf-colores__leyenda { margin: 8px 0 0; font-size: 14px; color: var(--fpf-texto-suave); }
@media (max-width: 480px) {
  .fpf-flotante { right: max(54px, calc(env(safe-area-inset-right) + 54px)); gap: 4px; }
  .fpf-modo, .fpf-ayuda__boton { width: 34px; height: 34px; }
  .fpf-ayuda__signo { width: 26px; height: 26px; }
  .fpf-colores__fila { gap: 8px; }
  .fpf-color { width: 30px; height: 30px; }
}
@media (max-width: 400px) {
  .fpf-flotante {
    top: max(0px, env(safe-area-inset-top)); right: max(52px, calc(env(safe-area-inset-right) + 52px));
    flex-direction: column; gap: 1px;
  }
  .fpf-modo, .fpf-ayuda__boton { width: 32px; height: 32px; }
  .fpf-ayuda__signo { width: 26px; height: 26px; font-size: 17px; }
  .fpf-modo:hover, .fpf-ayuda__boton:hover { transform: none; }
  .fpf-menu-toggle { width: 32px; height: 32px; border-radius: 10px !important; }
}

/* ---------- Avisos de arriba (guardado, errores) ---------- */
[data-sonner-toaster] { --offset-top: 76px !important; --width: min(440px, calc(100vw - 32px)) !important; }
[data-sonner-toast] {
  background: var(--fpf-superficie) !important; color: var(--fpf-texto) !important;
  border: 2px solid var(--fpf-borde-campo) !important; border-left-width: 8px !important;
  border-radius: 14px !important; box-shadow: 0 14px 34px var(--fpf-sombra) !important; padding: 0 !important;
}
[data-sonner-toast] div { background: transparent !important; border: 0 !important; box-shadow: none !important; }
[data-sonner-toast] p, [data-sonner-toast] span, [data-sonner-toast] [role='alert'] { color: var(--fpf-texto) !important; font-size: 15.5px !important; line-height: 1.4 !important; }
[data-sonner-toast] svg { flex: none; }
[data-sonner-toast][data-fpf-aviso='error'] { border-color: #e23b3b !important; }
[data-sonner-toast][data-fpf-aviso='error'] svg { color: #e23b3b !important; }
[data-sonner-toast][data-fpf-aviso='ok'] { border-color: #3fa45b !important; }
[data-sonner-toast][data-fpf-aviso='ok'] svg { color: #3fa45b !important; }
[data-sonner-toast][data-fpf-aviso='info'] { border-color: #16a2b3 !important; }
[data-sonner-toast] button,
[role='dialog'] button[aria-label='Cerrar'],
[role='dialog'] button[aria-label='Close'] {
  display: inline-grid !important; place-items: center !important; width: 30px !important; height: 30px !important; min-width: 30px !important;
  padding: 4px !important; border-radius: 50% !important; background: var(--fpf-superficie) !important; color: var(--fpf-texto) !important;
  border: 1px solid var(--fpf-borde-campo) !important; box-shadow: 0 2px 6px var(--fpf-sombra) !important;
}
[data-sonner-toast] button svg { color: var(--fpf-texto) !important; }
[data-sonner-toast] button:hover,
[role='dialog'] button[aria-label='Cerrar']:hover,
[role='dialog'] button[aria-label='Close']:hover {
  background: var(--fpf-acento-suave) !important;
}

/* Para quien prefiere menos movimiento */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .fpf-ayuda__paso { opacity: 1; }
}
`;

// Las letras se piden una por una: si una falla, las otras siguen funcionando.
const letrasDeGoogle = [
  'Atkinson+Hyperlegible+Next:wght@400;700',
  'Gluten:wght@600;800',
  'Caveat:wght@600',
];

// Pone los estilos y las letras en la página (solo una vez)
export function aplicarEstilos() {
  if (document.getElementById('fpf-estilos')) return;

  letrasDeGoogle.forEach((familia) => {
    const enlace = document.createElement('link');
    enlace.rel = 'stylesheet';
    enlace.href = `https://fonts.googleapis.com/css2?family=${familia}&display=swap`;
    document.head.appendChild(enlace);
  });

  const etiquetaEstilos = document.createElement('style');
  etiquetaEstilos.id = 'fpf-estilos';
  etiquetaEstilos.textContent = estilos;
  document.head.appendChild(etiquetaEstilos);
}
