// Apaga los "recorridos guiados" de Strapi (las burbujas en inglés que salen al entrar a cada sección).
// Strapi guarda en el navegador si están encendidos (clave "STRAPI_GUIDED_TOUR").
// Lo dejamos en "apagado" antes de que el panel arranque.

export function apagarRecorridosGuiados() {
  try {
    const clave = 'STRAPI_GUIDED_TOUR';
    const guardado = window.localStorage.getItem(clave);
    const estado = guardado ? JSON.parse(guardado) : {};
    if (estado.enabled === false) return; // ya estaban apagados
    window.localStorage.setItem(clave, JSON.stringify({ ...estado, enabled: false }));
  } catch (error) {
    // Si el navegador no deja guardar, no pasa nada: solo se verán las burbujas de Strapi
  }
}
