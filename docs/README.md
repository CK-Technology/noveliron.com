# Noveliron.com Documentation

Technical documentation for the Novel Iron Works website. This is the single
index for the `docs/` tree. For a project-level overview, build commands, and
license, see the [root README](../README.md).

The documentation comes in two complementary sets:

- **Component & frontend deep-dives** — the nested topic guides under
  `architecture/`, `frontend/`, `development/`, and `content/`.
- **Architecture, operations & security** — the flat resolvetech-style set
  (`architecture.md`, `development.md`, `deployment.md`, `security.md`,
  `cloudflare.md`, `design-system.md`, `content.md`) describing how the site is
  built, shipped, and protected in production.

## Tech Stack

| Layer         | Technology       | Version | Notes                                       |
|---------------|------------------|---------|---------------------------------------------|
| Framework     | Astro            | 6.x     | Static site generation, zero JS by default  |
| Language      | TypeScript       | 5.x     | Strict config with path aliases             |
| Styling       | Tailwind CSS     | 4.x     | CSS-first `@theme`, via `@tailwindcss/vite`  |
| Interactivity | Alpine.js        | 3.x     | Loaded from CDN for lightweight DOM behavior |
| Tooling       | pnpm             | —       | Package management and scripts              |
| Forms         | Formspree        | —       | Serverless contact form handling            |

## Infrastructure & Operations

The flat documentation set — the same structure used across the sibling CK sites
(resolvetech.biz, cktechx.com, ckelley.dev), adapted to Novel Iron Works.

| Document | Description |
|----------|-------------|
| [infrastructure.md](infrastructure.md) | Tech stack rationale, key decisions, trade-offs, resulting-architecture diagram |
| [development.md](development.md) | Local setup, conventions, Tailwind v4 gotchas, adding pages/services/projects/equipment |
| [deployment.md](deployment.md) | Build, transfer pipeline, NGINX config, TLS, DNS-01 (PVE1 NGINX VM behind Cloudflare) |
| [security.md](security.md) | Trust planes, CrowdSec bouncer + topology, observability, Zero Trust management plane |
| [cloudflare.md](cloudflare.md) | Cloudflare Pro edge: proxied DNS, WAF, caching, TLS Full (Strict), bot management |
| [design-system.md](design-system.md) | `ni-*` brand palette, Inter typography, component classes, reveal animation |
| [content.md](content.md) | Page map, components, data files, icons, assets, contact info, external services, license |

## Component & Frontend Documentation

The nested topic guides — detailed walkthroughs of how the frontend is composed.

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

> The nested `development/deployment.md` covers build output and the staging
> site at a frontend level; the flat [deployment.md](deployment.md) above is the
> full production operations runbook (PVE1 NGINX VM, Cloudflare, TLS, pipeline).

## At a Glance

| | |
|---|---|
| **Owner** | Novel Iron Works, Inc. |
| **Developer** | Christopher Kelley (CK Technology LLC) |
| **Type** | Company website for Novel Iron Works, Inc. — structural steel fabrication & erection, New England |
| **Framework** | Astro 6.4.4 (zero JS by default) |
| **Styling** | Tailwind CSS v4 (CSS-first, `@tailwindcss/vite`) |
| **Package manager** | pnpm |
| **Hosting** | NGINX VM on the PVE1 Proxmox node (Proxmox SDN) |
| **Edge** | Cloudflare (Pro plan), proxied DNS, TLS Full (Strict) |
| **Deploy** | tar + rclone SFTP over Tailscale (no public SSH) |
| **TLS** | acme.sh + Let's Encrypt (Cloudflare DNS-01) |
| **Domains** | noveliron.com, www.noveliron.com |
| **Staging** | novel.cktech.dev |

## Conventions

- One `README.md` in `docs/` (this file). The flat set lives at the top of
  `docs/`; the nested set lives in topic subfolders — no per-folder `README.md`
  files.
- Documentation describes the system accurately. No marketing copy.
- Version numbers live here and in `package.json`, not scattered through prose
  or source comments.

## Quick Links

- **Live site:** https://noveliron.com
- **Staging:** https://novel.cktech.dev
- **Source:** `src/` (pages, components, layouts, data, styles)
