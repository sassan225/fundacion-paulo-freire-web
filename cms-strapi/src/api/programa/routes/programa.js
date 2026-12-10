'use strict';

/**
 * programa router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::programa.programa', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
