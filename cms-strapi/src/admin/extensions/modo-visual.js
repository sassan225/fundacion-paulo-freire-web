// Botón para cambiar entre modo claro y modo oscuro.
// Strapi guarda el modo en el navegador (clave "STRAPI_THEME": "light" o "dark").
// Al pulsar, el modo cambia al instante, sin recargar la página.

import { alCambiar } from './vigilante-panel.js';

const ICONO_LUNA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICONO_SOL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

// Busca la "tienda" de Strapi (donde guarda el modo) para cambiarlo sin recargar la página
let tiendaGuardada = null;
function buscarTiendaDeStrapi() {
  if (tiendaGuardada) return tiendaGuardada;
  const raiz = document.getElementById('strapi');
  if (!raiz) return null;
  const clave = Object.keys(raiz).find((k) => k.startsWith('__reactContainer$'));
  if (!clave) return null;
  const pendientes = [raiz[clave]];
  let revisados = 0;
  while (pendientes.length && revisados < 8000) {
    const nodo = pendientes.pop();
    revisados += 1;
    const tienda = nodo && nodo.memoizedProps && nodo.memoizedProps.store;
    if (tienda && typeof tienda.dispatch === 'function') {
      tiendaGuardada = tienda;
      return tienda;
    }
    if (nodo.sibling) pendientes.push(nodo.sibling);
    if (nodo.child) pendientes.push(nodo.child);
  }
  return null;
}

// Cambia el modo al instante. Si no se puede, guarda la elección y recarga como plan B.
function cambiarModoAlInstante(modoNuevo) {
  const valor = modoNuevo === 'oscuro' ? 'dark' : 'light';
  const raiz = document.documentElement;
  raiz.classList.add('fpf-cambiando'); // activa una transición suave de colores
  window.setTimeout(() => raiz.classList.remove('fpf-cambiando'), 600);

  const tienda = buscarTiendaDeStrapi();
  if (tienda) {
    tienda.dispatch({ type: 'admin/setAppTheme', payload: valor });
    raiz.dataset.fpfModo = modoNuevo;
    return;
  }
  try {
    window.localStorage.setItem('STRAPI_THEME', valor);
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
    boton.title = irAOscuro ? 'Modo oscuro' : 'Modo claro';
    boton.dataset.irA = irAOscuro ? 'oscuro' : 'claro';
  }

  boton.addEventListener('click', () => cambiarModoAlInstante(boton.dataset.irA));
  alCambiar(({ modo }) => pintar(modo));
  pintar(document.documentElement.dataset.fpfModo || 'claro');
  contenedor.appendChild(boton);
}
