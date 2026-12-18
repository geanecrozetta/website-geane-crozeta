import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { prerenderSite } from './scripts/prerender-site.mjs';

export default defineConfig({ server: { proxy: { '/api/contact': 'http://127.0.0.1:8787' } }, plugins: [react(), {
  name: 'static-seo-pages',
  async writeBundle(options, bundle) {
    await prerenderSite(resolve(options.dir ?? 'dist'), bundle);
  },
}] });
