/**
 * Cliente HTTP de Strapi (solo se usa en el servidor de Astro: build / dev).
 *
 * Variables de entorno (archivo frontend-astro/.env):
 *   STRAPI_URL        → URL base de Strapi, sin "/api" (ej. http://localhost:1337)
 *   STRAPI_API_TOKEN  → opcional (token de solo lectura)
 *   STRICT_API        → "true" para fallar si Strapi no responde (en vez de usar el respaldo)
 *
 * Supabase NO se consulta desde el frontend: es la base de datos y el almacenamiento (S3)
 * de Strapi. Las imágenes llegan como URLs públicas de Supabase Storage dentro de las
 * respuestas de Strapi (ver media.ts).
 */
import type { StrapiList, StrapiSingle } from './types';

export const STRAPI_URL = (import.meta.env.STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '');
const TOKEN = import.meta.env.STRAPI_API_TOKEN || '';
export const STRICT = String(import.meta.env.STRICT_API || '').toLowerCase() === 'true';
const TIMEOUT_MS = 10_000;

export class StrapiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly url?: string,
  ) {
    super(message);
    this.name = 'StrapiError';
  }
}

const CACHE_MS = 1_000; // solo junta consultas repetidas de una misma página; más tiempo = los cambios no se ven al instante
const AVISO_MS = 15_000; // cada cuánto se repite el aviso amarillo en consola
const cache = new Map<string, { t: number; p: Promise<unknown> }>();

/** GET a una ruta de Strapi. `path` incluye la query: "/api/programas?populate=*&sort=orden". */
export function strapiFetch<T>(path: string): Promise<T> {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.t < CACHE_MS) return hit.p as Promise<T>;
  const p = strapiFetchRaw<T>(path);
  cache.set(path, { t: Date.now(), p });
  return p;
}

async function strapiFetchRaw<T>(path: string): Promise<T> {
  const url = `${STRAPI_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
      },
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const hint =
        res.status === 403
          ? ' → Strapi: Settings > Users & Permissions > Roles > Public: activa find/findOne de este tipo (o usa STRAPI_API_TOKEN).'
          : res.status === 404
            ? ' → La ruta no existe: revisa el nombre plural del tipo de contenido y que Strapi tenga ese modelo.'
            : '';
      throw new StrapiError(`HTTP ${res.status} en la ruta ${path}${hint}`, res.status, path);
    }
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof StrapiError) throw err;
    throw new StrapiError(`No se pudo conectar con Strapi al consultar ${path} (error de red).`, undefined, path);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Colección completa. Strapi devuelve 25 registros por defecto (máximo 100, ver
 * cms-strapi/config/api.js), así que se pagina automáticamente.
 */
export async function strapiList<T>(path: string): Promise<T[]> {
  const sep = path.includes('?') ? '&' : '?';
  const all: T[] = [];
  let page = 1;
  for (;;) {
    const res = await strapiFetch<StrapiList<T>>(
      `${path}${sep}pagination[page]=${page}&pagination[pageSize]=100`,
    );
    all.push(...(res.data ?? []));
    const pc = res.meta?.pagination?.pageCount ?? 1;
    if (page >= pc) break;
    page += 1;
  }
  return all;
}

/** Single type (ej. configuracion-sitio). */
export async function strapiSingle<T>(path: string): Promise<T | null> {
  const res = await strapiFetch<StrapiSingle<T>>(path);
  return res.data ?? null;
}

/**
 * Ejecuta una consulta y decide qué hacer si falla:
 *  - STRICT_API=true  → relanza el error (el build/dev se detiene).
 *  - STRICT_API=false → avisa por consola y devuelve `null` (el llamador usa el respaldo).
 */
const avisados = new Map<string, number>();
export async function safe<T>(label: string, fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (err) {
    if (STRICT) throw err;
    const msg = err instanceof Error ? err.message : String(err);
    if (Date.now() - (avisados.get(label) ?? 0) > AVISO_MS) {
      avisados.set(label, Date.now());
      console.warn(`\x1b[33m[strapi] ${label}: ${msg}\n         → se usa contenido de respaldo del prototipo.\x1b[0m`);
    }
    return null;
  }
}
