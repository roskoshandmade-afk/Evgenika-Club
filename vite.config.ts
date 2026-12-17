import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { generateDistPages } from './scripts/generate-pages.mjs';

const SUBPAGE_ROUTES = [
  'simferopol',
  'sevastopol',
  'yalta',
  'vyezdnoy-somele',
  'korporativ',
] as const;

function multiPageSeoPlugin(): Plugin {
  return {
    name: 'evgenika-multipage-seo',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pathname, query] = req.url.split('?');
          const clean = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
          if (SUBPAGE_ROUTES.includes(clean as (typeof SUBPAGE_ROUTES)[number])) {
            req.url = `/${clean}/index.html${query ? `?${query}` : ''}`;
          }
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pathname, query] = req.url.split('?');
          const clean = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
          if (SUBPAGE_ROUTES.includes(clean as (typeof SUBPAGE_ROUTES)[number])) {
            req.url = `/${clean}/index.html${query ? `?${query}` : ''}`;
          }
        }
        next();
      });
    },
    closeBundle(error?: Error): void {
      if (error) {
        return;
      }
      const distDir = path.resolve(__dirname, 'dist');

      // Generate and verify all 6 distinct static route HTML files in dist/
      generateDistPages(distDir);

      const expectedFiles: Array<{ file: string; canonical: string; pageId: string }> = [
        { file: 'index.html', canonical: 'https://evgenika-club.ru/', pageId: 'home' },
        ...SUBPAGE_ROUTES.map((route) => ({
          file: `${route}/index.html`,
          canonical: `https://evgenika-club.ru/${route}/`,
          pageId: route,
        })),
      ];

      const seenTitles = new Set<string>();
      const seenDescriptions = new Set<string>();
      const seenH1s = new Set<string>();

      for (const entry of expectedFiles) {
        const fullPath = path.join(distDir, entry.file);
        if (!fs.existsSync(fullPath)) {
          throw new Error(`Multi-page build error: missing ${entry.file}`);
        }
        const html = fs.readFileSync(fullPath, 'utf8');
        if (!html.includes(`<link rel="canonical" href="${entry.canonical}"`)) {
          throw new Error(`Multi-page build error: ${entry.file} missing canonical ${entry.canonical}`);
        }
        if (!html.includes(`<meta property="og:url" content="${entry.canonical}"`)) {
          throw new Error(`Multi-page build error: ${entry.file} missing og:url ${entry.canonical}`);
        }
        if (!html.includes(`data-page="${entry.pageId}"`)) {
          throw new Error(`Multi-page build error: ${entry.file} missing data-page="${entry.pageId}"`);
        }
        const title = html.match(/<title>(.*?)<\/title>/)?.[1];
        const desc = html.match(/<meta name="description" content="(.*?)"/)?.[1];
        const h1 = html.match(/<h1>(.*?)<\/h1>/)?.[1];
        if (!title || seenTitles.has(title)) {
          throw new Error(`Multi-page build error: duplicate or missing title in ${entry.file}`);
        }
        if (!desc || seenDescriptions.has(desc)) {
          throw new Error(`Multi-page build error: duplicate or missing description in ${entry.file}`);
        }
        if (!h1 || seenH1s.has(h1)) {
          throw new Error(`Multi-page build error: duplicate or missing h1 in ${entry.file}`);
        }
        seenTitles.add(title);
        seenDescriptions.add(desc);
        seenH1s.add(h1);
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), multiPageSeoPlugin()],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          simferopol: path.resolve(__dirname, 'simferopol/index.html'),
          sevastopol: path.resolve(__dirname, 'sevastopol/index.html'),
          yalta: path.resolve(__dirname, 'yalta/index.html'),
          vyezdnoySomele: path.resolve(__dirname, 'vyezdnoy-somele/index.html'),
          korporativ: path.resolve(__dirname, 'korporativ/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
