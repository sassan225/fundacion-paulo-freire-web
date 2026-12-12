// Traductor del panel: busca textos en inglés que Strapi dejó sin traducir y los pone en español.
// Solo cambia lo que se VE en pantalla. No toca lo que escribes ni lo que se guarda.
// (Los diccionarios están en diccionario-es.js)

import {
  textosExactos, patrones, palabrasSueltas, prefijoOrdenar,
  nombresDeTipos, etiquetasCampos, placeholdersCampos,
} from './diccionario-es.js';

// Zonas donde NUNCA tocamos el texto: editores, casillas, código y nuestra propia ayuda
const ZONAS_PROTEGIDAS =
  'script, style, textarea, input, code, pre, [contenteditable="true"], [data-slate-editor], [data-slate-node], .fpf-flotante, .fpf-ayuda__panel';

// Convierte "publico_objetivo" en "Publico objetivo" si no está en el diccionario
function embellecerNombre(nombre) {
  const conEspacios = nombre.replace(/_/g, ' ');
  return conEspacios.charAt(0).toUpperCase() + conEspacios.slice(1);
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

  // Nombres de los tipos de contenido: solo en el menú y en los títulos
  if (nombresDeTipos[texto] && elementoPadre.closest('nav, h1')) return nombresDeTipos[texto];

  if (textosExactos[texto]) return textosExactos[texto];

  // "Sort: Most recent updates" → "Ordenar: Últimos cambios"
  if (texto.startsWith(prefijoOrdenar.ingles)) {
    const resto = texto.slice(prefijoOrdenar.ingles.length);
    return prefijoOrdenar.espanol + (textosExactos[resto] || resto);
  }

  for (const [regla, reemplazo] of patrones) {
    if (regla.test(texto)) return texto.replace(regla, reemplazo);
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
    if (!texto || texto.length > 40) return;
    const tipo = TIPOS_DE_BOTON.find(([, patron]) => patron.test(texto));
    if (tipo && boton.dataset.fpfAccion !== tipo[0]) boton.dataset.fpfAccion = tipo[0];
    if (!tipo && boton.dataset.fpfAccion) delete boton.dataset.fpfAccion;
  });
}

function revisarTodo(raiz) {
  traducirTextosDe(raiz);
  traducirAtributosDe(raiz);
  ponerAyudasEnCasillas(raiz);
  esconderRecorridoGuiado(raiz);
  marcarBotones(raiz);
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
