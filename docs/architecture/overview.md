# Architecture Overview

Noveliron.com is a static website built with Astro. All pages are pre-rendered
to HTML at build time and served as static files. There is no application
server or database — dynamic behavior is limited to client-side interactivity
and a third-party form handler.

## Rendering Model

- **Static generation.** `astro build` compiles every route under `src/pages/`
  into HTML in `dist/`. Output mode is `"static"`.
- **Zero JS by default.** Astro ships no JavaScript unless a component opts in.
  The only client-side scripts are Alpine.js (CDN) and a small inline scroll
  observer in the base layout.
- **Layout composition.** Pages import a single shared layout
  (`src/layouts/BaseLayout.astro`) that provides the document shell, meta tags,
  fonts, header, footer, and the scroll-reveal script.

## Request Lifecycle (build time)

1. A page in `src/pages/` defines its content and wraps it in `BaseLayout`.
2. The layout injects `<head>` metadata (title, description, canonical, Open
   Graph tags) and renders the `Header`, page `slot`, and `Footer`.
3. Tailwind processes `src/styles/global.css` through the `@tailwindcss/vite`
   plugin and emits scoped CSS per entrypoint.
4. Astro writes static HTML and hashed CSS assets to `dist/`.

## Client-Side Behavior

- **Alpine.js** handles the mobile navigation toggle and form interactions. It
  is loaded from a CDN in `BaseLayout.astro`.
- **Scroll reveal** is a small inline `IntersectionObserver` that adds a
  `visible` class to `.reveal` elements as they enter the viewport.
- **Contact form** posts directly to Formspree; no backend is involved.

## External Dependencies

- **Google Fonts** — the Inter typeface is preconnected and loaded in the head.
- **Formspree** — receives contact form submissions.
- **CDN (jsDelivr)** — serves the Alpine.js runtime.

## Key Files

| File                          | Responsibility                                  |
|-------------------------------|-------------------------------------------------|
| `astro.config.mjs`            | Site URL and the Tailwind Vite plugin           |
| `src/layouts/BaseLayout.astro`| Document shell, meta, header/footer, scripts    |
| `src/styles/global.css`       | Tailwind import, `@theme` palette, component CSS |
| `src/data/*.ts`               | Typed content (projects, equipment)             |
