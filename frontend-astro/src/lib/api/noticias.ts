import { safe, strapiList } from '../strapi';
import { mediaToImagen } from '../media';
import { blocksToHtml } from '../blocks';
import type { Noticia, NoticiaRaw } from '../types';

function slugify(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function mapear(n: NoticiaRaw): Noticia {
  return {
    titulo: n.titulo,
    slug: n.slug || slugify(n.titulo),
    resumen: n.resumen,
    contenidoHtml: blocksToHtml(n.contenido),
    fechaPublicacion: n.fecha_publicacion,
    destacada: !!n.destacada,
    imagen: mediaToImagen(n.imagen_destacada, n.titulo),
  };
}

export async function getNoticias(): Promise<Noticia[]> {
  const raw = await safe('noticias', () => strapiList<NoticiaRaw>('/api/noticias?populate=*&sort=fecha_publicacion:desc'));
  return raw?.map(mapear) ?? [];
}
