import { safe, strapiList } from '../strapi';
import { mediaUrl } from '../media';
import type { Aliado, AliadoRaw, MunicipioClave } from '../types';
import { ALIADOS_RESPALDO } from '../../data/respaldo';

/** municipio llega como la_paz | el_alto | coroico | copacabana → etiqueta del diseño */
export const MUNICIPIO_ETIQUETA: Record<MunicipioClave, string> = {
  la_paz: 'La Paz',
  el_alto: 'El Alto',
  coroico: 'Coroico',
  copacabana: 'Copacabana',
};

/** GET /api/aliados?populate=*&sort=orden */
export async function getAliados(usarRespaldoDeInicio = false): Promise<Aliado[]> {
  const raw = await safe('aliados', () => strapiList<AliadoRaw>('/api/aliados?populate=*&sort=orden'));
  if (raw && raw.length) {
    return raw
      .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999))
      .map((a) => {
        const municipio = a.municipio ? MUNICIPIO_ETIQUETA[a.municipio] : '';
        const zonaTxt = a.zona?.trim() || '';
        return {
          nombre: a.nombre_completo?.trim() || a.nombre,
          nombreCorto: a.nombre,
          // Si la zona ya incluye el municipio no se repite
          zona: zonaTxt && !zonaTxt.includes(municipio) ? `${zonaTxt} · ${municipio}` : zonaTxt || municipio,
          municipio,
          logo: a.logo?.url ? mediaUrl(a.logo.url) : undefined,
          sigla: a.sigla || undefined,
          color: a.color || 'morado',
          vigente: !!a.convenio_vigente,
          objetivo: a.objetivo?.trim() || undefined,
          centros: (a.centros_servicio ?? []).map((centro) => ({
            nombre: centro.nombre,
            voluntarios: (centro.voluntarios ?? []).map((v) => v.nombre),
          })),
        } satisfies Aliado;
      });
  }
  return usarRespaldoDeInicio ? ALIADOS_RESPALDO : [];
}
