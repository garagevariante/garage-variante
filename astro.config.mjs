import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import optimizeImages from './src/integrations/optimize-images.mjs';

export default defineConfig({
  site: 'https://garagevariante.com',
  integrations: [sitemap(), optimizeImages()],
});
