// Botón "¿Cómo se usa?" con los pasos para cambiar la página, escritos fácil.

// Colores de las hojas del logo, uno por paso.
const pasos = [
  { color: '#f27a1a', titulo: 'Elige qué quieres cambiar', texto: 'En el menú de la izquierda toca «Contenido». Luego toca el tema: Programas, Proyectos, Aliados…' },
  { color: '#16a2b3', titulo: 'Abre el elemento', texto: 'Toca el que quieres cambiar. Si quieres uno nuevo, usa el botón morado de arriba a la derecha.' },
  { color: '#d6408a', titulo: 'Escribe y guarda', texto: 'Cambia el texto y toca «Guardar». Todavía nadie lo ve en la página.' },
  { color: '#3fa45b', titulo: 'Toca «Publicar»', texto: 'Con este botón el cambio sale en la página. Tarda unos segundos en verse.' },
  { color: '#6e3fb0', titulo: 'Fotos y PDF', texto: 'Entra a «Archivos y fotos» y sube tu archivo. Después elígelo en el campo que corresponde.' },
];

// Crea una etiqueta con clase y texto (así evitamos escribir HTML a mano).
function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

export function montarAyudaGuiada() {
  if (document.querySelector('.fpf-ayuda__boton')) return; // ya estaba

  // --- Botón flotante ---
  const boton = crear('button', 'fpf-ayuda__boton');
  boton.type = 'button';
  boton.setAttribute('aria-expanded', 'false');
  boton.setAttribute('aria-controls', 'fpf-ayuda-panel');
  const signo = crear('span', 'fpf-ayuda__signo', '?'); // cambia a × cuando el panel está abierto
  signo.setAttribute('aria-hidden', 'true');
  boton.append(signo, crear('span', '', '¿Cómo se usa?'));

  // --- Panel con los pasos ---
  const panel = crear('div', 'fpf-ayuda__panel');
  panel.id = 'fpf-ayuda-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'fpf-ayuda-titulo');
  panel.dataset.abierto = 'false';

  const cabeza = crear('div', 'fpf-ayuda__cabeza');
  const titulo = crear('h2', 'fpf-ayuda__titulo', 'Así se cambia la página');
  titulo.id = 'fpf-ayuda-titulo';
  cabeza.append(crear('p', 'fpf-ayuda__mano', 'paso a paso'), titulo);

  const lista = crear('ol', 'fpf-ayuda__pasos');
  pasos.forEach((paso, i) => {
    const item = crear('li', 'fpf-ayuda__paso');
    item.style.cssText = `--c:${paso.color};--n:${i}`;
    const textos = crear('div');
    textos.append(crear('h3', '', paso.titulo), crear('p', '', paso.texto));
    item.append(crear('span', 'fpf-ayuda__numero', String(i + 1)), textos);
    lista.appendChild(item);
  });

  const aviso = crear('p', 'fpf-ayuda__aviso', 'Tranquilo: si te equivocas no pasa nada. Nada se ve en la página hasta que toques «Publicar».');
  const cerrar = crear('button', 'fpf-ayuda__cerrar', 'Entendido');
  cerrar.type = 'button';

  panel.append(crear('div', 'fpf-ayuda__franja'), cabeza, lista, aviso, cerrar);
  document.body.append(panel, boton);

  // --- Abrir y cerrar ---
  function cambiarPanel(abrir) {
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
    const tocoAfuera = !panel.contains(evento.target) && !boton.contains(evento.target);
    if (panel.dataset.abierto === 'true' && tocoAfuera) {
      panel.dataset.abierto = 'false';
      boton.setAttribute('aria-expanded', 'false');
      signo.textContent = '?';
    }
  });
}
