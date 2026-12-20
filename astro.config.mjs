import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://riofarm.vn',
  output: 'static',
  adapter: netlify(process.env.RIO_PLAYWRIGHT === '1' ? { devFeatures: false } : {}),
  integrations: [
    sitemap({ filter: (page) => !/^\/(?:cart|checkout)\/?$/.test(new URL(page).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
