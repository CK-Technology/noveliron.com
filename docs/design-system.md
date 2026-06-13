# Design System

The visual language of the site: colors, typography, and the reusable component classes.

Colors are defined as Tailwind v4 `@theme` tokens in `src/styles/global.css` — there is **no
`tailwind.config` file**. Base styles and component classes live in the same file under
`@layer base` and `@layer components`.

## Brand Colors

The Novel Iron palette is navy + gold over a steel-gray neutral set, declared as `--color-ni-*`
tokens.

| Token | Hex | Usage |
|-------|-----|-------|
| `ni-navy` | `#1B2A4A` | Primary — header top bar, footer, headings, accent buttons, hero gradient |
| `ni-navy-dark` | `#0F1D35` | Hover states and the dark end of the navy gradient |
| `ni-gold` | `#D4A832` | Brand accent — primary buttons, icons, links/hover, stats bar |
| `ni-gold-light` | `#E8C45A` | Primary-button hover, lighter gradient stop |
| `ni-gold-dark` | `#B8922A` | Deeper gold accent (diagrams, emphasis) |
| `ni-steel` | `#4A5568` | Steel-gray accent |
| `ni-steel-light` | `#718096` | Lighter steel-gray accent |
| `ni-bg` | `#FFFFFF` | Main background, cards, forms |
| `ni-bg-soft` | `#F7F8FA` | Alternating (`.section-alt`) section background, icon wells |
| `ni-text` | `#1F2937` | Primary body text |
| `ni-text-muted` | `#6B7280` | Muted / secondary text |
| `ni-border` | `#D9E2EC` | Borders and dividers |

The `@theme` tokens generate matching utilities (`bg-ni-navy`, `text-ni-gold`,
`border-ni-border`) **and** opacity modifiers (`hover:border-ni-gold/30`, `bg-ni-navy/80`,
`text-white/80`). Use the tokens through these utilities rather than hard-coding hex values so
the palette stays consistent.

### Token pipeline

A single source of truth flows outward: tokens defined once in `@theme` generate the utility
classes, which are either used directly in markup or composed into the named `@layer components`
classes, which the `.astro` components consume.

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Inter, system-ui, sans-serif','primaryColor':'#EFF6FF','primaryBorderColor':'#1B2A4A','primaryTextColor':'#1F2937','lineColor':'#B8922A','fontSize':'14px'}}}%%
flowchart TB
    THEME["@theme tokens<br/>--color-ni-* · --font-sans<br/>(global.css)"]:::token
    UTIL["Generated utilities<br/>bg-ni-navy · text-ni-gold<br/>+ opacity: bg-ni-navy/80"]:::util
    COMPCLS["@layer components<br/>.btn* · .section* · .card"]:::util
    ASTRO[".astro components<br/>Hero · ServiceCard · Footer"]:::comp
    UI(["Rendered UI<br/>brand-consistent"]):::public

    THEME ==> UTIL
    UTIL ==>|"@apply / grouped selectors"| COMPCLS
    UTIL -->|"used directly in markup"| ASTRO
    COMPCLS ==> ASTRO
    ASTRO ==> UI

    classDef token fill:#1B2A4A,stroke:#B8922A,stroke-width:1.5px,color:#FFFFFF;
    classDef util fill:#FFF7ED,stroke:#D4A832,stroke-width:1.5px,color:#9A3412;
    classDef comp fill:#EFF6FF,stroke:#1B2A4A,stroke-width:1.5px,color:#1F2937;
    classDef public fill:#F8FAFC,stroke:#6B7280,stroke-width:1.5px,color:#1F2937;
```

## Gradients

| Gradient | Definition | Usage |
|----------|------------|-------|
| Hero / CTA | `bg-gradient-to-b from-ni-navy to-ni-navy-dark` (and `bg-gradient-to-br` for CTA bands) | Default `Hero` background, dark `CTASection` band |
| Project overlay | `bg-gradient-to-t from-ni-navy/90 via-ni-navy/20 to-transparent` | Image overlay on `ProjectCard` |

`Hero` with no `backgroundImage` also renders a subtle diagonal steel-line SVG pattern at ~4%
opacity over the navy gradient; with a `backgroundImage` it overlays the image with
`bg-ni-navy/80`.

## Typography

- **Font family:** [Inter](https://fonts.google.com/specimen/Inter) (weights 400/500/600/700),
  loaded from Google Fonts in `BaseLayout.astro` (with `preconnect`), with `system-ui,
  sans-serif` fallbacks (the `--font-sans` token).
- **Body:** `font-sans`, `text-ni-text`, antialiased.
- **Headings** are bold and `text-ni-navy` by default, with responsive sizing:

  | Element | Sizes |
  |---------|-------|
  | `h1` | `text-4xl` → `md:text-5xl` → `lg:text-6xl` |
  | `h2` | `text-3xl` → `md:text-4xl` |
  | `h3` | `text-xl` → `md:text-2xl` |

- `<html>` uses `scroll-behavior: smooth`; `<a>` elements transition colors over 200ms.

## Component Classes

Defined in `@layer components` in `src/styles/global.css`. The shared button base is declared
with a **grouped selector** (`.btn, .btn-primary, .btn-secondary, .btn-accent`). Prefer these
over re-typing long utility strings for repeated patterns.

### Buttons

| Class | Description |
|-------|-------------|
| `.btn` | Base: inline-flex, centered, `px-6 py-3`, rounded-lg, semibold, animated |
| `.btn-primary` | Gold background, navy text → lighter gold on hover (the main CTA, e.g. "Get an Estimate") |
| `.btn-secondary` | White background, navy text, 2px navy border → soft background on hover |
| `.btn-accent` | Navy background, white text → darker navy on hover |

### Layout

| Class | Description |
|-------|-------------|
| `.section` | Vertical section padding (`py-16 md:py-24`) |
| `.section-alt` | `.section` + soft background (`ni-bg-soft`) |
| `.container-narrow` | Centered max-width container (`max-w-6xl`) with responsive padding (`px-4 sm:px-6 lg:px-8`) |

Alternating `.section` (white) and `.section-alt` (soft gray) backgrounds give pages visual
rhythm between content blocks. Dark CTA bands use the navy gradient directly.

### Cards

| Class | Description |
|-------|-------------|
| `.card` | White, rounded-xl, `p-6`, subtle `shadow-xs` and `border-ni-border`; on hover the shadow lifts (`hover:shadow-md`) and the border tints gold (`hover:border-ni-gold/30`) |

> The `.card` uses `shadow-xs` deliberately — Tailwind v4 renamed the v3 `shadow-sm` to
> `shadow-xs`, so this preserves the intended subtle shadow. See [development.md](development.md)
> for the full v4 migration notes. (`EquipmentCard` reuses `.card` with `p-0` for full-bleed
> imagery.)

## Animation & Interaction Helpers

| Selector | Purpose |
|----------|---------|
| `.reveal` | Starts faded (`opacity: 0`) and translated down (`translateY(30px)`); transitions over 0.6s |
| `.reveal.visible` | Reveal end state (`opacity: 1`, `translateY(0)`); added by the IntersectionObserver in `BaseLayout.astro` |
| `[x-cloak]` | `display: none !important` — hides Alpine-controlled elements (e.g. the mobile nav panel) until Alpine initializes |

## Icons

Icons are inline SVG strings in `src/components/icons.ts` (Heroicons-style line icons plus a
filled LinkedIn glyph). They use `currentColor` and carry a `text-ni-gold` class, so they
render in brand gold and inherit color where overridden. Adding an icon means exporting a new
SVG string and referencing it from a component (typically `<Fragment set:html={icon} />`) — no
icon font or external library is involved.

## Imagery

Brand and content imagery lives under `public/images/`, organized by category:

- Logo: `logo/novel-logo.png` (header + footer)
- Hero: `hero/` (e.g. `novel-slider1.png`, `experienced.png`, `solutions.png`)
- Projects: `projects/` (one image per portfolio entry in `projects.ts`)
- Equipment: `equipment/` (one image per machine in `equipment.ts`)
- Facility: `facility/novel-yard.png`
- History: `history/history-img.jpg`
- Certifications: `certifications/aisc-cert.png`, `aisc-logo.png`, `wbe-cert.png`
- Partners: `partners/rose-steel.png`
- Plus `services/` and `safety/` category folders
- Favicons / social: `public/favicon-16.png`, `favicon-32.png`, `favicon.ico`,
  `apple-touch-icon.png`, `og-image.png`

See [content.md](content.md) for the full asset and data inventory.
