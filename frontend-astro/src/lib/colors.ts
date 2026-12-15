import type { ColorHoja } from './types';

const COLORES_HOJA: Record<ColorHoja, string> = {
  rojo: '#e23b3b',
  naranja: '#f27a1a',
  amarillo: '#f7c21b',
  verde: '#3fa45b',
  turquesa: '#16a2b3',
  azul: '#2c4fa3',
  morado: '#6e3fb0',
  rosa: '#d6408a',
};

function esColorHoja(color: string): color is ColorHoja {
  return Object.prototype.hasOwnProperty.call(COLORES_HOJA, color);
}

export function colorCss(color?: string | null, respaldo: ColorHoja = 'morado'): string {
  const valor = color?.trim().toLowerCase();
  if (valor && /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(valor)) return valor;
  if (valor && esColorHoja(valor)) return COLORES_HOJA[valor];
  return COLORES_HOJA[respaldo];
}
