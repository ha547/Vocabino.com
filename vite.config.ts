import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/',

    plugins: [
      react(),
      tailwindcss(),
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
            if (/\\/(html-to-image|html2canvas|html2canvas-pro|jspdf|dompurify)\\//.test(id)) return 'vendor-certificates';
            if (/\\/(react|react-dom|scheduler|react-is)\\//.test(id)) return 'vendor-react';
            if (id.includes('/lucide-react/')) return 'vendor-icons';
            // Keep motion and its transitive dependencies in the shared vendor
            // chunk. Splitting motion separately created a circular chunk graph
            // (vendor-motion <-> vendor), which can break browser module startup.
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
  };
});
