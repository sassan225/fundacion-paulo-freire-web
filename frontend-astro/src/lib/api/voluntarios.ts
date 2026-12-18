import { safe, strapiList } from '../strapi';
import { blocksToHtml } from '../blocks';
import { mediaToImagen } from '../media';
import type { Voluntario, VoluntarioRaw } from '../types';

export async function getVoluntarios(): Promise<Voluntario[]> {
  const raw = await safe('voluntarios', () => strapiList<VoluntarioRaw>('/api/voluntarios?populate=*&sort=orden'));
  return raw?.map((v) => ({
    nombre: v.nombre,
    profesion: v.profesion?.trim() ?? '',
    experienciaHtml: blocksToHtml(v.experiencia ?? []),
    periodo: v.periodo?.trim() ?? '',
    foto: mediaToImagen(v.foto, v.nombre),
    centros: (v.centros_servicio ?? []).map((centro) => ({
      nombre: centro.nombre,
      aliados: (centro.aliados ?? []).map((aliado) => aliado.nombre_completo?.trim() || aliado.nombre),
    })),
  })) ?? [];
}
