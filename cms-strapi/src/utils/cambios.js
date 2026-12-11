'use strict';

const { EventEmitter } = require('events');

const emisor = new EventEmitter();
emisor.setMaxListeners(0); // un listener por visitante conectado

let version = 0;
let ultima = new Date().toISOString();

module.exports = {
  emisor,
  estado: () => ({ version, ultima }),
  notificar(tipo) {
    version += 1;
    ultima = new Date().toISOString();
    emisor.emit('cambio', { tipo, version, ultima });
  },
};