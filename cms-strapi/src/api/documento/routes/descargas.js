'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/documentos/:documentId/descargas',
      handler: 'documento.registrarDescarga',
      config: { auth: false },
    },
  ],
};
