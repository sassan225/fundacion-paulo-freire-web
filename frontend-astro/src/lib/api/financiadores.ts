import { safe, strapiList } from '../strapi';
import { mediaUrl } from '../media';
import type { Financiador, FinanciadorRaw } from '../types';

/** GET /api/financiadores?populate=*&sort=orden */
export async function getFinanciadores(): Promise<Financiador[]> {
  const raw = await safe('financiadores', () => strapiList<FinanciadorRaw>('/api/financiadores?populate=*&sort=orden'));
  return (raw ?? [])
    .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999))
    .map((f) => ({
      nombre: f.nombre,
      color: f.color || 'morado',
      logo: f.logo?.url ? mediaUrl(f.logo.url) : undefined,
      descripcion: f.descripcion?.trim() || undefined,
      sitioWeb: f.sitio_web?.trim() || undefined,
      pais: f.pais?.trim() || undefined,
    }));
}
