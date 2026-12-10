'use strict';

/**
 * imagen controller
 */

const { createCoreController } = require('@strapi/strapi').factories;
const UID = 'api::imagen.imagen';

module.exports = createCoreController(UID, () => ({
  async find(ctx) {
    ctx.query.filters = {
      ...(ctx.query.filters || {}),
      consentimiento_familias: { $eq: true },
    };
    return super.find(ctx);
  },
}));
