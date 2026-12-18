const GRUPOS = [
  { titulo: 'Inicio', tipos: [
    { tipo: 'configuracion-sitio' },
    { tipo: 'imagen', etiqueta: 'Fotos del Inicio', categoria: 'galeria' },
  ] },
  { titulo: 'Actualidad', tipos: [{ tipo: 'noticia', etiqueta: 'Noticias, talleres y actividades' }] },
  { titulo: 'Nosotros', tipos: [
    { tipo: 'seccion-institucional', etiqueta: 'Bloques de Nosotros' },
  ] },
  { titulo: 'Programas y proyectos', tipos: [{ tipo: 'programa' }, { tipo: 'proyecto' }] },
  { titulo: 'Aliados', tipos: [{ tipo: 'aliado' }, { tipo: 'financiador' }] },
  { titulo: 'Voluntariado', tipos: [{ tipo: 'voluntario' }, { tipo: 'centro-servicio' }] },
  { titulo: 'Transparencia', tipos: [{ tipo: 'documento' }] },
  { titulo: 'Contacto', tipos: [{ tipo: 'mensaje-contacto' }] },
  { titulo: 'Súmate', tipos: [{ tipo: 'suscriptor-boletin' }] },
];

const ETIQUETAS = {
  'configuracion-sitio': 'Datos de la Fundación',
  noticia: 'Noticias, talleres y actividades',
  'seccion-institucional': 'Bloques de Nosotros',
  programa: 'Programas',
  proyecto: 'Proyectos',
  voluntario: 'Voluntarios',
  'centro-servicio': 'Centros de servicio',
  aliado: 'Organizaciones aliadas',
  financiador: 'Organizaciones que apoyan',
  documento: 'Documentos y archivos PDF',
  'mensaje-contacto': 'Mensajes recibidos',
  'suscriptor-boletin': 'Personas suscritas',
};

const RUTAS_CONTENIDO =
  'a[href*="/content-manager/collection-types/"], a[href*="/content-manager/single-types/"]';
const BUSQUEDA_MENU =
  'input[type="search"], [role="search"] input, input[placeholder*="Buscar"], input[placeholder*="Search"], input[aria-label*="Buscar"], input[aria-label*="Search"]';
const TIPOS_OCULTOS = new Set(['item-institucional', 'users-permissions']);
let raizActual;
let menuPersonalizado;
let firmaActual = '';
let revisionPendiente = false;

function tipoDesdeEnlace(enlace) {
  const ruta = new URL(enlace.href, window.location.origin).pathname.replace(/%3A/gi, ':');
  const coincidencia = ruta.match(/api::([a-z0-9-]+)\./);
  return coincidencia ? coincidencia[1] : '';
}

function rutaActualDelPanel() {
  return window.location.pathname.replace(/%3A/gi, ':');
}

function categoriaDeFotoEnRuta() {
  if (!rutaActualDelPanel().includes('api::imagen.imagen')) return null;
  const parametros = new URLSearchParams(window.location.search);
  const categoriaFiltrada = parametros.get('filters[$and][0][categoria][$eq]');
  if (categoriaFiltrada === 'galeria' || categoriaFiltrada === 'nosotros') {
    window.sessionStorage.setItem('fpf-destino-foto', categoriaFiltrada);
    return categoriaFiltrada;
  }
  return window.sessionStorage.getItem('fpf-destino-foto');
}

function buscarMenuContenido() {
  const primerEnlace = Array.from(document.querySelectorAll(RUTAS_CONTENIDO))
    .find((enlace) => !enlace.closest('.fpf-menu-paginas'));
  if (!primerEnlace) return null;

  let candidato = primerEnlace.parentElement;
  let respaldo = null;
  while (candidato && candidato !== document.body) {
    const tieneContenidos = candidato.querySelectorAll(RUTAS_CONTENIDO).length >= 5;
    if (tieneContenidos) {
      if (!respaldo) respaldo = candidato;
      if (candidato.querySelector(BUSQUEDA_MENU)) return candidato;
    }
    candidato = candidato.parentElement;
  }
  return respaldo;
}

function buscarCampoDeMenu(raiz) {
  let candidato = raiz;
  while (candidato && candidato !== document.body) {
    const buscar = candidato.querySelector(BUSQUEDA_MENU);
    if (buscar) return buscar;
    if (candidato.matches('main')) break;
    candidato = candidato.parentElement;
  }
  return null;
}

function insertarMenuEnPanel(raiz, nav, buscar) {
  const contenedorBusqueda = buscar && (buscar.closest('form') || buscar.parentElement);
  if (contenedorBusqueda?.parentElement) {
    contenedorBusqueda.insertAdjacentElement('afterend', nav);
    return;
  }

  const primeraLista = raiz.querySelector(RUTAS_CONTENIDO)?.closest('ul');
  if (primeraLista?.parentElement) {
    primeraLista.insertAdjacentElement('beforebegin', nav);
    return;
  }
  if (raiz.parentElement) raiz.parentElement.insertBefore(nav, raiz);
  else raiz.appendChild(nav);
}

function esTipoDeRuta(tipo, rutaActual) {
  return rutaActual.includes(`api::${tipo}.`);
}

function entradaActiva(entrada, rutaActual, categoriaFoto) {
  if (!esTipoDeRuta(entrada.tipo, rutaActual)) return false;
  return entrada.tipo !== 'imagen' || entrada.categoria === categoriaFoto;
}

function crearEnlaceContenido(original, entrada) {
  const url = new URL(original.href, window.location.origin);
  if (entrada.categoria) {
    url.searchParams.set('filters[$and][0][categoria][$eq]', entrada.categoria);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

function crearGrupo(grupo, tipos, rutaActual, categoriaFoto) {
  const detalles = document.createElement('details');
  detalles.className = 'fpf-menu-paginas__grupo';
  detalles.open = grupo.tipos.some((entrada) => entradaActiva(entrada, rutaActual, categoriaFoto));

  const titulo = document.createElement('summary');
  titulo.textContent = grupo.titulo;
  detalles.appendChild(titulo);

  const lista = document.createElement('ul');
  grupo.tipos.forEach((entrada) => {
    const enlaceOriginal = tipos.get(entrada.tipo);
    if (!enlaceOriginal) return;

    const elemento = document.createElement('li');
    const enlace = document.createElement('a');
    enlace.href = crearEnlaceContenido(enlaceOriginal, entrada);
    enlace.textContent = entrada.etiqueta || ETIQUETAS[entrada.tipo] || enlaceOriginal.textContent.trim();
    enlace.setAttribute('aria-label', enlace.textContent);
    const rutaEnlace = new URL(enlace.href, window.location.origin).pathname.replace(/\/+$/, '');
    if (entradaActiva(entrada, rutaActual, categoriaFoto)
      || (rutaActual.replace(/\/+$/, '') === rutaEnlace && entrada.tipo !== 'imagen')) {
      enlace.setAttribute('aria-current', 'page');
    }
    enlace.addEventListener('click', () => {
      if (entrada.tipo === 'imagen' && entrada.categoria) {
        window.sessionStorage.setItem('fpf-destino-foto', entrada.categoria);
      } else {
        window.sessionStorage.removeItem('fpf-destino-foto');
      }
    });
    elemento.appendChild(enlace);
    lista.appendChild(elemento);
  });
  detalles.appendChild(lista);
  return detalles;
}

function ocultarEnlaceOriginal(enlace) {
  const fila = enlace.closest('li') || enlace;
  fila.dataset.fpfMenuOriginalOculto = 'si';
}

function restaurarEnlacesOriginales() {
  document.querySelectorAll('[data-fpf-menu-original-oculto="si"]').forEach((fila) => {
    delete fila.dataset.fpfMenuOriginalOculto;
  });
  document.querySelectorAll('[data-fpf-menu-original-titulo="si"]').forEach((titulo) => {
    delete titulo.dataset.fpfMenuOriginalTitulo;
  });
}

function ocultarTitulosNativos(raiz) {
  const titulos = new Set(['contenido', 'content', 'datos de la página', 'page data']);
  const normalizar = (texto) => texto
    .replace(/\d+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  Array.from(raiz.querySelectorAll('h1, h2, h3, [role="heading"], span, p, div')).forEach((elemento) => {
    if (!titulos.has(normalizar(elemento.textContent))
      || elemento.querySelector(RUTAS_CONTENIDO)) return;

    let titulo = elemento;
    for (let nivel = 0; nivel < 3; nivel += 1) {
      const padre = titulo.parentElement;
      if (!padre || padre === raiz || padre.querySelector(RUTAS_CONTENIDO)
        || !titulos.has(normalizar(padre.textContent))) break;
      titulo = padre;
    }
    titulo.dataset.fpfMenuOriginalTitulo = 'si';
  });
}

function montarMenu() {
  if (!rutaActualDelPanel().includes('/content-manager')) {
    if (menuPersonalizado?.isConnected) menuPersonalizado.remove();
    restaurarEnlacesOriginales();
    menuPersonalizado = null;
    raizActual = null;
    firmaActual = '';
    window.sessionStorage.removeItem('fpf-destino-foto');
    return;
  }

  if (!rutaActualDelPanel().includes('api::imagen.imagen')) {
    window.sessionStorage.removeItem('fpf-destino-foto');
  }

  if (menuPersonalizado && !menuPersonalizado.isConnected) {
    restaurarEnlacesOriginales();
    menuPersonalizado = null;
    raizActual = null;
    firmaActual = '';
  }

  const raiz = buscarMenuContenido();
  if (!raiz) return;

  const enlacesOriginales = Array.from(raiz.querySelectorAll(RUTAS_CONTENIDO))
    .filter((enlace) => !enlace.closest('.fpf-menu-paginas'));
  if (!enlacesOriginales.length) return;

  const porTipo = new Map();
  enlacesOriginales.forEach((enlace) => {
    const tipo = tipoDesdeEnlace(enlace);
    if (!tipo) return;
    porTipo.set(tipo, enlace);
  });
  if (!porTipo.size) return;

  const firma = Array.from(porTipo.entries())
    .map(([tipo, enlace]) => `${tipo}:${enlace.href}`)
    .sort()
    .join('|');

  if (menuPersonalizado?.isConnected && raizActual === raiz && firmaActual === firma) {
    ocultarTitulosNativos(raiz);
    enlacesOriginales.forEach((enlace) => {
      if (tipoDesdeEnlace(enlace)) ocultarEnlaceOriginal(enlace);
    });
    const rutaActual = rutaActualDelPanel();
    const categoriaFoto = categoriaDeFotoEnRuta();
    menuPersonalizado.querySelectorAll('a[href]').forEach((enlace) => {
      const tipo = tipoDesdeEnlace(enlace);
      const categoriaEnlace = new URL(enlace.href, window.location.origin)
        .searchParams.get('filters[$and][0][categoria][$eq]');
      const activo = Boolean(tipo && esTipoDeRuta(tipo, rutaActual)
        && (tipo !== 'imagen' || categoriaEnlace === categoriaFoto));
      if (activo) {
        enlace.setAttribute('aria-current', 'page');
        enlace.closest('details').open = true;
      } else {
        enlace.removeAttribute('aria-current');
      }
    });
    return;
  }

  if (menuPersonalizado?.isConnected) menuPersonalizado.remove();
  raizActual = raiz;
  firmaActual = firma;

  const nav = document.createElement('nav');
  nav.className = 'fpf-menu-paginas';
  nav.setAttribute('aria-label', 'Contenido del sitio');
  menuPersonalizado = nav;

  const rutaActual = rutaActualDelPanel();
  const categoriaFoto = categoriaDeFotoEnRuta();
  GRUPOS.forEach((grupo) => nav.appendChild(crearGrupo(grupo, porTipo, rutaActual, categoriaFoto)));

  const desconocidos = Array.from(porTipo.keys()).filter((tipo) =>
    !TIPOS_OCULTOS.has(tipo)
      && !GRUPOS.some((grupo) => grupo.tipos.some((entrada) => entrada.tipo === tipo)));
  if (desconocidos.length) {
    const otros = document.createElement('details');
    otros.className = 'fpf-menu-paginas__grupo';
    const titulo = document.createElement('summary');
    titulo.textContent = 'Otros contenidos';
    otros.appendChild(titulo);
    const lista = document.createElement('ul');
    desconocidos.forEach((tipo) => {
      const original = porTipo.get(tipo);
      const fila = document.createElement('li');
      const enlace = document.createElement('a');
      enlace.href = original.href;
      enlace.textContent = ETIQUETAS[tipo] || original.textContent.trim();
      fila.appendChild(enlace);
      lista.appendChild(fila);
    });
    otros.appendChild(lista);
    nav.appendChild(otros);
  }

  const buscar = buscarCampoDeMenu(raiz);
  insertarMenuEnPanel(raiz, nav, buscar);
  if (!nav.isConnected || !nav.querySelector('a[href]')) {
    nav.remove();
    menuPersonalizado = null;
    return;
  }
  ocultarTitulosNativos(raiz);
  enlacesOriginales.forEach((enlace) => {
    if (tipoDesdeEnlace(enlace)) ocultarEnlaceOriginal(enlace);
  });

  if (buscar && buscar.dataset.fpfMenuBusqueda !== 'si') {
    buscar.dataset.fpfMenuBusqueda = 'si';
    buscar.addEventListener('input', () => {
      const termino = buscar.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      nav.querySelectorAll('details').forEach((grupo) => {
        const coincideTitulo = grupo.querySelector('summary').textContent
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(termino);
        let coincidencias = 0;
        grupo.querySelectorAll('li').forEach((elemento) => {
          const texto = elemento.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
          const coincide = !termino || texto.includes(termino) || coincideTitulo;
          elemento.hidden = !coincide;
          if (coincide) coincidencias++;
        });
        grupo.hidden = Boolean(termino) && !coincidencias && !coincideTitulo;
        if (termino) grupo.open = true;
      });
    });
  }
}

function programarMontaje() {
  if (revisionPendiente) return;
  revisionPendiente = true;
  window.requestAnimationFrame(() => {
    revisionPendiente = false;
    montarMenu();
  });
}

export function organizarContenidoPorPagina() {
  const observador = new MutationObserver(programarMontaje);
  observador.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('popstate', programarMontaje);
  window.addEventListener('resize', programarMontaje);
  programarMontaje();
}
