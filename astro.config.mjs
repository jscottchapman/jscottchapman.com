// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { skills } from './src/data/skills';

// Pages are prerendered. The contact and subscription APIs run on Vercel
// so that the Resend and Beehiiv keys stay on the server.

// Stamp each skill page's sitemap entry with a lastmod from skills.ts (the same
// date the page's schema uses), so search engines get a real freshness signal
// instead of no lastmod at all. Keyed by URL; non-skill pages pass through.
const skillLastmod = Object.fromEntries(
  skills.map((s) => [`https://jscottchapman.com/skills/${s.slug}/`, new Date(s.updated ?? s.date)]),
);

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
        const lastmod = skillLastmod[item.url];
        if (lastmod) item.lastmod = lastmod.toISOString();
        return item;
      },
    }),
  ],
});
