import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// La landing sigue siendo estática (prerender por defecto).
// Solo las rutas /admin y /api declaran `export const prerender = false`.
export default defineConfig({
  site: 'https://enisa.com.ar',
  output: 'static',
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
