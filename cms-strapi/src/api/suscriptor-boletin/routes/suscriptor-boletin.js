'use strict';

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::suscriptor-boletin.suscriptor-boletin', {
  only: ['create'],
  config: {
    create: {
      auth: false,
      middlewares: ['global::rate-limit'],
    },
  },
});
