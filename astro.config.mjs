import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PORTFOLIO_SITE || 'https://example.github.io',
  base: process.env.PORTFOLIO_BASE || '/',
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
