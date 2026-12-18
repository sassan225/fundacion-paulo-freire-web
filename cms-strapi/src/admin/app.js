import traducciones from './traducciones-es.js';
import palabrasSencillas from './extensions/palabras-sencillas.js';
import { coloresTema } from './extensions/colores-tema.js';
import { aplicarEstilos } from './extensions/estilos-panel.js';
import { iniciarVigilante } from './extensions/vigilante-panel.js';
import { iniciarTraductor } from './extensions/traductor-panel.js';
import { organizarContenidoPorPagina } from './extensions/organizar-contenido.js';
import { montarHojasDeEntrada } from './extensions/hojas-entrada.js';
import { montarAyudaGuiada } from './extensions/ayuda-guiada.js';
import { ocultarOpcionesTecnicas } from './extensions/opciones-avanzadas.js';
import { apagarRecorridosGuiados } from './extensions/sin-recorridos.js';
import logoEntrada from './extensions/logo-entrada.png';
import logoMenu from './extensions/logo-menu.png';
import iconoPestana from './extensions/icono-pestana.png';

// Idioma por defecto del panel: español (cada usuario puede cambiarlo en su Perfil)
if (typeof window !== 'undefined' && !window.localStorage.getItem('strapi-admin-language')) {
  window.localStorage.setItem('strapi-admin-language', 'es');
}

// Sin burbujas de recorrido en inglés
if (typeof window !== 'undefined') apagarRecorridosGuiados();

const config = {
  locales: ['es'],
  // Textos: primero los traducidos y encima las palabras sencillas
  translations: { es: { ...traducciones, ...palabrasSencillas } },
  // Colores de la Fundación en modo claro y modo oscuro (ver extensions/colores-tema.js)
  theme: { light: { colors: coloresTema.claro }, dark: { colors: coloresTema.oscuro } },
  // Logos: pantalla de entrada, menú de la izquierda y pestaña del navegador
  auth: { logo: logoEntrada },
  menu: { logo: logoMenu },
  head: { favicon: iconoPestana },
  // Sin recorridos guiados ni avisos de novedades de Strapi
  tutorials: false,
  notifications: { releases: false },
};

// Se ejecuta una vez al abrir el panel
const bootstrap = () => {
  aplicarEstilos(); // letras, casillas, animaciones y ayuda
  iniciarVigilante(); // sabe en qué pantalla estamos y si el modo es claro u oscuro
  iniciarTraductor(); // pasa al español lo que Strapi dejó en inglés
  organizarContenidoPorPagina(); // agrupa el contenido según las páginas del sitio
  montarHojasDeEntrada(); // hojas de colores en la entrada
  ocultarOpcionesTecnicas(); // quita llaves de la API, constructor, extensiones y ajustes técnicos
  montarAyudaGuiada(); // botón "¿Cómo se usa?" y botón de modo claro / oscuro
};

export default {
  config,
  bootstrap,
};
