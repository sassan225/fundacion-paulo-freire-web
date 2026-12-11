import traducciones from './traducciones-es.js';

// Idioma por defecto del panel: español (cada usuario puede cambiarlo en su Perfil)
if (typeof window !== 'undefined' && !window.localStorage.getItem('strapi-admin-language')) {
  window.localStorage.setItem('strapi-admin-language', 'es');
}

const config = {
  locales: ['es'],
  translations: { es: traducciones },
};

const bootstrap = () => {};

export default {
  config,
  bootstrap,
};