import { safe, strapiSingle } from '../strapi';
import { mediaUrl } from '../media';
import type { ConfiguracionSitioRaw, DatosSitio } from '../types';
import { SITIO_RESPALDO } from '../../data/respaldo';
import { SOCIAL, HORARIO } from '../../config/site';

/** GET /api/configuracion-sitio?populate=*  (single type) */
export async function getSitio(usarRespaldoDeInicio = false): Promise<DatosSitio | null> {
  const raw = await safe('configuracion-sitio', () =>
    strapiSingle<ConfiguracionSitioRaw>('/api/configuracion-sitio?populate=*'),
  );
  if (!raw && !usarRespaldoDeInicio) return null;
  const r = usarRespaldoDeInicio ? SITIO_RESPALDO : null;
  const tel = raw?.telefono || r?.telefono || '';
  const urlSocial = (url: string | null | undefined, fallback = '') =>
    url && /^https?:\/\//i.test(url) ? url : fallback;
  return {
    nombre: raw?.nombre_institucion || r?.nombre || '',
    sigla: raw?.sigla || r?.sigla || '',
    sedeCentral: raw?.sede_central || r?.sedeCentral || '',
    direccionCorta: raw?.direccion_corta || r?.direccionCorta || raw?.sede_central || '',
    correo: raw?.correo || r?.correo || '',
    telefono: tel,
    telefonoHref: tel ? `tel:+${tel.replace(/[^\d]/g, '')}` : '',
    nit: raw?.nit || r?.nit || '',
    logoSrc: raw?.logo?.url ? mediaUrl(raw.logo.url) : r ? '/img/logo-circular.png' : '',
    facebookUrl: urlSocial(raw?.facebook, r ? SOCIAL.facebook : ''),
    instagramUrl: urlSocial(raw?.instagram, r ? SOCIAL.instagram : ''),
    horarioAtencion: raw?.horario_atencion || (r ? HORARIO : ''),
    mostrarNosotros: raw?.mostrar_nosotros !== false,
    mostrarProgramas: raw?.mostrar_programas !== false,
    mostrarProyectos: raw?.mostrar_proyectos !== false,
    mostrarVoluntarios: raw?.mostrar_voluntarios !== false,
    mostrarActividades: raw?.mostrar_actividades !== false,
    mostrarAliados: raw?.mostrar_aliados !== false,
    mostrarTransparencia: raw?.mostrar_transparencia !== false,
    mostrarComoAyudar: raw?.mostrar_como_ayudar !== false,
    mostrarContacto: raw?.mostrar_contacto !== false,
  };
}
