# Content & Integrations

A map of the site's pages, components, data files, static assets, contact details, and external
services.

## Pages

File-based routing — each file in `src/pages/` maps to a route. There are **14** routes (9
top-level pages and 5 service detail pages under `services/`).

| File | Route | Purpose |
|------|-------|---------|
| `index.astro` | `/` | Homepage: hero, services, featured projects, stats, certifications, CTA |
| `about.astro` | `/about/` | Company history, second-generation family-owned story, values |
| `contact.astro` | `/contact/` | Contact form + contact info (address, phone, fax, email) |
| `careers.astro` | `/careers/` | Careers / hiring information |
| `facilities.astro` | `/facilities/` | 26-acre facility, 110,000 sq ft fabrication space, equipment showcase |
| `leadership.astro` | `/leadership/` | Leadership team |
| `projects.astro` | `/projects/` | Full project portfolio grid (from `projects.ts`) |
| `safety.astro` | `/safety/` | Safety program and practices |
| `services/index.astro` | `/services/` | Services overview |
| `services/structural-steel-fabrication.astro` | `/services/structural-steel-fabrication/` | Structural steel fabrication detail |
| `services/steel-erection.astro` | `/services/steel-erection/` | Steel erection detail |
| `services/estimating.astro` | `/services/estimating/` | Estimating detail |
| `services/engineering-detailing.astro` | `/services/engineering-detailing/` | Engineering & detailing detail |
| `services/project-management.astro` | `/services/project-management/` | Project management detail |

## Components

Reusable `.astro` components in `src/components/`.

| Component | Key props | Purpose |
|-----------|-----------|---------|
| `Header.astro` | — | Sticky nav: top bar (phone, email, LinkedIn), logo, links, "Get an Estimate" CTA, Alpine.js mobile hamburger |
| `Footer.astro` | — | 4-column footer: brand/contact, quick links, service links, certifications + CTA |
| `Hero.astro` | `title`, `subtitle?`, `showCTA?`, `size?` (default/small), `backgroundImage?` | Page hero; navy gradient + steel-line pattern, or background image with navy overlay |
| `ServiceCard.astro` | `title`, `description`, `href`, `icon` | Clickable service card with icon and "Learn more" link |
| `ProjectCard.astro` | `name`, `location`, `image` | Portfolio tile with image, gradient overlay, name + location |
| `EquipmentCard.astro` | `name`, `description`, `image` | Equipment tile (reuses `.card`) with image + description |
| `FeatureGrid.astro` | `features[]`, `columns?` (2/3/4) | Responsive grid of icon + title + description blocks |
| `StatsBar.astro` | `stats[]` (value, label) | Gold band of headline statistics |
| `TestimonialBlock.astro` | `quote`, `author`, `company` | Centered testimonial card |
| `CTASection.astro` | `title?`, `description?`, `variant?` (light/dark) | Call-to-action band with "Get an Estimate" + call buttons |
| `ContactForm.astro` | `formspreeId?` (default `mredeqpk`) | Formspree contact form (name, email, phone, company, project type, message) |
| `icons.ts` | — | Inline SVG icon definitions |

`layouts/BaseLayout.astro` is the shared HTML shell: `<head>` meta (description, canonical,
favicons, Open Graph using `/og-image.png`), Inter font links, the `Header`/`Footer`, the
deferred Alpine.js script, and the scroll-reveal `IntersectionObserver`
(`threshold: 0.1`, `rootMargin: '0px 0px -50px 0px'`).

## Data Files

Typed content modules in `src/data/`, rendered through `ProjectCard` / `EquipmentCard`.

| File | Export | Contents |
|------|--------|----------|
| `projects.ts` | `projects: Project[]` | **15 projects** across New England (MA, ME, NH); **6** flagged `featured` (Northeastern University, Harvard CGIS, Mystic West, Springfield College, Capitol Commons, Maine Medical Bridge). Each entry: `name`, `location`, `image`, optional `featured`. |
| `equipment.ts` | `equipment: Equipment[]` | **6 machines**: CNC Structural Steel Burning System, CNC Controlled Anglemasters, Multi Spindle Drill, 8-Wheel Shot Blast Machine, Pacific K-Series Press Brake, Cambco Model 1400. Each entry: `name`, `description`, `image`. |

To add or reorder content, edit the array and drop the matching image under
`public/images/projects/` or `public/images/equipment/` — see
[development.md](development.md#add-or-edit-a-project).

### How content reaches the page

Content is data-driven: the typed arrays in `src/data/` are mapped over by the card components,
which are composed into pages and rendered to static HTML at build time. Images are pulled by
path from `public/images/`.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    PROJ["projects.ts<br/>Project[] · 15 entries"]:::data
    EQUIP["equipment.ts<br/>Equipment[] · 6 machines"]:::data
    IMG["public/images/<br/>projects/ · equipment/"]:::asset
    PCARD["ProjectCard.astro"]:::comp
    ECARD["EquipmentCard.astro"]:::comp
    PAGES["Pages<br/>projects · index · facilities"]:::comp
    HTML["dist/<br/>static HTML"]:::dev

    PROJ --> PCARD
    EQUIP --> ECARD
    IMG -.->|"by path"| PCARD
    IMG -.->|"by path"| ECARD
    PCARD --> PAGES
    ECARD --> PAGES
    PAGES ==>|"astro build"| HTML

    classDef data fill:#FFF7ED,stroke:#D4A832,stroke-width:1.5px,color:#9A3412;
    classDef asset fill:#F8FAFC,stroke:#6B7280,stroke-width:1.5px,color:#1F2937;
    classDef comp fill:#EFF6FF,stroke:#1B2A4A,stroke-width:1.5px,color:#1F2937;
    classDef dev fill:#1B2A4A,stroke:#B8922A,stroke-width:1.5px,color:#FFFFFF;
```

## Icons Inventory

`src/components/icons.ts` exports inline SVG strings (line icons tinted `text-ni-gold`, plus a
filled LinkedIn glyph):

```
beam · crane · calculator · blueprint · clipboard · shield · building · wrench ·
truck · check · clock · users · phone · mail · mapPin · linkedin · flag · recycle · award
```

## Static Assets (`public/`)

Served as-is from the site root. Imagery is organized into category folders under
`public/images/`.

| Path | Purpose |
|------|---------|
| `images/logo/novel-logo.png` | Company logo (header + footer) |
| `images/hero/` | Hero background imagery (sliders, "experienced", "solutions") |
| `images/projects/` | One image per portfolio entry in `projects.ts` |
| `images/equipment/` | One image per machine in `equipment.ts` |
| `images/facility/novel-yard.png` | Facility / yard imagery |
| `images/history/history-img.jpg` | Company history imagery |
| `images/certifications/` | `aisc-cert.png`, `aisc-logo.png`, `wbe-cert.png` |
| `images/partners/rose-steel.png` | Partner badge |
| `images/services/`, `images/safety/` | Service and safety section imagery |
| `favicon-16.png`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png` | Favicons / touch icon |
| `og-image.png` | Open Graph / social share image |

## Contact & Identity

These values appear across `Header.astro`, `Footer.astro`, `CTASection.astro`, and the contact
page. Update **all** references together so they stay in sync.

| Field | Value |
|-------|-------|
| Company | Novel Iron Works, Inc. |
| Founded | 1956 (second-generation, family-owned) |
| Address | 250 Ocean Rd, Greenland, NH 03840 |
| Phone | 603.436.7950 |
| Fax | 603.436.1403 |
| Email | contact@noveliron.com |
| LinkedIn | https://www.linkedin.com/company/novel-iron-works-inc |
| Facility | 26-acre site, 110,000 sq ft fabrication space, Greenland NH |
| Service area | New England (structural steel fabrication & erection) |

## Certifications

- **AISC Certified** (badge: `images/certifications/aisc-cert.png`)
- **Woman-Owned Business (WBE)** (badge: `images/certifications/wbe-cert.png`)
- **NIST 800-171 Compliance** — *In Progress*

## External Services

| Service | Purpose | Notes |
|---------|---------|-------|
| [Formspree](https://formspree.io) | Contact form backend (`POST` to form `mredeqpk` → `https://formspree.io/f/mredeqpk`) | Handles delivery + spam filtering; no backend required |
| Google Fonts | Inter typeface | Preconnected and loaded in `BaseLayout.astro` |
| [Alpine.js](https://alpinejs.dev) CDN (jsDelivr) | Mobile nav + form interactivity | `cdn.jsdelivr.net/npm/alpinejs@3.x.x`, loaded with `defer` |
| LinkedIn | Company profile link | Linked from `Header` and `Footer` |

No analytics or third-party tracking scripts are loaded — the only data leaving the site is
contact-form submissions to Formspree.

## License

The repository is **proprietary**, not open source:

> Copyright (c) 2026 CK Technology LLC and Novel Iron Works. All Rights Reserved.

See the root `LICENSE` and `SECURITY.md` for full terms and the vulnerability-reporting
process. The contact form submits to Formspree; no application database or server-side user
data store is operated as part of this site.

## Credits

- **Christopher Kelley** — CK Technology LLC
- **Cristian Puello** — Systems Administrator, Novel Iron Works
