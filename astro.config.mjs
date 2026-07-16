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
    // Inline all CSS into the HTML — zero render-blocking stylesheet requests
    // on the critical path (fonts still load as separate cacheable woff2 files).
    inlineStylesheets: 'always',
  },
});
