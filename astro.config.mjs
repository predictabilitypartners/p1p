import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://predictabilitypartners.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Placeholder case study page is not linked from the site; keep it out of search for now.
      filter: (page) => !page.includes('/case-studies/'),
    }),
  ],
});
