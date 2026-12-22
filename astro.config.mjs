// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { servicePages } from './src/data/services';
import { skills } from './src/data/skills';

// Pages are prerendered. The contact and subscription APIs run on Vercel
// so that the Resend and Beehiiv keys stay on the server.

// Use editorial dates for the pages with dated source data.
const lastModified = Object.fromEntries([
  ...skills.map(s => [`/skills/${s.slug}/`, s.updated ?? s.date]),
  ...servicePages.map(s => [`/${s.slug}/`, s.updated]),
  ['/services/', servicePages.map(s => s.updated).sort().at(-1)],
]);

export default defineConfig({
  site: 'https://jscottchapman.com',
  // Preserve the punctuation Scott wrote in the log.
  markdown: { processor: unified({ smartypants: false }) },
  adapter: vercel(),
  // The floating development toolbar covers footer controls in mobile browser tests.
  devToolbar: { enabled: process.env.ASTRO_SMOKE_TEST !== '1' },
  redirects: {
    '/notes/': '/log/',
    '/notes/[...slug]': '/log/[...slug]',
  },
  integrations: [
    sitemap({
      filter: url => !new URL(url).pathname.startsWith('/notes/'),
      serialize(item) {
        const lastmod = lastModified[new URL(item.url).pathname];
        if (lastmod) item.lastmod = new Date(lastmod).toISOString();
        return item;
      },
    }),
  ],
});
