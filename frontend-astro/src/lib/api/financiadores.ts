import { safe, strapiList } from '../strapi';
import type { FinanciadorRaw, ColorHoja } from '../types';
import { FINANCIADORES } from '../../data/estatico';

/** GET /api/financiadores?populate=*&sort=orden */
export async function getFinanciadores(): Promise<{ nombre: string; color: ColorHoja }[]> {
  const raw = await safe('financiadores', () => strapiList<FinanciadorRaw>('/api/financiadores?populate=*&sort=orden'));
  if (raw && raw.length) {
    return raw
      .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999))
      .map((f) => ({ nombre: f.nombre, color: f.color || 'morado' }));
  }
  if (raw) console.warn('\x1b[33m[strapi] financiadores: sin registros publicados; se usa el respaldo.\x1b[0m');
  return FINANCIADORES;
}
