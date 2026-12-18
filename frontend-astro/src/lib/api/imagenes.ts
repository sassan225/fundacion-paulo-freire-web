/** Consulta únicamente los registros publicados por Strapi; su controlador filtra consentimiento. */
import { safe, strapiList } from '../strapi';
import { mediaToImagen } from '../media';
import type { Imagen, ImagenRaw } from '../types';
import { GALERIA } from '../../data/estatico';

export async function getImagenes(categoria?: string): Promise<Imagen[]> {
  const query = new URLSearchParams({ 'populate': '*', 'sort': 'orden:asc' });
  if (categoria) query.set('filters[categoria][$eq]', categoria);
  const raw = await safe(`imagenes${categoria ? ` (${categoria})` : ''}`, () =>
    strapiList<ImagenRaw>(`/api/imagenes?${query.toString()}`),
  );
  if (raw?.length) {
    return raw.flatMap((r, indice) => {
      const foto = mediaToImagen(r.foto, r.pie || '');
      if (!foto) return [];
      if (r.pie) foto.caption = r.pie;
      return [{ ...foto, orden: r.orden ?? indice + 1 }];
    });
  }
  if (raw?.length === 0 && categoria !== 'galeria') {
    console.warn(`[strapi] imagenes (${categoria || 'todas'}): no hay fotos consentidas publicadas.`);
  }
  return categoria === 'galeria' ? GALERIA : [];
}
