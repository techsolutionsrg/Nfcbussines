import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { PRODUCTS } from './src/data/products';
import { SITE_URL } from './src/config/site';

/**
 * O GitHub Pages não reescreve rotas SPA. Copiamos o index.html gerado
 * para 404.html: qualquer rota desconhecida (ex.: /produto/kit-5-completo)
 * carrega a aplicação e o BrowserRouter resolve o caminho no cliente.
 *
 * No mesmo passo geramos o sitemap.xml com as páginas principais e todos
 * os produtos do catálogo, mantendo-o sempre em sincronia com products.ts.
 */
function pagesOutputs(): Plugin {
  return {
    name: 'nfc-bussines-pages-outputs',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(import.meta.dirname, 'dist');
      const indexFile = resolve(distDir, 'index.html');
      if (!existsSync(indexFile)) return;

      copyFileSync(indexFile, resolve(distDir, '404.html'));

      const today = new Date().toISOString().slice(0, 10);
      const entries: Array<{ path: string; priority: string; changefreq: string }> = [
        { path: '/', priority: '1.0', changefreq: 'weekly' },
        { path: '/produtos', priority: '0.9', changefreq: 'weekly' },
        { path: '/para-empresas', priority: '0.8', changefreq: 'monthly' },
        ...PRODUCTS.map((product) => ({
          path: `/produto/${product.slug}`,
          priority: product.kind === 'kit' ? '0.8' : '0.7',
          changefreq: 'monthly',
        })),
        { path: '/login', priority: '0.3', changefreq: 'yearly' },
      ];
      const baseUrl = `${SITE_URL}/`;
      const urls = entries
        .map(
          (entry) =>
            `  <url>\n    <loc>${baseUrl}${entry.path.replace(/^\//, '')}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
        )
        .join('\n');
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
      writeFileSync(resolve(distDir, 'sitemap.xml'), xml, 'utf8');
    },
  };
}

export default defineConfig({
  // Domínio próprio configurado no GitHub Pages (public/CNAME).
  base: '/',
  plugins: [react(), pagesOutputs()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
  },
});
