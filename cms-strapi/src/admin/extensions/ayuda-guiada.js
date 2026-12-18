// Botón "¿Cómo se usa?": abre un panel con la ayuda de la sección donde estás
// y los pasos para cambiar algo. También lleva el botón de modo claro / oscuro.

import { buscarAyudaDeLaRuta } from './secciones-ayuda.js';
import { alCambiar } from './vigilante-panel.js';
import { montarBotonDeModo } from './modo-visual.js';

// Los pasos de siempre. Cada uno lleva el color de una hoja del logo.
const pasos = [
  { color: '#f27a1a', titulo: 'Elige qué quieres cambiar', texto: 'En el menú de la izquierda toca "Contenido". Luego toca el tema: Programas, Proyectos, Aliados…' },
  { color: '#16a2b3', titulo: 'Abre el elemento', texto: 'Toca el que quieres cambiar. Si quieres uno nuevo, usa el botón morado de arriba a la derecha.' },
  { color: '#d6408a', titulo: 'Escribe y guarda', texto: 'Cambia el texto y toca "Guardar". Todavía nadie lo ve en la página.' },
  { color: '#3fa45b', titulo: 'Toca "Publicar"', texto: 'Con este botón el cambio sale en la página. Tarda unos segundos en verse.' },
  { color: '#6e3fb0', titulo: 'Fotos y PDF', texto: 'Entra a "Archivos y fotos" y sube tu archivo. Después elígelo en el campo que corresponde.' },
];

// Crea una etiqueta con clase y texto (así evitamos escribir HTML a mano).
function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

export function montarAyudaGuiada() {
  if (document.querySelector('.fpf-flotante')) return; // ya estaba

  // --- Contenedor de abajo a la derecha: botón de modo + botón de ayuda ---
  const flotante = crear('div', 'fpf-flotante');
  montarBotonDeModo(flotante);

  const boton = crear('button', 'fpf-ayuda__boton');
  boton.type = 'button';
  boton.setAttribute('aria-label', '¿Cómo se usa?');
  boton.setAttribute('aria-expanded', 'false');
  boton.setAttribute('aria-controls', 'fpf-ayuda-panel');
  const signo = crear('span', 'fpf-ayuda__signo', '?'); // cambia a × cuando el panel está abierto
  signo.setAttribute('aria-hidden', 'true');
  const pista = crear('span', 'fpf-ayuda__texto', '¿Cómo se usa?');
  pista.dataset.visible = 'false';
  boton.append(signo, pista);
  boton.title = '¿Cómo se usa?';
  flotante.appendChild(boton);

  // --- Panel ---
  const panel = crear('div', 'fpf-ayuda__panel');
  panel.id = 'fpf-ayuda-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'fpf-ayuda-titulo');
  panel.dataset.abierto = 'false';

  const cabeza = crear('div', 'fpf-ayuda__cabeza');
  const titulo = crear('h2', 'fpf-ayuda__titulo', 'Ayuda');
  titulo.id = 'fpf-ayuda-titulo';
  cabeza.append(crear('p', 'fpf-ayuda__mano', 'paso a paso'), titulo);

  // Zona que cambia según la pantalla (para qué sirve, qué puedes hacer)
  const zonaSeccion = crear('div', 'fpf-ayuda__seccion');
  let seccionActual = '';
  let temporizadorPista;

  function ocultarPista() {
    pista.dataset.visible = 'false';
    window.clearTimeout(temporizadorPista);
  }

  const subtitulo = crear('h3', 'fpf-ayuda__subtitulo', 'Cómo cambiar algo, paso a paso');
  const lista = crear('ol', 'fpf-ayuda__pasos');
  pasos.forEach((paso, i) => {
    const item = crear('li', 'fpf-ayuda__paso');
    item.style.cssText = `--c:${paso.color};--n:${i}`;
    const textos = crear('div');
    textos.append(crear('h4', '', paso.titulo), crear('p', '', paso.texto));
    item.append(crear('span', 'fpf-ayuda__numero', String(i + 1)), textos);
    lista.appendChild(item);
  });

  const aviso = crear('p', 'fpf-ayuda__aviso', 'Tranquilo: si te equivocas no pasa nada. Nada se ve en la página hasta que toques "Publicar".');
  const cerrar = crear('button', 'fpf-ayuda__cerrar', 'Entendido');
  cerrar.type = 'button';

  panel.append(crear('div', 'fpf-ayuda__franja'), cabeza, zonaSeccion, subtitulo, lista, aviso, cerrar);
  document.body.append(panel, flotante);

  // --- Ayuda de la sección actual ---
  function pintarSeccion(ruta) {
    const ayuda = buscarAyudaDeLaRuta(ruta);
    if (ayuda.nombre !== seccionActual) {
      seccionActual = ayuda.nombre;
      ocultarPista();
      if (panel.dataset.abierto !== 'true') {
        void pista.offsetWidth;
        pista.dataset.visible = 'true';
        temporizadorPista = window.setTimeout(ocultarPista, 7000);
      }
    }
    zonaSeccion.replaceChildren();

    zonaSeccion.appendChild(crear('p', 'fpf-ayuda__donde', 'Estás en'));
    zonaSeccion.appendChild(crear('h3', 'fpf-ayuda__nombre', ayuda.nombre));
    zonaSeccion.appendChild(crear('p', 'fpf-ayuda__sirve', ayuda.sirve));

    zonaSeccion.appendChild(crear('h4', 'fpf-ayuda__etiqueta', 'Aquí puedes'));
    const puedes = crear('ul', 'fpf-ayuda__puedes');
    ayuda.puedes.forEach((accion) => puedes.appendChild(crear('li', '', accion)));
    zonaSeccion.appendChild(puedes);

    if (ayuda.seVe) {
      const dondeSeVe = crear('p', 'fpf-ayuda__sevee');
      dondeSeVe.append(crear('strong', '', 'Dónde se ve: '), document.createTextNode(ayuda.seVe));
      zonaSeccion.appendChild(dondeSeVe);
    }
  }
  alCambiar(({ ruta }) => pintarSeccion(ruta));
  pintarSeccion(window.location.pathname);

  // --- Abrir y cerrar ---
  function cambiarPanel(abrir) {
    if (abrir) ocultarPista();
    panel.dataset.abierto = String(abrir);
    boton.setAttribute('aria-expanded', String(abrir));
    signo.textContent = abrir ? '×' : '?';
    if (abrir) cerrar.focus();
    else boton.focus();
  }

  boton.addEventListener('click', () => cambiarPanel(panel.dataset.abierto !== 'true'));
  cerrar.addEventListener('click', () => cambiarPanel(false));

  // Escape cierra el panel
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && panel.dataset.abierto === 'true') cambiarPanel(false);
  });

  // Tocar fuera del panel también lo cierra
  document.addEventListener('click', (evento) => {
    const tocoAfuera = !panel.contains(evento.target) && !flotante.contains(evento.target);
    if (panel.dataset.abierto === 'true' && tocoAfuera) {
      panel.dataset.abierto = 'false';
      boton.setAttribute('aria-expanded', 'false');
      signo.textContent = '?';
    }
  });
}
