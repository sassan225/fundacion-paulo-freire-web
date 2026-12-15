// Traduce la interfaz y añade ayudas; el selector de color actualiza el campo que guarda Strapi.
// (Los diccionarios están en diccionario-es.js)

import {
  textosExactos, patrones, palabrasSueltas, prefijoOrdenar,
  nombresDeTipos, etiquetasCampos, placeholdersCampos,
  nombresDeCreacion, descripcionesCampos, nombresDeRelaciones,
  notasDeCampos, coloresFundacion, camposDeFiltroPorTipo, valoresDeFiltro,
} from './diccionario-es.js';

// Zonas donde NUNCA tocamos el texto: editores, casillas, código y nuestra propia ayuda
const ZONAS_PROTEGIDAS =
  'script, style, textarea, input, code, pre, [contenteditable="true"], [data-slate-editor], [data-slate-node], .fpf-flotante, .fpf-ayuda__panel, .fpf-nota, .fpf-colores, .fpf-campo-ayuda, .fpf-campo-ayuda-tooltip, .fpf-menu-toggle';

function elementosEn(raiz, selector) {
  const elementos = Array.from(raiz.querySelectorAll(selector));
  if (raiz.matches && raiz.matches(selector)) elementos.unshift(raiz);
  return elementos;
}

// Convierte "publico_objetivo" en "Publico objetivo" si no está en el diccionario
function embellecerNombre(nombre) {
  const conEspacios = nombre.replace(/_/g, ' ');
  return conEspacios.charAt(0).toUpperCase() + conEspacios.slice(1);
}

// El campo de relación que tiene la lista abierta (por ejemplo "proyectos")
function nombreDeRelacionAbierta() {
  const casilla = document.querySelector('input[type="relation"][aria-expanded="true"]');
  return casilla ? casilla.name.split('.').pop() : '';
}

function nombresDeRelacionPara(elemento) {
  const campo = elemento.name && elemento.name.split('.').pop();
  return nombresDeRelaciones[campo] || nombresDeRelaciones[nombreDeRelacionAbierta()];
}

function selectorCampoDeFiltro(dialogo) {
  return dialogo.querySelector(
    '[role="combobox"][name="name"], [role="combobox"][aria-label="Seleccionar campo"], [role="combobox"][aria-label="Elige un filtro"]',
  );
}

// Adapta los textos del selector al contenido que se está añadiendo
function textoDeRelacion(texto) {
  const vacia = /^(No hay relaciones disponibles|No relations available)$/.test(texto);
  const anadir = /^(Añadir relación|Añadir una relación|Add relation|Add a relation)$/.test(texto);
  const seleccionar = /^(Crear una relación|Seleccionar elemento relacionado|Create a relation)$/.test(texto);
  if (!vacia && !anadir && !seleccionar) return null;
  const nombres = nombresDeRelaciones[nombreDeRelacionAbierta()];
  if (!nombres) return vacia ? 'No hay elementos disponibles' : 'Añadir elementos';
  if (vacia) return `No hay ${nombres[0]} disponibles`;
  return anadir ? `Añadir ${nombres[0]}` : `Seleccionar ${nombres[1]}`;
}

// Traduce un trozo de texto sueltos. Devuelve el texto nuevo, o null si no hay nada que cambiar.
function traducirTexto(textoOriginal, elementoPadre) {
  const texto = textoOriginal.trim();
  if (!texto) return null;

  const etiqueta = elementoPadre.closest('label');
  if (etiqueta) {
    const control = (etiqueta.htmlFor && document.getElementById(etiqueta.htmlFor))
      || etiqueta.querySelector('input, textarea, select');
    const nombreCampo = control && (control.dataset.fpfNombreCampo || control.name || '').split('.').pop();
    if (nombreCampo === 'categoria' && /api::imagen\.imagen/.test(window.location.pathname)
      && /^(?:category|categoría)(?:\s*\*)?$/i.test(texto)) {
      return texto.endsWith('*') ? 'Dónde aparecerá la foto *' : 'Dónde aparecerá la foto';
    }
    if (nombreCampo === 'orden'
      && /api::seccion-institucional\.seccion-institucional/.test(window.location.pathname)) {
      return 'Orden del bloque';
    }
  }

  const opcionDeFiltro = elementoPadre.closest('[role="option"]');
  const selectorCampo = elementoPadre.closest('[role="combobox"][name="name"]');
  if (opcionDeFiltro && valoresDeFiltro[texto]) return valoresDeFiltro[texto];
  const resumenFiltro = textoDeFiltroSimplificado(texto);
  if (resumenFiltro) return resumenFiltro;

  if (opcionDeFiltro && opcionDeFiltro.dataset.fpfClaveFiltro === 'Estado') return 'Estado de publicación';
  if (opcionDeFiltro && opcionDeFiltro.dataset.fpfClaveFiltro === 'estado') return 'Estado del proyecto';
  if (selectorCampo) {
    const camposPermitidos = camposPermitidosDeFiltro();
    const campo = selectorCampo.dataset.fpfCampoActual
      || campoPorEtiqueta(texto, camposPermitidos || []);
    if (campo === 'Estado') return 'Estado de publicación';
    if (campo === 'estado') return 'Estado del proyecto';
    if (camposPermitidos && !camposPermitidos.includes(campo)) return 'Elige un filtro';
  }

  // Nombres de campos (labels y encabezados de tablas): "publico_objetivo" → "A quién va dirigido"
  if (elementoPadre.closest('label, th, [role="columnheader"], [role="option"]') || selectorCampo) {
    const conNumero = texto.match(/^([a-z][a-z0-9_]*) \((\d+)\)$/); // "proyectos (2)"
    if (conNumero) return `${etiquetasCampos[conNumero[1]] || embellecerNombre(conNumero[1])} (${conNumero[2]})`;
    if (/^[a-z][a-z0-9_]*$/.test(texto)) return etiquetasCampos[texto] || embellecerNombre(texto);
  }

  // Lista de relaciones vacía: "No hay proyectos disponibles" / "Crear un proyecto" según el campo
  const relacion = textoDeRelacion(texto);
  if (relacion) return relacion;

  // Nombres de los tipos de contenido: solo en el menú y en los títulos
  if (nombresDeTipos[texto] && elementoPadre.closest('nav, h1')) return nombresDeTipos[texto];

  if (textosExactos[texto]) return textosExactos[texto];

  // "Sort: Most recent updates" → "Ordenar: Últimos cambios"
  if (texto.startsWith(prefijoOrdenar.ingles)) {
    const resto = texto.slice(prefijoOrdenar.ingles.length);
    return prefijoOrdenar.espanol + (textosExactos[resto] || resto);
  }

  for (const [regla, reemplazo] of patrones) {
    if (regla.test(texto)) return texto.replace(regla, reemplazo); // reemplazo: texto o función
  }

  let cambiado = texto;
  for (const [regla, reemplazo] of palabrasSueltas) cambiado = cambiado.replace(regla, reemplazo);
  return cambiado !== texto ? cambiado : null;
}

// Revisa todos los textos que hay dentro de un elemento
function traducirTextosDe(raiz) {
  const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  const nodos = [];
  while (recorrido.nextNode()) nodos.push(recorrido.currentNode);

  nodos.forEach((nodo) => {
    const padre = nodo.parentElement;
    if (!padre || padre.closest(ZONAS_PROTEGIDAS)) return;
    const nuevo = traducirTexto(nodo.data, padre);
    if (nuevo !== null && nuevo !== nodo.data.trim()) nodo.data = nodo.data.replace(nodo.data.trim(), nuevo);
  });
}

// Traduce textos que viven en atributos: lo que dice una casilla vacía, los avisos al pasar el mouse, etc.
function traducirAtributosDe(raiz) {
  elementosEn(raiz, '[placeholder], [aria-label], [title]').forEach((elemento) => {
    if (elemento.closest('.fpf-flotante, .fpf-ayuda__panel')) return;
    ['placeholder', 'aria-label', 'title'].forEach((atributo) => {
      const valor = elemento.getAttribute(atributo);
      if (atributo === 'placeholder' && valor && /^(Añadir relación|Añadir una relación|Add relation|Add a relation)$/i.test(valor.trim())) {
        const nombres = nombresDeRelacionPara(elemento);
        elemento.setAttribute(atributo, nombres ? `Añadir ${nombres[0]}` : 'Añadir elementos');
        return;
      }
      if (!valor) return;
      const clave = valor.trim();
      const resumenFiltro = textoDeFiltroSimplificado(clave);
      if (resumenFiltro) elemento.setAttribute(atributo, resumenFiltro);
      else if (textosExactos[clave]) elemento.setAttribute(atributo, textosExactos[clave]);
      else if (atributo === 'aria-label' && etiquetasCampos[clave]) {
        elemento.setAttribute(atributo, etiquetasCampos[clave]);
      }
    });
  });
}

// Pone un texto de ayuda dentro de las casillas vacías de los formularios
function ponerAyudasEnCasillas(raiz) {
  elementosEn(raiz, 'input[name], textarea[name]').forEach((casilla) => {
    if (['checkbox', 'radio', 'hidden', 'file', 'search', 'password'].includes(casilla.type)) return;
    if (casilla.getAttribute('placeholder')) return; // ya tiene uno
    const nombreCampo = casilla.name.split('.').pop();
    const ayuda = placeholdersCampos[nombreCampo];
    if (ayuda) casilla.setAttribute('placeholder', ayuda);
  });
}

// La tarjeta "¡Descubre tu aplicación!" de la página de inicio confunde: la escondemos
function esconderRecorridoGuiado(raiz) {
  elementosEn(raiz, 'h2').forEach((titulo) => {
    if (/Descubre tu aplicaci|Discover your application/.test(titulo.textContent || '')) {
      const tarjeta = titulo.closest('section');
      if (tarjeta && tarjeta.style.display !== 'none') tarjeta.style.display = 'none';
    }
  });
}

// Pinta cada botón según lo que hace: guardar, publicar, borrar, crear…
const TIPOS_DE_BOTON = [
  ['borrar', /^(eliminar|borrar|quitar|descartar cambios|eliminar entrada)/i],
  ['despublicar', /^(despublicar|cancelar la publicación)/i],
  ['publicar', /^(publicar|volver a publicar|publicar cambios)/i],
  ['guardar', /^(guardar|confirmar|aceptar|actualizar)/i],
  ['crear', /^(crear|nuevo|nueva|subir)/i],
  ['cancelar', /^(cancelar|cerrar|volver)/i],
];
function marcarBotones(raiz) {
  if (!raiz.querySelectorAll) return;
  elementosEn(raiz, 'button:not([class*="fpf"]), a[href$="/create"]').forEach((boton) => {
    const texto = boton.textContent.trim();
    const nombreAccesible = `${boton.getAttribute('aria-label') || ''} ${boton.title || ''}`.trim();
    const esCerrar = /^(?:[×✕x](?!\s)|cerrar|close|dismiss)(?:\s+(?:el diálogo|el panel|la ventana|dialog|panel|window))?$/i
      .test(texto || nombreAccesible);
    if ((!texto && !esCerrar) || texto.length > 40 || boton.closest('[data-sonner-toast]')) return;
    const tipo = esCerrar ? ['cancelar'] : TIPOS_DE_BOTON.find(([, patron]) => patron.test(texto));
    if (tipo && boton.dataset.fpfAccion !== tipo[0]) boton.dataset.fpfAccion = tipo[0];
    if (!tipo && boton.dataset.fpfAccion) delete boton.dataset.fpfAccion;
  });
}

const NOMBRE_GENERICO_ENTRADA =
  /^(?:create\s+(?:a\s+)?(?:new\s+)?entry|crear\s+(?:(?:un|una)\s+)?(?:(?:nuevo|nueva)\s+)?entrada)$/i;

// Evita que los botones y títulos de creación muestren el nombre genérico de Strapi.
function nombrarBotonDeCreacion(raiz) {
  const tipo = window.location.pathname.match(/collection-types\/api::([a-z-]+)\./);
  let nombre = tipo && nombresDeCreacion[tipo[1]];
  if (tipo && tipo[1] === 'imagen') {
    const categoria = categoriaDeFotoPorDefecto();
    if (categoria === 'nosotros') nombre = 'nueva foto de Nosotros';
    else if (categoria === 'galeria') nombre = 'nueva foto de Inicio';
  }
  if (!nombre) return;

  elementosEn(raiz, 'button, a[href$="/create"], h1, h2').forEach((boton) => {
    if (!NOMBRE_GENERICO_ENTRADA.test(boton.textContent.replace(/\s+/g, ' ').trim())) return;
    const recorrido = document.createTreeWalker(boton, NodeFilter.SHOW_TEXT);
    while (recorrido.nextNode()) {
      const nodo = recorrido.currentNode;
      if (NOMBRE_GENERICO_ENTRADA.test(nodo.data.replace(/\s+/g, ' ').trim())) {
        nodo.data = nodo.data.replace(nodo.data.trim(), `Crear ${nombre}`);
        break;
      }
    }
  });
}

// Oculta únicamente el acceso de navegación a las cuentas que usa la web por dentro.
function ocultarUsuariosDeLaApi(raiz) {
  elementosEn(raiz, 'a[href*="users-permissions.user"]').forEach((enlace) => {
    const elementoMenu = enlace.closest('li') || enlace;
    elementoMenu.dataset.fpfOculto = 'si';
  });
}

function ocultarVolverCircularDeLaColeccion(raiz) {
  const rutaActual = window.location.pathname.replace(/\/+$/, '');
  const esListaColeccion = /\/content-manager\/collection-types\/[^/]+$/.test(rutaActual);
  elementosEn(raiz, 'a[data-fpf-volver-coleccion="si"]').forEach((enlace) => {
    if (!esListaColeccion) {
      enlace.removeAttribute('data-fpf-volver-coleccion');
      delete enlace.dataset.fpfOculto;
      enlace.removeAttribute('aria-hidden');
      enlace.removeAttribute('tabindex');
    }
  });
  if (!esListaColeccion) return;

  elementosEn(raiz, 'a').forEach((enlace) => {
    const texto = enlace.textContent.replace(/\s+/g, ' ').trim();
    if (texto !== 'Volver') return;
    enlace.dataset.fpfVolverColeccion = 'si';
    enlace.dataset.fpfOculto = 'si';
    enlace.setAttribute('aria-hidden', 'true');
    enlace.setAttribute('tabindex', '-1');
  });
}

function ocultarCamposSeparadosDeNosotros() {
  const ruta = window.location.pathname.replace(/%3A/gi, ':');
  if (!/collection-types\/api::seccion-institucional\.seccion-institucional/.test(ruta)) return;

  const normalizarEtiqueta = (etiqueta) => etiqueta.textContent
    .replace(/\s+/g, ' ')
    .replace(/i\s*$/, '')
    .replace(/\s*\*$/, '')
    .trim()
    .toLocaleLowerCase();
  const campoDeEtiqueta = (etiqueta) => {
    const texto = normalizarEtiqueta(etiqueta);
    if (texto === 'listas de esta sección' || texto === 'items') return 'items';
    if (texto === 'slug' || texto.startsWith('enlace corto')) return 'slug';
    return '';
  };
  const etiquetas = Array.from(document.querySelectorAll('label'))
    .map((etiqueta) => ({ etiqueta, campo: campoDeEtiqueta(etiqueta) }))
    .filter(({ campo }) => campo);
  const campos = new Set(['items', 'slug']);
  const controles = Array.from(document.querySelectorAll('[name]'))
    .filter((control) => campos.has((control.getAttribute('name') || '').split('.').pop()));

  const ocultar = (contenedor) => {
    contenedor.dataset.fpfOculto = 'si';
    contenedor.setAttribute('aria-hidden', 'true');
  };

  controles.forEach((control) => {
    const nombre = (control.getAttribute('name') || '').split('.').pop();
    let contenedor = control.parentElement;
    for (let nivel = 0; contenedor && nivel < 10; nivel += 1) {
      if (etiquetas.some(({ etiqueta, campo }) => campo === nombre && contenedor.contains(etiqueta))) {
        ocultar(contenedor);
        break;
      }
      contenedor = contenedor.parentElement;
    }
  });

  etiquetas.forEach(({ etiqueta, campo }) => {
    let contenedor = etiqueta.parentElement;
    for (let nivel = 0; contenedor && nivel < 8; nivel += 1) {
      const selector = campo === 'items'
        ? 'input[type="relation"], [name="items"], [role="combobox"], button:not(.fpf-campo-ayuda)'
        : '[name="slug"], input, textarea';
      if (contenedor.querySelector(selector)) {
        ocultar(contenedor);
        break;
      }
      contenedor = contenedor.parentElement;
    }
  });
}

// Se conservan las relaciones antiguas para el sitio, sin mostrarlas en el formulario simple.
function ocultarCamposTecnicosDeNosotros() {
  const ruta = window.location.pathname.replace(/%3A/gi, ':');
  if (!/collection-types\/api::seccion-institucional\.seccion-institucional/.test(ruta)) return;
  ocultarCamposSeparadosDeNosotros();
}

let menuContenidoActual;

function crearIconoPanelLateral() {
  const espacioSvg = 'http://www.w3.org/2000/svg';
  const icono = document.createElementNS(espacioSvg, 'svg');
  icono.setAttribute('viewBox', '0 0 24 24');
  icono.setAttribute('aria-hidden', 'true');
  icono.setAttribute('focusable', 'false');

  const marco = document.createElementNS(espacioSvg, 'rect');
  marco.setAttribute('x', '3');
  marco.setAttribute('y', '4');
  marco.setAttribute('width', '18');
  marco.setAttribute('height', '16');
  marco.setAttribute('rx', '2');
  marco.setAttribute('fill', 'none');
  marco.setAttribute('stroke', 'currentColor');
  marco.setAttribute('stroke-width', '1.8');

  const division = document.createElementNS(espacioSvg, 'path');
  division.setAttribute('d', 'M9 4v16');
  division.setAttribute('fill', 'none');
  division.setAttribute('stroke', 'currentColor');
  division.setAttribute('stroke-width', '1.8');
  icono.append(marco, division);
  return icono;
}

function buscarMenuContenido() {
  const primerEnlace = document.querySelector('a[href*="/content-manager/collection-types/"]');
  if (!primerEnlace) return null;

  let candidato = primerEnlace.parentElement;
  while (candidato && candidato !== document.body) {
    const tieneColecciones = candidato.querySelectorAll('a[href*="/content-manager/collection-types/"]').length >= 5;
    const tieneBusqueda = candidato.querySelector('input[type="search"], input[placeholder="Buscar"]');
    const rectangulo = candidato.getBoundingClientRect();
    if (tieneColecciones && tieneBusqueda && rectangulo.width >= 180 && rectangulo.height >= window.innerHeight * 0.4) {
      return candidato;
    }
    candidato = candidato.parentElement;
  }
  return null;
}

function ajustarMenuLateral() {
  if (!menuContenidoActual || !menuContenidoActual.isConnected) menuContenidoActual = buscarMenuContenido();
  if (!menuContenidoActual) {
    document.documentElement.removeAttribute('data-fpf-menu-contenido-oculto');
    const botonExistente = document.querySelector('.fpf-menu-toggle');
    if (botonExistente) botonExistente.remove();
    return;
  }

  menuContenidoActual.dataset.fpfMenuContenido = 'si';
  if (!menuContenidoActual.id) menuContenidoActual.id = 'fpf-menu-contenido';
  if (menuContenidoActual.dataset.fpfCierreMismoEnlace !== 'si') {
    const menu = menuContenidoActual;
    menu.addEventListener('click', (evento) => {
      const enlace = evento.target instanceof Element
        ? evento.target.closest('a[href*="/content-manager/collection-types/"]')
        : null;
      if (!enlace || !menu.contains(enlace)) return;

      const rutaEnlace = new URL(enlace.href, window.location.origin).pathname.replace(/\/+$/, '');
      const rutaActual = window.location.pathname.replace(/\/+$/, '');
      if (rutaEnlace !== rutaActual) return;

      evento.preventDefault();
      const rectangulo = menu.getBoundingClientRect();
      if (rectangulo.width > 0) menu.dataset.fpfMenuLeft = String(rectangulo.left);
      document.documentElement.dataset.fpfMenuContenidoOculto = 'si';
      ajustarMenuLateral();
    });
    menuContenidoActual.dataset.fpfCierreMismoEnlace = 'si';
  }

  let boton = document.querySelector('.fpf-menu-toggle');
  if (!boton) {
    boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'fpf-menu-toggle';
    boton.appendChild(crearIconoPanelLateral());
    boton.addEventListener('click', () => {
      const rectangulo = menuContenidoActual.getBoundingClientRect();
      if (rectangulo.width > 0) menuContenidoActual.dataset.fpfMenuLeft = String(rectangulo.left);
      const cerrado = document.documentElement.dataset.fpfMenuContenidoOculto !== 'si';
      if (cerrado) document.documentElement.dataset.fpfMenuContenidoOculto = 'si';
      else document.documentElement.removeAttribute('data-fpf-menu-contenido-oculto');
      ajustarMenuLateral();
    });
    document.body.appendChild(boton);
  }

  const cerrado = document.documentElement.dataset.fpfMenuContenidoOculto === 'si';
  boton.title = cerrado ? 'Mostrar menú de contenido' : 'Ocultar menú de contenido';
  boton.setAttribute('aria-label', boton.title);
  boton.setAttribute('aria-expanded', String(!cerrado));
  boton.setAttribute('aria-controls', menuContenidoActual.id);
  const rectangulo = menuContenidoActual.getBoundingClientRect();
  const izquierda = cerrado
    ? Math.max(70, Number(menuContenidoActual.dataset.fpfMenuLeft) || 70)
    : Math.max(8, rectangulo.right - 46);
  boton.style.left = `${izquierda}px`;
  boton.style.top = cerrado ? '10px' : `${Math.max(8, rectangulo.top + 12)}px`;
}

let botonAyudaCampoActivo;
let tooltipAyudaCampoActivo;
let limpiarEventosAyudaCampo = () => {};
let numeroTooltipAyudaCampo = 0;
let temporizadorCerrarAyudaCampo;

function cerrarAyudaCampo() {
  if (!botonAyudaCampoActivo) return;
  window.clearTimeout(temporizadorCerrarAyudaCampo);
  botonAyudaCampoActivo.setAttribute('aria-expanded', 'false');
  botonAyudaCampoActivo.removeAttribute('aria-describedby');
  if (tooltipAyudaCampoActivo) tooltipAyudaCampoActivo.remove();
  limpiarEventosAyudaCampo();
  botonAyudaCampoActivo = null;
  tooltipAyudaCampoActivo = null;
  limpiarEventosAyudaCampo = () => {};
}

function cancelarCierreAyudaCampo() {
  window.clearTimeout(temporizadorCerrarAyudaCampo);
}

function programarCierreAyudaCampo() {
  cancelarCierreAyudaCampo();
  temporizadorCerrarAyudaCampo = window.setTimeout(cerrarAyudaCampo, 250);
}

function posicionarAyudaCampo(boton, tooltip) {
  const margen = 12;
  const ancho = Math.max(1, Math.min(280, window.innerWidth - margen * 2));
  tooltip.style.width = `${ancho}px`;
  tooltip.style.left = `${margen}px`;
  tooltip.style.top = `${margen}px`;

  const botonRect = boton.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  const izquierda = Math.min(Math.max(margen, botonRect.left), Math.max(margen, window.innerWidth - ancho - margen));
  const debajo = botonRect.bottom + 8;
  const arriba = Math.max(margen, botonRect.top - tooltipRect.height - 8);
  const arribaDisponible = debajo + tooltipRect.height <= window.innerHeight - margen;
  tooltip.style.left = `${izquierda}px`;
  tooltip.style.top = `${arribaDisponible ? debajo : arriba}px`;
}

function mostrarAyudaCampo(boton, descripcion) {
  if (botonAyudaCampoActivo === boton) return;
  cerrarAyudaCampo();

  const tooltip = document.createElement('div');
  tooltip.className = 'fpf-campo-ayuda-tooltip';
  tooltip.id = `fpf-ayuda-campo-${++numeroTooltipAyudaCampo}`;
  tooltip.setAttribute('role', 'tooltip');
  tooltip.textContent = descripcion;
  document.body.appendChild(tooltip);

  botonAyudaCampoActivo = boton;
  tooltipAyudaCampoActivo = tooltip;
  boton.setAttribute('aria-expanded', 'true');
  boton.setAttribute('aria-describedby', tooltip.id);
  posicionarAyudaCampo(boton, tooltip);

  const cerrarAlHacerClicAfuera = (evento) => {
    if (!boton.contains(evento.target) && !tooltip.contains(evento.target)) cerrarAyudaCampo();
  };
  const cerrarConEscape = (evento) => {
    if (evento.key === 'Escape') cerrarAyudaCampo();
  };
  const recolocar = () => posicionarAyudaCampo(boton, tooltip);
  const cerrarAlDesplazarse = () => cerrarAyudaCampo();
  const mantenerAbierta = () => cancelarCierreAyudaCampo();
  const cerrarAlSalir = () => programarCierreAyudaCampo();
  tooltip.addEventListener('pointerenter', mantenerAbierta);
  tooltip.addEventListener('pointerleave', cerrarAlSalir);
  document.addEventListener('pointerdown', cerrarAlHacerClicAfuera, true);
  document.addEventListener('keydown', cerrarConEscape);
  window.addEventListener('resize', recolocar);
  window.addEventListener('scroll', cerrarAlDesplazarse, true);
  limpiarEventosAyudaCampo = () => {
    document.removeEventListener('pointerdown', cerrarAlHacerClicAfuera, true);
    document.removeEventListener('keydown', cerrarConEscape);
    window.removeEventListener('resize', recolocar);
    window.removeEventListener('scroll', cerrarAlDesplazarse, true);
    tooltip.removeEventListener('pointerenter', mantenerAbierta);
    tooltip.removeEventListener('pointerleave', cerrarAlSalir);
  };
}

function abrirAyudaCampo(boton, descripcion) {
  if (botonAyudaCampoActivo === boton) {
    cerrarAyudaCampo();
    return;
  }
  mostrarAyudaCampo(boton, descripcion);
}

// Añade una ayuda accesible y breve junto a cada etiqueta de formulario.
function ponerIconosDeAyuda(raiz) {
  elementosEn(raiz, 'label').forEach((etiqueta) => {
    if (etiqueta.closest('.fpf-campo-ayuda, .fpf-ayuda__panel, .fpf-flotante')) return;
    if (etiqueta.dataset.fpfAyuda === 'si') return;

    const control = (etiqueta.htmlFor && document.getElementById(etiqueta.htmlFor))
      || etiqueta.parentElement.querySelector('input, textarea, select, [role="combobox"], [role="checkbox"], [role="radio"]');
    const nombreCampo = control && (control.dataset.fpfNombreCampo || control.name || control.id || '').split('.').pop();
    const textoEtiqueta = etiqueta.textContent.replace(/\s+/g, ' ').replace(/\s*\*$/, '').trim();
    if (!textoEtiqueta) return;

    const nombrePorEtiqueta = Object.keys(etiquetasCampos).find((campo) =>
      etiquetasCampos[campo].toLocaleLowerCase() === textoEtiqueta.toLocaleLowerCase());
    const esDestinoDeFoto = nombreCampo === 'categoria'
      && /api::imagen\.imagen/.test(window.location.pathname);
    const esFotoDeBloqueNosotros = nombreCampo === 'imagen'
      && /api::seccion-institucional\.seccion-institucional/.test(window.location.pathname);
    const descripcion = esDestinoDeFoto
      ? categoriaDeFotoPorDefecto() === 'nosotros'
        ? 'Esta foto se guardará únicamente en Nosotros.'
        : categoriaDeFotoPorDefecto() === 'galeria'
          ? 'Esta foto se guardará únicamente en Inicio.'
          : 'El destino de la foto se define desde el apartado del menú.'
      : esFotoDeBloqueNosotros
        ? 'Sube o elige aquí la foto que acompañará a este texto en Nosotros.'
      : nombreCampo === 'orden' && /api::seccion-institucional\.seccion-institucional/.test(window.location.pathname)
        ? 'Este número ordena los bloques completos de Nosotros: el 1 aparece primero. No ordena la foto dentro del bloque.'
      : nombreCampo === 'orden' && /api::imagen\.imagen/.test(window.location.pathname)
        ? 'Indica el lugar de esta foto en la sección. Usa un número entero desde 1: 1 aparece primero y no repitas el mismo número en esta sección.'
      : descripcionesCampos[nombreCampo] || descripcionesCampos[nombrePorEtiqueta]
      || (control && control.type === 'file'
        ? `Elige un archivo para ${textoEtiqueta.toLowerCase()}.`
        : control && (control.tagName === 'SELECT' || control.getAttribute('role') === 'combobox')
          ? `Selecciona la opción que corresponda a ${textoEtiqueta.toLowerCase()}.`
          : `Completa este espacio con la información de ${textoEtiqueta.toLowerCase()}.`);

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'fpf-campo-ayuda';
    boton.textContent = 'i';
    boton.title = descripcion;
    boton.setAttribute('aria-label', `Ayuda para ${textoEtiqueta}: ${descripcion}`);
    boton.setAttribute('aria-expanded', 'false');
    boton.dataset.fpfCampoAyuda = 'si';
    boton.addEventListener('click', (evento) => {
      evento.preventDefault();
      evento.stopPropagation();
      if (botonAyudaCampoActivo === boton && boton.dataset.fpfAyudaHover === 'si') {
        boton.dataset.fpfAyudaHover = 'no';
        cancelarCierreAyudaCampo();
        return;
      }
      abrirAyudaCampo(boton, descripcion);
    });
    boton.addEventListener('pointerenter', (evento) => {
      if (evento.pointerType !== 'mouse') return;
      boton.dataset.fpfAyudaHover = 'si';
      cancelarCierreAyudaCampo();
      if (botonAyudaCampoActivo !== boton) mostrarAyudaCampo(boton, descripcion);
    });
    boton.addEventListener('pointerleave', (evento) => {
      if (evento.pointerType === 'mouse') {
        boton.dataset.fpfAyudaHover = 'no';
        programarCierreAyudaCampo();
      }
    });

    etiqueta.insertAdjacentElement('afterend', boton);
    etiqueta.dataset.fpfAyuda = 'si';
  });
}

// Pone una nota corta debajo de ciertos campos (Bloqueado, Confirmada)
function ponerNotasDeAyuda(raiz) {
  Object.entries(notasDeCampos).forEach(([campo, nota]) => {
    elementosEn(raiz, `input[name="${campo}"]`).forEach((casilla) => {
      // El "campo" completo es el primer contenedor que tiene su etiqueta
      let caja = casilla.parentElement;
      while (caja && !caja.querySelector('label')) caja = caja.parentElement;
      if (!caja || caja.querySelector('.fpf-nota')) return;
      const aviso = document.createElement('p');
      aviso.className = 'fpf-nota';
      aviso.textContent = nota;
      caja.appendChild(aviso);
    });
  });
}

const REGLAS_ENTERAS = {
  orden: { minimo: 1, mensaje: 'Escribe un número entero igual o mayor que 1.' },
  anio: { minimo: 1, mensaje: 'Escribe un año entero mayor que cero.' },
  anio_inicio: { minimo: 1, mensaje: 'Escribe un año de inicio entero mayor que cero.' },
  anio_fin: { minimo: 1, mensaje: 'Escribe un año de fin entero mayor que cero.' },
  descargas: { minimo: 0, mensaje: 'Escribe cero o un número entero positivo.' },
};

function nombreDeCampo(campo) {
  return (campo.name || '').split('.').pop();
}

function controlesEnteros(raiz) {
  return elementosEn(raiz, 'input[name]').filter((campo) =>
    Object.prototype.hasOwnProperty.call(REGLAS_ENTERAS, nombreDeCampo(campo)));
}

function establecerErrorNumerico(campo, mensaje) {
  campo.setCustomValidity(mensaje);
  if (mensaje) {
    campo.dataset.fpfValidacionNumerica = 'si';
    campo.setAttribute('aria-invalid', 'true');
  } else if (campo.dataset.fpfValidacionNumerica === 'si') {
    campo.removeAttribute('aria-invalid');
  }
}

function validarCamposNumericos(raiz = document) {
  const campos = controlesEnteros(raiz);
  const porNombre = new Map();
  campos.forEach((campo) => {
    const nombre = nombreDeCampo(campo);
    const regla = REGLAS_ENTERAS[nombre];
    campo.min = String(regla.minimo);
    campo.step = '1';
    campo.dataset.fpfValidacionNumerica = 'si';
    if (!porNombre.has(nombre)) porNombre.set(nombre, campo);

    const valor = campo.value.trim();
    let mensaje = '';
    if (valor && !Number.isInteger(Number(valor))) mensaje = 'Escribe un número entero.';
    else if (valor && Number(valor) < regla.minimo) mensaje = regla.mensaje;
    establecerErrorNumerico(campo, mensaje);
  });

  const inicio = porNombre.get('anio_inicio');
  const fin = porNombre.get('anio_fin');
  if (inicio && fin && inicio.value.trim() && fin.value.trim()
    && Number.isInteger(Number(inicio.value)) && Number.isInteger(Number(fin.value))
    && Number(fin.value) < Number(inicio.value)
    && !fin.validationMessage) {
    establecerErrorNumerico(fin, 'El año de fin no puede ser anterior al año de inicio.');
  }

  return campos.find((campo) => !campo.disabled && campo.validationMessage) || null;
}

function prepararValidacionesNumericas(raiz) {
  controlesEnteros(raiz).forEach((campo) => {
    if (campo.dataset.fpfEscuchaValidacion === 'si') return;
    campo.dataset.fpfEscuchaValidacion = 'si';
    const revisar = () => validarCamposNumericos(campo.form || document);
    campo.addEventListener('input', revisar);
    campo.addEventListener('change', revisar);
  });
  validarCamposNumericos(raiz);
}

function bloquearGuardadoInvalido(evento) {
  const objetivo = evento.target instanceof Element ? evento.target : null;
  const boton = objetivo && objetivo.closest(
    'button[data-fpf-accion="guardar"], button[data-fpf-accion="publicar"]',
  );
  if (!boton) return;

  const invalido = validarCamposNumericos(boton.closest('form') || document);
  if (!invalido) return;
  evento.preventDefault();
  evento.stopImmediatePropagation();
  invalido.focus();
  invalido.reportValidity();
}

let temporizadorAvisoConexion;

function mostrarAvisoConexion(mensaje, estado) {
  let aviso = document.querySelector('.fpf-estado-conexion');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.className = 'fpf-estado-conexion';
    document.body.appendChild(aviso);
  }
  aviso.dataset.estado = estado;
  aviso.setAttribute('role', estado === 'sin-conexion' ? 'alert' : 'status');
  aviso.setAttribute('aria-live', 'polite');
  aviso.textContent = mensaje;
  return aviso;
}

function avisarSinConexion() {
  window.clearTimeout(temporizadorAvisoConexion);
  mostrarAvisoConexion(
    'Sin conexión. No cierres el formulario; al volver la conexión podrás intentar guardar nuevamente.',
    'sin-conexion',
  );
}

function avisarConexionRestablecida() {
  const aviso = document.querySelector('.fpf-estado-conexion');
  if (!aviso) return;
  mostrarAvisoConexion('Conexión restablecida. Puedes continuar.', 'restablecida');
  temporizadorAvisoConexion = window.setTimeout(() => aviso.remove(), 5000);
}

// Marca cada aviso (arriba de la pantalla) como error, éxito o información para pintarlo bien
const RASGO_ICONO_ERROR = 'm-1 7a1 1 0 0 1 2 0v7'; // el signo de exclamación
function marcarAvisos(raiz) {
  if (!raiz.querySelectorAll) return;
  elementosEn(raiz, '[data-sonner-toast]').forEach((aviso) => {
    const dibujo = aviso.querySelector('svg path');
    const trazo = dibujo ? dibujo.getAttribute('d') || '' : '';
    const tipo = trazo.includes(RASGO_ICONO_ERROR) ? 'error' : /check|m-?\d+\.?\d* 12/i.test(trazo) ? 'ok' : 'info';
    if (aviso.dataset.fpfAviso !== tipo) aviso.dataset.fpfAviso = tipo;
  });
}

// Cierra el panel de estado siete segundos después de finalizar una subida correcta.
const cierresDeSubida = new WeakMap();
const EXITO_SUBIDA = /subida completada|upload complete/i;
function buscarAvisosDeSubida(raiz) {
  const base = raiz.nodeType === Node.ELEMENT_NODE ? raiz : raiz.parentElement;
  if (!base) return [];

  const candidatos = new Set();
  const recorrido = document.createTreeWalker(base, NodeFilter.SHOW_TEXT);
  while (recorrido.nextNode()) {
    if (!EXITO_SUBIDA.test(recorrido.currentNode.textContent || '')) continue;
    let elemento = recorrido.currentNode.parentElement;
    while (elemento && elemento !== document.body) {
      if (elemento.querySelector('button')) {
        candidatos.add(elemento);
        break;
      }
      elemento = elemento.parentElement;
    }
  }

  let ancestro = base;
  while (ancestro && ancestro !== document.body) {
    if (EXITO_SUBIDA.test(ancestro.textContent || '') && ancestro.querySelector('button')) candidatos.add(ancestro);
    ancestro = ancestro.parentElement;
  }

  return Array.from(candidatos).filter((aviso) =>
    !Array.from(candidatos).some((otro) => otro !== aviso && aviso.contains(otro)));
}

function cerrarSubidasCompletadas(raiz) {
  buscarAvisosDeSubida(raiz).forEach((aviso) => {
    if (cierresDeSubida.has(aviso)) return;
    const temporizador = window.setTimeout(() => {
      if (aviso.isConnected && EXITO_SUBIDA.test(aviso.textContent)) {
        const botones = Array.from(aviso.querySelectorAll('button'));
        const botonCerrar = botones.find((boton) => {
          const descripcion = `${boton.getAttribute('aria-label') || ''} ${boton.title || ''}`;
          return /cerrar|close|dismiss/i.test(descripcion) || /^[×✕x]$/i.test(boton.textContent.trim());
        }) || botones[botones.length - 1];
        if (botonCerrar) botonCerrar.click();
      }
      cierresDeSubida.delete(aviso);
    }, 7000);
    cierresDeSubida.set(aviso, temporizador);
  });
}

function quitarMarcoDelCampo(selector) {
  const limpiarMarco = (contenedor) => {
    contenedor.classList.add('fpf-color-field');
    ['border', 'outline', 'box-shadow'].forEach((propiedad) => {
      contenedor.style.setProperty(propiedad, 'none', 'important');
    });
    contenedor.style.setProperty('background', 'transparent', 'important');
  };
  limpiarMarco(selector);

  let contenedor = selector.parentElement;
  for (let nivel = 0; contenedor && contenedor !== document.body && nivel < 5; nivel += 1) {
    const estilos = window.getComputedStyle(contenedor);
    const tieneBorde = ['Top', 'Right', 'Bottom', 'Left'].some((lado) =>
      parseFloat(estilos[`border${lado}Width`]) > 0 && estilos[`border${lado}Style`] !== 'none');
    if (tieneBorde) {
      limpiarMarco(contenedor);
      return;
    }
    contenedor = contenedor.parentElement;
  }
  if (selector.parentElement) limpiarMarco(selector.parentElement);
}

function ocultarCampoColor(campo) {
  campo.classList.add('fpf-color-original');
  campo.setAttribute('aria-hidden', 'true');
  campo.setAttribute('hidden', '');
  campo.tabIndex = -1;
  campo.style.setProperty('display', 'none', 'important');
}

function buscarSelectorDeColor(campo) {
  let hermano = campo.nextElementSibling;
  while (hermano && !hermano.classList.contains('fpf-colores')) hermano = hermano.nextElementSibling;
  return hermano;
}

// Muestra primero los colores institucionales y conserva un selector nativo para cualquier tono.
function montarSelectorDeColor(raiz) {
  if (!raiz.querySelectorAll) return;
  elementosEn(raiz, 'input[name="color"]').forEach((campo) => {
    if (campo.type !== 'text') return;

    ocultarCampoColor(campo);
    let selector = buscarSelectorDeColor(campo);
    if (!selector) {
      selector = crearSelectorDeColor(campo);
      campo.insertAdjacentElement('afterend', selector);
      campo.addEventListener('input', () => pintarColorElegido(selector, campo));
      campo.addEventListener('change', () => pintarColorElegido(selector, campo));
    }
    campo.dataset.fpfColorLibre = 'si';
    quitarMarcoDelCampo(selector);
    pintarColorElegido(selector, campo);
  });
}

function crearSelectorDeColor(campo) {
  const caja = document.createElement('div');
  caja.className = 'fpf-colores';
  caja.setAttribute('aria-label', 'Selector de color');
  const titulo = document.createElement('p');
  titulo.className = 'fpf-colores__titulo';
  titulo.textContent = 'Colores recomendados de la Fundación';
  const fila = document.createElement('div');
  fila.className = 'fpf-colores__fila';
  coloresFundacion.forEach(([nombre, codigo]) => {
    const circulo = document.createElement('button');
    circulo.type = 'button';
    circulo.className = 'fpf-color';
    circulo.dataset.nombre = nombre;
    circulo.dataset.codigo = codigo;
    circulo.title = nombre.charAt(0).toUpperCase() + nombre.slice(1);
    circulo.setAttribute('aria-label', `Usar el color ${nombre}`);
    circulo.style.setProperty('--c', codigo);
    circulo.addEventListener('click', () => guardarColor(campo, codigo));
    fila.appendChild(circulo);
  });

  const selectorLibre = document.createElement('div');
  selectorLibre.className = 'fpf-colores__personalizado';
  const etiquetaLibre = document.createElement('span');
  etiquetaLibre.textContent = 'Elegir cualquier color';
  const rueda = document.createElement('button');
  rueda.type = 'button';
  rueda.className = 'fpf-colores__rueda';
  rueda.setAttribute('aria-label', 'Abrir la rueda de colores');
  rueda.title = 'Abrir la rueda de colores';
  const selectorNativo = document.createElement('input');
  selectorNativo.type = 'color';
  selectorNativo.className = 'fpf-colores__selector-nativo';
  selectorNativo.setAttribute('aria-label', 'Elegir cualquier color');
  selectorNativo.setAttribute('aria-hidden', 'true');
  selectorNativo.tabIndex = -1;
  selectorNativo.addEventListener('input', () => guardarColor(campo, selectorNativo.value));
  selectorNativo.addEventListener('change', () => guardarColor(campo, selectorNativo.value));
  rueda.addEventListener('click', () => selectorNativo.click());
  selectorLibre.append(etiquetaLibre, rueda, selectorNativo);

  const leyenda = document.createElement('p');
  leyenda.className = 'fpf-colores__leyenda';
  caja.append(titulo, fila, selectorLibre, leyenda);
  return caja;
}

function colorHex(valor) {
  const actual = valor.trim().toLowerCase();
  if (/^#[\da-f]{6}$/i.test(actual)) return actual;
  const institucional = coloresFundacion.find(([nombre]) => nombre === actual);
  return institucional ? institucional[1] : '#6e3fb0';
}

function guardarColor(campo, color) {
  if (campo.disabled || campo.readOnly || !/^#[\da-f]{6}$/i.test(color)) return;
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  if (descriptor && descriptor.set) descriptor.set.call(campo, color);
  else campo.value = color;
  campo.dispatchEvent(new Event('input', { bubbles: true }));
  campo.dispatchEvent(new Event('change', { bubbles: true }));
}

function pintarColorElegido(selector, campo) {
  const actual = campo.value.trim().toLowerCase();
  const actualHex = colorHex(actual);
  const rueda = selector.querySelector('.fpf-colores__rueda');
  const selectorNativo = selector.querySelector('.fpf-colores__selector-nativo');
  selectorNativo.value = actualHex;
  rueda.style.setProperty('--color-elegido', actualHex);
  rueda.disabled = campo.disabled || campo.readOnly;
  selectorNativo.disabled = campo.disabled || campo.readOnly;
  selector.querySelectorAll('.fpf-color').forEach((circulo) => {
    const elegido = actual === circulo.dataset.nombre || actual === circulo.dataset.codigo.toLowerCase();
    circulo.setAttribute('aria-pressed', String(elegido));
    circulo.disabled = campo.disabled || campo.readOnly;
  });
  const leyenda = selector.querySelector('.fpf-colores__leyenda');
  const texto = actual ? 'Color elegido' : 'Todavía no has elegido un color';
  if (leyenda.textContent !== texto) leyenda.textContent = texto;
}

const DESTINOS_DE_FOTO = [
  ['', 'Elige dónde aparecerá'],
  ['galeria', 'Inicio'],
  ['nosotros', 'Nosotros'],
];

function categoriaDeFotoPorDefecto() {
  const parametros = new URLSearchParams(window.location.search);
  const categoriaFiltrada = parametros.get('filters[$and][0][categoria][$eq]');
  const guardada = window.sessionStorage.getItem('fpf-destino-foto');
  const categoria = categoriaFiltrada || guardada;
  return categoria === 'galeria' || categoria === 'nosotros' ? categoria : '';
}

function actualizarCampoDeTexto(campo, valor) {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  if (descriptor && descriptor.set) descriptor.set.call(campo, valor);
  else campo.value = valor;
  campo.dispatchEvent(new Event('input', { bubbles: true }));
  campo.dispatchEvent(new Event('change', { bubbles: true }));
}

function montarSelectorDestinoFoto(raiz) {
  if (!/collection-types\/api::imagen\.imagen/.test(window.location.pathname)) return;

  elementosEn(raiz, 'input[name="categoria"]').forEach((campo) => {
    if (campo.type !== 'text') return;

    const categoriaContexto = categoriaDeFotoPorDefecto();
    let selector = campo.parentElement.querySelector('.fpf-destino-foto');
    if (!selector) {
      selector = document.createElement('select');
      selector.className = 'fpf-destino-foto';
      selector.id = `${campo.id}-destino`;
      selector.dataset.fpfNombreCampo = 'categoria';
      const opciones = categoriaContexto
        ? DESTINOS_DE_FOTO.filter(([valor]) => valor === categoriaContexto)
        : DESTINOS_DE_FOTO;
      opciones.forEach(([valor, texto]) => {
        const opcion = document.createElement('option');
        opcion.value = valor;
        opcion.textContent = texto;
        selector.appendChild(opcion);
      });
      selector.addEventListener('change', () => {
        if (selector.value) actualizarCampoDeTexto(campo, selector.value);
      });
      campo.insertAdjacentElement('afterend', selector);

      Array.from(document.querySelectorAll('label')).forEach((etiqueta) => {
        if (etiqueta.htmlFor === campo.id) etiqueta.htmlFor = selector.id;
      });
    }

    campo.style.setProperty('display', 'none', 'important');
    campo.setAttribute('aria-hidden', 'true');
    campo.tabIndex = -1;
    selector.disabled = campo.disabled || campo.readOnly || Boolean(categoriaContexto);
    const valorActual = campo.value.trim().toLowerCase();
    const valorGuardado = ['inicio', 'galeria', 'galería'].includes(valorActual)
      ? 'galeria'
      : valorActual === 'nosotros' ? 'nosotros' : valorActual;
    const valorDestino = valorGuardado || categoriaContexto || 'galeria';

    if (valorDestino && !Array.from(selector.options).some((opcion) => opcion.value === valorDestino)) {
      const opcionAnterior = document.createElement('option');
      opcionAnterior.value = valorDestino;
      opcionAnterior.textContent = 'Otro destino guardado';
      selector.appendChild(opcionAnterior);
    }
    selector.value = valorDestino;
    if (valorDestino !== valorActual) actualizarCampoDeTexto(campo, valorDestino);
  });
}

const temporizadoresBusqueda = new WeakMap();

function activarBusquedaAutomatica(raiz) {
  elementosEn(raiz, 'input[type="search"]').forEach((casilla) => {
    if (!casilla.closest('form[role="search"]')
      || casilla.name === 'search_contentType'
      || casilla.dataset.fpfBusquedaAutomatica === 'si') return;
    casilla.dataset.fpfBusquedaAutomatica = 'si';
    casilla.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter') window.clearTimeout(temporizadoresBusqueda.get(casilla));
    });
    casilla.addEventListener('input', (evento) => {
      window.clearTimeout(temporizadoresBusqueda.get(casilla));
      if (evento.isComposing) return;
      const temporizador = window.setTimeout(() => {
        if (!casilla.isConnected || casilla.disabled) return;
        if (casilla.form && typeof casilla.form.requestSubmit === 'function') {
          casilla.form.requestSubmit();
          return;
        }
        casilla.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Enter',
          code: 'Enter',
          keyCode: 13,
          which: 13,
          bubbles: true,
        }));
      }, 450);
      temporizadoresBusqueda.set(casilla, temporizador);
    });
  });
}

function revisarTodo(raiz) {
  if (botonAyudaCampoActivo && !botonAyudaCampoActivo.isConnected) cerrarAyudaCampo();
  limitarOpcionesDeFiltro(raiz);
  traducirTextosDe(raiz);
  traducirAtributosDe(raiz);
  simplificarFormularioDeFiltro(raiz);
  ocultarFiltrosSinOpciones(raiz);
  activarBusquedaAutomatica(raiz);
  ponerAyudasEnCasillas(raiz);
  montarSelectorDestinoFoto(raiz);
  esconderRecorridoGuiado(raiz);
  marcarBotones(raiz);
  nombrarBotonDeCreacion(raiz);
  ocultarUsuariosDeLaApi(raiz);
  ocultarVolverCircularDeLaColeccion(raiz);
  ocultarCamposTecnicosDeNosotros();
  ponerIconosDeAyuda(raiz);
  ponerNotasDeAyuda(raiz);
  prepararValidacionesNumericas(raiz);
  marcarAvisos(raiz);
  cerrarSubidasCompletadas(raiz);
  montarSelectorDeColor(raiz);
  ocultarColumnaId(raiz);
}

function camposPermitidosDeFiltro() {
  const ruta = window.location.pathname.replace(/\/+$/, '');
  if (ruta === '/admin/settings/users') return ['Active user'];

  const tipo = ruta.match(/\/collection-types\/([^/]+)/);
  return tipo && Object.prototype.hasOwnProperty.call(camposDeFiltroPorTipo, tipo[1])
    ? camposDeFiltroPorTipo[tipo[1]]
    : null;
}

function etiquetaDeFiltro(campo) {
  if (campo === 'Estado') return 'Estado de publicación';
  if (campo === 'estado') return 'Estado del proyecto';
  if (campo === 'Active user') return 'Estado del usuario';
  return etiquetasCampos[campo] || textosExactos[campo] || campo;
}

function textoDeFiltroSimplificado(texto) {
  const coincidencia = texto.match(/^(.+?)\s+(?:es|is)\s+(.+)$/i);
  if (!coincidencia) return null;

  const campos = camposPermitidosDeFiltro() || [];
  const campo = campoPorEtiqueta(coincidencia[1], campos);
  if (!campo) return null;

  const valor = coincidencia[2].trim();
  const valorEnMinuscula = valor.toLocaleLowerCase();
  const etiquetaValor = campo === 'Active user'
    ? (valorEnMinuscula === 'true' ? 'Activo' : 'Inactivo')
    : campo === 'Estado' && /^(draft|borrador)$/i.test(valor)
      ? 'Borrador'
      : campo === 'Estado' && /^(published|publicado)$/i.test(valor)
        ? 'Publicado'
    : valoresDeFiltro[valor] || textosExactos[valor] || valor;
  return `${etiquetaDeFiltro(campo)}: ${etiquetaValor}`;
}

function campoPorEtiqueta(etiqueta, campos) {
  const texto = etiqueta.trim();
  return campos.find((campo) => campo === texto || etiquetaDeFiltro(campo) === texto);
}

function dialogoDeFiltro(raiz = document) {
  const dialogos = elementosEn(raiz, '[role="dialog"]');
  const dialogoCercano = raiz instanceof Element ? raiz.closest('[role="dialog"]') : null;
  return dialogos.find((dialogo) => selectorCampoDeFiltro(dialogo))
    || (dialogoCercano && selectorCampoDeFiltro(dialogoCercano) ? dialogoCercano : null);
}

function opcionOculta(opcion, ocultar) {
  if (ocultar) {
    opcion.dataset.fpfFiltroOculto = 'si';
    opcion.setAttribute('aria-hidden', 'true');
    opcion.setAttribute('aria-disabled', 'true');
  } else {
    delete opcion.dataset.fpfFiltroOculto;
    opcion.removeAttribute('aria-hidden');
    opcion.removeAttribute('aria-disabled');
  }
}

function valoresDeColumna(campo) {
  const rejilla = document.querySelector('[role="grid"], table');
  if (!rejilla) return [];

  const encabezado = rejilla.querySelector('thead tr, [role="rowgroup"] [role="row"]');
  const filas = Array.from(rejilla.querySelectorAll('tbody tr, [role="rowgroup"] [role="row"]'))
    .filter((fila) => fila !== encabezado);
  const celdas = (fila) => Array.from(fila.querySelectorAll('[role="gridcell"], th, td'));
  const encabezados = encabezado ? celdas(encabezado) : [];
  const etiqueta = etiquetaDeFiltro(campo).toLocaleLowerCase();
  const indice = encabezados.findIndex((celda) => celda.textContent.trim().toLocaleLowerCase() === etiqueta);
  if (indice < 0) return [];

  return Array.from(new Set(filas.map((fila) => {
    const celdasFila = celdas(fila);
    return celdasFila[indice] ? celdasFila[indice].textContent.trim() : '';
  }).filter(Boolean)));
}

function limitarOpcionesDeFiltro(raiz) {
  const lista = raiz.matches?.('[role="listbox"]')
    ? raiz
    : raiz.closest?.('[role="listbox"]') || raiz.querySelector?.('[role="listbox"]');
  if (!lista || !lista.id) return;

  const selector = Array.from(document.querySelectorAll('[role="combobox"]'))
    .find((elemento) => elemento.getAttribute('aria-controls') === lista.id);
  if (!selector) return;

  const dialogo = selector.closest('[role="dialog"]');
  const selectorCampo = dialogo && selectorCampoDeFiltro(dialogo);
  const permitidos = camposPermitidosDeFiltro();
  if (!selectorCampo || !permitidos) return;

  if (selector === selectorCampo) {
    elementosEn(lista, '[role="option"]').forEach((opcion) => {
      const texto = opcion.textContent.trim();
      const claveAnterior = opcion.dataset.fpfClaveFiltro || texto;
      const clave = campoPorEtiqueta(texto, permitidos)
        || campoPorEtiqueta(claveAnterior, permitidos)
        || claveAnterior;
      opcion.dataset.fpfClaveFiltro = clave;
      const valoresZona = clave === 'zona' ? valoresDeColumna('zona') : null;
      const esIndicacion = /^(Seleccionar campo|Elige un filtro)$/i.test(texto);
      const ocultar = !esIndicacion
        && (!permitidos.includes(clave) || (valoresZona && valoresZona.length === 0));
      opcionOculta(opcion, ocultar);
    });

    const claveActual = selectorCampo.dataset.fpfCampoActual
      || campoPorEtiqueta(selectorCampo.textContent, permitidos);
    if (claveActual) selectorCampo.dataset.fpfCampoActual = claveActual;
    return;
  }

  const claveCampo = selectorCampo.dataset.fpfCampoActual
    || campoPorEtiqueta(selectorCampo.textContent, permitidos);
  if (claveCampo !== 'Estado') return;

  elementosEn(lista, '[role="option"]').forEach((opcion) => {
    const texto = opcion.textContent.trim();
    if (!opcion.dataset.fpfClaveFiltro) opcion.dataset.fpfClaveFiltro = texto;
    opcionOculta(opcion, /modificado|modified|sin modificar|unmodified/i.test(opcion.dataset.fpfClaveFiltro));
  });
}

function ocultarControlDeValor(control, ocultar) {
  if (!control) return;
  const contenedor = control.matches('input[type="checkbox"]')
    ? control.parentElement
    : control.matches('input[name="value"]')
      ? control.parentElement && control.parentElement.parentElement
      : control;
  if (!contenedor) return;
  if (ocultar) contenedor.dataset.fpfValorOculto = 'si';
  else delete contenedor.dataset.fpfValorOculto;
}

function selectorBooleano(dialogo, input, campo) {
  const contenedorNativo = input.parentElement;
  if (!contenedorNativo) return;
  ocultarControlDeValor(input, true);

  let grupo = dialogo.querySelector('.fpf-filtro-simple__opciones');
  if (!grupo) {
    grupo = document.createElement('div');
    grupo.className = 'fpf-filtro-simple__opciones';
    contenedorNativo.after(grupo);
  }
  if (grupo.dataset.fpfCampo === campo && grupo.children.length === 2) return;

  const etiquetas = campo === 'Active user'
    ? ['Inactivo', 'Activo']
    : campo === 'convenio_vigente'
      ? ['No vigente', 'Vigente']
      : ['No', 'Sí'];
  const valores = ['false', 'true'];
  etiquetas.forEach((etiqueta, indice) => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'fpf-filtro-simple__opcion';
    boton.textContent = etiqueta;
    boton.addEventListener('click', () => {
      const valor = valores[indice] === 'true';
      input.click();
      if (input.checked !== valor) input.click();
    });
    grupo.appendChild(boton);
  });
  grupo.dataset.fpfCampo = campo;
}

function selectorDeZona(dialogo, input) {
  const valores = valoresDeColumna('zona');
  if (valores.length === 0) return;
  ocultarControlDeValor(input, true);

  let selector = dialogo.querySelector('.fpf-filtro-simple__select');
  if (!selector) {
    selector = document.createElement('select');
    selector.className = 'fpf-filtro-simple__select';
    selector.setAttribute('aria-label', 'Selecciona una zona');
    const caja = input.parentElement && input.parentElement.parentElement;
    if (caja) caja.after(selector);
  }

  const firma = valores.join('\u001f');
  if (selector.dataset.fpfValores === firma) return;
  selector.dataset.fpfValores = firma;
  selector.replaceChildren();
  const indicacion = document.createElement('option');
  indicacion.value = '';
  indicacion.textContent = 'Selecciona una zona';
  indicacion.disabled = true;
  indicacion.selected = true;
  selector.appendChild(indicacion);
  valores.forEach((valor) => {
    const opcion = document.createElement('option');
    opcion.value = valor;
    opcion.textContent = valor;
    selector.appendChild(opcion);
  });

  if (selector.dataset.fpfListener !== 'si') {
    selector.dataset.fpfListener = 'si';
    selector.addEventListener('change', () => {
      const campo = dialogo.querySelector('input[name="value"][type="text"]');
      if (!campo) return;
      const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      if (descriptor && descriptor.set) descriptor.set.call(campo, selector.value);
      else campo.value = selector.value;
      campo.dispatchEvent(new Event('input', { bubbles: true }));
      campo.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
}

function simplificarFormularioDeFiltro(raiz) {
  const dialogo = dialogoDeFiltro(raiz);
  if (!dialogo) return;
  dialogo.classList.add('fpf-filtro-simple');

  const selectorCampo = selectorCampoDeFiltro(dialogo);
  const permitidos = camposPermitidosDeFiltro();
  if (!selectorCampo || !permitidos) return;

  const campo = selectorCampo.dataset.fpfCampoActual || campoPorEtiqueta(selectorCampo.textContent, permitidos);
  if (campo) selectorCampo.dataset.fpfCampoActual = campo;
  if (dialogo.dataset.fpfCampoControl !== (campo || '')) {
    dialogo.querySelectorAll('.fpf-filtro-simple__opciones, .fpf-filtro-simple__select')
      .forEach((elemento) => elemento.remove());
    dialogo.dataset.fpfCampoControl = campo || '';
    delete dialogo.dataset.fpfValorAplicado;
  }

  const checkbox = dialogo.querySelector('input[name="value"][type="checkbox"]');
  const texto = dialogo.querySelector('input[name="value"][type="text"]');
  const valorSelect = dialogo.querySelector('select[name="value"]');
  const selectorValor = Array.from(dialogo.querySelectorAll('[role="combobox"]'))
    .find((elemento) => elemento !== selectorCampo
      && elemento.getAttribute('aria-label') !== 'Seleccionar filtro');

  ocultarControlDeValor(texto, true);
  ocultarControlDeValor(checkbox, true);
  ocultarControlDeValor(valorSelect, true);
  ocultarControlDeValor(selectorValor, true);

  if (!campo || !permitidos.includes(campo)) return;
  if (checkbox) {
    selectorBooleano(dialogo, checkbox, campo);
  } else if (campo === 'zona' && texto) {
    selectorDeZona(dialogo, texto);
  } else if (valorSelect) {
    ocultarControlDeValor(valorSelect, false);
  } else if (selectorValor) {
    ocultarControlDeValor(selectorValor, false);
    const valor = selectorValor.textContent.trim();
    const firma = `${campo}\u001f${valor}`;
    if (valor && !/^(Elige aquí|Selecciona una opción|Select an option)$/i.test(valor)
      && dialogo.dataset.fpfValorAplicado !== firma) {
      dialogo.dataset.fpfValorAplicado = firma;
      programarAplicacionDeFiltro(dialogo);
    }
  }
}

function ocultarFiltrosSinOpciones(raiz) {
  const permitidos = camposPermitidosDeFiltro();
  if (!permitidos) return;
  const ocultar = permitidos.length === 0;

  elementosEn(raiz, 'button').forEach((boton) => {
    if (!/^(Filtros|Filters)$/.test(boton.textContent.trim())) return;
    boton.hidden = ocultar;
    if (ocultar) boton.setAttribute('aria-hidden', 'true');
    else boton.removeAttribute('aria-hidden');
  });
}

function programarAplicacionDeFiltro(dialogo) {
  if (!dialogo || dialogo.dataset.fpfEnvioProgramado === 'si') return;
  dialogo.dataset.fpfEnvioProgramado = 'si';
  window.setTimeout(() => {
    delete dialogo.dataset.fpfEnvioProgramado;
    const boton = dialogo.querySelector('button[type="submit"]');
    if (boton && !boton.disabled && boton.getAttribute('aria-disabled') !== 'true') boton.click();
  }, 120);
}

function escucharEventosDeFiltro(evento) {
  const objetivo = evento.target instanceof Element ? evento.target : null;
  if (!objetivo) return;

  if (evento.type === 'change') {
    if (!objetivo.matches('input[name="value"], select[name="value"]')) return;
    const dialogo = objetivo.closest('[role="dialog"]');
    if (dialogo && selectorCampoDeFiltro(dialogo)) {
      programarAplicacionDeFiltro(dialogo);
    }
    return;
  }

  const opcion = objetivo.closest('[role="option"]');
  const lista = opcion && opcion.closest('[role="listbox"]');
  if (!lista) return;
  const selector = Array.from(document.querySelectorAll('[role="combobox"]'))
    .find((elemento) => elemento.getAttribute('aria-controls') === lista.id);
  const dialogo = selector && selector.closest('[role="dialog"]');
  const selectorCampo = dialogo && selectorCampoDeFiltro(dialogo);
  if (!selector || !dialogo || !selectorCampo) return;

  if (selector === selectorCampo) {
    const campos = camposPermitidosDeFiltro() || [];
    const clave = campoPorEtiqueta(opcion.textContent, campos)
      || campoPorEtiqueta(opcion.dataset.fpfClaveFiltro || '', campos)
      || opcion.dataset.fpfClaveFiltro;
    if (clave) selector.dataset.fpfCampoActual = clave;
    return;
  }
  if (selector.getAttribute('aria-label') === 'Seleccionar filtro') return;

  const valor = opcion.textContent.trim();
  if (!valor || /^(Elige aquí|Selecciona una opción|Select an option)$/i.test(valor)) return;
  programarAplicacionDeFiltro(dialogo);
}

function ocultarColumnaId(raiz) {
  const rejillas = new Set(elementosEn(raiz, '[role="grid"]'));
  const rejillaCercana = raiz.closest('[role="grid"]');
  if (rejillaCercana) rejillas.add(rejillaCercana);

  rejillas.forEach((rejilla) => {
    let indice = Number(rejilla.dataset.fpfIndiceColumnaId);
    if (!Number.isInteger(indice)) {
      const filaEncabezado = rejilla.querySelector('thead tr, [role="rowgroup"] [role="row"]');
      if (!filaEncabezado) return;
      const celdas = Array.from(filaEncabezado.children)
        .filter((celda) => celda.getAttribute('role') === 'gridcell');
      indice = celdas.findIndex((celda) => celda.textContent.trim().toLowerCase() === 'id');
      if (indice < 0) return;
      rejilla.dataset.fpfIndiceColumnaId = String(indice);
    }

    const filaCercana = raiz.matches('tr, [role="row"]') ? raiz : raiz.closest('tr, [role="row"]');
    const filas = filaCercana && rejilla.contains(filaCercana)
      ? [filaCercana]
      : elementosEn(raiz, 'tr, [role="row"]');

    filas.forEach((fila) => {
      const celda = Array.from(fila.children)
        .filter((elemento) => elemento.getAttribute('role') === 'gridcell')[indice];
      if (!celda || celda.hidden) return;
      celda.hidden = true;
      celda.setAttribute('aria-hidden', 'true');
    });
  });
}

export function iniciarTraductor() {
  let pendiente = false;
  const raicesPendientes = new Set();
  if (document.documentElement.dataset.fpfFiltroSimpleEscuchado !== 'si') {
    document.addEventListener('click', escucharEventosDeFiltro, true);
    document.addEventListener('change', escucharEventosDeFiltro, true);
    document.documentElement.dataset.fpfFiltroSimpleEscuchado = 'si';
  }
  if (document.documentElement.dataset.fpfValidacionesEscuchadas !== 'si') {
    document.addEventListener('click', bloquearGuardadoInvalido, true);
    window.addEventListener('offline', avisarSinConexion);
    window.addEventListener('online', avisarConexionRestablecida);
    document.documentElement.dataset.fpfValidacionesEscuchadas = 'si';
    if (!navigator.onLine) avisarSinConexion();
  }

  // Revisamos solo los elementos que cambiaron, no todo el panel con cada actualización.
  function programarRevision(registros = [], raizInicial) {
    if (raizInicial && raizInicial.nodeType === Node.ELEMENT_NODE) raicesPendientes.add(raizInicial);

    registros.forEach((registro) => {
      if (registro.type === 'childList') {
        registro.addedNodes.forEach((nodo) => {
          const elemento = nodo.nodeType === Node.ELEMENT_NODE ? nodo : nodo.parentElement;
          if (elemento && !elemento.closest(ZONAS_PROTEGIDAS)) raicesPendientes.add(elemento);
        });
      } else {
        const elemento = registro.target.nodeType === Node.ELEMENT_NODE
          ? registro.target
          : registro.target.parentElement;
        if (elemento && !elemento.closest(ZONAS_PROTEGIDAS)) raicesPendientes.add(elemento);
      }
    });

    if (raicesPendientes.size === 0) return;
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(() => {
      pendiente = false;
      const posiblesRaices = Array.from(raicesPendientes);
      raicesPendientes.clear();
      const conjuntoRaices = new Set(posiblesRaices);
      const raices = posiblesRaices.filter((raiz) => {
        let ancestro = raiz.parentElement;
        while (ancestro) {
          if (conjuntoRaices.has(ancestro)) return false;
          ancestro = ancestro.parentElement;
        }
        return true;
      });
      raices.forEach((raiz) => revisarTodo(raiz));
      ajustarMenuLateral();
    });
  }

  const observador = new MutationObserver(programarRevision);
  observador.observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'],
  });
  window.addEventListener('resize', ajustarMenuLateral);
  programarRevision([], document.body);
}
