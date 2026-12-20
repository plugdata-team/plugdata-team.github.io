import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig, sharpImageService } from 'astro/config';
import plugdata from './src/plugins/plugdata.mjs';

const base = '/documentation';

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
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/plugdata-team/plugdata' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/eT2RxdF9Nq' },
      ],
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
          },
        },
      ],
      sidebar: [
        'index',
        'using-patches',
        {
          label: 'Getting started',
          collapsed: true,
          items: [{ slug: 'getting-started', label: 'Installation' }, 'audio-setup', 'basic-principles'],
        },
        {
          label: 'The interface',
          collapsed: true,
          items: [{ slug: 'interface', label: 'Overview' }, 'editing-patches', 'sidebar', 'settings', 'shortcuts'],
        },
        {
          label: 'Tutorial',
          collapsed: true,
          items: [
            { slug: 'tutorial', label: 'Overview' },
            'first-patch', 'math-and-timing', 'polyphony', 'subpatches', 'arrays', 'building-plugins', 'lua', 'how-to-continue',
          ],
        },
        'daw',
        'faq',
        'troubleshooting',
        'compiling-patches',
        'building-from-source',
        { label: 'Object reference', link: '/reference/' },
        'resources',
        'glossary',
      ],
    }),
  ],
});
