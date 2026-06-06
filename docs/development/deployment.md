# Deployment

The site is a static build with no server runtime. Deployment is a matter of
publishing the contents of `dist/` to static hosting.

## Build Output

```bash
pnpm build
```

This produces `dist/`, containing:

- Pre-rendered HTML for every route
- Hashed CSS assets under `dist/_astro/`
- Static files copied from `public/` (images, favicons, etc.)

Serve `dist/` as the web root. No environment variables or backend services are
required for the site itself.

## Staging

A live staging build is available at
**[novel.cktech.dev](https://novel.cktech.dev)** for client review.

## External Services

The deployed site depends on two third-party services at runtime:

| Service       | Purpose                          | Configured in           |
|---------------|----------------------------------|-------------------------|
| Formspree     | Contact form submissions         | `ContactForm.astro`     |
| Google Fonts  | Inter typeface                   | `BaseLayout.astro`      |
| jsDelivr CDN  | Alpine.js runtime                | `BaseLayout.astro`      |

## Pre-Deploy Checklist

- [ ] `pnpm build` completes with no errors
- [ ] `pnpm preview` renders pages correctly
- [ ] Favicons and `og-image.png` are present in `public/`
- [ ] Contact form submits to the correct Formspree endpoint
- [ ] Canonical `site` URL in `astro.config.mjs` is correct for the target
