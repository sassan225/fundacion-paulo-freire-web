/**
 * Contenido de respaldo exclusivo de la página de Inicio.
 * Las demás páginas solo muestran contenido publicado desde Strapi.
 */
import type { Aliado, Programa, ProyectoRaw, SeccionInst, ItemInst } from '../lib/types';

export const SITIO_RESPALDO = {
  nombre: 'Fundación Paulo Freire',
  sigla: 'FPF',
  sedeCentral: 'Av. Armentia Nº 8, Zona Norte, La Paz',
  direccionCorta: 'Av. Armentia Nº 8, La Paz',
  correo: 'fundafrey@gmail.com',
  telefono: '+591 671-99354',
  nit: '1020037021',
};

export const PROGRAMAS_RESPALDO: Omit<Programa, 'imagen' | 'color' | 'icono' | 'ancla'>[] = [
  {
    numero: 1,
    nombre: 'Juventud y Ciudadanía',
    objetivo: 'Formar líderes juveniles críticos que incidan en políticas públicas locales.',
    publico: 'Jóvenes urbanos y rurales, organizaciones estudiantiles',
    acciones: [
      'Comunidades de Diálogo para jóvenes',
      'Talleres de liderazgo y control social',
      'Apoyo para crear agendas juveniles y negociar con autoridades',
      'Política de Inclusión Educativa: jóvenes con discapacidad participan plenamente',
    ],
    lineasAccion: [],
  },
  {
    numero: 2,
    nombre: 'Fortalecimiento Comunitario',
    objetivo: 'Fortalecer a las organizaciones sociales para una gestión pública transparente.',
    publico: 'Juntas vecinales, comités de vigilancia, organizaciones de mujeres',
    acciones: [
      'Asesoría en planificación y gestión democrática',
      'Capacitación en auditoría social y presupuestos públicos',
      'Promoción de la participación de mujeres y jóvenes',
      'Organizaciones inclusivas que defienden políticas para personas con discapacidad',
    ],
    lineasAccion: [],
  },
  {
    numero: 3,
    nombre: 'Investigación y Conocimiento',
    objetivo: 'Investigar para transformar: generar conocimientos útiles para la acción.',
    publico: 'Equipo, aliados académicos, líderes comunitarios',
    acciones: [
      'Investigaciones sobre exclusión y participación',
      'Sistematización de nuestras experiencias y lecciones',
      'Publicación de materiales y foros de debate',
    ],
    lineasAccion: [],
  },
  {
    numero: 4,
    nombre: 'Inclusión para Niñez con Discapacidad',
    objetivo:
      'Promover la inclusión, la accesibilidad y el ejercicio de derechos de niñas y niños con y sin discapacidad y sus familias.',
    publico: 'Niñas y niños de 0 a 12 años, familias, escuelas y comunidad',
    acciones: [],
    lineasAccion: [
      { titulo: 'Apoyo a Familias y Comunidad', descripcion: 'Talleres para familias y campañas de sensibilización.' },
      { titulo: 'Juego y Desarrollo', descripcion: '“Comunidades de Juego Inclusivo” y talleres de arte accesibles.' },
      { titulo: 'Inclusión Educativa', descripcion: 'Acompañamos la matrícula escolar y capacitamos a docentes.' },
      { titulo: 'Derechos e Incidencia', descripcion: 'Apoyamos a las familias para exigir políticas y servicios locales.' },
    ],
  },
];

const base = { id: 0, documentId: '' };
export const PROYECTOS_RESPALDO: ProyectoRaw[] = [
  {
    ...base, id: 1, orden: 1,
    nombre: 'Voluntarios del Servicio Civil',
    localizacion: 'El Alto y La Paz',
    concepto: 'Las y los voluntarios apoyan las actividades de los centros con su experiencia y habilidades, en un intercambio de culturas.',
    anio_inicio: 2022, anio_fin: null, estado: 'en_ejecucion', entidad_aliada: 'Gondwana',
  },
  {
    ...base, id: 2, orden: 2,
    nombre: 'Cultivando cada día una sonrisa de colores',
    localizacion: 'ASISDIS · La Paz',
    concepto: 'Apoyo a la escolarización e inclusión de niñas, niños y adolescentes con discapacidad de zonas marginadas de La Paz.',
    anio_inicio: 2022, anio_fin: 2022, estado: 'finalizado', entidad_aliada: 'Otto per mille · Iglesia Valdese',
  },
  {
    ...base, id: 3, orden: 3,
    nombre: 'Fomento de procesos de inclusión en el ámbito municipal',
    localizacion: 'El Alto, Bolivia',
    concepto: 'Espacios de participación ciudadana en la planificación local, con especial integración de mujeres y jóvenes, a través de Comunidades de Diálogo.',
    anio_inicio: 2005, anio_fin: 2007, estado: 'finalizado', entidad_aliada: 'MISEREOR',
  },
  {
    ...base, id: 4, orden: 4,
    nombre: 'Construcción de Sinergias y Procesos de Incidencia Juvenil',
    localizacion: 'Tarija y Potosí',
    concepto: 'Inclusión social e incidencia juvenil mediante la Comisión Jóvenes y Ciudadanía y el intercambio de aprendizajes.',
    anio_inicio: 2006, anio_fin: 2006, estado: 'finalizado', entidad_aliada: 'Broederlijk Delen',
  },
  {
    ...base, id: 5, orden: 5,
    nombre: 'Comunidades de Diálogo para el fortalecimiento democrático',
    localizacion: 'El Alto, Bolivia',
    concepto: 'Espacios educativos donde mujeres, niñas, niños y jóvenes practican la democracia, la tolerancia, el diálogo y el control social.',
    anio_inicio: 2005, anio_fin: null, estado: 'en_ejecucion', entidad_aliada: 'MISEREOR (componente específico)',
  },
  {
    ...base, id: 6, orden: 6,
    nombre: 'Programa de Inclusión, Derechos y Desarrollo Integral de Niñas y Niños con Discapacidad',
    localizacion: 'Área de influencia FPF',
    concepto: 'Desarrollo integral y ejercicio de derechos mediante estrategias comunitarias, familiares y de incidencia en políticas públicas inclusivas.',
    anio_inicio: null, anio_fin: null, estado: 'en_diseno', entidad_aliada: 'Por definir — buscamos aliados',
  },
];

export const ALIADOS_RESPALDO: Aliado[] = [
  { nombre: 'Asociación Virgen Niña', zona: 'Zona Los Andes · El Alto', municipio: 'El Alto', logo: '/img/aliado-virgen-nina.png', vigente: true },
  { nombre: 'ASISDIS · Asociación de Inclusión Social para Personas con Discapacidad', zona: 'Zona San Pedro · La Paz', municipio: 'La Paz', logo: '/img/aliado-asisdis.png', vigente: true },
  { nombre: 'Comunidad Autogestión Área CEDIN II y III', zona: 'Pampahasi · La Paz', municipio: 'La Paz', sigla: 'CEDIN', color: 'turquesa', vigente: true },
  { nombre: 'Centro Cultural Motivación Artística', zona: 'Zona Castillo · El Alto', municipio: 'El Alto', sigla: 'CCMA', color: 'naranja', vigente: true },
  { nombre: 'Cada Persona es Importante · FUCAPI', zona: 'Coroico · Nor Yungas', municipio: 'Coroico', logo: '/img/aliado-fucapi.png', vigente: true },
  { nombre: 'Mujeres en Comunidad', zona: 'Zona San Jorge · La Paz', municipio: 'La Paz', sigla: 'MC', color: 'rosa', vigente: true },
  { nombre: 'Fundación Down Bolivia', zona: 'Zona Pura Pura · La Paz', municipio: 'La Paz', logo: '/img/aliado-down-bolivia.png', vigente: true },
  { nombre: 'Centro Voluntario de Cooperación al Desarrollo · CVCS / CESC Project', zona: 'Zona Sopocachi · La Paz', municipio: 'La Paz', logo: '/img/aliado-cesc.png', vigente: true },
];

const item = (orden: number, titulo: string, descripcion: string, lema?: string): ItemInst & { lema?: string } => ({
  orden, titulo, descripcion, ...(lema ? { lema } : {}),
});

export type SeccionRespaldo = Omit<SeccionInst, 'items'> & { items: (ItemInst & { lema?: string })[] };
const sec = (titulo: string, slug: string, texto: string, items: (ItemInst & { lema?: string })[] = []): SeccionRespaldo => ({
  titulo, slug, contenidoTexto: texto, contenidoHtml: texto ? `<p>${texto}</p>` : '', items,
});

export const SECCIONES_RESPALDO = {
  historia: sec(
    'Transformar la realidad desde la base',
    'historia',
    'En Bolivia persisten brechas de exclusión política y social que afectan sobre todo a jóvenes, mujeres y poblaciones indígenas. La FPF apuesta por la pedagogía crítica de Paulo Freire, que concibe a cada persona como sujeto histórico capaz de leer el mundo, cuestionarlo y actuar para transformarlo.\nHoy acompañamos principalmente a niñas, niños y adolescentes con discapacidad y dificultades de aprendizaje, con un enfoque interseccional, interdisciplinario y de género, junto a voluntarias y voluntarios del Servicio Civil en La Paz, El Alto, Coroico y Copacabana.',
  ),
  mision: sec('Misión', 'mision', 'Promover procesos de educación popular crítica y participación ciudadana que fortalezcan la democracia, faciliten la inclusión política de los sectores históricamente marginados y contribuyan a una sociedad más justa, inclusiva, equitativa y solidaria, a través del diálogo de saberes, la investigación-acción y la incidencia pública.'),
  vision: sec('Visión', 'vision', 'Una Bolivia donde todas las personas se reconozcan como protagonistas de su historia y ejerzan una ciudadanía activa, crítica e inclusiva. Ser referente nacional en metodologías pedagógicas emancipadoras.'),
  objetivoEstrategico: sec('Objetivo estratégico', 'objetivo-estrategico', 'Que jóvenes, mujeres, organizaciones sociales y comunidades excluidas desarrollen pensamiento crítico, diálogo democrático e incidencia pública para transformar sus realidades.'),
  objetivosEspecificos: sec('Objetivos específicos', 'objetivos-especificos', '', [
    item(1, 'Juventud y Ciudadanía', 'Fortalecer la incidencia política y participación de jóvenes en ámbitos municipales.'),
    item(2, 'Fortalecimiento Comunitario', 'Robustecer la gestión pública comunitaria y el control social desde las bases.'),
    item(3, 'Inclusión Educativa', 'Generar condiciones para el desarrollo integral de niñas y niños con discapacidad.'),
    item(4, 'Gestión del Conocimiento', 'Producir y difundir conocimiento crítico sobre exclusión y participación.'),
  ]),
  principios: sec('7 principios que guían todo lo que hacemos', 'principios', 'Del diálogo de saberes a la ética del cuidado.', [
    item(1, 'Diálogo de Saberes', 'Todos los conocimientos — académicos, comunitarios, ancestrales— son valiosos y se aprenden en conjunto.'),
    item(2, 'Educación Liberadora', 'No llenamos “recipientes vacíos”: problematizamos la realidad para transformarla.'),
    item(3, 'Protagonismo Popular', 'Las comunidades son las expertas en su propio desarrollo. Nosotros acompañamos.'),
    item(4, 'Democracia Radical', 'Una democracia del día a día, con participación directa y control ciudadano.'),
    item(5, 'Justicia y Equidad', 'Contra toda forma de exclusión: por género, edad, etnia o condición.'),
    item(6, 'Historia como Posibilidad', 'El futuro no está escrito: lo construimos con acción y reflexión.'),
    item(7, 'Ética del Cuidado', 'Respeto, confianza y solidaridad, priorizando el bien común.'),
  ]),
  politicas: sec('4 políticas de acción', 'politicas', 'Cómo llevamos los principios a la práctica en todos nuestros programas.', [
    item(1, 'Democracia Participativa', 'Garantizamos que todos nuestros talleres y decisiones internas sean horizontales, transparentes y den poder real a las comunidades.', 'Que la gente decida.'),
    item(2, 'Educación Liberadora', 'Usamos siempre el diálogo y la reflexión colectiva como método, nunca la simple enseñanza.', 'Aprender cuestionando.'),
    item(3, 'Equidad e Inclusión Social', 'Creamos mecanismos para que jóvenes, mujeres, pueblos indígenas y personas con discapacidad lideren y participen plenamente.', 'Nadie se queda atrás.'),
    item(4, 'Inclusión Educativa', 'Adaptamos espacios, materiales y métodos para que niñas, niños y jóvenes con discapacidad aprendan sin barreras. Abogamos por sus derechos.', 'Aprender en diversidad.'),
  ]),
  fortalezas: sec(
    'Nuestras fortalezas',
    'fortalezas',
    'Equipo interdisciplinario en pedagogía, ciencias sociales, comunicación y administración, junto a una red de voluntarias/os y líderes comunitarios.',
    [
      item(1, 'Metodología propia', '“Comunidades de Diálogo”, herramienta probada para formar pensamiento crítico y acción colectiva.'),
      item(2, 'Trabajo en red', 'Red de Participación Ciudadana y Control Social (Red PCCS) y Mesa Interinstitucional de Educación de El Alto.'),
      item(3, 'Enfoque de inclusión', 'Equidad de género, generacional e inclusión de personas con discapacidad de manera transversal.'),
      item(4, 'Experiencia local y nacional', 'Inserción profunda en el contexto alteño con visión de incidencia nacional.'),
    ],
  ),
  metodologia: sec('Comunidades de Diálogo', 'metodologia', 'Una herramienta pedagógica probada para formar pensamiento crítico y acción colectiva.', [
    item(1, 'Leer el mundo', 'Partimos de la realidad de cada comunidad: sus saberes, sus problemas, sus preguntas.'),
    item(2, 'Dialogar', 'Espacios horizontales donde todas las voces cuentan y se aprende en conjunto.'),
    item(3, 'Transformar', 'Agendas, propuestas e incidencia para cambiar lo que nos excluye.'),
  ]),
  trayectoria: sec('Nuestra trayectoria', 'trayectoria', '', [
    item(1, '2002', 'Nace la FPF en El Alto'),
    item(2, '2005', 'Comunidades de Diálogo con MISEREOR'),
    item(3, '2006', 'Incidencia juvenil en Tarija y Potosí'),
    item(4, '2017', 'Llegan las y los voluntarios del Servicio Civil'),
    item(5, '2022', 'Inclusión de niñez con discapacidad'),
    item(6, 'Próximo', 'Programa integral de inclusión y derechos'),
  ]),
};

/** Texto de Misión/Visión resumido que usa la portada (el CMS tiene una sola versión: se usa esa). */
export const HOME_MISION_VISION_RESPALDO = {
  mision:
    'Promover procesos de educación popular crítica y participación ciudadana que fortalezcan la democracia, faciliten la inclusión política de los sectores históricamente marginados y contribuyan a una sociedad más justa, inclusiva, equitativa y solidaria.',
  vision:
    'Una Bolivia donde todas las personas, independientemente de su origen, edad o condición, se reconozcan como protagonistas de su historia y ejerzan una ciudadanía activa, crítica, propositiva e inclusiva.',
};
