// Ayuda de cada sección del panel: para qué sirve y qué se puede hacer.
// El botón "¿Cómo se usa?" muestra la que corresponde a la pantalla donde estás.

export const ayudaPorSeccion = {
  inicio: {
    nombre: 'Inicio',
    sirve: 'Es la pantalla de bienvenida. Desde aquí empiezas a cambiar la página de la Fundación.',
    puedes: ['Entrar a "Contenido" para cambiar textos, programas y proyectos', 'Entrar a "Archivos y fotos" para subir imágenes y PDF'],
    seVe: null,
  },
  programa: {
    nombre: 'Programas',
    sirve: 'Aquí están los programas de la Fundación.',
    puedes: ['Cambiar el nombre, el objetivo y las acciones', 'Poner la foto del programa', 'Elegir el orden: el 1 sale primero'],
    seVe: 'Inicio y Programas',
  },
  proyecto: {
    nombre: 'Proyectos',
    sirve: 'Los proyectos que la Fundación hace o ya hizo.',
    puedes: ['Agregar un proyecto nuevo', 'Cambiar el estado: en ejecución, finalizado o en diseño', 'Corregir el lugar y los años'],
    seVe: 'Inicio y Proyectos',
  },
  aliado: {
    nombre: 'Aliados',
    sirve: 'Las organizaciones con las que la Fundación tiene un convenio.',
    puedes: ['Agregar una organización nueva con su logo', 'Elegir el municipio donde trabaja', 'Marcar si el convenio sigue vigente'],
    seVe: 'Aliados e Inicio',
  },
  financiador: {
    nombre: 'Financiadores',
    sirve: 'Las organizaciones que ayudan con dinero a los proyectos.',
    puedes: ['Agregar o quitar un financiador', 'Elegir el color de su etiqueta'],
    seVe: 'Aliados',
  },
  documento: {
    nombre: 'Documentos',
    sirve: 'Los papeles que cualquier persona puede descargar: informes, estatutos, convenios.',
    puedes: ['Subir un PDF', 'Elegir la categoría y el año', 'Quitar un documento viejo'],
    seVe: 'Transparencia',
  },
  imagen: {
    nombre: 'Fotos de la galería',
    sirve: 'Las fotos que se ven en la página.',
    puedes: ['Subir una foto y escribir lo que dice debajo', 'Elegir dónde va: "galeria" (Inicio) o "nosotros" (Nosotros)', 'Marcar el permiso de la familia: sin permiso la foto no se muestra'],
    seVe: 'Inicio y Nosotros',
  },
  'item-institucional': {
    nombre: 'Elementos de Nosotros',
    sirve: 'Cada elemento de las listas de la página Nosotros: principios, políticas, fortalezas y pasos.',
    puedes: ['Cambiar el título y la descripción de un punto', 'Elegir a qué sección pertenece', 'Cambiar el orden en que salen'],
    seVe: 'Nosotros e Inicio',
  },
  'seccion-institucional': {
    nombre: 'Textos de la sección Nosotros',
    sirve: 'Los textos grandes de la página Nosotros: historia, misión, visión y más.',
    puedes: ['Corregir un texto', 'Cambiar el orden de las secciones'],
    seVe: 'Nosotros, Inicio y Proyectos',
  },
  'mensaje-contacto': {
    nombre: 'Mensajes recibidos',
    sirve: 'Los mensajes que la gente escribe en la página Contacto.',
    puedes: ['Leer cada mensaje', 'Ver el correo o teléfono para responder', 'Eliminar los que ya no necesitas'],
    seVe: 'No se ven en la página: son privados',
  },
  'suscriptor-boletin': {
    nombre: 'Suscriptores del boletín',
    sirve: 'Los correos de las personas que quieren recibir novedades.',
    puedes: ['Ver la lista de correos', 'Eliminar un correo si la persona lo pide'],
    seVe: 'No se ven en la página: son privados',
  },
  noticia: {
    nombre: 'Noticias',
    sirve: 'Las noticias de la Fundación.',
    puedes: ['Escribir una noticia nueva', 'Corregir una noticia ya escrita'],
    seVe: 'Todavía no hay una página de noticias',
  },
  'configuracion-sitio': {
    nombre: 'Datos de la Fundación',
    sirve: 'Los datos que se repiten en toda la página: teléfono, correo, redes, horario y logo.',
    puedes: ['Cambiar el teléfono, el correo o el horario', 'Poner los enlaces de Facebook e Instagram', 'Cambiar el logo'],
    seVe: 'Barra de arriba, pie de página, Nosotros y Contacto',
  },
  archivos: {
    nombre: 'Archivos y fotos',
    sirve: 'Aquí se guardan todas las fotos y los PDF.',
    puedes: ['Arrastrar un archivo para subirlo', 'Buscar uno que ya subiste', 'Reemplazar o eliminar un archivo'],
    seVe: 'Después de subirlo, elígelo dentro del campo que corresponde (por ejemplo, la foto de un programa)',
  },
  usuario: {
    nombre: 'Usuarios de la API',
    sirve: 'Cuentas que usa el sistema por dentro. Normalmente no necesitas entrar aquí.',
    puedes: ['Mejor no cambiar nada si no estás seguro'],
    seVe: null,
  },
  ajustes: {
    nombre: 'Ajustes',
    sirve: 'Aquí se manejan las personas que entran al panel y lo que puede hacer cada una.',
    puedes: ['Invitar a una persona nueva', 'Cambiar los permisos de un rol', 'Cambiar tu foto y tu contraseña (en "Mi perfil")'],
    seVe: null,
  },
  constructor: {
    nombre: 'Constructor de contenido',
    sirve: 'Es una herramienta para quien programa la página. Aquí se crean los tipos de contenido y sus campos.',
    puedes: ['Mirar cómo está armado cada tipo', 'No cambiar nada si no estás seguro: un cambio puede dañar la página'],
    seVe: null,
  },
  general: {
    nombre: 'Panel de la Fundación',
    sirve: 'Desde este panel cambias lo que se ve en la página de la Fundación.',
    puedes: ['Usa el menú de la izquierda para elegir qué cambiar'],
    seVe: null,
  },
};

// Dada la dirección de la pantalla, devuelve la ayuda que corresponde.
export function buscarAyudaDeLaRuta(ruta) {
  const tipo = ruta.match(/(?:collection|single)-types\/api::([a-z-]+)\./);
  if (tipo && ayudaPorSeccion[tipo[1]]) return ayudaPorSeccion[tipo[1]];
  if (/content-manager\/collection-types\/plugin::users-permissions\.user/.test(ruta)) return ayudaPorSeccion.usuario;
  if (/\/plugins\/upload/.test(ruta)) return ayudaPorSeccion.archivos;
  if (/\/plugins\/content-type-builder/.test(ruta)) return ayudaPorSeccion.constructor;
  if (/\/settings/.test(ruta) || /\/me(\/|$)/.test(ruta)) return ayudaPorSeccion.ajustes;
  if (/\/admin\/?$/.test(ruta)) return ayudaPorSeccion.inicio;
  return ayudaPorSeccion.general;
}
