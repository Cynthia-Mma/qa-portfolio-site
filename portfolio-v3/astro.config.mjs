import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://qa-portfolio-site.vercel.app',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
