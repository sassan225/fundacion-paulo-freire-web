import { safe, strapiList } from '../strapi';
import { blocksToHtml, blocksToText } from '../blocks';
import { mediaToImagen } from '../media';
import { SECCIONES, type SeccionKey } from '../../config/site';
import type { ItemInstitucionalRaw, SeccionInst, SeccionInstitucionalRaw } from '../types';
import { SECCIONES_RESPALDO, type SeccionRespaldo } from '../../data/respaldo';

/** Item con campo opcional `lema` (la política muestra una frase manuscrita; ver nota en README). */
export type ItemConLema = { titulo: string; descripcion: string; orden: number; lema?: string };
export type SeccionConLema = Omit<SeccionInst, 'items'> & { items: ItemConLema[] };

const norm = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

function mapItem(it: ItemInstitucionalRaw & { lema?: string | null }, i: number): ItemConLema {
  return {
    titulo: it.titulo,
    descripcion: (it.descripcion ?? '').trim(),
    orden: it.orden ?? i + 1,
    ...(it.lema ? { lema: it.lema } : {}),
  };
}

function mapSeccion(s: SeccionInstitucionalRaw, i: number): SeccionConLema {
  return {
    titulo: s.titulo,
    slug: s.slug ?? norm(s.titulo).replace(/[^a-z0-9]+/g, '-'),
    orden: s.orden ?? i + 1,
    contenidoHtml: blocksToHtml(s.contenido),
    contenidoTexto: blocksToText(s.contenido),
    imagen: mediaToImagen(s.imagen, s.titulo),
    items: (s.items ?? []).map(mapItem).sort((a, b) => a.orden - b.orden),
  };
}

export interface Institucional {
  /** Secciones tal como vienen del CMS. */
  crudas: SeccionConLema[];
  get(key: SeccionKey): SeccionConLema;
  /** Indica si la sección viene del CMS. */
  esCms(key: SeccionKey): boolean;
}

function buscar(crudas: SeccionConLema[], key: SeccionKey): SeccionConLema | undefined {
  const cfg = SECCIONES[key];
  const porSlug = crudas.find((s) => (cfg.slugs as readonly string[]).includes(s.slug));
  if (porSlug) return porSlug;
  return crudas.find((s) => (cfg.palabras as readonly string[]).some((p) => norm(`${s.slug} ${s.titulo}`).includes(norm(p))));
}

/**
 * GET /api/seccion-institucionales?populate[0]=items&populate[1]=imagen
 * GET /api/items-institucionales?populate=*              (ítems con su sección; se usa para
 *                                                         completar secciones sin ítems anidados)
 */
export async function getInstitucional(usarRespaldoDeInicio = false): Promise<Institucional> {
  const secciones = await safe('seccion-institucionales', () =>
    strapiList<SeccionInstitucionalRaw>('/api/seccion-institucionales?populate[0]=items&populate[1]=imagen'),
  );
  const items = await safe('items-institucionales', () =>
    strapiList<ItemInstitucionalRaw>('/api/items-institucionales?populate=*'),
  );

  const crudas = (secciones ?? []).sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999)).map(mapSeccion);

  // Completa secciones cuyo populate=items vino vacío usando /items-institucionales
  if (items?.length) {
    for (const s of crudas) {
      if (s.items.length) continue;
      s.items = items
        .filter((it) => it.seccion?.slug === s.slug)
        .map(mapItem)
        .sort((a, b) => a.orden - b.orden);
    }
  }

  return {
    crudas,
    esCms: (key) => !!buscar(crudas, key),
    get(key) {
      const encontrada = buscar(crudas, key);
      if (encontrada) return encontrada;
      if (crudas.length && !usarRespaldoDeInicio) {
        console.warn(
          `\x1b[33m[strapi] sección institucional "${key}" no encontrada en el CMS (slugs: ${crudas.map((c) => c.slug).join(', ')}).\x1b[0m`,
        );
      }
      if (usarRespaldoDeInicio) {
        return SECCIONES_RESPALDO[key as keyof typeof SECCIONES_RESPALDO] as SeccionRespaldo as SeccionConLema;
      }
      return { titulo: '', slug: key, contenidoHtml: '', contenidoTexto: '', items: [] };
    },
  };
}
