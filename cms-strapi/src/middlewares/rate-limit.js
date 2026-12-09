'use strict';

const VENTANA_MS = 60 * 60 * 1000; // 1 hora
const MAXIMO = 5;                  // envíos por IP en esa ventana
/** @type {Map<string, number[]>} */
const registro = new Map();

module.exports = () => {
  /**
   * @param {any} ctx
   * @param {() => Promise<void>} next
   */
  return async (ctx, next) => {
    const ip = ctx.request.ip;
    const ahora = Date.now();
    const recientes = (registro.get(ip) || []).filter((t) => ahora - t < VENTANA_MS);

    if (recientes.length >= MAXIMO) {
      ctx.status = 429;
      ctx.body = {
        error: {
          status: 429,
          name: 'TooManyRequests',
          message: 'Demasiados envíos. Intenta más tarde.',
        },
      };
      return;
    }

    recientes.push(ahora);
    registro.set(ip, recientes);
    await next();
  };
};