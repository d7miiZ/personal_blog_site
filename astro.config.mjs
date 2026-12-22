// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://blog.curiousash.me',
  integrations: [
    mdx(),
    react(),
  ],
  vite: {
    // The charts load Plotly on demand. Without this the dev server only
    // discovers it when a chart scrolls into view and the first load fails.
    optimizeDeps: {
      include: ['plotly.js-cartesian-dist-min'],
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
