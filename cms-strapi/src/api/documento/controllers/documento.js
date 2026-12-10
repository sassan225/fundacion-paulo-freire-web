'use strict';

/**
 * documento controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::documento.documento', ({ strapi }) => ({
  async registrarDescarga(ctx) {
    const { documentId } = ctx.params;
    const uid = 'api::documento.documento';
    const documento = await strapi.documents(uid).findOne({
      documentId,
      status: 'published',
    });

    if (!documento) {
      return ctx.notFound('Documento no encontrado');
    }

    const actualizado = await strapi.documents(uid).update({
      documentId,
      status: 'published',
      data: { descargas: (documento.descargas || 0) + 1 },
    });

    ctx.body = { data: { documentId, descargas: actualizado.descargas } };
  },
}));
