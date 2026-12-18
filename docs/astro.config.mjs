import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig, sharpImageService } from 'astro/config';
import plugdata from './src/plugins/plugdata.mjs';

const base = process.env.DOCS_BASE ?? '/documentation';

export default defineConfig({
  site: 'https://plugdata.org',
  base,
  markdown: {
    processor: unified({ rehypePlugins: [[plugdata, { base }]] }),
    syntaxHighlight: false,
  },
  // Screenshots are lossless webp, the default quality would degrade them
  image: { service: sharpImageService({ webp: { lossless: true } }) },
  vite: { server: { fs: { allow: ['..'] } } },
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
      sidebar: [
        'index',
        'using-patches',
        {
          label: 'Getting started',
          collapsed: true,
          items: [{ slug: 'getting-started', label: 'Installation' }, 'building-from-source', 'audio-setup', 'basic-principles'],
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
            'first-patch', 'math-and-timing', 'subpatches', 'arrays', 'building-plugins', 'lua', 'how-to-continue',
          ],
        },
        'faq',
        'troubleshooting',
        'compiling-patches',
        { label: 'Object reference', link: '/reference/' },
        'resources',
        'glossary',
      ],
    }),
  ],
});
