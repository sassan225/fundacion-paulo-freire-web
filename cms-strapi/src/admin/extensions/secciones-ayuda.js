// Ayuda de cada sección del panel: para qué sirve y qué se puede hacer.
// El botón "¿Cómo se usa?" muestra la que corresponde a la pantalla donde estás.

export const ayudaPorSeccion = {
  inicio: {
    nombre: 'Inicio',
    sirve: 'Aquí encuentras el contenido organizado según cada página del sitio.',
    puedes: ['Abre el apartado que quieres cambiar: Nosotros, Programas, Proyectos y los demás', 'Para subir una foto, entra en "Inicio" y elige "Fotos del Inicio"'],
    seVe: null,
  },
  programa: {
    nombre: 'Programas',
    sirve: 'Aquí editas lo que aparece en la página Programas.',
    puedes: ['Cambiar el nombre, el objetivo y las actividades', 'Subir o elegir la foto del programa', 'Elegir el orden: el 1 aparece primero'],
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
    puedes: ['Agregar una organización nueva con su logo', 'Describir el objetivo de la organización', 'Vincular centros de servicio y voluntarios'],
    seVe: 'Aliados e Inicio',
  },
  voluntario: {
    nombre: 'Voluntarios',
    sirve: 'Perfiles de las personas voluntarias que colaboran con la Fundación.',
    puedes: ['Añadir foto, formación y experiencia', 'Vincular a cada persona con uno o varios centros de servicio', 'Publicar el perfil cuando esté listo'],
    seVe: 'Voluntariado',
  },
  'centro-servicio': {
    nombre: 'Centros de servicio',
    sirve: 'Lugares y organizaciones donde se realiza el servicio de voluntariado.',
    puedes: ['Registrar el nombre y descripción del centro', 'Relacionar el centro con organizaciones aliadas', 'Vincular a las personas voluntarias que colaboran allí'],
    seVe: 'Voluntariado y Organizaciones aliadas',
  },
  financiador: {
    nombre: 'Organizaciones que apoyan',
    sirve: 'Las organizaciones que apoyan los proyectos y aparecen junto a los aliados.',
    puedes: ['Agregar o actualizar el nombre de una organización', 'Elegir el color de su etiqueta'],
    seVe: 'Aliados',
  },
  documento: {
    nombre: 'Documentos y archivos PDF',
    sirve: 'Aquí publicas los documentos que las personas pueden descargar desde Transparencia.',
    puedes: ['Subir el archivo PDF desde tu computadora', 'Elegir el tipo de documento y el año', 'Publicarlo para que aparezca en el sitio'],
    seVe: 'Transparencia',
  },
  imagen: {
    nombre: 'Fotos de esta sección',
    sirve: 'Aquí subes las fotos que corresponden a esta sección.',
    puedes: ['Pulsa "Subir desde el dispositivo" para elegir una foto de tu computadora', 'La foto se guardará solo en la sección que elegiste en el menú', 'Escribe un texto breve para acompañarla; las fotos de niñas y niños requieren autorización'],
    seVe: 'Únicamente en esta sección',
  },
  'item-institucional': {
    nombre: 'Elementos de las listas de Nosotros',
    sirve: 'Son los puntos que forman una lista dentro de Nosotros, como principios, políticas o pasos.',
    puedes: ['Escribir el título y una explicación breve', 'Elegir el apartado de Nosotros al que pertenece', 'Indicar el orden en que aparece'],
    seVe: 'Nosotros e Inicio',
  },
  'seccion-institucional': {
    nombre: 'Bloques de Nosotros',
    sirve: 'Cada bloque reúne en un solo formulario su título, texto y foto.',
    puedes: ['Escribir o corregir el título y el texto', 'Subir o elegir la foto que irá junto al texto', 'Ordenar los bloques: el 1 aparece primero'],
    seVe: 'En la página Nosotros',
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
    nombre: 'Noticias, talleres y actividades',
    sirve: 'Aquí publicas las novedades recientes, talleres y actividades en las que participa la Fundación.',
    puedes: ['Escribir el título, resumen y detalle', 'Elegir el tipo, fecha e imagen', 'Destacar una publicación vigente en la portada'],
    seVe: 'Portada y Noticias y actividades',
  },
  'configuracion-sitio': {
    nombre: 'Datos de la Fundación',
    sirve: 'Los datos que se repiten en toda la página: teléfono, correo, redes, horario y logo.',
    puedes: ['Cambiar el teléfono, el correo o el horario', 'Poner los enlaces de Facebook e Instagram', 'Cambiar el logo'],
    seVe: 'Barra de arriba, pie de página, Nosotros y Contacto',
  },
  archivos: {
    nombre: 'Biblioteca de archivos',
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
