'use strict';

/**
 * financiador router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::financiador.financiador', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
