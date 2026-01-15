import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://eastonphoto.com',
  integrations: [
    tailwind(),
    mdx(),
    // sitemap() - disabled temporarily due to bug, generate manually or enable after package update
  ],
  image: {
    domains: ['eastonphoto.com'],
  },
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
});
