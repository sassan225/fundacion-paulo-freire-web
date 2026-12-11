// Mantiene la página al día: cuando Strapi publica algo, esta misma página se vuelve a pedir
// y se cambia solo el contenido (<main>), sin recargar y sin perder la posición del scroll.
(() => {
  const script = document.currentScript;
  const STRAPI = ((script && script.dataset.strapi) || 'http://localhost:1337').replace(/\/+$/, '');
  const MODO = (script && script.dataset.modo) || 'intercambiar'; // o 'recargar' (recarga completa)
  const ESPERA_MS = 600;   // junta avisos seguidos (editar algo publicado manda 2)
  const SONDEO_MS = 15000; // plan B si no hay conexión en vivo
  const CONFIG = 'api::configuracion-sitio.configuracion-sitio'; // sale en encabezado y pie

  let ultima = null;
  let temporizador = null;
  let actualizando = false;
  let repetir = false;
  let recargarTodo = false;
  let sondeo = null;

  async function actualizar() {
    if (document.querySelector('[data-sin-vivo]')) return; // página con formulario: no se toca
    const foco = document.activeElement;
    if (foco && foco.closest && foco.closest('main') && /^(INPUT|TEXTAREA|SELECT)$/.test(foco.tagName)) {
      document.addEventListener('focusout', () => programar(), { once: true }); // no interrumpir a quien escribe
      return;
    }
    if (actualizando) { repetir = true; return; }
    actualizando = true;
    try {
      if (MODO === 'recargar' || recargarTodo) { location.reload(); return; }
      const res = await fetch(location.href, { cache: 'no-store' });
      if (!res.ok) return;
      const nuevo = new DOMParser().parseFromString(await res.text(), 'text/html').querySelector('main');
      const actual = document.querySelector('main');
      if (!nuevo || !actual) { location.reload(); return; }
      if (nuevo.innerHTML !== actual.innerHTML) {
        const y = window.scrollY;
        actual.innerHTML = nuevo.innerHTML;
        window.scrollTo(0, y);
        document.dispatchEvent(new CustomEvent('contenido-actualizado')); // reactiva los filtros de la página
      }
    } catch (e) {
      console.warn('[tiempo-real]', e);
    } finally {
      actualizando = false;
      if (repetir) { repetir = false; programar(); }
    }
  }

  function programar(tipo) {
    if (tipo === CONFIG) recargarTodo = true;
    clearTimeout(temporizador);
    temporizador = setTimeout(actualizar, ESPERA_MS);
  }

  function revisar(version, tipo) {
    if (ultima === null) { ultima = version; return; } // primer mensaje: solo guarda el estado actual
    if (version !== ultima) { ultima = version; programar(tipo); }
  }

  async function consultar() {
    try {
      const r = await fetch(`${STRAPI}/api/actualizaciones`, { cache: 'no-store' });
      if (r.ok) revisar((await r.json()).version);
    } catch (e) { /* sin conexión: se reintenta luego */ }
  }

  function iniciarSondeo() {
    if (!sondeo) sondeo = setInterval(consultar, SONDEO_MS);
  }

  function conectar() {
    if (!('EventSource' in window)) { iniciarSondeo(); return; }
    const es = new EventSource(`${STRAPI}/api/actualizaciones/stream`);
    es.addEventListener('cambio', (e) => {
      try { const d = JSON.parse(e.data); revisar(d.version, d.tipo); } catch (err) { /* ignorar */ }
    });
    es.addEventListener('error', () => { if (es.readyState === 2) iniciarSondeo(); }); // 2 = cerrada del todo
  }

  // Al volver a la pestaña, revisa por si el navegador la tenía "dormida"
  document.addEventListener('visibilitychange', () => { if (!document.hidden) consultar(); });

  consultar();
  conectar();
})();