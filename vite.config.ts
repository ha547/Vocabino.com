import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => ({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'vocabino-offline-asset-index',
      generateBundle(_options, bundle) {
        const assets = Object.keys(bundle)
          .filter(fileName => fileName !== 'offline-assets.json')
          .filter(fileName => /\.(js|css|woff2?|ttf|otf|svg|png|jpe?g|webp|ico|mp3|m4a|aac|wav|ogg|oga|flac|mp4|webm)$/i.test(fileName))
          .map(fileName => `/${fileName}`);
        assets.push('/index.html', '/favicon.svg', '/manifest.webmanifest');
        this.emitFile({
          type: 'asset',
          fileName: 'offline-assets.json',
          source: JSON.stringify(Array.from(new Set(assets))),
        });
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/src/data/ieltsData.json')) return 'data-listening-writing-speaking';
          if (id.endsWith('/src/data/readingTestsData.ts')) return 'data-reading';
          if (!id.includes('/node_modules/')) return;
          if (id.includes('/@google/genai/')) return 'vendor-google-genai';
          if (['/html-to-image/', '/html2canvas/', '/html2canvas-pro/', '/jspdf/', '/dompurify/'].some(part => id.includes(part))) return 'vendor-certificates';
          if (['/react/', '/react-dom/', '/scheduler/', '/react-is/'].some(part => id.includes(part))) return 'vendor-react';
          if (id.includes('/lucide-react/')) return 'vendor-icons';
          // Keep motion and its transitive dependencies in the shared vendor
          // chunk to avoid a circular vendor-motion <-> vendor chunk graph.
          return 'vendor';
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true as const,
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));
