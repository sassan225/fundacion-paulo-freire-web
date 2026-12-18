'use strict';

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::centro-servicio.centro-servicio', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
