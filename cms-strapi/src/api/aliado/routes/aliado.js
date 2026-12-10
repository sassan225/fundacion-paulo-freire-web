'use strict';

/**
 * aliado router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::aliado.aliado', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
