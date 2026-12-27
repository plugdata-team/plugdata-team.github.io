import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig, sharpImageService } from 'astro/config';
import diff from './src/diff.mjs';
import plugdata from './src/plugins/plugdata.mjs';

const base = process.env.DOCS_BASE ?? '/documentation';

const mime = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
};

// Serves the static site in the parent folder at / while developing
const devSite = {
  name: 'dev-site',
  configureServer(server) {
    return () => {
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        if (path.startsWith(base) || path.startsWith('/@') || path.includes('..')) return next();
        const root = fileURLToPath(new URL('..', import.meta.url));
        const file = [path, `${path}.html`, `${path}/index.html`].map((p) => join(root, p))
          .find((p) => existsSync(p) && statSync(p).isFile());
        if (!file) return next();
        res.setHeader('Content-Type', mime[extname(file)] ?? 'application/octet-stream');
        createReadStream(file).pipe(res);
      });
      server.middlewares.stack.unshift(server.middlewares.stack.pop());
    };
  },
};

// The groups of the documentation's index start out closed
const sidebar = JSON.parse(readFileSync('src/content/docs/index.json', 'utf8'))
  .map((entry) => (entry.items ? { ...entry, collapsed: true } : entry));

export default defineConfig({
  site: 'https://plugdata.org',
  base,
  markdown: {
    processor: unified({ rehypePlugins: [[plugdata, { base }]] }),
    syntaxHighlight: false,
  },
  // Screenshots are lossless webp, the default quality would degrade them
  image: { service: sharpImageService({ webp: { lossless: true } }) },
  vite: { server: { fs: { allow: ['..'] } }, plugins: [devSite] },
  integrations: [
    starlight({
      title: 'plugdata documentation',
      description: 'Guides, references and tutorials for plugdata.',
      favicon: '/favicon.png',
      expressiveCode: false,
      // Keeps the guides from being buried under the many short object pages
      pagefind: { ranking: { pageLength: 0.1 } },
      customCss: ['./src/styles/docs.css', './src/styles/reference.css'],
      components: {
        Header: './src/components/Header.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/plugdata-team/plugdata' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/eT2RxdF9Nq' },
      ],
      head: [
        // A preview under another base path stays out of search engines
        ...(process.env.DOCS_BASE ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }] : []),
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
          },
        },
      ],
      sidebar,
    }),
    // DOCS_DIFF is the folder with the build of the live documentation
    ...(process.env.DOCS_DIFF ? [diff(process.env.DOCS_DIFF, base)] : []),
  ],
});
