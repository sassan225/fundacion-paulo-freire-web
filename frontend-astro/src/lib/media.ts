import { STRAPI_URL } from './strapi';
import type { Imagen, StrapiMedia } from './types';

/** Convierte la URL de un archivo de Strapi en absoluta.
 *  Con el proveedor S3 de Supabase (config/plugins.js) la URL ya es absoluta (Supabase Storage);
 *  con el proveedor local sería relativa ("/uploads/...") y se antepone STRAPI_URL. */
export function mediaUrl(url?: string | null): string {
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : `${STRAPI_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function mediaToImagen(m?: StrapiMedia | null, fallbackAlt = ''): Imagen | null {
  if (!m?.url) return null;
  return {
    src: mediaUrl(m.url),
    alt: m.alternativeText || fallbackAlt,
    caption: m.caption || undefined,
  };
}
