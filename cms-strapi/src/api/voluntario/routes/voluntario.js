'use strict';

/**
 * voluntario router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::voluntario.voluntario', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});