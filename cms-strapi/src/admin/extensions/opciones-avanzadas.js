// Quita del panel las opciones técnicas (llaves de la API, avisos automáticos, constructor, extensiones…)
// para que nadie se confunda. Solo ESCONDE los accesos: no borra nada ni cambia el sistema.
//
// Para quien programa: si necesitas verlas, abre la consola del navegador y escribe:
//   localStorage.setItem('fpf-tecnico', 'si')   (y recarga)
// Para volver a esconderlas:
//   localStorage.removeItem('fpf-tecnico')

// Páginas técnicas que NO deben verse
const PAGINAS_ESCONDIDAS = [
  /\/content-type-builder/, // constructor de contenido
  /\/marketplace/, // extensiones
  /\/settings\/(api-tokens|transfer-tokens|webhooks|application-infos|email|single-sign-on|audit-logs|review-workflows|releases|content-manager|internationalization|media-library|users-permissions|purchase)/,
  /\/plugins\/(?!upload)/, // cualquier plugin menos "Archivos y fotos"
  /\/settings\/(?!users|roles)[a-z-]+\/?$/, // otros ajustes que no sean personas o roles
];

// Dónde mandamos a la persona si entra a una página escondida
const PAGINA_DE_INICIO = '/admin';
const PAGINA_DE_AJUSTES = '/admin/settings/users';
let rutaRevisada = '';

function modoTecnicoActivado() {
  try {
    return window.localStorage.getItem('fpf-tecnico') === 'si';
  } catch (error) {
    return false;
  }
}

function esPaginaEscondida(ruta) {
  return PAGINAS_ESCONDIDAS.some((patron) => patron.test(ruta));
}

// Esconde los enlaces del menú que llevan a páginas técnicas
function esconderEnlaces(raiz = document.body) {
  const enlaces = Array.from(raiz.querySelectorAll('a[href]'));
  if (raiz.matches && raiz.matches('a[href]')) enlaces.unshift(raiz);
  if (enlaces.length === 0) return;

  let ocultoAlguno = false;
  enlaces.forEach((enlace) => {
    if (enlace.closest('.fpf-ayuda__panel, .fpf-flotante')) return;
    let ruta = '';
    try {
      ruta = new URL(enlace.href, window.location.origin).pathname;
    } catch (error) {
      return;
    }
    const esExternoDeStrapi = /(^|\.)strapi\.io$/.test(enlace.hostname); // tienda de extensiones, documentación…
    if (!esPaginaEscondida(ruta) && !esExternoDeStrapi) return;
    const caja = enlace.closest('li') || enlace;
    if (caja.dataset.fpfOculto !== 'si') {
      caja.dataset.fpfOculto = 'si';
      ocultoAlguno = true;
    }
  });
  if (ocultoAlguno) esconderTitulosSinEnlaces();
}

// En Ajustes, si un grupo se quedó sin enlaces, escondemos también su título
function esconderTitulosSinEnlaces() {
  document.querySelectorAll('li:has(> div > ol), li:has(> div + ol)').forEach((grupo) => {
    const enlaces = Array.from(grupo.querySelectorAll('a'));
    const sinVisibles = enlaces.every((a) => a.closest('[data-fpf-oculto="si"]'));
    if (sinVisibles && grupo.dataset.fpfOculto !== 'si') grupo.dataset.fpfOculto = 'si';
  });
}

// Si alguien escribe la dirección a mano, lo llevamos a un lugar seguro
function sacarDePaginasEscondidas() {
  const ruta = window.location.pathname;
  if (ruta === rutaRevisada) return;
  rutaRevisada = ruta;
  let destino = '';
  if (/^\/admin\/settings\/?$/.test(ruta) || /\/settings\/application-infos/.test(ruta)) destino = PAGINA_DE_AJUSTES;
  else if (esPaginaEscondida(ruta)) destino = PAGINA_DE_INICIO;
  if (!destino || ruta === destino) return;
  window.history.replaceState(null, '', destino);
  window.dispatchEvent(new PopStateEvent('popstate')); // el panel cambia de pantalla sin recargar
}

export function ocultarOpcionesTecnicas() {
  if (modoTecnicoActivado()) return;
  const revisarRuta = () => {
    sacarDePaginasEscondidas();
    esconderEnlaces(document.body);
  };
  const observarCambios = (registros) => {
    sacarDePaginasEscondidas();
    registros.forEach((registro) => {
      if (registro.type !== 'childList') return;
      registro.addedNodes.forEach((nodo) => {
        const elemento = nodo.nodeType === Node.ELEMENT_NODE ? nodo : nodo.parentElement;
        if (!elemento) return;
        if (elemento.matches('a[href]') || elemento.querySelector('a[href]')) esconderEnlaces(elemento);
      });
    });
  };
  new MutationObserver(observarCambios).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('popstate', revisarRuta);
  revisarRuta();
}
