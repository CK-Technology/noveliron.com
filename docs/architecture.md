# Architecture & Decisions

This document captures the technical decisions behind the site and why they were made.

## Goals

The site is the primary web presence for Novel Iron Works, Inc. — a second-generation,
family-owned structural steel fabrication and erection company serving New England since 1956.
The priorities, in order, are:

1. **Fast page loads** — first impressions matter for general contractors, owners, and
   prospective hires evaluating the company.
2. **Trustworthiness** — the company fabricates and erects structural steel for commercial,
   institutional, and infrastructure projects; the site should be polished, secure, and
   reliable, and surface the company's certifications and capabilities clearly.
3. **Low operating cost / low maintenance** — the site should not require a running
   application server, a database, or ongoing patching of a CMS.
4. **Easy content updates** — project portfolio and equipment lists are authored as typed
   data, and pages are authored in a single, readable format.

## Key Decisions

### Static site generation with Astro

**Decision:** Use [Astro](https://astro.build) **6.4.4** with static output (no SSR adapter).

**Why:** Astro ships zero JavaScript by default and renders everything to plain HTML/CSS at
build time. For a content-driven marketing site like this it is ideal — pages load instantly,
there is no hydration cost, and the output is trivially cacheable. Astro's component model
(`.astro` files) keeps markup, scoped styles, and light logic together without pulling in a
full client-side framework like React or Vue.

**Trade-off:** Anything genuinely dynamic (form submission, personalization) must be handled
by an external service or a sprinkle of client JS, rather than server code. For this site
that is a feature, not a limitation — see Formspree and Alpine.js below.

### Data-driven content model

**Decision:** Drive the project portfolio and equipment showcase from typed TypeScript data
modules in `src/data/` rather than hand-authoring repeated markup.

**Why:** `src/data/projects.ts` exports a typed `Project[]` (15 projects, 6 flagged
`featured`, each with a name, New England location, and image path); `src/data/equipment.ts`
exports a typed `Equipment[]` (6 machines with a name, description, and image). Pages import
these arrays and render them through `ProjectCard` / `EquipmentCard`, so adding or reordering
a project is a one-line data edit — there is no markup to copy-paste, and the `interface`
definitions keep every entry consistent. See [content.md](content.md) and
[development.md](development.md).

### Tailwind CSS v4 (CSS-first)

**Decision:** Use [Tailwind CSS v4](https://tailwindcss.com) (v4.3.0) via the official
`@tailwindcss/vite` plugin, with the theme and component classes defined in
`src/styles/global.css`.

**Why:** Utility-first CSS keeps styling co-located with markup and avoids a sprawling,
hard-to-maintain stylesheet. Tailwind v4 is **CSS-first** — there is **no `tailwind.config`
file**. The brand palette is declared once as `@theme` tokens (`--color-ni-navy`,
`--color-ni-gold`, `--color-ni-steel`, etc.), which automatically generate utilities
(`bg-ni-navy`, `text-ni-gold`) and opacity modifiers (`hover:border-ni-gold/30`,
`text-white/80`). A handful of repeated patterns (buttons, sections, cards) are promoted to
named classes in `@layer components` to avoid copy-pasting long utility strings.

**Trade-off:** v4's CSS-first model differs from v3 in a few ways the codebase accounts for:
the shadow scale was renamed (`shadow-sm` → `shadow-xs`, which `.card` uses) and the default
border color is now `currentColor` (every border sets an explicit `border-ni-border`). See
[development.md](development.md) for the full list of gotchas.

### Alpine.js for the bits of interactivity

**Decision:** Use [Alpine.js](https://alpinejs.dev) **3** (loaded from the jsDelivr CDN) for
the small amount of client-side behavior — the mobile navigation toggle and form-related
interactivity.

**Why:** The site needs almost no client-side behavior. Pulling in a full framework would be
wasteful. Alpine provides declarative `x-data`/`x-show`/`x-transition` directives inline in
the markup with a tiny footprint and no build step. `Header.astro` uses
`x-data="{ mobileOpen: false }"` for the hamburger menu, with `[x-cloak]` hiding the panel
until Alpine initializes.

**Trade-off:** Alpine is loaded from a CDN with `defer`, which adds one external request. For
the interactions involved this is an acceptable cost and keeps the bundle out of the build.

### TypeScript with Astro's strict config

**Decision:** Extend `astro/tsconfigs/strict` and define path aliases.

**Why:** Strict typing catches mistakes in component props and the data modules early. Path
aliases (`@/*`, `@components/*`, `@layouts/*`, `@data/*`) keep imports readable instead of
deep relative paths.

### Forms via Formspree

**Decision:** Send the contact form to [Formspree](https://formspree.io) (form ID
`mredeqpk`, posting to `https://formspree.io/f/mredeqpk`) rather than running a backend.

**Why:** A static site has no server to receive POSTs. Formspree handles delivery, spam
filtering, and notifications without infrastructure. This keeps the entire site as static
files and avoids standing up and securing a mail-handling service.

**Trade-off:** Form data passes through a third party. No analytics or tracking is loaded,
keeping the privacy surface small.

### Inline SVG icons

**Decision:** Define icons as inline SVG strings in `src/components/icons.ts`.

**Why:** Inline SVGs render with the page (no extra requests, no icon-font FOUT), inherit
`currentColor` for easy theming, and avoid a dependency on an icon library. The set is
trade-specific (beam, crane, blueprint, wrench, truck, shield, award, etc.) and tinted with
`text-ni-gold` at the call site.

### NGINX behind Cloudflare for hosting

**Decision:** Serve the built `dist/` directory as static files behind NGINX over HTTPS on an
NGINX VM on the **PVE1 Proxmox node** (Proxmox SDN), fronted by [Cloudflare](https://cloudflare.com)
(Pro plan).

**Why:** Static files behind NGINX are about as fast, cheap, and secure as web hosting gets —
no runtime to exploit or keep patched. NGINX handles the HTTP→HTTPS redirect, long-lived
caching headers for hashed assets, gzip, security headers, and clean-URL routing. Cloudflare
adds a global CDN, WAF, rate limiting, and bot management in front of the single origin and
terminates TLS at the edge with **Full (Strict)** back to the origin certificate. The origin
is reached only privately over Tailscale and accepts traffic only on 443 from Cloudflare. See
[deployment.md](deployment.md), [cloudflare.md](cloudflare.md), and [security.md](security.md).

## Resulting Architecture

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    SRC["Author .astro pages<br/>+ typed data (projects.ts, equipment.ts)"]:::dev
    BUILD["astro build · Vite"]:::dev
    DIST["dist/<br/>static HTML/CSS/JS"]:::dev
    CF["Cloudflare edge<br/>CDN · WAF · TLS"]:::external
    NGX["PVE1 NGINX VM<br/>origin · 443 only"]:::host
    USER(["Visitors · HTTPS"]):::public
    FORM["Formspree<br/>form mredeqpk"]:::external

    SRC --> BUILD --> DIST
    DIST ==>|"tar + rclone<br/>over Tailscale"| NGX
    USER ==>|"HTTPS 443"| CF
    CF ==>|"proxied origin pull<br/>TLS Full (Strict) over Tailscale"| NGX
    USER -.->|"contact form POST"| FORM

    classDef dev fill:#EFF6FF,stroke:#1B2A4A,stroke-width:1.5px,color:#1F2937;
    classDef host fill:#1B2A4A,stroke:#B8922A,stroke-width:1.5px,color:#FFFFFF;
    classDef public fill:#F8FAFC,stroke:#6B7280,stroke-width:1.5px,color:#1F2937;
    classDef external fill:#FFF7ED,stroke:#D4A832,stroke-width:1.5px,color:#9A3412;
```

No database, no application server, no server-side runtime to maintain. The origin is locked
down behind Tailscale (key-based SSH only) and fronted by Cloudflare, TLS is automated with
acme.sh + Let's Encrypt (Cloudflare DNS-01), and only HTTPS/443 is exposed. See
[deployment.md](deployment.md) for the full pipeline, [cloudflare.md](cloudflare.md) for the
edge, and [security.md](security.md) for the network posture and CrowdSec setup.
