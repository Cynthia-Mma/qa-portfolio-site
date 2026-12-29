import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cynthia-agwaraonye.vercel.app',
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
