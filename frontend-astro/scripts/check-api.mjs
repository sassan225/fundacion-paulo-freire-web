/**
 * Verifica solo endpoints GET de contenido público.
 * Lee STRAPI_URL / STRAPI_API_TOKEN exclusivamente del entorno del proceso;
 * nunca abre .env. No envía formularios ni modifica registros.
 */
const BASE = (process.env.STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '');
const TOKEN = process.env.STRAPI_API_TOKEN || '';
const RUTAS = [
  '/api/programas?populate=*&sort=orden',
  '/api/seccion-institucionales?populate=items',
  '/api/items-institucionales?populate=*',
  '/api/proyectos?populate=*',
  '/api/configuracion-sitio?populate=*',
  '/api/aliados?populate=*&sort=orden',
  '/api/documentos?populate=*&sort=anio:desc',
  '/api/financiadores?populate=*&sort=orden',
  '/api/imagenes?populate=*&sort=orden:asc',
  '/api/noticias?populate=*&sort=fecha_publicacion:desc',
];

console.log(`Comprobando ${RUTAS.length} endpoints públicos de lectura de Strapi (sin leer .env ni escribir datos).\n`);
let fallos = 0;
for (const ruta of RUTAS) {
  try {
    const response = await fetch(`${BASE}${ruta}`, {
      headers: { Accept: 'application/json', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      fallos++;
      const permiso = response.status === 403 ? ' (revisa find/findOne del rol Public o configura un token de solo lectura)' : '';
      console.log(`✗ ${ruta} — HTTP ${response.status}${permiso}`);
      continue;
    }
    const json = await response.json();
    const data = Array.isArray(json?.data) ? json.data : json?.data ? [json.data] : [];
    const total = json?.meta?.pagination?.total ?? data.length;
    console.log(`✓ ${ruta} — HTTP ${response.status}, ${total} registro(s) visible(s)`);
  } catch (error) {
    fallos++;
    const code = error?.cause?.code || error?.code;
    const timeout = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    const mensaje = timeout ? 'tiempo de espera agotado'
      : code ? 'no fue posible conectar con Strapi'
        : 'la respuesta de Strapi no es JSON válido';
    console.log(`✗ ${ruta} — ${mensaje}`);
  }
}
console.log(`\nResultado: ${RUTAS.length - fallos}/${RUTAS.length} endpoints respondieron correctamente.`);
if (fallos) process.exitCode = 1;
