import { safe, strapiList } from '../strapi';
import { blocksToItems } from '../blocks';
import type { ColorHoja, IconoPrograma, Programa, ProgramaRaw } from '../types';
import { PROGRAMAS_RESPALDO } from '../../data/respaldo';
import { mediaToImagen } from '../media';

const COLORES: ColorHoja[] = ['morado', 'naranja', 'turquesa', 'rosa'];
const ICONOS: IconoPrograma[] = ['megafono', 'personas', 'libro', 'accesible'];

// Las fotos locales solo se usan para la portada, que conserva su contenido de respaldo.
const IMAGENES = [
  { src: '/img/programa-1.jpg', alt: 'Manos de jóvenes unidas en círculo', caption: 'Juventud y Ciudadanía · Foto: Unsplash' },
  { src: '/img/programa-2.jpg', alt: 'Personas reunidas en una mesa de trabajo', caption: 'Fortalecimiento Comunitario · Foto: Unsplash' },
  { src: '/img/programa-3.jpg', alt: 'Participantes tomando notas en un taller', caption: 'Investigación y Conocimiento · Foto: Unsplash' },
  { src: '/img/programa-4.jpg', alt: 'Un niño y una mujer armando bloques de colores', caption: 'Juego y desarrollo inclusivo · Foto: Unsplash' },
];

type Base = Omit<Programa, 'imagen' | 'color' | 'icono' | 'ancla'>;

function decorar(p: Base, i: number, usarImagenDeInicio = false): Programa {
  const idx = (p.numero - 1 + COLORES.length) % COLORES.length;
  return {
    ...p,
    color: COLORES[idx] ?? COLORES[i % COLORES.length],
    icono: ICONOS[idx] ?? ICONOS[i % ICONOS.length],
    imagen: usarImagenDeInicio ? IMAGENES[idx] ?? IMAGENES[i % IMAGENES.length] : null,
    ancla: `programa-${p.numero}`,
  };
}

function mapear(raw: ProgramaRaw, i: number): Base & { colorCms?: string; imagenCms?: ReturnType<typeof mediaToImagen> } {
  const items = blocksToItems(raw.acciones_clave);
  // Regla de contenido: si TODAS las acciones empiezan con un texto en negrita, se muestran
  // como tarjetas "título + descripción" (así se ve el Programa 4); si no, como viñetas.
  const comoTarjetas = items.length > 0 && items.every((it) => it.titulo);
  return {
    numero: raw.orden ?? i + 1,
    nombre: raw.nombre,
    objetivo: (raw.objetivo ?? '').trim(),
    publico: (raw.publico_objetivo ?? '').trim(),
    acciones: comoTarjetas ? [] : items.map((it) => it.texto),
    lineasAccion: comoTarjetas ? items.map((it) => ({ titulo: it.titulo, descripcion: it.resto })) : [],
    proyectos: (raw.proyectos ?? []).map((p) => p.nombre),
    colorCms: raw.color ?? undefined,
    imagenCms: mediaToImagen(raw.imagen, raw.nombre),
  };
}

/** GET /api/programas?populate=*&sort=orden */
export async function getProgramas(usarRespaldoDeInicio = false): Promise<Programa[]> {
  const raw = await safe('programas', () => strapiList<ProgramaRaw>('/api/programas?populate=*&sort=orden'));
  if (raw && raw.length) {
    return raw
      .map(mapear)
      .sort((a, b) => a.numero - b.numero)
      .map((p, i) => {
        const { colorCms, imagenCms, ...base } = p;
        const decorated = decorar(base, i);
        return { ...decorated, color: colorCms ?? decorated.color, imagen: imagenCms ?? decorated.imagen };
      });
  }
  return usarRespaldoDeInicio
    ? PROGRAMAS_RESPALDO.map((programa, i) => decorar(programa, i, true))
    : [];
}
