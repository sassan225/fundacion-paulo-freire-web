'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/actualizaciones',
      handler: 'actualizacion.estado',
      config: { auth: false },
    },
    {
      method: 'GET',
      path: '/actualizaciones/stream',
      handler: 'actualizacion.stream',
      config: { auth: false },
    },
  ],
};