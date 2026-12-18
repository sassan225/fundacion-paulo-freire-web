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

/* ---- Fotos de respaldo para "memoria fotográfica" ---- */
export const GALERIA: (Imagen & { clase: string })[] = [
  { src: '/img/galeria-sensorial.jpg', alt: 'Manos de una niña modelando arcilla con pintura', caption: 'Estimulación sensorial · Foto: Unsplash', clase: 'g-grande' },
  { src: '/img/galeria-motricidad.jpg', alt: 'Niño recortando papeles de colores', caption: 'Motricidad fina · Foto: Unsplash', clase: 'g-a' },
  { src: '/img/galeria-cognitiva.jpg', alt: 'Niños jugando con bloques sobre una alfombra', caption: 'Estimulación cognitiva · Foto: Unsplash', clase: 'g-b' },
  { src: '/img/galeria-fisioterapia.jpg', alt: 'Terapeuta con un niño en una sesión de rehabilitación', caption: 'Sesiones fisioterapéuticas con rehabilitación · Foto: Unsplash', clase: 'g-ancha' },
];
