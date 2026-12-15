import { safe, strapiList } from '../strapi';
import { mediaUrl } from '../media';
import type { CategoriaDoc, DocumentoRaw } from '../types';
export interface Documento {
  titulo: string;
  detalle: string;
  categoria: CategoriaDoc;
  anio?: number;
  url?: string;
}

/** GET /api/documentos?populate=*  (solo los PUBLICADOS: Draft & Publish) */
export async function getDocumentos(): Promise<Documento[]> {
  const raw = await safe('documentos', () => strapiList<DocumentoRaw>('/api/documentos?populate=*&sort=anio:desc'));
  return (raw ?? []).flatMap((d) => {
    if (!d.archivo?.url) return [];
    return [{
      titulo: d.titulo,
      detalle: d.detalle?.trim() || '',
      categoria: (d.categoria === 'convenios' ? 'financiero' : d.categoria) as CategoriaDoc,
      anio: d.anio ?? undefined,
      url: mediaUrl(d.archivo.url),
    }];
  });
}
