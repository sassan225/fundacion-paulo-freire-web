'use strict';

const cambios = require('./utils/cambios');

// Colecciones privadas (formularios): NUNCA deben avisar a los visitantes.
// Formato: api::<carpeta>.<singularName>  (el singularName está en su schema.json)
const PRIVADOS = new Set([
  'api::mensaje-contacto.mensaje-contacto',
  'api::suscriptor-boletin.suscriptor-boletin',
]);

module.exports = {
  register(/*{ strapi }*/) {},

  bootstrap({ strapi }) {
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
      afterCreate: avisar,
      afterUpdate: avisar,
      afterDelete: avisar,
      afterCreateMany: avisarLote,
      afterUpdateMany: avisarLote,
      afterDeleteMany: avisarLote,
    });
  },
};