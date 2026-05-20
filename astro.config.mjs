// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';

import markdoc from '@astrojs/markdoc';

import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'static',

  integrations: [keystatic(), // Sekarang VS Code tidak akan merah lagi di sini
  react(), markdoc()],

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel()
});