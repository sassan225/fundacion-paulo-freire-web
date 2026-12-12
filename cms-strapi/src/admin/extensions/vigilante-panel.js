// El panel de Strapi cambia de pantalla sin recargar la página.
// Este "vigilante" revisa cada rato en qué pantalla estamos y si el modo es claro u oscuro,
// y avisa a quien quiera enterarse (la ayuda, el botón de modo, etc.).

const oyentes = []; // funciones a las que avisamos cuando algo cambia
let rutaAnterior = '';
let modoAnterior = '';

// Suscribirse: la función recibe { ruta, modo }
export function alCambiar(funcion) {
  oyentes.push(funcion);
}

// ¿El panel está en modo oscuro? Strapi guarda la elección en el navegador:
// "dark" (oscuro), "light" (claro) o nada / "system" (igual que el equipo).
function detectarModo() {
  let eleccion = null;
  try {
    eleccion = window.localStorage.getItem('STRAPI_THEME');
  } catch (error) {
    eleccion = null; // el navegador no deja leer: usamos el modo del equipo
  }
  if (eleccion === 'dark') return 'oscuro';
  if (eleccion === 'light') return 'claro';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
}

// ¿Es la pantalla de entrada? (/admin/auth/login, /admin/auth/forgot-password…)
export function esPaginaDeEntrada(ruta) {
  return /\/auth(\/|$)/.test(ruta);
}

function revisar() {
  const ruta = window.location.pathname;
  const modo = detectarModo();
  const raiz = document.documentElement;

  // Guardamos los datos en <html> para que los estilos los usen
  const pagina = esPaginaDeEntrada(ruta) ? 'entrada' : 'panel';
  if (raiz.dataset.fpfPagina !== pagina) raiz.dataset.fpfPagina = pagina;
  if (raiz.dataset.fpfModo !== modo) raiz.dataset.fpfModo = modo;

  if (ruta !== rutaAnterior || modo !== modoAnterior) {
    rutaAnterior = ruta;
    modoAnterior = modo;
    oyentes.forEach((funcion) => funcion({ ruta, modo }));
  }
}

export function iniciarVigilante() {
  revisar();
  window.addEventListener('popstate', revisar);
  window.setInterval(revisar, 400);
}
