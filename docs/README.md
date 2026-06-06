# Noveliron.com Documentation

Technical documentation for the Novel Iron Works website. This is the single
index for the `docs/` tree — every topic lives in a subfolder below, and this
file is the only `README.md` under `docs/`.

For a project-level overview, build commands, and license, see the
[root README](../README.md).

## Tech Stack

| Layer         | Technology       | Version | Notes                                       |
|---------------|------------------|---------|---------------------------------------------|
| Framework     | Astro            | 6.x     | Static site generation, zero JS by default  |
| Language      | TypeScript       | 5.x     | Strict config with path aliases             |
| Styling       | Tailwind CSS     | 4.x     | CSS-first `@theme`, via `@tailwindcss/vite`  |
| Interactivity | Alpine.js        | 3.x     | Loaded from CDN for lightweight DOM behavior |
| Tooling       | pnpm             | —       | Package management and scripts              |
| Forms         | Formspree        | —       | Serverless contact form handling            |

## Documentation Map

### Architecture
- [Overview](architecture/overview.md) — how the site is composed and rendered
- [Project Structure](architecture/project-structure.md) — directory layout and conventions

### Frontend
- [Astro](frontend/astro.md) — pages, layouts, components, and the build model
- [Tailwind CSS](frontend/tailwind.md) — v4 setup, `@theme`, and the brand palette
- [Alpine.js](frontend/alpinejs.md) — where and how interactivity is wired

### Development
- [Getting Started](development/getting-started.md) — install, run, and build locally
- [Deployment](development/deployment.md) — build output and the staging site

### Content
- [Data & Components](content/data-and-components.md) — data models and the component catalog

## Conventions

- One `README.md` in `docs/` (this file). All other docs are named by topic
  inside their subfolder — no per-folder `README.md` files.
- Documentation describes the system accurately. No marketing copy.
- Version numbers live here and in `package.json`, not scattered through prose
  or source comments.
