'use strict';

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::noticia.noticia', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
