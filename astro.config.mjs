import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// America's Best Realty — Central Arkansas real estate site
export default defineConfig({
  site: 'https://americasbestproperties.org',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: {
    // Emit `page.html` so Cloudflare Pages serves each route at its
    // no-trailing-slash URL (/about, not /about/), matching canonicals + redirects.
    format: 'file',
  },
});
