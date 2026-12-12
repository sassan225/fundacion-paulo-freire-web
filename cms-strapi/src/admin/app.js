import traducciones from './traducciones-es.js';
import palabrasSencillas from './extensions/palabras-sencillas.js';
import { coloresTema, aplicarEstilos } from './extensions/estilos-panel.js';
import { montarHojasDeEntrada } from './extensions/hojas-entrada.js';
import { montarAyudaGuiada } from './extensions/ayuda-guiada.js';
import logoEntrada from './extensions/logo-entrada.png';
import logoMenu from './extensions/logo-menu.png';
import iconoPestana from './extensions/icono-pestana.png';

// Idioma por defecto del panel: español (cada usuario puede cambiarlo en su Perfil)
if (typeof window !== 'undefined' && !window.localStorage.getItem('strapi-admin-language')) {
  window.localStorage.setItem('strapi-admin-language', 'es');
}

const config = {
  locales: ['es'],
  // Textos: primero los traducidos y encima las palabras sencillas
  translations: { es: { ...traducciones, ...palabrasSencillas } },
  // Colores de la Fundación (ver extensions/estilos-panel.js)
  theme: { light: { colors: coloresTema.claro }, dark: { colors: coloresTema.oscuro } },
  // Logos: pantalla de entrada, menú de la izquierda y pestaña del navegador
  auth: { logo: logoEntrada },
  menu: { logo: logoMenu },
  head: { favicon: iconoPestana },
  // Sin recorridos guiados ni avisos de novedades de Strapi
  tutorials: false,
  notifications: { releases: false },
};

// Se ejecuta una vez al abrir el panel: pone los estilos, las hojas y el botón de ayuda
const bootstrap = () => {
  aplicarEstilos();
  montarHojasDeEntrada();
  montarAyudaGuiada();
};

export default {
  config,
  bootstrap,
};
