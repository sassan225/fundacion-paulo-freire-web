'use strict';

/**
 * seccion-institucional router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::seccion-institucional.seccion-institucional', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
