import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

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
      const srcAssets = path.resolve(__dirname, 'src/assets');
      const distAssets = path.resolve(distDir, 'src/assets');
      if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
        fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
      }

      // Verify every static route HTML exists and has its own canonical URL
      const expectedFiles: Array<{ file: string; canonical: string }> = [
        { file: 'index.html', canonical: 'https://evgenika-club.ru/' },
        ...SUBPAGE_ROUTES.map((route) => ({
          file: `${route}/index.html`,
          canonical: `https://evgenika-club.ru/${route}/`,
        })),
      ];

      for (const entry of expectedFiles) {
        const fullPath = path.join(distDir, entry.file);
        if (!fs.existsSync(fullPath)) {
          throw new Error(`Multi-page build error: missing ${entry.file}`);
        }
        const html = fs.readFileSync(fullPath, 'utf8');
        if (!html.includes(`<link rel="canonical" href="${entry.canonical}"`)) {
          throw new Error(`Multi-page build error: ${entry.file} missing canonical ${entry.canonical}`);
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), multiPageSeoPlugin()],
    build: {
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
