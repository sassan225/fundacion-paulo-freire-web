// Colores y estilos de la Fundación para el panel de Strapi.
// Los colores salen del diseño de la página (morado, crema y las hojas del logo).

// ---------- 1. Colores del tema de Strapi ----------
// Strapi los usa en botones, enlaces, fondos y bordes. Hay uno para modo claro y otro para oscuro.
export const coloresTema = {
  claro: {
    primary100: '#f3edfb', // fondo suave morado
    primary200: '#e4d7f6',
    primary500: '#8c5fd0',
    primary600: '#6e3fb0', // morado de la Fundación
    primary700: '#55308c',
    buttonPrimary500: '#6e3fb0', // botón principal
    buttonPrimary600: '#55308c', // botón principal al pasar el mouse
    neutral100: '#fbf7f1', // fondo de la pantalla (crema)
    neutral150: '#f3ede3',
    neutral200: '#e6dccd', // bordes
  },
  oscuro: {
    primary100: '#2e1a4d',
    primary200: '#55308c',
    primary500: '#a67fe0',
    primary600: '#b99aea',
    primary700: '#cdb6f2',
    buttonPrimary500: '#8c5fd0',
    buttonPrimary600: '#a67fe0',
  },
};

// ---------- 2. Estilos extra ----------
// Strapi no deja cambiar todo desde el tema, así que agregamos estas reglas.
const estilos = `
:root {
  --fpf-morado: #6e3fb0;
  --fpf-morado-oscuro: #55308c;
  --fpf-morado-noche: #2e1a4d;
  --fpf-morado-claro: #f3edfb;
  --fpf-crema: #fffbf5;
  --fpf-tinta: #1b1a1f;
  --fpf-tinta-suave: #5e5b68;
  --fpf-fuente: 'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif;
  --fpf-fuente-titulo: 'Gluten', 'Trebuchet MS', system-ui, sans-serif;
  --fpf-fuente-mano: 'Caveat', 'Segoe Print', cursive;
}

/* Letra de la Fundación en todo el panel (menos en el código) */
#strapi, #strapi *:not(code):not(pre):not(kbd) { font-family: var(--fpf-fuente) !important; }
/* El botón y el panel de ayuda viven fuera de #strapi: también llevan la letra de la Fundación */
.fpf-ayuda__boton, .fpf-ayuda__panel, .fpf-ayuda__panel * { font-family: var(--fpf-fuente); }
#strapi h1 { font-family: var(--fpf-fuente-titulo) !important; font-weight: 800; letter-spacing: .005em; }

/* Franja de colores arriba, igual que en la página */
body::before {
  content: ''; position: fixed; inset: 0 0 auto 0; height: 5px; z-index: 2147483000; pointer-events: none;
  background: linear-gradient(90deg, #e23b3b, #f27a1a, #f7c21b, #3fa45b, #16a2b3, #2c4fa3, #6e3fb0, #d6408a);
}

::selection { background: #e4d7f6; color: var(--fpf-morado-noche); }
input[type='checkbox'], input[type='radio'] { accent-color: var(--fpf-morado); }

/* Movimiento suave al pasar el mouse, tocar o escribir */
a, button, [role='tab'], [role='menuitem'], input, textarea, [role='combobox'], tbody tr {
  transition: background-color .2s ease, color .2s ease, border-color .2s ease, box-shadow .2s ease, transform .15s ease;
}
button:not(:disabled):active { transform: scale(.97); }
tbody tr:hover { background-color: var(--fpf-morado-claro); }

/* Anillo amarillo bien visible al moverse con el teclado */
:focus-visible { outline: 3px solid #f7c21b !important; outline-offset: 2px; }

/* Cada pantalla aparece con un deslizamiento corto */
main { animation: fpf-entrada .4s ease both; }
@keyframes fpf-entrada { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* ---------- Pantalla de entrada (login) ---------- */
html[data-fpf-pagina='entrada'] body {
  background:
    radial-gradient(circle at 12% 18%, #e4d7f6 0, transparent 42%),
    radial-gradient(circle at 88% 82%, #ffe9dd 0, transparent 42%),
    var(--fpf-crema) !important;
  background-attachment: fixed !important;
  background-repeat: no-repeat !important;
}
html[data-fpf-pagina='entrada'] #strapi,
html[data-fpf-pagina='entrada'] #strapi > div,
html[data-fpf-pagina='entrada'] #strapi > div > div { background: transparent !important; }
#strapi { position: relative; z-index: 1; }
html[data-fpf-pagina='entrada'] main img { border-radius: 50%; box-shadow: 0 10px 30px rgba(46, 26, 77, .18); animation: fpf-aparecer .7s ease both; }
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

/* ---------- Botón y panel de ayuda ---------- */
.fpf-ayuda__boton {
  position: fixed; right: 20px; bottom: 20px; z-index: 2147482000; display: inline-flex; align-items: center; gap: 10px;
  height: 52px; padding: 0 22px 0 8px; border: 0; border-radius: 999px; cursor: pointer;
  background: var(--fpf-morado); color: #fff; font-size: 16px; font-weight: 700; line-height: 1;
  box-shadow: 0 10px 28px rgba(46, 26, 77, .38);
  animation: fpf-latido 2.6s ease-out 1.5s 3;
}
.fpf-ayuda__boton:hover { background: var(--fpf-morado-oscuro); transform: translateY(-2px); }
.fpf-ayuda__signo {
  display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%;
  background: #f7c21b; color: var(--fpf-morado-noche); font-size: 22px; font-weight: 800;
  font-family: var(--fpf-fuente-titulo) !important; transition: transform .25s ease;
}
@keyframes fpf-latido { 0% { box-shadow: 0 10px 28px rgba(46,26,77,.38), 0 0 0 0 rgba(110,63,176,.55); } 70%, 100% { box-shadow: 0 10px 28px rgba(46,26,77,.38), 0 0 0 18px rgba(110,63,176,0); } }

.fpf-ayuda__panel {
  position: fixed; right: 20px; bottom: 88px; z-index: 2147482000; width: min(400px, calc(100vw - 32px));
  max-height: min(600px, calc(100vh - 112px)); overflow: auto; background: #fff; color: var(--fpf-tinta);
  border-radius: 22px; box-shadow: 0 24px 60px rgba(46, 26, 77, .35);
  opacity: 0; visibility: hidden; transform: translateY(14px) scale(.97); transform-origin: bottom right;
  transition: opacity .25s ease, transform .25s ease, visibility .25s;
}
.fpf-ayuda__panel[data-abierto='true'] { opacity: 1; visibility: visible; transform: none; }
.fpf-ayuda__franja { height: 8px; background: linear-gradient(90deg, #e23b3b, #f27a1a, #f7c21b, #3fa45b, #16a2b3, #2c4fa3, #6e3fb0, #d6408a); }
.fpf-ayuda__cabeza { padding: 20px 24px 4px; }
.fpf-ayuda__mano { margin: 0; color: var(--fpf-morado); font-family: var(--fpf-fuente-mano) !important; font-size: 22px; font-weight: 600; }
.fpf-ayuda__titulo { margin: 0 0 4px; font-family: var(--fpf-fuente-titulo) !important; font-size: 26px; font-weight: 800; line-height: 1.15; color: var(--fpf-morado-noche); }
.fpf-ayuda__pasos { list-style: none; margin: 12px 0 0; padding: 0 24px; }
.fpf-ayuda__paso { display: flex; gap: 14px; padding: 12px 0; opacity: 0; animation: fpf-paso .4s ease both; }
.fpf-ayuda__paso + .fpf-ayuda__paso { border-top: 1px solid #f0e7da; }
.fpf-ayuda__panel[data-abierto='true'] .fpf-ayuda__paso { animation-delay: calc(var(--n) * 70ms + 120ms); }
@keyframes fpf-paso { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
.fpf-ayuda__numero {
  flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%;
  border: 2px solid var(--c); background: color-mix(in srgb, var(--c) 16%, white);
  font-weight: 800; font-size: 17px; color: var(--fpf-tinta);
}
.fpf-ayuda__paso h3 { margin: 0 0 2px; font-size: 17px; font-weight: 700; line-height: 1.25; }
.fpf-ayuda__paso p { margin: 0; font-size: 15.5px; line-height: 1.45; color: var(--fpf-tinta-suave); }
.fpf-ayuda__aviso { margin: 8px 24px 0; padding: 14px 16px; border-radius: 14px; background: #fbf3e8; font-size: 15.5px; line-height: 1.45; }
.fpf-ayuda__cerrar {
  display: block; margin: 16px 24px 22px; width: calc(100% - 48px); height: 48px; border: 0; border-radius: 999px;
  background: var(--fpf-morado); color: #fff; font-size: 16px; font-weight: 700; cursor: pointer;
}
.fpf-ayuda__cerrar:hover { background: var(--fpf-morado-oscuro); }
html[data-fpf-pagina='entrada'] .fpf-ayuda__boton, html[data-fpf-pagina='entrada'] .fpf-ayuda__panel { display: none; }
@media (max-width: 600px) {
  .fpf-ayuda__boton { right: 12px; bottom: 12px; height: 48px; font-size: 15px; }
  .fpf-ayuda__panel { right: 12px; left: 12px; bottom: 72px; width: auto; max-height: calc(100vh - 92px); }
  .fpf-ayuda__titulo { font-size: 23px; }
}

/* Para quien prefiere menos movimiento */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .fpf-ayuda__paso { opacity: 1; }
}
`;

// ---------- 3. Poner los estilos en la página ----------
// Las letras se piden una por una: si una falla, las otras siguen funcionando.
const letrasDeGoogle = [
  'Atkinson+Hyperlegible+Next:wght@400;700',
  'Gluten:wght@600;800',
  'Caveat:wght@600',
];

export function aplicarEstilos() {
  if (document.getElementById('fpf-estilos')) return; // ya estaban puestos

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
