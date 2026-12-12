// Botón para cambiar entre modo claro y modo oscuro.
// Strapi guarda el modo en el navegador (clave "STRAPI_THEME": "light" o "dark").
// Al cambiarlo recargamos la página una vez para que todo se pinte con el modo nuevo.

import { alCambiar } from './vigilante-panel.js';

const ICONO_LUNA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICONO_SOL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

// Guarda el modo elegido y recarga
function guardarModoYRecargar(modoNuevo) {
  try {
    window.localStorage.setItem('STRAPI_THEME', modoNuevo === 'oscuro' ? 'dark' : 'light');
  } catch (error) {
    return; // el navegador no deja guardar: no hacemos nada
  }
  window.location.reload();
}

// Crea el botón y lo pone dentro del contenedor que le pasen
export function montarBotonDeModo(contenedor) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'fpf-modo';

  const icono = document.createElement('span');
  icono.className = 'fpf-modo__icono';
  const texto = document.createElement('span');
  texto.className = 'fpf-modo__texto';
  boton.append(icono, texto);

  // El botón muestra a qué modo vas a pasar
  function pintar(modoActual) {
    const irAOscuro = modoActual === 'claro';
    icono.innerHTML = irAOscuro ? ICONO_LUNA : ICONO_SOL; // iconos fijos, sin datos de usuarios
    texto.textContent = irAOscuro ? 'Modo oscuro' : 'Modo claro';
    boton.setAttribute('aria-label', irAOscuro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    boton.dataset.irA = irAOscuro ? 'oscuro' : 'claro';
  }

  boton.addEventListener('click', () => guardarModoYRecargar(boton.dataset.irA));
  alCambiar(({ modo }) => pintar(modo));
  pintar(document.documentElement.dataset.fpfModo || 'claro');
  contenedor.appendChild(boton);
}
