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

/* Anillo amarillo bien visible al moverse con el teclado */
:focus-visible { outline: 3px solid #f7c21b !important; outline-offset: 2px; }

/* ---------- Casillas de texto más claras y fáciles de ver ---------- */
*:has(> input[name]:not([type='checkbox']):not([type='radio']):not([type='hidden']):not([type='file']):not([type='search'])),
*:has(> textarea[name]) {
  border: 2px solid var(--fpf-borde-campo) !important;
  border-radius: 12px !important;
  background: var(--fpf-fondo-campo) !important;
}
*:has(> input[name]):focus-within, *:has(> textarea[name]):focus-within {
  border-color: var(--fpf-acento) !important;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--fpf-acento) 25%, transparent) !important;
}
input[name]:not([type='checkbox']):not([type='radio']):not([type='file']):not([type='search']), textarea[name] {
  font-size: 16px !important; line-height: 1.5 !important; padding: 12px 14px !important; min-height: 48px; color: var(--fpf-texto);
}
textarea[name] { min-height: 120px; }
::placeholder { color: var(--fpf-placeholder) !important; opacity: 1 !important; font-style: normal; }
[role='combobox'] { border-radius: 12px !important; min-height: 48px; border-width: 2px !important; }
label { font-weight: 700; }

/* Botones con esquinas suaves (los de tipo casilla, pestaña o lista quedan igual) */
button:not([role]):not([class*='fpf']) { border-radius: 12px; }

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
#strapi { position: relative; z-index: 1; }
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

/* ---------- Botones de abajo a la derecha: modo y ayuda ---------- */
.fpf-flotante { position: fixed; right: 20px; bottom: 20px; z-index: 2147482000; display: flex; align-items: center; gap: 10px; }
.fpf-flotante button, .fpf-ayuda__panel, .fpf-ayuda__panel * { font-family: var(--fpf-fuente); }
.fpf-modo, .fpf-ayuda__boton {
  display: inline-flex; align-items: center; gap: 10px; height: 52px; border-radius: 999px; cursor: pointer;
  font-size: 16px; font-weight: 700; line-height: 1; box-shadow: 0 10px 28px var(--fpf-sombra);
}
.fpf-modo {
  padding: 0 18px; background: var(--fpf-superficie); color: var(--fpf-texto); border: 2px solid var(--fpf-acento);
}
.fpf-modo:hover { background: var(--fpf-acento-suave); transform: translateY(-2px); }
.fpf-modo__icono { display: grid; place-items: center; color: var(--fpf-acento); }
.fpf-ayuda__boton {
  padding: 0 22px 0 8px; border: 0; background: #6e3fb0; color: #fff;
  animation: fpf-latido 2.6s ease-out 1.5s 3;
}
.fpf-ayuda__boton:hover { background: #55308c; transform: translateY(-2px); }
.fpf-ayuda__signo {
  display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%;
  background: #f7c21b; color: #2e1a4d; font-size: 22px; font-weight: 800;
}
@keyframes fpf-latido { 0% { box-shadow: 0 10px 28px var(--fpf-sombra), 0 0 0 0 rgba(110,63,176,.55); } 70%, 100% { box-shadow: 0 10px 28px var(--fpf-sombra), 0 0 0 18px rgba(110,63,176,0); } }

/* ---------- Panel de ayuda ---------- */
.fpf-ayuda__panel {
  position: fixed; right: 20px; bottom: 88px; z-index: 2147482000; width: min(420px, calc(100vw - 32px));
  max-height: min(640px, calc(100vh - 112px)); overflow: auto; background: var(--fpf-superficie); color: var(--fpf-texto);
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

@media (max-width: 600px) {
  .fpf-flotante { right: 12px; bottom: 12px; gap: 8px; }
  .fpf-modo, .fpf-ayuda__boton { height: 48px; font-size: 15px; }
  .fpf-modo { padding: 0 14px; }
  .fpf-modo__texto { display: none; }
  .fpf-ayuda__panel { right: 12px; left: 12px; bottom: 72px; width: auto; max-height: calc(100vh - 92px); }
  .fpf-ayuda__titulo { font-size: 23px; }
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
