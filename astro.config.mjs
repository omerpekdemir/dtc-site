import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Netlify yayın sırasında sitenin adresini URL değişkeniyle verir
const site = process.env.SITE_ADRESI || process.env.URL || undefined;

export default defineConfig({
  site,
  // Sayfadaki betik ve stillerin özetini çıkarıp yalnızca onlara izin verir
  markdown: { syntaxHighlight: false },
  security: { csp: { directives: ["default-src 'self'", "img-src 'self' data:", "base-uri 'self'", "form-action 'self'"] } },
  integrations: site ? [sitemap()] : [],
});
