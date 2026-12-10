import { safe, strapiList } from '../strapi';
import { mediaUrl } from '../media';
import type { CategoriaDoc, DocumentoRaw } from '../types';
import { DOCUMENTOS, type Documento } from '../../data/estatico';

/** GET /api/documentos?populate=*  (solo los PUBLICADOS: Draft & Publish) */
export async function getDocumentos(): Promise<Documento[]> {
  const raw = await safe('documentos', () => strapiList<DocumentoRaw>('/api/documentos?populate=*&sort=anio:desc'));
  if (raw && raw.length) {
    return raw.map((d) => ({
      titulo: d.titulo,
      detalle: d.detalle?.trim() || 'PDF',
      categoria: (d.categoria === 'convenios' ? 'financiero' : d.categoria) as CategoriaDoc,
      anio: d.anio ?? undefined,
      url: d.archivo?.url ? mediaUrl(d.archivo.url) : undefined,
    }));
  }
  if (raw) console.warn('\x1b[33m[strapi] documentos: sin registros publicados; se muestran los documentos de ejemplo "por cargar".\x1b[0m');
  return DOCUMENTOS;
}
