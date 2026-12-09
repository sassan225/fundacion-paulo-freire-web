'use strict';

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::mensaje-contacto.mensaje-contacto', {
  only: ['create'],
  config: {
    create: {
      middlewares: ['global::rate-limit'],
    },
  },
});