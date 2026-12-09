// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático (SSG): las páginas se generan consultando Strapi al hacer
// `npm run build`. En desarrollo (`npm run dev`) se consulta en cada petición.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
