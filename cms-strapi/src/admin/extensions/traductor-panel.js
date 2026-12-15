// Traductor del panel: busca textos en inglés que Strapi dejó sin traducir y los pone en español.
// Solo cambia lo que se VE en pantalla. No toca lo que escribes ni lo que se guarda.
// (Los diccionarios están en diccionario-es.js)

import {
  textosExactos, patrones, palabrasSueltas, prefijoOrdenar,
  nombresDeTipos, etiquetasCampos, placeholdersCampos,
  nombresDeRelaciones, notasDeCampos, coloresFundacion,
} from './diccionario-es.js';

// Zonas donde NUNCA tocamos el texto: editores, casillas, código y nuestra propia ayuda
const ZONAS_PROTEGIDAS =
  'script, style, textarea, input, code, pre, [contenteditable="true"], [data-slate-editor], [data-slate-node], .fpf-flotante, .fpf-ayuda__panel, .fpf-nota, .fpf-colores';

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

// Adapta los dos textos de una lista de relaciones al campo que se está usando
function textoDeRelacion(texto) {
  const vacia = /^(No hay relaciones disponibles|No relations available)$/.test(texto);
  const crear = /^(Crear una relación|Create a relation)$/.test(texto);
  if (!vacia && !crear) return null;
  const nombres = nombresDeRelaciones[nombreDeRelacionAbierta()];
  if (!nombres) return vacia ? 'No hay nada disponible' : 'Crear uno nuevo';
  return vacia ? `No hay ${nombres[0]} disponibles` : `Crear un ${nombres[1]}`;
}

// Traduce un trozo de texto sueltos. Devuelve el texto nuevo, o null si no hay nada que cambiar.
function traducirTexto(textoOriginal, elementoPadre) {
  const texto = textoOriginal.trim();
  if (!texto) return null;

  // Nombres de campos (labels y encabezados de tablas): "publico_objetivo" → "A quién va dirigido"
  if (elementoPadre.closest('label, th, [role="columnheader"]')) {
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
  raiz.querySelectorAll('[placeholder], [aria-label], [title]').forEach((elemento) => {
    if (elemento.closest('.fpf-flotante, .fpf-ayuda__panel')) return;
    ['placeholder', 'aria-label', 'title'].forEach((atributo) => {
      const valor = elemento.getAttribute(atributo);
      if (valor && textosExactos[valor.trim()]) elemento.setAttribute(atributo, textosExactos[valor.trim()]);
    });
  });
}

// Pone un texto de ayuda dentro de las casillas vacías de los formularios
function ponerAyudasEnCasillas(raiz) {
  raiz.querySelectorAll('input[name], textarea[name]').forEach((casilla) => {
    if (['checkbox', 'radio', 'hidden', 'file', 'search', 'password'].includes(casilla.type)) return;
    if (casilla.getAttribute('placeholder')) return; // ya tiene uno
    const nombreCampo = casilla.name.split('.').pop();
    const ayuda = placeholdersCampos[nombreCampo];
    if (ayuda) casilla.setAttribute('placeholder', ayuda);
  });
}

// La tarjeta "¡Descubre tu aplicación!" de la página de inicio confunde: la escondemos
function esconderRecorridoGuiado(raiz) {
  raiz.querySelectorAll('h2').forEach((titulo) => {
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
  raiz.querySelectorAll('button:not([class*="fpf"]), a[href$="/create"]').forEach((boton) => {
    const texto = boton.textContent.trim();
    if (!texto || texto.length > 40 || boton.closest('[data-sonner-toast]')) return;
    const tipo = TIPOS_DE_BOTON.find(([, patron]) => patron.test(texto));
    if (tipo && boton.dataset.fpfAccion !== tipo[0]) boton.dataset.fpfAccion = tipo[0];
    if (!tipo && boton.dataset.fpfAccion) delete boton.dataset.fpfAccion;
  });
}

// Pone una nota corta debajo de ciertos campos (Bloqueado, Confirmada)
function ponerNotasDeAyuda(raiz) {
  Object.entries(notasDeCampos).forEach(([campo, nota]) => {
    raiz.querySelectorAll(`input[name="${campo}"]`).forEach((casilla) => {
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

// Marca cada aviso (arriba de la pantalla) como error, éxito o información para pintarlo bien
const RASGO_ICONO_ERROR = 'm-1 7a1 1 0 0 1 2 0v7'; // el signo de exclamación
function marcarAvisos(raiz) {
  if (!raiz.querySelectorAll) return;
  raiz.querySelectorAll('[data-sonner-toast]').forEach((aviso) => {
    const dibujo = aviso.querySelector('svg path');
    const trazo = dibujo ? dibujo.getAttribute('d') || '' : '';
    const tipo = trazo.includes(RASGO_ICONO_ERROR) ? 'error' : /check|m-?\d+\.?\d* 12/i.test(trazo) ? 'ok' : 'info';
    if (aviso.dataset.fpfAviso !== tipo) aviso.dataset.fpfAviso = tipo;
  });
}

// Cambia la lista de colores por círculos de colores que se tocan
function montarSelectorDeColor(raiz) {
  if (!raiz.querySelectorAll) return;
  raiz.querySelectorAll('[role="combobox"][name="color"]').forEach((lista) => {
    let selector = lista.parentElement.querySelector('.fpf-colores');
    if (!selector) {
      selector = crearSelectorDeColor(lista);
      lista.classList.add('fpf-color-oculto'); // la lista original sigue ahí, pero escondida
      lista.insertAdjacentElement('afterend', selector);
    }
    pintarColorElegido(selector, lista);
  });
}

function crearSelectorDeColor(lista) {
  const caja = document.createElement('div');
  caja.className = 'fpf-colores';
  caja.setAttribute('role', 'radiogroup');
  caja.setAttribute('aria-label', 'Elige un color');
  const fila = document.createElement('div');
  fila.className = 'fpf-colores__fila';
  coloresFundacion.forEach(([nombre, codigo]) => {
    const circulo = document.createElement('button');
    circulo.type = 'button';
    circulo.className = 'fpf-color';
    circulo.dataset.color = nombre;
    circulo.title = nombre.charAt(0).toUpperCase() + nombre.slice(1);
    circulo.setAttribute('role', 'radio');
    circulo.setAttribute('aria-label', nombre);
    circulo.style.setProperty('--c', codigo);
    circulo.addEventListener('click', () => elegirColor(lista, nombre));
    fila.appendChild(circulo);
  });
  const leyenda = document.createElement('p');
  leyenda.className = 'fpf-colores__leyenda';
  caja.append(fila, leyenda);
  return caja;
}

// Muestra cuál color está elegido leyendo la lista original
function pintarColorElegido(selector, lista) {
  const actual = lista.textContent.trim().toLowerCase();
  let hayElegido = false;
  selector.querySelectorAll('.fpf-color').forEach((circulo) => {
    const esteEs = circulo.dataset.color === actual;
    hayElegido = hayElegido || esteEs;
    circulo.setAttribute('aria-checked', String(esteEs));
    circulo.disabled = lista.getAttribute('aria-disabled') === 'true';
  });
  const leyenda = selector.querySelector('.fpf-colores__leyenda');
  const texto = hayElegido ? `Color elegido: ${actual}` : 'Toca un círculo para elegir el color';
  if (leyenda.textContent !== texto) leyenda.textContent = texto;
}

// Abre la lista original un instante (escondida) y marca la opción pedida
function elegirColor(lista, color) {
  const raiz = document.documentElement;
  raiz.classList.add('fpf-eligiendo'); // la lista no se ve mientras se elige
  lista.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
  let intentos = 0;
  const buscar = () => {
    const opcion = Array.from(document.querySelectorAll('[role="option"]'))
      .find((o) => o.textContent.trim().toLowerCase() === color);
    if (opcion) {
      // Elegir con el teclado (Enter sobre la opción) es lo más seguro con la lista de Strapi
      opcion.focus();
      opcion.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    } else if (intentos < 20) {
      intentos += 1;
      window.setTimeout(buscar, 50);
      return;
    }
    window.setTimeout(() => raiz.classList.remove('fpf-eligiendo'), 250);
  };
  window.setTimeout(buscar, 50);
}

function revisarTodo(raiz) {
  traducirTextosDe(raiz);
  traducirAtributosDe(raiz);
  ponerAyudasEnCasillas(raiz);
  esconderRecorridoGuiado(raiz);
  marcarBotones(raiz);
  ponerNotasDeAyuda(raiz);
  marcarAvisos(raiz);
  montarSelectorDeColor(raiz);
}

export function iniciarTraductor() {
  let pendiente = false;

  // Agrupamos los cambios: revisamos una sola vez por cuadro de pantalla
  function programarRevision() {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(() => {
      pendiente = false;
      revisarTodo(document.body);
    });
  }

  const observador = new MutationObserver(programarRevision);
  observador.observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'],
  });
  programarRevision();
}
