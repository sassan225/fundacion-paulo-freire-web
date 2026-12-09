/**
 * IMÁGENES — ruta pendiente.
 * El equipo backend avisará el endpoint (galería / fotos de programas / foto de Nosotros).
 * Mientras tanto el sitio usa las imágenes de respaldo en /public/img (sacadas del prototipo).
 *
 * Cuando exista la ruta:
 *   1) Agrega aquí la llamada con strapiList('/api/<ruta>?populate=*').
 *   2) Devuelve las imágenes ya convertidas con mediaToImagen() (ver lib/media.ts).
 *   3) Úsalas en programas.ts (campo `imagen`) y en pages/index.astro / nosotros.astro.
 */
import type { Imagen } from '../types';

export async function getImagenes(): Promise<Imagen[] | null> {
  return null; // TODO(backend): sin endpoint todavía
}
