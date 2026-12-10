'use strict';

/**
 * item-institucional router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::item-institucional.item-institucional', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
