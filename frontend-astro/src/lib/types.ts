/**
 * Tipos de los datos tal como los devuelve Strapi 5 (REST, formato plano: sin "attributes").
 * Fuente de verdad: cms-strapi/src/api/<tipo>/content-types/<tipo>/schema.json
 * (programa, seccion-institucional, item-institucional → rama origin/main; proyecto y
 *  configuracion-sitio → rama actual).
 */

export interface StrapiMedia {
  id: number;
  documentId?: string;
  url: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  mime?: string;
  formats?: Record<string, { url: string; width: number; height: number }> | null;
}

/** Nodo del campo "blocks" (Rich text blocks) de Strapi. */
export type BlockNode =
  | { type: 'text'; text: string; bold?: boolean; italic?: boolean; underline?: boolean; strikethrough?: boolean; code?: boolean }
  | { type: 'link'; url: string; children: BlockNode[] }
  | { type: 'list-item'; children: BlockNode[] }
  | { type: 'paragraph'; children: BlockNode[] }
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: BlockNode[] }
  | { type: 'quote'; children: BlockNode[] }
  | { type: 'code'; children: BlockNode[] }
  | { type: 'list'; format: 'ordered' | 'unordered'; children: BlockNode[] }
  | { type: 'image'; image: StrapiMedia; children?: BlockNode[] };

interface StrapiBase {
  id: number;
  documentId: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
}

/** api::programa.programa */
export interface ProgramaRaw extends StrapiBase {
  nombre: string;
  publico_objetivo?: string | null;
  objetivo?: string | null;
  acciones_clave?: BlockNode[] | null;
  orden?: number | null;
}

/** api::item-institucional.item-institucional */
export interface ItemInstitucionalRaw extends StrapiBase {
  titulo: string;
  descripcion?: string | null;
  orden?: number | null;
  seccion?: SeccionInstitucionalRaw | null;
}

/** api::seccion-institucional.seccion-institucional */
export interface SeccionInstitucionalRaw extends StrapiBase {
  titulo: string;
  slug?: string | null;
  contenido?: BlockNode[] | null;
  orden?: number | null;
  items?: ItemInstitucionalRaw[] | null;
}

export type EstadoProyecto = 'en_ejecucion' | 'finalizado' | 'en_diseno';

/** api::proyecto.proyecto */
export interface ProyectoRaw extends StrapiBase {
  nombre: string;
  localizacion: string;
  concepto: string;
  periodo: string;
  anio_inicio?: number | null;
  anio_fin?: number | null;
  estado?: EstadoProyecto | null;
  entidad_aliada?: string | null;
  orden?: number | null;
}

/** api::configuracion-sitio.configuracion-sitio (single type) */
export interface ConfiguracionSitioRaw extends StrapiBase {
  nombre_institucion: string;
  sigla?: string | null;
  sede_central?: string | null;
  correo?: string | null;
  telefono?: string | null;
  nit?: string | null;
  logo?: StrapiMedia | null;
}

export interface StrapiList<T> {
  data: T[];
  meta?: { pagination?: { page: number; pageSize: number; pageCount: number; total: number } };
}
export interface StrapiSingle<T> {
  data: T | null;
  meta?: Record<string, unknown>;
}

/* ====================== Modelos de vista (lo que consumen los componentes) ====================== */

export type ColorHoja =
  | 'rojo' | 'naranja' | 'amarillo' | 'verde' | 'turquesa' | 'azul' | 'morado' | 'rosa';

export type IconoPrograma = 'megafono' | 'personas' | 'libro' | 'accesible';

export interface Imagen {
  src: string;
  alt: string;
  /** Pie de foto (p. ej. "Estimulación sensorial · Foto: Unsplash") */
  caption?: string;
}

export interface Programa {
  numero: number;
  nombre: string;
  /** Texto corto de la tarjeta (campo "objetivo") */
  objetivo: string;
  /** Campo "publico_objetivo" */
  publico: string;
  color: ColorHoja;
  icono: IconoPrograma;
  /** "Acciones clave" tal como las carga el CMS (lista de viñetas) */
  acciones: string[];
  /** Si una acción empieza en negrita en el CMS, se muestra como tarjeta (título + descripción) */
  lineasAccion: { titulo: string; descripcion: string }[];
  imagen: Imagen;
  /** Ancla de la sección dentro de /programas */
  ancla: string;
}

export interface ItemInst {
  titulo: string;
  descripcion: string;
  orden: number;
}
export interface SeccionInst {
  titulo: string;
  slug: string;
  contenidoHtml: string;
  contenidoTexto: string;
  items: ItemInst[];
}

export interface Proyecto {
  nombre: string;
  localizacion: string;
  concepto: string;
  periodo: string;
  anioInicio: number | null;
  anioFin: number | null;
  estado: EstadoProyecto | null;
  estadoEtiqueta: string;
  aliado: string;
  esReciente: boolean;
}

export interface DatosSitio {
  nombre: string;
  sigla: string;
  sedeCentral: string;
  /** Dirección corta de la barra superior */
  direccionCorta: string;
  correo: string;
  telefono: string;
  telefonoHref: string;
  nit: string;
  logoSrc: string;
}
