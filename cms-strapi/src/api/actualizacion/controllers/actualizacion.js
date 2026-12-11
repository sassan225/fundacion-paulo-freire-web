'use strict';

const { PassThrough } = require('stream');
const cambios = require('../../../utils/cambios');

module.exports = {
  // GET /api/actualizaciones -> { version, ultima }  (alternativa simple para consultar cada tanto)
  estado(ctx) {
    ctx.set('Cache-Control', 'no-store');
    ctx.body = cambios.estado();
  },

  // GET /api/actualizaciones/stream -> Server-Sent Events: avisa al instante cuando se publica algo
  stream(ctx) {
    ctx.req.socket.setTimeout(0);
    ctx.req.socket.setNoDelay(true);
    ctx.compress = false;
    ctx.set({
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });

    const flujo = new PassThrough();
    ctx.status = 200;
    ctx.body = flujo;

    const enviar = (datos) => flujo.write(`event: cambio\ndata: ${JSON.stringify(datos)}\n\n`);
    flujo.write('retry: 3000\n\n');
    enviar(cambios.estado());

    const latido = setInterval(() => flujo.write(': ping\n\n'), 25000);
    cambios.emisor.on('cambio', enviar);

    ctx.req.on('close', () => {
      clearInterval(latido);
      cambios.emisor.off('cambio', enviar);
      flujo.end();
    });
  },
};