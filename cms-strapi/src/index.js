'use strict';

const cambios = require('./utils/cambios');
const { errors } = require('@strapi/utils');
const { ValidationError } = errors;

// Colecciones privadas (formularios): NUNCA deben avisar a los visitantes.
// Formato: api::<carpeta>.<singularName>  (el singularName está en su schema.json)
const PRIVADOS = new Set([
  'api::mensaje-contacto.mensaje-contacto',
  'api::suscriptor-boletin.suscriptor-boletin',
]);

const INDICES_UNICOS_FOTOS = [
  {
    nombre: 'fpf_imagenes_categoria_orden_borrador_unique',
    condicion: 'published_at IS NULL',
  },
  {
    nombre: 'fpf_imagenes_categoria_orden_publicado_unique',
    condicion: 'published_at IS NOT NULL',
  },
];

async function asegurarOrdenUnicoDeFotos(strapi) {
  const conexion = strapi.db.connection;
  const cliente = conexion.client.config.client;
  const motoresParciales = ['pg', 'postgres', 'sqlite', 'sqlite3', 'better-sqlite3'];
  const motoresMysql = ['mysql', 'mysql2'];
  if (![...motoresParciales, ...motoresMysql].includes(cliente)) {
    throw new Error(`No se puede asegurar la posición única de las fotos: el motor "${cliente}" no está preparado para esta regla.`);
  }

  const duplicados = await conexion('imagenes')
    .select('categoria', 'orden')
    .select(conexion.raw('CASE WHEN published_at IS NULL THEN 0 ELSE 1 END AS publicado'))
    .count({ cantidad: '*' })
    .whereNotNull('orden')
    .groupBy('categoria', 'orden')
    .groupByRaw('CASE WHEN published_at IS NULL THEN 0 ELSE 1 END')
    .havingRaw('COUNT(*) > 1');

  if (duplicados.length > 0) {
    const detalle = duplicados
      .map(({ categoria, orden, publicado }) =>
        `${categoria}, posición ${orden}, ${publicado ? 'publicadas' : 'borradores'}`)
      .join('; ');
    throw new Error(`No se pueden asegurar las posiciones de las fotos porque hay valores repetidos: ${detalle}. Corrige esos registros y vuelve a iniciar Strapi.`);
  }

  // Draft & Publish crea filas separadas; cada índice evita duplicados sin bloquear ambas versiones.
  if (motoresMysql.includes(cliente)) {
    const columnaEstado = 'fpf_estado_publicacion';
    const nombreIndice = 'fpf_imagenes_categoria_orden_estado_unique';
    const existeColumna = await conexion.schema.hasColumn('imagenes', columnaEstado);
    if (!existeColumna) {
      await conexion.raw(
        'ALTER TABLE `imagenes` ADD COLUMN `fpf_estado_publicacion` TINYINT GENERATED ALWAYS AS (published_at IS NOT NULL) STORED',
      );
    }
    const [indices] = await conexion.raw(
      'SHOW INDEX FROM `imagenes` WHERE Key_name = ?',
      [nombreIndice],
    );
    if (!indices.length) {
      await conexion.raw(
        `CREATE UNIQUE INDEX \`${nombreIndice}\` ON \`imagenes\` (\`categoria\`, \`orden\`, \`${columnaEstado}\`)`,
      );
    }
    return;
  }

  for (const indice of INDICES_UNICOS_FOTOS) {
    await conexion.raw(
      `CREATE UNIQUE INDEX IF NOT EXISTS "${indice.nombre}" ON "imagenes" ("categoria", "orden") WHERE "orden" IS NOT NULL AND ${indice.condicion}`,
    );
  }
}

function consultaFilaActual(strapi, tabla, where, columnas) {
  const consulta = strapi.db.connection(tabla).select(columnas);
  if (where.id !== undefined) return consulta.where('id', where.id).first();
  if (where.documentId) return consulta.where('document_id', where.documentId).first();
  return null;
}

function usarTransaccion(consulta, event) {
  const transaccion = event.params.transacting;
  return transaccion ? consulta.transacting(transaccion) : consulta;
}

async function validarPosicionDeFoto(event, strapi) {
  if (event.model?.uid !== 'api::imagen.imagen') return;

  const data = event.params.data || {};
  const where = event.params.where || {};
  const actual = await consultaFilaActual(
    strapi,
    'imagenes',
    where,
    ['id', 'document_id', 'categoria', 'orden', 'published_at'],
  );
  const orden = Object.prototype.hasOwnProperty.call(data, 'orden') ? data.orden : actual?.orden;
  if (orden === undefined || orden === null || orden === '') return;
  if (!Number.isInteger(orden) || orden < 1) {
    throw new ValidationError('La posición debe ser un número entero igual o mayor que 1.');
  }

  const categoria = Object.prototype.hasOwnProperty.call(data, 'categoria')
    ? data.categoria
    : actual?.categoria;
  if (!categoria) {
    throw new ValidationError('Selecciona en qué sección aparecerá la foto.');
  }

  let consulta = strapi.db.connection('imagenes')
    .select('id')
    .where({ categoria, orden });
  const tieneFechaPublicacion = Object.prototype.hasOwnProperty.call(data, 'publishedAt')
    || Object.prototype.hasOwnProperty.call(data, 'published_at');
  const fechaPublicacion = Object.prototype.hasOwnProperty.call(data, 'publishedAt')
    ? data.publishedAt
    : data.published_at;
  if (tieneFechaPublicacion) {
    consulta = fechaPublicacion == null
      ? consulta.whereNull('published_at')
      : consulta.whereNotNull('published_at');
  } else if (actual) {
    consulta = actual.published_at == null
      ? consulta.whereNull('published_at')
      : consulta.whereNotNull('published_at');
  }

  const documentId = actual?.document_id || where.documentId || data.documentId;
  if (documentId) consulta = consulta.whereNot('document_id', documentId);
  else if (actual?.id !== undefined) consulta = consulta.whereNot('id', actual.id);
  consulta = usarTransaccion(consulta, event);

  if (await consulta.first()) {
    throw new ValidationError('Ya existe otra foto con esa posición en esta sección. Elige un número diferente.');
  }
}

async function validarOrdenDeBloqueNosotros(event, strapi) {
  if (event.model?.uid !== 'api::seccion-institucional.seccion-institucional') return;

  const data = event.params.data || {};
  const where = event.params.where || {};
  const actual = await consultaFilaActual(
    strapi,
    'seccion_institucionales',
    where,
    ['id', 'document_id', 'orden'],
  );
  const tieneOrden = Object.prototype.hasOwnProperty.call(data, 'orden');
  const orden = tieneOrden ? data.orden : actual?.orden;
  if (orden === undefined || orden === null || orden === '') return;
  if (!Number.isInteger(orden) || orden < 1) {
    throw new ValidationError('La posición del bloque debe ser un número entero igual o mayor que 1.');
  }
  if (!tieneOrden) return;

  let consulta = strapi.db.connection('seccion_institucionales')
    .select('id')
    .where({ orden });
  const documentId = actual?.document_id || where.documentId || data.documentId;
  if (documentId) consulta = consulta.whereNot('document_id', documentId);
  else if (actual?.id !== undefined) consulta = consulta.whereNot('id', actual.id);
  consulta = usarTransaccion(consulta, event);

  if (await consulta.first()) {
    throw new ValidationError('Ya existe otro bloque de Nosotros con esa posición. Elige un número diferente.');
  }
}

async function validarAniosDeProyecto(event, strapi) {
  if (event.model?.uid !== 'api::proyecto.proyecto') return;

  const data = event.params.data || {};
  const where = event.params.where || {};
  const actual = await consultaFilaActual(
    strapi,
    'proyectos',
    where,
    ['id', 'anio_inicio', 'anio_fin'],
  );
  const inicio = Object.prototype.hasOwnProperty.call(data, 'anio_inicio')
    ? data.anio_inicio
    : actual?.anio_inicio;
  const fin = Object.prototype.hasOwnProperty.call(data, 'anio_fin')
    ? data.anio_fin
    : actual?.anio_fin;

  if (inicio != null && (!Number.isInteger(inicio) || inicio < 1)) {
    throw new ValidationError('El año de inicio debe ser un número entero mayor que cero.');
  }
  if (fin != null && (!Number.isInteger(fin) || fin < 1)) {
    throw new ValidationError('El año de fin debe ser un número entero mayor que cero.');
  }
  if (inicio != null && fin != null && fin < inicio) {
    throw new ValidationError('El año de fin no puede ser anterior al año de inicio.');
  }
}

module.exports = {
  register(/*{ strapi }*/) {},

  async bootstrap({ strapi }) {
    await asegurarOrdenUnicoDeFotos(strapi);

    const esPublico = (event) => {
      const uid = event.model?.uid || '';
      return uid.startsWith('api::') && !PRIVADOS.has(uid);
    };

    // Una sola fila (crear, editar, borrar)
    const avisar = (event) => {
      if (!esPublico(event)) return;
      const uid = event.model.uid;
      const conBorrador = strapi.contentTypes[uid]?.options?.draftAndPublish;
      // Con Draft & Publish solo cuenta lo publicado: guardar un borrador no avisa.
      if (conBorrador && !event.result?.publishedAt) return;
      cambios.notificar(uid);
    };

    // Operaciones en lote: event.result es solo { count }, no se puede revisar publishedAt.
    // Se avisa siempre (un aviso de más es inofensivo).
    const avisarLote = (event) => {
      if (esPublico(event)) cambios.notificar(event.model.uid);
    };

    strapi.db.lifecycles.subscribe({
      beforeCreate: (event) => Promise.all([
        validarPosicionDeFoto(event, strapi),
        validarOrdenDeBloqueNosotros(event, strapi),
        validarAniosDeProyecto(event, strapi),
      ]),
      beforeUpdate: (event) => Promise.all([
        validarPosicionDeFoto(event, strapi),
        validarOrdenDeBloqueNosotros(event, strapi),
        validarAniosDeProyecto(event, strapi),
      ]),
      afterCreate: avisar,
      afterUpdate: avisar,
      afterDelete: avisar,
      afterCreateMany: avisarLote,
      afterUpdateMany: avisarLote,
      afterDeleteMany: avisarLote,
    });
  },
};