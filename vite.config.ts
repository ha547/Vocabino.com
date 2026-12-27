import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { readdirSync, statSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig(() => ({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'vocabino-offline-asset-index',
      generateBundle(_options, bundle) {
        // Expansion files must be individually lazy, not hidden inside the
        // initial application bundle. Their chunks must also be in offline-assets.json.
        const expansionDir = path.resolve(__dirname, 'src/data/expansion');
        const expectedMocks = readdirSync(expansionDir).filter(name => /^mock-\d{4,}\.json$/.test(name));
        const mockChunks = new Map<string, string>();
        for (const [filename, item] of Object.entries(bundle)) {
          if (item.type !== 'chunk') continue;
          for (const moduleId of Object.keys(item.modules)) {
            const match = moduleId.match(/\/src\/data\/expansion\/(mock-\d{4,}\.json)(?:\?.*)?$/);
            if (!match) continue;
            if (item.isEntry || !item.isDynamicEntry || mockChunks.has(match[1])) {
              this.error(`Expansion mock ${match[1]} was not emitted as a standalone dynamic chunk.`);
            }
            mockChunks.set(match[1], filename);
          }
        }
        if (expectedMocks.some(name => !mockChunks.has(name)) || new Set(mockChunks.values()).size !== expectedMocks.length) {
          this.error('Expansion mock files must each have one independent dynamic chunk.');
        }
        // Catch accidental eager imports that would make the initial page
        // download or parse hundreds of kilobytes of unused exam content.
        const initialChunks = new Set<string>();
        const visitStatic = (file: string) => {
          if (initialChunks.has(file)) return;
          initialChunks.add(file);
          const item = bundle[file];
          if (item?.type === 'chunk') item.imports.forEach(visitStatic);
        };
        for (const [file, item] of Object.entries(bundle)) {
          if (item.type === 'chunk' && item.isEntry) visitStatic(file);
        }
        for (const [file, item] of Object.entries(bundle)) {
          if (item.type !== 'chunk') continue;
          const includesLegacyBank = Object.keys(item.modules).some(id =>
            id.endsWith('/src/data/readingTestsData.ts') || id.endsWith('/src/data/ieltsData.json'));
          if (includesLegacyBank && initialChunks.has(file)) {
            this.error('A legacy question bank was included in the initial application bundle.');
          }
        }
        const assets = Object.keys(bundle)
          .filter(fileName => fileName !== 'offline-assets.json')
          .filter(fileName => /\.(js|css|woff2?|ttf|otf|svg|png|jpe?g|webp|ico|mp3|m4a|aac|wav|ogg|oga|flac|mp4|webm)$/i.test(fileName))
          .map(fileName => `/${fileName}`);
        assets.push('/index.html', '/favicon.svg', '/manifest.webmanifest');

        // Include every public file (including future audio/video files) in the
        // offline pack, not only files emitted through JavaScript imports.
        const publicDir = path.resolve(__dirname, 'public');
        const collectPublicFiles = (directory: string): string[] =>
          readdirSync(directory).flatMap(name => {
            const absolutePath = path.join(directory, name);
            if (statSync(absolutePath).isDirectory()) return collectPublicFiles(absolutePath);
            return [`/${path.relative(publicDir, absolutePath).split(path.sep).join('/')}`];
          });
        assets.push(...collectPublicFiles(publicDir).filter(file => file !== '/404.html'));
        this.emitFile({
          type: 'asset',
          fileName: 'offline-assets.json',
          source: JSON.stringify({ version: process.env.GITHUB_SHA || Date.now().toString(), assets: Array.from(new Set(assets)) }),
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
