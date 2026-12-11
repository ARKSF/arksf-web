// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arksf.cz',
  build: { format: 'file' },
  scopedStyleStrategy: 'where',
  // Czech at the root, English under /en/ (texts in src/data/en/, pages in src/pages/en/)
  i18n: { locales: ['cs', 'en'], defaultLocale: 'cs', routing: { prefixDefaultLocale: false } },
  vite: { cacheDir: '.astro/vite' },
});
