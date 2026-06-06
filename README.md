<p align="center">
  <img src="public/images/logo/novel-logo.png" alt="Novel Iron Works" width="280">
</p>

<h1 align="center">Noveliron.com</h1>

<p align="center">
  <strong>Structural Steel Fabrication & Erection — New England</strong>
</p>

<p align="center">
  Staging: <a href="https://novel.cktech.dev">novel.cktech.dev</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Alpine.js-8BC0D0?style=for-the-badge&logo=alpinedotjs&logoColor=black" alt="Alpine.js">
  <img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm">
</p>

---

<p align="center">
  <img src="docs/assets/screenshots/homepage.png" alt="Noveliron.com homepage preview" width="800">
</p>

---

## Overview

Noveliron.com is the marketing website for Novel Iron Works, a structural steel
fabrication and erection company serving New England. The site is a fast,
statically generated Astro build that showcases the company's services,
project portfolio, facilities, and team. This repository is an active design
exploration as we refresh the brand and modernize the web presence.

The current build is live for review on the staging site at
[novel.cktech.dev](https://novel.cktech.dev).

## Features

### Content
- Eight primary pages plus five dedicated service sub-pages
- Project portfolio with 15 featured builds, each with imagery and location
- Facilities showcase covering 6 pieces of fabrication equipment
- Safety, careers, leadership, and contact sections

### Design System
- Custom Novel Iron brand palette (navy, gold, steel) via Tailwind
- Reusable button, section, container, and card component layers
- Scroll-reveal animations using the Intersection Observer API
- Inter typeface loaded from Google Fonts

### Interactivity
- Mobile navigation and form interactions powered by Alpine.js
- Contact form wired to Formspree (no backend required)
- Active-link highlighting driven by the current route

### Performance & SEO
- Static generation with zero JavaScript shipped by default
- Canonical URLs, meta descriptions, and Open Graph tags
- Lazy-loaded, category-organized imagery

## Tech Stack

| Layer        | Technology       | Details                                      |
|--------------|------------------|----------------------------------------------|
| Framework    | Astro 6.x        | Static site generation                       |
| Language     | TypeScript 5.x   | Strict config with path aliases              |
| Styling      | Tailwind CSS 4.x | CSS-first `@theme` config via `@tailwindcss/vite` |
| Interactivity| Alpine.js 3.x    | Lightweight DOM behavior                      |
| Tooling      | pnpm             | Package management and scripts               |
| Forms        | Formspree        | Serverless contact form handling             |

## Quick Start

```bash
# Install dependencies
pnpm install

# Start the dev server with hot reload
pnpm dev

# Build the production site to dist/
pnpm build

# Preview the production build locally
pnpm preview
```

The dev server runs at `http://localhost:4321` by default.

## Project Structure

```
noveliron.com/
├── src/
│   ├── pages/              # Routes (home, about, services/, projects, etc.)
│   ├── components/         # 12 reusable Astro components + icons.ts
│   ├── layouts/            # BaseLayout.astro (meta, fonts, Alpine, animations)
│   ├── data/               # projects.ts, equipment.ts
│   ├── styles/             # global.css (Tailwind @theme + layers + animations)
│   └── env.d.ts
├── public/images/          # Deployed imagery (hero, projects, equipment, ...)
├── assets/                 # Source imagery
├── astro.config.mjs        # Site URL + Tailwind vite plugin
├── tsconfig.json           # Strict TS config + path aliases
└── package.json
```

## Configuration

| File                  | Purpose                                                  |
|-----------------------|----------------------------------------------------------|
| `astro.config.mjs`    | Site URL (`https://noveliron.com`) and Tailwind plugin   |
| `src/styles/global.css` | Tailwind `@theme` with custom `ni-*` palette and fonts |
| `tsconfig.json`       | Path aliases (`@components`, `@layouts`, `@data`)        |

## Credits

Developed and maintained by:

- **Christopher Kelley** — CK Technology LLC
- **Cristian Puello** — Systems Administrator, Novel Iron Works

## License

**All Rights Reserved.** Copyright © 2026 CK Technology LLC and Novel Iron Works.

This is proprietary software developed under a client engagement. It is not open
source. No part of this project may be reproduced, distributed, or used to create
derivative works without prior written permission of the copyright holders. See
[LICENSE](LICENSE) for full terms.

<p align="center">
  Built and maintained as a client design engagement.
</p>
