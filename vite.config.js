import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function siteUrlPlugin(siteUrl) {
  const origin = siteUrl.replace(/\/+$/, '');
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', origin);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
  plugins: [react(), siteUrlPlugin(env.VITE_SITE_URL || '')],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
  };
});
