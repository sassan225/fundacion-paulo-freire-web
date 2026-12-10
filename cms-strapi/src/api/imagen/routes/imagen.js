'use strict';

/**
 * imagen router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::imagen.imagen', {
  only: ['find'],
  config: {
    find: { auth: false },
  },
});
