/**
 * CONTENIDO SIN ENDPOINT EN STRAPI (aún).
 * Textos y datos que el diseño muestra pero que el backend todavía no expone.
 * Cuando exista el endpoint, se reemplaza en src/lib/api/* y se borra de aquí.
 * Cada bloque indica qué endpoint/campos hay que pedir al backend.
 */
import type { ColorHoja, Imagen } from '../lib/types';

/* ---- Portada: textos de marketing (no están en ninguna sección institucional) ---- */
export const HERO = {
  eyebrow: 'desde 2002, en El Alto · Bolivia',
  eyebrowMovil: 'desde 2002, en El Alto',
  titulo: 'Educar es leer el mundo para transformarlo',
  texto:
    'Promovemos educación popular crítica, participación ciudadana e inclusión de niñas, niños y jóvenes con discapacidad, junto a comunidades de La Paz, El Alto, Coroico y Copacabana.',
  textoMovil:
    'Educación popular crítica, participación ciudadana e inclusión de niñas, niños y jóvenes con discapacidad.',
  confianza: 'Organización sin fines de lucro · NIT 1020037021 · Informes públicos en Transparencia',
};

export const STATS: { valor: string; etiqueta: string; etiquetaCorta: string; color: ColorHoja }[] = [
  { valor: '2002', etiqueta: 'años acompañando comunidades desde El Alto', etiquetaCorta: 'fundación en El Alto', color: 'naranja' },
  { valor: '4', etiqueta: 'programas que se entrelazan', etiquetaCorta: 'programas', color: 'morado' },
  { valor: '8', etiqueta: 'convenios con organizaciones aliadas', etiquetaCorta: 'convenios aliados', color: 'verde' },
  { valor: '4', etiqueta: 'municipios: El Alto, La Paz, Coroico y Copacabana', etiquetaCorta: 'municipios', color: 'turquesa' },
];

export const CITA = {
  texto: 'La educación no cambia el mundo, cambia a las personas que van a cambiar el mundo.',
  autor: 'Paulo Freire',
};

/* ---- Galería "memoria fotográfica" ----
 * TODO(backend): endpoint de imágenes/galería (el equipo avisará la ruta). */
export const GALERIA: (Imagen & { clase: string })[] = [
  { src: '/img/galeria-sensorial.jpg', alt: 'Manos de una niña modelando arcilla con pintura', caption: 'Estimulación sensorial · Foto: Unsplash', clase: 'g-grande' },
  { src: '/img/galeria-motricidad.jpg', alt: 'Niño recortando papeles de colores', caption: 'Motricidad fina · Foto: Unsplash', clase: 'g-a' },
  { src: '/img/galeria-cognitiva.jpg', alt: 'Niños jugando con bloques sobre una alfombra', caption: 'Estimulación cognitiva · Foto: Unsplash', clase: 'g-b' },
  { src: '/img/galeria-fisioterapia.jpg', alt: 'Terapeuta con un niño en una sesión de rehabilitación', caption: 'Sesiones fisioterapéuticas con rehabilitación · Foto: Unsplash', clase: 'g-ancha' },
];

/* ---- Aliados / convenios ----
 * TODO(backend): colección "aliado": nombre, nombre_completo, logo (media), zona, municipio
 * (El Alto | La Paz | Coroico | Copacabana), convenio_vigente (boolean), orden. */
export interface Aliado {
  nombre: string;
  zona: string;
  municipio: 'La Paz' | 'El Alto' | 'Coroico' | 'Copacabana';
  logo?: string;
  /** Si no hay logo: sigla sobre un recuadro de color */
  sigla?: string;
  color?: ColorHoja;
  vigente: boolean;
}
export const ALIADOS: Aliado[] = [
  { nombre: 'Asociación Virgen Niña', zona: 'Zona Los Andes · El Alto', municipio: 'El Alto', logo: '/img/aliado-virgen-nina.png', vigente: true },
  { nombre: 'ASISDIS · Asociación de Inclusión Social para Personas con Discapacidad', zona: 'Zona San Pedro · La Paz', municipio: 'La Paz', logo: '/img/aliado-asisdis.png', vigente: true },
  { nombre: 'Comunidad Autogestión Área CEDIN II y III', zona: 'Pampahasi · La Paz', municipio: 'La Paz', sigla: 'CEDIN', color: 'turquesa', vigente: true },
  { nombre: 'Centro Cultural Motivación Artística', zona: 'Zona Castillo · El Alto', municipio: 'El Alto', sigla: 'CCMA', color: 'naranja', vigente: true },
  { nombre: 'Cada Persona es Importante · FUCAPI', zona: 'Coroico · Nor Yungas', municipio: 'Coroico', logo: '/img/aliado-fucapi.png', vigente: true },
  { nombre: 'Mujeres en Comunidad', zona: 'Zona San Jorge · La Paz', municipio: 'La Paz', sigla: 'MC', color: 'rosa', vigente: true },
  { nombre: 'Fundación Down Bolivia', zona: 'Zona Pura Pura · La Paz', municipio: 'La Paz', logo: '/img/aliado-down-bolivia.png', vigente: true },
  { nombre: 'Centro Voluntario de Cooperación al Desarrollo · CVCS / CESC Project', zona: 'Zona Sopocachi · La Paz', municipio: 'La Paz', logo: '/img/aliado-cesc.png', vigente: true },
];
/** Logos que muestra la portada (5 primeros del diseño). */
export const ALIADOS_PORTADA = ['Asociación Virgen Niña', 'ASISDIS', 'Cada Persona', 'Fundación Down', 'CESC'];

export const FINANCIADORES: { nombre: string; color: ColorHoja }[] = [
  { nombre: 'Gondwana', color: 'turquesa' },
  { nombre: 'Otto per mille · Iglesia Valdese', color: 'morado' },
  { nombre: 'MISEREOR', color: 'naranja' },
  { nombre: 'Broederlijk Delen', color: 'verde' },
  { nombre: 'Red PC CS', color: 'azul' },
  { nombre: 'Mesa Interinstitucional de Educación de El Alto', color: 'rosa' },
];

export const MUNICIPIOS: { nombre: string; color: ColorHoja; x: number; y: number }[] = [
  { nombre: 'Copacabana', color: 'azul', x: 8, y: 9 },
  { nombre: 'Coroico', color: 'verde', x: 72, y: 24 },
  { nombre: 'El Alto', color: 'rojo', x: 34, y: 56 },
  { nombre: 'La Paz', color: 'morado', x: 47, y: 72 },
];

/* ---- Transparencia: documentos ----
 * TODO(backend): colección "documento": titulo, categoria (institucional | informes_de_proyecto |
 * financiero_convenios), anio, archivo (media PDF), detalle, publicado. */
export type CategoriaDoc = 'institucional' | 'informes' | 'financiero';
export interface Documento {
  titulo: string;
  detalle: string;
  categoria: CategoriaDoc;
  anio?: number;
  /** URL del PDF (vacío = aún por cargar) */
  url?: string;
}
export const CATEGORIAS_DOC: { id: CategoriaDoc; titulo: string; chip: string; color: ColorHoja }[] = [
  { id: 'institucional', titulo: 'Institucional', chip: 'Institucional', color: 'morado' },
  { id: 'informes', titulo: 'Informes de proyecto', chip: 'Informes de proyecto', color: 'turquesa' },
  { id: 'financiero', titulo: 'Financiero y convenios', chip: 'Financiero', color: 'verde' },
];
export const DOCUMENTOS: Documento[] = [
  { titulo: 'Currículo institucional FPF', detalle: 'PDF · Marco institucional, programas y proyectos', categoria: 'institucional' },
  { titulo: 'Estatuto orgánico y personería jurídica', detalle: 'PDF · Espacio de ejemplo, por cargar', categoria: 'institucional' },
  { titulo: 'Memoria institucional 2025', detalle: 'PDF · Espacio de ejemplo, por cargar', categoria: 'institucional', anio: 2025 },
  { titulo: 'Cultivando cada día una sonrisa de colores · Informe final', detalle: 'PDF · 2022 · Otto per mille Iglesia Valdese', categoria: 'informes', anio: 2022 },
  { titulo: 'Voluntarios del Servicio Civil · Informe de gestión', detalle: 'PDF · 2022 – a la fecha · Gondwana', categoria: 'informes', anio: 2022 },
  { titulo: 'Estados financieros auditados 2025', detalle: 'PDF · Espacio de ejemplo, por cargar', categoria: 'financiero', anio: 2025 },
  { titulo: 'Convenios interinstitucionales vigentes (8)', detalle: 'PDF · Listado de sedes y municipios', categoria: 'financiero' },
];

/* ---- Contacto ---- */
export const MOTIVOS = [
  { id: 'voluntariado', titulo: 'Voluntariado', texto: 'Acompaña a niñas y niños en nuestros centros aliados.', icono: 'mano', color: 'morado' },
  { id: 'donaciones', titulo: 'Donaciones', texto: 'Tu aporte sostiene materiales, terapias y talleres.', icono: 'corazon', color: 'rosa' },
  { id: 'alianzas', titulo: 'Alianzas', texto: 'Convenios con instituciones que comparten nuestra visión.', icono: 'personas', color: 'turquesa' },
] as const;
export const MOTIVOS_SELECT = ['Voluntariado', 'Donaciones', 'Alianzas'];
