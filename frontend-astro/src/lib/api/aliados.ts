import { safe, strapiList } from '../strapi';
import { mediaUrl } from '../media';
import type { AliadoRaw, MunicipioClave } from '../types';
import { ALIADOS, type Aliado } from '../../data/estatico';

/** municipio llega como la_paz | el_alto | coroico | copacabana → etiqueta del diseño */
export const MUNICIPIO_ETIQUETA: Record<MunicipioClave, Aliado['municipio']> = {
  la_paz: 'La Paz',
  el_alto: 'El Alto',
  coroico: 'Coroico',
  copacabana: 'Copacabana',
};

/** GET /api/aliados?populate=*&sort=orden */
export async function getAliados(): Promise<Aliado[]> {
  const raw = await safe('aliados', () => strapiList<AliadoRaw>('/api/aliados?populate=*&sort=orden'));
  if (raw && raw.length) {
    return raw
      .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999))
      .map((a) => {
        const municipio = a.municipio ? MUNICIPIO_ETIQUETA[a.municipio] : 'La Paz';
        const zonaTxt = a.zona?.trim() || '';
        return {
          nombre: a.nombre_completo?.trim() || a.nombre,
          nombreCorto: a.nombre,
          // Si la zona ya incluye el municipio no se repite
          zona: zonaTxt && !zonaTxt.includes(municipio) ? `${zonaTxt} · ${municipio}` : zonaTxt || municipio,
          municipio,
          logo: a.logo?.url ? mediaUrl(a.logo.url) : undefined,
          sigla: a.sigla || undefined,
          color: a.color || undefined,
          vigente: !!a.convenio_vigente,
        } satisfies Aliado;
      });
  }
  if (raw) console.warn('\x1b[33m[strapi] aliados: sin registros publicados; se usa el respaldo.\x1b[0m');
  return ALIADOS;
}
