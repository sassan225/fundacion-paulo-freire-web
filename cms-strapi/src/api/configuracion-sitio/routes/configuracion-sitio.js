'use strict';

/**
 * configuracion-sitio router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::configuracion-sitio.configuracion-sitio', {
  only: ['find'],
  config: {
    find: { auth: false },
  },
});
