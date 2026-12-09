/**
 * Verifica que Strapi responde en cada endpoint que usa el frontend y muestra
 * los campos reales, para detectar diferencias con los tipos del proyecto.
 * Uso:  npm run check:api   (lee STRAPI_URL y STRAPI_API_TOKEN de .env)
 */
import { readFileSync, existsSync } from 'node:fs';

if (existsSync('.env')) {
  for (const l of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const BASE = (process.env.STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '');
const TOKEN = process.env.STRAPI_API_TOKEN || '';
const RUTAS = [
  '/api/programas?populate=*&sort=orden',
  '/api/seccion-institucionales?populate=items',
  '/api/items-institucionales?populate=*',
  '/api/proyectos?populate=*',
  '/api/configuracion-sitio?populate=*',
];
console.log(`Strapi: ${BASE}\n`);
let fallos = 0;
for (const r of RUTAS) {
  try {
    const res = await fetch(BASE + r, { headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {} });
    if (!res.ok) { fallos++; console.log(`✗ ${r}\n   HTTP ${res.status}${res.status === 403 ? ' → activa find/findOne en Roles > Public (o usa STRAPI_API_TOKEN)' : ''}\n`); continue; }
    const j = await res.json();
    const d = Array.isArray(j.data) ? j.data : j.data ? [j.data] : [];
    console.log(`✓ ${r}  → ${d.length} registro(s)`);
    if (d[0]) console.log('   campos:', Object.keys(d[0]).join(', '));
    if (r.includes('seccion-institucionales')) console.log('   slugs:', d.map((x) => x.slug).join(', ') || '(ninguno)');
    if (!d.length) console.log('   (vacío: ¿están publicados los registros? Strapi guarda borradores por defecto)');
    console.log('');
  } catch (e) { fallos++; console.log(`✗ ${r}\n   ${e.message}\n`); }
}
process.exit(fallos ? 1 : 0);
