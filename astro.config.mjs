import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeNotes from './src/lib/rehype-notes.mjs';

export default defineConfig({
  site: 'https://dani.md',
  integrations: [mdx({ gfm: true }), sitemap()],
  markdown: {
    rehypePlugins: [rehypeNotes],
    shikiConfig: { theme: 'github-light' },
  },
  // The two weights every page needs travel inside the stylesheet, so no page paints without them.
  vite: { build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? true : undefined) } },
});
