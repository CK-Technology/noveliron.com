# Astro

The site is built with [Astro](https://astro.build) 6.x in static output mode.
Astro renders components to HTML at build time and ships no client JavaScript
unless explicitly requested.

## Pages

Pages live in `src/pages/` and use file-based routing. Each page imports
`BaseLayout` and passes a `title` (and optional `description`) used for the
document head.

```astro
---
import BaseLayout from '@layouts/BaseLayout.astro';
---
<BaseLayout title="About" description="...">
  <!-- page content -->
</BaseLayout>
```

## Layout

`src/layouts/BaseLayout.astro` is the single shared layout. It:

- Imports global styles (`../styles/global.css`).
- Renders `<head>` metadata: title, description, canonical URL, favicons, and
  Open Graph tags.
- Preconnects and loads the Inter font from Google Fonts.
- Renders `Header`, the page `<slot />`, and `Footer`.
- Loads Alpine.js from a CDN and registers the scroll-reveal observer.

`title` is required; `description` defaults to a company summary.

## Components

Reusable components live in `src/components/`:

| Component             | Purpose                                  |
|-----------------------|------------------------------------------|
| `Header.astro`        | Sticky nav, top contact bar, mobile menu |
| `Footer.astro`        | Links, certifications, copyright         |
| `Hero.astro`          | Hero section with background image       |
| `ServiceCard.astro`   | Service showcase card                    |
| `ProjectCard.astro`   | Portfolio project card                   |
| `EquipmentCard.astro` | Facility equipment card                  |
| `FeatureGrid.astro`   | Responsive feature grid                  |
| `StatsBar.astro`      | Metrics / stats row                      |
| `TestimonialBlock.astro` | Testimonial section                   |
| `CTASection.astro`    | Call-to-action band                      |
| `ContactForm.astro`   | Formspree-backed contact form            |
| `icons.ts`            | Inline SVG icon set                      |

## Configuration

`astro.config.mjs` sets the canonical `site` URL and registers the Tailwind
Vite plugin:

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://noveliron.com',
  vite: { plugins: [tailwindcss()] },
});
```

## Commands

| Command        | Action                                  |
|----------------|-----------------------------------------|
| `pnpm dev`     | Start the dev server with hot reload    |
| `pnpm build`   | Build the static site to `dist/`        |
| `pnpm preview` | Serve the production build locally      |
