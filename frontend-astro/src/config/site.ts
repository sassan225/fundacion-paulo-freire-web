/**
 * Configuración fija del sitio (navegación, enlaces y mapeo de secciones del CMS).
 * Lo que NO está en Strapi y el diseño sí muestra vive aquí, claramente marcado.
 */

export const NAV = [
  { id: 'inicio', label: 'Inicio', href: '/' },
  { id: 'nosotros', label: 'Nosotros', href: '/nosotros' },
  { id: 'programas', label: 'Programas', href: '/programas' },
  { id: 'proyectos', label: 'Proyectos', href: '/proyectos' },
  { id: 'aliados', label: 'Aliados', href: '/aliados' },
  { id: 'transparencia', label: 'Transparencia', href: '/transparencia' },
  { id: 'contacto', label: 'Contacto', href: '/contacto' },
] as const;
export type NavId = (typeof NAV)[number]['id'];

/** Hojas de color del menú móvil (en el orden del mockup). */
export const NAV_COLORS = ['rojo', 'naranja', 'amarillo', 'verde', 'turquesa', 'azul', 'rosa'] as const;

export const FOOTER_NAV = [
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Programas', href: '/programas' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Aliados y convenios', href: '/aliados' },
  { label: 'Transparencia', href: '/transparencia' },
];

// TODO(backend): las rutas de Participa aún no existen como páginas en el diseño.
// Se enlazan a Contacto (donde se elige el motivo) hasta definir páginas propias.
export const FOOTER_PARTICIPA = [
  { label: 'Voluntariado', href: '/contacto' },
  { label: 'Donaciones', href: '/contacto' },
  { label: 'Alianzas institucionales', href: '/contacto' },
  { label: 'Noticias', href: '#' },
];

/**
 * TODO(backend): configuracion-sitio no tiene campos para redes sociales ni horario.
 * Hasta que existan, estos valores quedan aquí. Reemplazar por las URLs reales.
 */
export const SOCIAL = {
  facebook: '#',
  instagram: '#',
};
export const HORARIO = 'Lunes a viernes · 9:00 – 17:00';
export const TAGLINE = 'para el Desarrollo Humano';

/**
 * Cómo se reconocen las secciones de /api/seccion-institucionales.
 * Se busca por `slug` exacto (campo uid, generado a partir del título) y, si no coincide,
 * por palabras dentro del título/slug. Ajustar con los slugs reales (ejecuta `npm run check:api`).
 */
export const SECCIONES = {
  historia: { slugs: ['historia', 'nuestra-historia', 'transformar-la-realidad-desde-la-base'], palabras: ['historia'] },
  mision: { slugs: ['mision'], palabras: ['mision'] },
  vision: { slugs: ['vision'], palabras: ['vision'] },
  objetivoEstrategico: { slugs: ['objetivo-estrategico'], palabras: ['objetivo estrategico', 'objetivo-estrategico'] },
  objetivosEspecificos: { slugs: ['objetivos-especificos'], palabras: ['objetivos especificos', 'objetivos-especificos'] },
  principios: { slugs: ['principios', 'nuestros-principios', 'siete-principios', '7-principios'], palabras: ['principios'] },
  politicas: { slugs: ['politicas', 'nuestras-politicas', 'politicas-de-accion', '4-politicas-de-accion'], palabras: ['politicas'] },
  fortalezas: { slugs: ['fortalezas', 'nuestras-fortalezas'], palabras: ['fortalezas'] },
  metodologia: { slugs: ['comunidades-de-dialogo', 'metodologia', 'nuestra-metodologia'], palabras: ['comunidades de dialogo', 'metodologia'] },
  trayectoria: { slugs: ['trayectoria', 'nuestra-trayectoria', 'linea-de-tiempo'], palabras: ['trayectoria', 'linea de tiempo'] },
} as const;
export type SeccionKey = keyof typeof SECCIONES;
