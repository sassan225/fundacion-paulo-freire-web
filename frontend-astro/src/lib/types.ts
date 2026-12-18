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
  color?: string | null;
  imagen?: StrapiMedia | null;
  proyectos?: ProyectoRaw[] | null;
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
  imagen?: StrapiMedia | null;
  items?: ItemInstitucionalRaw[] | null;
}

export type EstadoProyecto = 'en_ejecucion' | 'finalizado' | 'en_diseno';

/** api::proyecto.proyecto */
export interface ProyectoRaw extends StrapiBase {
  nombre: string;
  localizacion: string;
  concepto: string;
  anio_inicio?: number | null;
  anio_fin?: number | null;
  estado?: EstadoProyecto | null;
  entidad_aliada?: string | null;
  orden?: number | null;
  imagen_destacada?: StrapiMedia | null;
  programas?: ProgramaRaw[] | null;
}

/** api::configuracion-sitio.configuracion-sitio (single type) */
export interface ConfiguracionSitioRaw extends StrapiBase {
  nombre_institucion: string;
  sigla?: string | null;
  sede_central?: string | null;
  correo?: string | null;
  telefono?: string | null;
  nit?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  horario_atencion?: string | null;
  direccion_corta?: string | null;
  logo?: StrapiMedia | null;
  mostrar_nosotros?: boolean | null;
  mostrar_programas?: boolean | null;
  mostrar_proyectos?: boolean | null;
  mostrar_voluntarios?: boolean | null;
  mostrar_actividades?: boolean | null;
  mostrar_aliados?: boolean | null;
  mostrar_transparencia?: boolean | null;
  mostrar_como_ayudar?: boolean | null;
  mostrar_contacto?: boolean | null;
}

export type MunicipioClave = 'la_paz' | 'el_alto' | 'coroico' | 'copacabana';
export interface AliadoRaw extends StrapiBase {
  nombre: string;
  nombre_completo?: string | null;
  logo?: StrapiMedia | null;
  zona?: string | null;
  municipio?: MunicipioClave | null;
  convenio_vigente?: boolean | null;
  orden?: number | null;
  sigla?: string | null;
  color?: string | null;
  objetivo?: string | null;
  voluntarios?: VoluntarioRaw[] | null;
  centros_servicio?: CentroServicioRaw[] | null;
}

export interface CentroServicioRaw extends StrapiBase {
  nombre: string;
  descripcion?: string | null;
  aliados?: AliadoRaw[] | null;
  voluntarios?: VoluntarioRaw[] | null;
}

export interface VoluntarioRaw extends StrapiBase {
  nombre: string;
  estado?: 'actual' | 'pasado' | null;
  profesion?: string | null;
  experiencia?: BlockNode[] | null;
  periodo?: string | null;
  centros_servicio?: CentroServicioRaw[] | null;
  area_o_rol?: string | null;
  formacion?: string | null;
  descripcion?: string | null;
  centro_servicio?: string | null;
  anio_inicio?: number | null;
  anio_fin?: number | null;
  foto?: StrapiMedia | null;
  orden?: number | null;
  aliado?: AliadoRaw | null;
}

export interface Aliado {
  nombre: string;
  nombreCorto?: string;
  zona: string;
  municipio: string;
  logo?: string;
  sigla?: string;
  color?: string;
  vigente: boolean;
  objetivo?: string;
  voluntarios?: string[];
}

export interface Voluntario {
  nombre: string;
  estado: 'actual' | 'pasado';
  periodo?: string;
  areaORol: string;
  formacion: string;
  descripcion: string;
  experienciaHtml?: string;
  centroServicio: string;
  anioInicio: number | null;
  anioFin: number | null;
  aliado: string;
  foto: Imagen | null;
}

export type CategoriaDocumentoRaw = 'institucional' | 'informes' | 'financiero' | 'convenios';
export type CategoriaDoc = 'institucional' | 'informes' | 'financiero';
export interface DocumentoRaw extends StrapiBase {
  titulo: string;
  detalle?: string | null;
  categoria: CategoriaDocumentoRaw;
  anio?: number | null;
  archivo?: StrapiMedia | null;
  descargas?: number | null;
}

export interface FinanciadorRaw extends StrapiBase {
  nombre: string;
  logo?: StrapiMedia | null;
  descripcion?: string | null;
  sitio_web?: string | null;
  pais?: string | null;
  color?: string | null;
  orden?: number | null;
}

export interface Financiador {
  nombre: string;
  color: string;
  logo?: string;
  descripcion?: string;
  sitioWeb?: string;
  pais?: string;
}

export interface ImagenRaw extends StrapiBase {
  foto?: StrapiMedia | null;
  categoria: string;
  pie?: string | null;
  orden?: number | null;
  consentimiento_familias: boolean;
}

export interface NoticiaRaw extends StrapiBase {
  titulo: string;
  slug?: string | null;
  resumen: string;
  contenido: BlockNode[];
  fecha_publicacion: string;
  tipo?: 'noticia' | 'taller' | 'actividad' | null;
  imagen_destacada?: StrapiMedia | null;
  destacada?: boolean | null;
  mostrar_en_portada?: boolean | null;
  vigente_desde?: string | null;
  vigente_hasta?: string | null;
  programas?: ProgramaRaw[] | null;
  proyectos?: ProyectoRaw[] | null;
  aliados?: AliadoRaw[] | null;
  voluntarios?: VoluntarioRaw[] | null;
  orden?: number | null;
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
  orden?: number;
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
  color: string;
  icono: IconoPrograma;
  /** "Acciones clave" tal como las carga el CMS (lista de viñetas) */
  acciones: string[];
  /** Si una acción empieza en negrita en el CMS, se muestra como tarjeta (título + descripción) */
  lineasAccion: { titulo: string; descripcion: string }[];
  imagen: Imagen | null;
  proyectos?: string[];
  /** Ancla de la sección dentro de /programas */
  ancla: string;
}

export interface Noticia {
  titulo: string;
  slug: string;
  resumen: string;
  contenidoHtml: string;
  fechaPublicacion: string;
  tipo: 'noticia' | 'taller' | 'actividad';
  destacada: boolean;
  mostrarEnPortada: boolean;
  vigenteDesde?: string | null;
  vigenteHasta?: string | null;
  imagen: Imagen | null;
}

export interface ItemInst {
  titulo: string;
  descripcion: string;
  orden: number;
}
export interface SeccionInst {
  titulo: string;
  slug: string;
  orden?: number;
  contenidoHtml: string;
  contenidoTexto: string;
  imagen?: Imagen | null;
  items: ItemInst[];
}

export interface Proyecto {
  nombre: string;
  localizacion: string;
  concepto: string;
  anioInicio: number | null;
  anioFin: number | null;
  estado: EstadoProyecto | null;
  estadoEtiqueta: string;
  aliado: string;
  esReciente: boolean;
  imagen: Imagen | null;
  programas: string[];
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
  facebookUrl: string;
  instagramUrl: string;
  horarioAtencion: string;
  mostrarNosotros: boolean;
  mostrarProgramas: boolean;
  mostrarProyectos: boolean;
  mostrarVoluntarios: boolean;
  mostrarActividades: boolean;
  mostrarAliados: boolean;
  mostrarTransparencia: boolean;
  mostrarComoAyudar: boolean;
  mostrarContacto: boolean;
}
