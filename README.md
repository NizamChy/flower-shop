# Flower Shop

A responsive landing page for an online flower shop, rebuilt with **Astro** and **Tailwind CSS v4** from the original Figma design.

**Live site:** https://nizamchy.github.io/flower-shop/

![Flower Shop preview](public/og-image.jpg)

## Features

- Pixel-close to the [Figma design](https://www.figma.com/design/cOiVoESDxAr2LpitCNwDuV/Online-Flower-shop), fully responsive from 320 px phones to wide desktops
- Sections: hero, featured bouquets, perks, hot deal, Instagram gallery, newsletter and footer
- Sticky header with an accessible mobile menu (`aria-expanded`, Esc to close)
- Newsletter form with client-side validation and a live status message (demo only — nothing is sent)
- Subtle scroll-reveal and floating animations that respect `prefers-reduced-motion`
- Optimised images: WebP sources, responsive `srcset`/`sizes` and lazy loading through `astro:assets`
- Self-hosted Lato font, no external requests and no client framework
- Accessible: semantic landmarks, skip link, visible focus styles and alt text
- SEO: meta description, canonical URL, Open Graph image, custom 404 page

## Tech stack

| Area      | Tools                                                |
| --------- | ---------------------------------------------------- |
| Framework | [Astro 7](https://astro.build) (static output)       |
| Styling   | [Tailwind CSS 4](https://tailwindcss.com) via Vite   |
| Language  | TypeScript (strict)                                  |
| Images    | `astro:assets` + sharp                               |
| Fonts     | Fontsource (Lato)                                    |
| Quality   | `astro check`, Prettier (+ Astro & Tailwind plugins) |
| Hosting   | GitHub Pages, deployed by GitHub Actions             |

## Project structure

```text
src/
├── assets/images/   # Optimised WebP sources, grouped by section
├── components/      # Page sections (Hero, FeaturedFlowers, HotDeal, …)
│   └── ui/          # Small reusable pieces (Icon, ButtonLink, SectionHeading)
├── data/site.ts     # All copy, links and list content in one place
├── layouts/         # BaseLayout (meta tags, fonts, skip link)
├── pages/           # index.astro and 404.astro
├── scripts/         # Scroll-reveal helper
└── styles/          # Tailwind entry + design tokens
public/              # favicon, Open Graph image, robots.txt
```

## Getting started

Requires Node.js 22.23.4 or newer (`.nvmrc` pins Node 24).

```bash
npm install
npm run dev        # http://localhost:4321/flower-shop/
```

| Script             | What it does                                |
| ------------------ | ------------------------------------------- |
| `npm run dev`      | Start the dev server                        |
| `npm run build`    | Build the static site to `dist/`            |
| `npm run preview`  | Preview the production build                |
| `npm run check`    | Type-check `.astro` and `.ts` files         |
| `npm run format`   | Format everything with Prettier             |
| `npm run validate` | Format check + type check + build (CI gate) |

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which validates the project and publishes `dist/` to GitHub Pages. Pull requests are built but not deployed.

## Credits

- Design: [Online Flower Shop — Figma](https://www.figma.com/design/cOiVoESDxAr2LpitCNwDuV/Online-Flower-shop)
- Built by [Nizam Chowdhury](https://github.com/NizamChy)
