import { safe, strapiList } from '../strapi';
import { mediaToImagen } from '../media';
import { blocksToHtml } from '../blocks';
import type { Voluntario, VoluntarioRaw } from '../types';

export async function getVoluntarios(): Promise<Voluntario[]> {
  const raw = await safe('voluntarios', () => strapiList<VoluntarioRaw>('/api/voluntarios?populate=*&sort=orden'));
  return raw?.map((v) => ({
    nombre: v.nombre,
    estado: v.estado ?? 'actual',
    areaORol: v.area_o_rol?.trim() ?? '',
    periodo: v.periodo?.trim() || undefined,
    formacion: v.formacion?.trim() || v.profesion?.trim() || '',
    descripcion: v.descripcion?.trim() ?? '',
    experienciaHtml: blocksToHtml(v.experiencia),
    centroServicio: v.centro_servicio?.trim() || (v.centros_servicio ?? []).map((c) => c.nombre).filter(Boolean).join(', '),
    anioInicio: v.anio_inicio ?? null,
    anioFin: v.anio_fin ?? null,
    aliado: v.aliado?.nombre_completo?.trim() || v.aliado?.nombre || (v.centros_servicio ?? [])
      .flatMap((c) => c.aliados ?? []).map((a) => a.nombre_completo?.trim() || a.nombre).filter(Boolean).join(', '),
    foto: mediaToImagen(v.foto, v.nombre),
  })) ?? [];
}
