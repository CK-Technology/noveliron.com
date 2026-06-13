# Development

How to set up the project locally and work on it.

## Prerequisites

- **Node.js** 22.12 or newer (required by Astro 6; the dev box runs Node 24.x)
- **pnpm** — install with `npm install -g pnpm`

The repo uses pnpm (`pnpm-lock.yaml`) and pins `onlyBuiltDependencies: [esbuild, sharp]` in
`package.json`, so only those two packages run install scripts.

## Setup

```bash
pnpm install
```

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start the Astro dev server (default `http://localhost:4321`) with hot reload |
| `pnpm build` | Build the static site into `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm astro` | Run the Astro CLI directly (e.g. `pnpm astro check`) |

The scripts map straight to the Astro CLI (`astro dev`, `astro build`, `astro preview`).

## Project Layout

```
src/
├── components/   # Reusable .astro components + icons.ts
├── data/         # Typed content data (projects.ts, equipment.ts)
├── layouts/      # BaseLayout.astro (the HTML shell)
├── pages/        # One file per route (file-based routing); services/ subfolder
└── styles/       # global.css (Tailwind import + @theme + layers)
public/
└── images/       # Static assets copied as-is (logo, projects, equipment, …)
docs/             # This documentation
```

See [content.md](content.md) for the full page, component, and data inventory.

## Dev & Build Loop

The day-to-day loop is `pnpm dev` (hot-reloading dev server) while editing; `pnpm build`
produces the static `dist/`, and `pnpm preview` serves that build locally for a final check.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    EDIT["Edit src/<br/>.astro · global.css · data/*.ts"]:::dev
    DEV["pnpm dev<br/>astro dev server :4321"]:::dev
    HMR(["Browser<br/>hot module reload"]):::public
    BUILD["pnpm build<br/>astro build · Vite"]:::dev
    DIST["dist/<br/>static HTML · CSS · Alpine JS"]:::dev
    PREVIEW["pnpm preview<br/>serve dist/ locally"]:::dev

    EDIT --> DEV
    DEV -.->|"watch + reload"| HMR
    HMR -.->|"iterate"| EDIT
    EDIT ==>|"ready to ship"| BUILD
    BUILD ==> DIST ==> PREVIEW

    classDef dev fill:#EFF6FF,stroke:#1B2A4A,stroke-width:1.5px,color:#1F2937;
    classDef public fill:#F8FAFC,stroke:#6B7280,stroke-width:1.5px,color:#1F2937;
```

See [deployment.md](deployment.md) for shipping `dist/` to production.

## Conventions

### Path aliases

`tsconfig.json` extends `astro/tsconfigs/strict` and defines aliases so imports stay readable:

```ts
import BaseLayout from '@layouts/BaseLayout.astro';
import Hero from '@components/Hero.astro';
import { projects } from '@data/projects';
```

| Alias | Resolves to |
|-------|-------------|
| `@/*` | `src/*` |
| `@components/*` | `src/components/*` |
| `@layouts/*` | `src/layouts/*` |
| `@data/*` | `src/data/*` |

### Styling

- Use Tailwind utility classes directly in markup.
- Use the brand color tokens (`text-ni-navy`, `bg-ni-bg-soft`, `border-ni-border`, etc.)
  rather than raw hex values so the palette stays consistent. See
  [design-system.md](design-system.md).
- For repeated patterns (buttons, sections, cards) use the existing component classes from
  `src/styles/global.css` instead of re-creating long utility strings.

### Tailwind v4 — how config works here

Tailwind v4 is **CSS-first**: there is **no `tailwind.config` file**. All theme config lives
in `src/styles/global.css`:

```css
@import "tailwindcss";

@theme {
  --color-ni-navy: #1B2A4A;
  --color-ni-gold: #D4A832;
  --color-ni-steel: #4A5568;
  /* ...full palette... */
  --font-sans: 'Inter', system-ui, sans-serif;
}
```

`astro.config.mjs` registers Tailwind as a Vite plugin:

```js
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://noveliron.com',
  vite: { plugins: [tailwindcss()] },
});
```

#### v4 gotchas (account for these when editing styles)

1. **Shadow scale renamed.** v3 `shadow-sm` → v4 `shadow-xs`; v3 `shadow` → v4 `shadow-sm`.
   The `.card` class uses `shadow-xs` (lifting to `hover:shadow-md`) to preserve the original
   look.
2. **Default border color** is now `currentColor`. Every border here sets an explicit color
   (`border-ni-border`), so dividers and card edges stay neutral instead of inheriting the
   text color.
3. **Theme tokens generate utilities and opacity modifiers.** `--color-ni-*` tokens generate
   both the base utilities (`bg-ni-navy`, `text-ni-gold`) and opacity variants
   (`hover:border-ni-gold/30`, `bg-ni-navy/80`, `text-white/80`). Prefer these over raw hex.
4. **`@apply` of built-in utilities is fine** inside `@layer base`/`@layer components` (the
   button base, body, and headings all use it).

### Alpine.js

The only client-side interactivity is [Alpine.js](https://alpinejs.dev) 3, loaded once in
`BaseLayout.astro` from jsDelivr with `defer`:

```html
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
```

`Header.astro` wires the mobile nav with `x-data="{ mobileOpen: false }"`, toggled by the
hamburger button and animated with `x-transition`. Elements that should stay hidden until
Alpine initializes use `x-cloak` (styled `display: none !important` in `global.css`).

### Scroll-reveal animation

`BaseLayout.astro` includes a small inline script that uses an `IntersectionObserver`
(`threshold: 0.1`, `rootMargin: '0px 0px -50px 0px'`) to add the `visible` class to any
element with the `.reveal` class as it scrolls into view. `.reveal` starts faded and
translated down; `.reveal.visible` fades it in. Add `class="reveal"` to opt an element into
the effect.

### Icons

Icons are inline SVG strings in `src/components/icons.ts`. To add one, export a new entry and
reference it from a component (typically via `<Fragment set:html={icon} />`). SVGs use
`currentColor` and a `text-ni-gold` class so they inherit/are tinted to the brand gold.

## Common Tasks

### Add a new page

1. Create `src/pages/my-page.astro` (the filename becomes the route: `/my-page`).
2. Import and use `BaseLayout` for the shell, plus any components you need:

   ```astro
   ---
   import BaseLayout from '@layouts/BaseLayout.astro';
   import Hero from '@components/Hero.astro';
   ---
   <BaseLayout title="My Page" description="...">
     <Hero title="My Page" showCTA={false} size="small" />
     <!-- content -->
   </BaseLayout>
   ```

3. Add a link to it in `Header.astro` (the `navItems` array) and/or `Footer.astro` (the
   `quickLinks` array) if it should be navigable.

### Add a new service page

Service pages live in `src/pages/services/`. Copy an existing one (e.g.
`structural-steel-fabrication.astro`) as a starting point, then add a `ServiceCard` for it on
`services/index.astro` and the homepage services grid, and add a link to it in the
`serviceLinks` array in `Footer.astro`.

### Add or edit a project

Projects are data, not markup. Edit `src/data/projects.ts` and add an entry to the `projects`
array:

```ts
{
  name: 'New Build',
  location: 'Boston, MA',
  image: '/images/projects/new-build.jpg',
  featured: true, // optional — controls homepage featured grid
},
```

Drop the matching image in `public/images/projects/`. The `Project` interface (name,
location, image, optional `featured`) keeps every entry consistent.

### Add equipment

Edit `src/data/equipment.ts` and add an entry to the `equipment` array (name, description,
image path), then add the image under `public/images/equipment/`.

### Update contact info

Contact details (phone, fax, email, address, LinkedIn) appear in `Header.astro`,
`Footer.astro`, `CTASection.astro`, and the contact page. See the list in
[content.md](content.md#contact--identity) so every reference stays in sync.

## Build Output

`pnpm build` produces a fully static `dist/` directory — HTML, CSS, and the small bit of
client JS for Alpine. There is no server-side runtime. See [deployment.md](deployment.md) for
shipping it.
