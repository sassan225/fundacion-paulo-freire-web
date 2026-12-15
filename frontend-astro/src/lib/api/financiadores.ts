import { safe, strapiList } from '../strapi';
import type { FinanciadorRaw } from '../types';

/** GET /api/financiadores?populate=*&sort=orden */
export async function getFinanciadores(): Promise<{ nombre: string; color: string }[]> {
  const raw = await safe('financiadores', () => strapiList<FinanciadorRaw>('/api/financiadores?populate=*&sort=orden'));
  return (raw ?? [])
    .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999))
    .map((f) => ({ nombre: f.nombre, color: f.color || 'morado' }));
}
