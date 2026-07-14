# America's Best Realty — One-Page Brochure Site (Astro)

A fast, mobile-friendly one-page landing site for America's Best Realty.
Built with [Astro](https://astro.build). Simple, friendly copy (~6th-grade reading level), branded with the gold "Dream Big" logo.

## What's inside
- `src/pages/index.astro` — the whole landing page (hero, about, services, Winans Hills homes, team, contact form, footer). Styles are included in the page.
- `public/logo.svg` — the scalable logo (also used as the favicon).

## Sections
Hero · Trust bar · About · What We Do (6 services) · Winans Hills Patio Homes · Testimonial · Team (Diana Hilyard, Larry Barrentine, Leslie Clark) · Contact form · Footer.

## Run it
```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # outputs a static site to ./dist
```
The built `dist/` folder is plain HTML/CSS — host it anywhere (Netlify, Vercel, Cloudflare Pages, or any static host).

## Notes for going live
- **Contact form:** right now it shows a friendly "thank you" on submit (demo). To capture real leads, point it at your CRM/webhook (Impact360Media can wire this up so every lead gets an instant call/text back).
- **Photos:** swap in real listing and team photos when available (team cards currently use initials).
- **Fonts:** loaded from Google Fonts (Playfair Display, Poppins, Great Vibes).
- **Domain:** set the canonical domain in `astro.config.mjs`.

Prepared by Impact360Media.
