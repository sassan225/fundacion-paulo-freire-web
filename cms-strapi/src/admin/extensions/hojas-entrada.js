// Detecta en qué pantalla está el panel y pone las hojas de colores en la entrada.

// Cada hoja: color, posición (% de la pantalla), tamaño, giro y duración del movimiento.
const hojas = [
  { color: '#e23b3b', x: 6, y: 12, tamano: 34, giro: '-25deg', duracion: '6s' },
  { color: '#16a2b3', x: 86, y: 58, tamano: 38, giro: '30deg', duracion: '7s' },
  { color: '#f7c21b', x: 3, y: 44, tamano: 28, giro: '15deg', duracion: '5s' },
  { color: '#d6408a', x: 78, y: 14, tamano: 30, giro: '-35deg', duracion: '6.5s' },
  { color: '#f27a1a', x: 14, y: 72, tamano: 36, giro: '40deg', duracion: '7.5s' },
  { color: '#3fa45b', x: 92, y: 10, tamano: 26, giro: '20deg', duracion: '5.5s' },
  { color: '#2c4fa3', x: 94, y: 80, tamano: 32, giro: '-20deg', duracion: '6s' },
  { color: '#6e3fb0', x: 24, y: 90, tamano: 24, giro: '10deg', duracion: '8s' },
];

// ¿La ruta es de la pantalla de entrada? (/admin/auth/login, /admin/auth/forgot-password...)
export function esPaginaDeEntrada(ruta) {
  return /\/auth(\/|$)/.test(ruta);
}

// Guarda en <html> si estamos en la entrada o dentro del panel. Los estilos lo usan.
function marcarPaginaActual() {
  const pagina = esPaginaDeEntrada(window.location.pathname) ? 'entrada' : 'panel';
  if (document.documentElement.dataset.fpfPagina !== pagina) {
    document.documentElement.dataset.fpfPagina = pagina;
  }
}

export function montarHojasDeEntrada() {
  if (document.querySelector('.fpf-hojas')) return; // ya estaban

  const contenedor = document.createElement('div');
  contenedor.className = 'fpf-hojas';
  contenedor.setAttribute('aria-hidden', 'true');

  hojas.forEach((hoja) => {
    const elemento = document.createElement('span');
    elemento.style.cssText =
      `left:${hoja.x}%;top:${hoja.y}%;--c:${hoja.color};--t:${hoja.tamano}px;--r:${hoja.giro};--d:${hoja.duracion}`;
    contenedor.appendChild(elemento);
  });
  document.body.appendChild(contenedor);

  // El panel cambia de pantalla sin recargar, así que revisamos la ruta cada rato.
  marcarPaginaActual();
  window.addEventListener('popstate', marcarPaginaActual);
  window.setInterval(marcarPaginaActual, 400);
}
