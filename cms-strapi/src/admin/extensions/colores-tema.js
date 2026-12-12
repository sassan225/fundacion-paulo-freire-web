// Colores del panel. Todo sale del diseño de la Fundación:
// morado (principal), crema (fondo claro), morado noche (fondo oscuro) y los colores de las hojas del logo.
// Strapi pide los colores por "escala": del número más bajo (muy claro) al más alto (muy fuerte).

// ---------- Modo claro: fondo crema, letra tinta, acentos morados ----------
const claro = {
  // Grises → crema y tinta de la Fundación
  neutral0: '#ffffff',
  neutral100: '#fffbf5', // fondo de toda la pantalla
  neutral150: '#fbf3e8',
  neutral200: '#f1e4d3', // bordes suaves
  neutral300: '#e4d3bf',
  neutral400: '#a8a3af',
  neutral500: '#8a8594',
  neutral600: '#5e5b68',
  neutral700: '#3a3842',
  neutral800: '#2a2833',
  neutral900: '#1b1a1f',
  neutral1000: '#12111a',
  // Principal → morado
  primary100: '#f3edfb',
  primary200: '#e4d7f6',
  primary500: '#8c5fd0',
  primary600: '#6e3fb0',
  primary700: '#55308c',
  buttonPrimary500: '#6e3fb0',
  buttonPrimary600: '#55308c',
  // Secundario → turquesa
  secondary100: '#e0f5f7',
  secondary200: '#a9e0e6',
  secondary500: '#16a2b3',
  secondary600: '#0f7f8d',
  secondary700: '#0b6571',
  // Alternativo → rosa
  alternative100: '#fbe8f1',
  alternative200: '#f1b9d4',
  alternative500: '#d6408a',
  alternative600: '#b32d70',
  alternative700: '#8f2259',
  // Bien → verde
  success100: '#e6f5ea',
  success200: '#bfe4c9',
  success500: '#3fa45b',
  success600: '#2f8247',
  success700: '#256838',
  // Atención → naranja
  warning100: '#fff0e0',
  warning200: '#fbd3a8',
  warning500: '#f27a1a',
  warning600: '#cf6310',
  warning700: '#a84d0b',
  // Error → rojo
  danger100: '#fdeaea',
  danger200: '#f5bcbc',
  danger500: '#e23b3b',
  danger600: '#c02a2a',
  danger700: '#9c2020',
};

// ---------- Modo oscuro: morado noche, letra clara, acentos lilas ----------
const oscuro = {
  neutral0: '#241438', // tarjetas y menús
  neutral100: '#1a0f2b', // fondo de toda la pantalla
  neutral150: '#33204f',
  neutral200: '#46306a', // bordes
  neutral300: '#5b4685',
  neutral400: '#8672ae',
  neutral500: '#a99bc4',
  neutral600: '#c4b8d9',
  neutral700: '#d8cfe6',
  neutral800: '#eae5f2',
  neutral900: '#f6f2fa',
  neutral1000: '#ffffff',
  primary100: '#3a2268',
  primary200: '#55308c',
  primary500: '#a67fe0',
  primary600: '#b99aea',
  primary700: '#cdb6f2',
  buttonPrimary500: '#7b4fc4',
  buttonPrimary600: '#6e3fb0',
  secondary100: '#0f3a42',
  secondary200: '#14616d',
  secondary500: '#3cc0d0',
  secondary600: '#6fd3df',
  secondary700: '#a0e3eb',
  alternative100: '#4a1d36',
  alternative200: '#7a2d57',
  alternative500: '#e66aa6',
  alternative600: '#ee8fbc',
  alternative700: '#f4b3d1',
  success100: '#163a22',
  success200: '#24592f',
  success500: '#5cc47b',
  success600: '#85d79c',
  success700: '#b0e6c0',
  warning100: '#4a2a0c',
  warning200: '#7a4412',
  warning500: '#f59a4d',
  warning600: '#f8b87d',
  warning700: '#fbd3a8',
  danger100: '#4a1a1a',
  danger200: '#7a2b2b',
  danger500: '#f06a6a',
  danger600: '#f58f8f',
  danger700: '#f9b5b5',
};

export const coloresTema = { claro, oscuro };
