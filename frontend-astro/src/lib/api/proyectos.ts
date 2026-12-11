import { safe, strapiList } from '../strapi';
import type { EstadoProyecto, Proyecto, ProyectoRaw } from '../types';
import { PROYECTOS_RESPALDO } from '../../data/respaldo';
import { mediaToImagen } from '../media';

const ETIQUETA: Record<EstadoProyecto, string> = {
  en_ejecucion: 'En ejecución',
  finalizado: 'Concluido',
  en_diseno: 'En diseño',
};

/** "Recientes" = proyectos que iniciaron en los últimos 5 años (coincide con el prototipo:
 *  2 recientes / 4 históricos). Los que no tienen año de inicio (p. ej. "Por iniciar") son históricos. */
const VENTANA_RECIENTE = 5;

function mapear(r: ProyectoRaw): Proyecto {
  const anio = new Date().getFullYear();
  return {
    nombre: r.nombre,
    localizacion: r.localizacion,
    concepto: r.concepto,
    periodo: r.periodo,
    anioInicio: r.anio_inicio ?? null,
    anioFin: r.anio_fin ?? null,
    estado: r.estado ?? null,
    estadoEtiqueta: r.estado ? ETIQUETA[r.estado] : '',
    aliado: r.entidad_aliada ?? '',
    esReciente: r.anio_inicio != null && r.anio_inicio >= anio - VENTANA_RECIENTE,
    imagen: mediaToImagen(r.imagen_destacada, r.nombre),
    programas: (r.programas ?? []).map((p) => p.nombre),
  };
}

function ordenar(a: ProyectoRaw, b: ProyectoRaw) {
  return (a.orden ?? 9999) - (b.orden ?? 9999) || (b.anio_inicio ?? 0) - (a.anio_inicio ?? 0);
}

/** GET /api/proyectos?populate=* */
export async function getProyectos(): Promise<Proyecto[]> {
  const raw = await safe('proyectos', () => strapiList<ProyectoRaw>('/api/proyectos?populate=*'));
  if (raw && raw.length) return raw.sort(ordenar).map(mapear);
  if (raw) console.warn('\x1b[33m[strapi] proyectos: la API respondió sin proyectos publicados; se usa el respaldo.\x1b[0m');
  return [...PROYECTOS_RESPALDO].sort(ordenar).map(mapear);
}
