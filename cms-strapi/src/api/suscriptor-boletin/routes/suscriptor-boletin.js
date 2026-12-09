'use strict';

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::suscriptor-boletin.suscriptor-boletin', {
  only: ['create'],
  config: {
    create: {
      middlewares: ['global::rate-limit'],
    },
  },
});