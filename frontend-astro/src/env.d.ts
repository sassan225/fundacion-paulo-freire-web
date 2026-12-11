/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly STRAPI_URL?: string;
  readonly STRAPI_API_TOKEN?: string;
  readonly PUBLIC_SITE_URL?: string;
  readonly STRICT_API?: string;
  readonly PUBLIC_CONTACT_ENDPOINT?: string;
  readonly PUBLIC_NEWSLETTER_ENDPOINT?: string;
  readonly PUBLIC_STRAPI_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
