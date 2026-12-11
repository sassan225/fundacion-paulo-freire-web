import { safe, strapiSingle } from '../strapi';
import { mediaUrl } from '../media';
import type { ConfiguracionSitioRaw, DatosSitio } from '../types';
import { SITIO_RESPALDO } from '../../data/respaldo';
import { SOCIAL, HORARIO } from '../../config/site';

/** GET /api/configuracion-sitio?populate=*  (single type) */
export async function getSitio(): Promise<DatosSitio> {
  const raw = await safe('configuracion-sitio', () =>
    strapiSingle<ConfiguracionSitioRaw>('/api/configuracion-sitio?populate=*'),
  );
  const r = SITIO_RESPALDO;
  const tel = raw?.telefono || r.telefono;
  const sede = raw?.sede_central || r.sedeCentral;
  const urlSocial = (url: string | null | undefined, fallback: string) => url && /^https?:\/\//i.test(url) ? url : fallback;
  return {
    nombre: raw?.nombre_institucion || r.nombre,
    sigla: raw?.sigla || r.sigla,
    sedeCentral: sede,
    direccionCorta: raw?.direccion_corta || r.direccionCorta,
    correo: raw?.correo || r.correo,
    telefono: tel,
    telefonoHref: `tel:+${tel.replace(/[^\d]/g, '')}`,
    nit: raw?.nit || r.nit,
    // Si el CMS tiene logo se usa; si no, el logo del prototipo (/public/img)
    logoSrc: raw?.logo?.url ? mediaUrl(raw.logo.url) : '/img/logo-circular.png',
    facebookUrl: urlSocial(raw?.facebook, SOCIAL.facebook),
    instagramUrl: urlSocial(raw?.instagram, SOCIAL.instagram),
    horarioAtencion: raw?.horario_atencion || HORARIO,
  };
}
