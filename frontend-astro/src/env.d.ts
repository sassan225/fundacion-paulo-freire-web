/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly STRAPI_URL?: string;
  readonly STRAPI_API_TOKEN?: string;
  readonly PUBLIC_SITE_URL?: string;
  readonly STRICT_API?: string;
  readonly PUBLIC_CONTACT_ENDPOINT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
