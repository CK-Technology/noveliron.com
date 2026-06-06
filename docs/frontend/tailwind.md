# Tailwind CSS

Styling uses [Tailwind CSS](https://tailwindcss.com) 4.x with the CSS-first
configuration model. There is no `tailwind.config.mjs` — theme and tokens are
declared directly in CSS.

## Setup

Tailwind is integrated through the `@tailwindcss/vite` plugin, registered in
`astro.config.mjs`. The stylesheet entrypoint is `src/styles/global.css`, which
is imported once by `BaseLayout.astro`.

```css
@import "tailwindcss";
```

> Note: Tailwind v4 replaces the v3 `@astrojs/tailwind` integration and the
> `@tailwind base/components/utilities` directives. Upgrading from v3 also
> renamed some defaults — for example `shadow-sm` became `shadow-xs`.

## Theme & Brand Palette

Brand tokens are defined in an `@theme` block. Each `--color-*` variable becomes
a usable utility (e.g. `--color-ni-gold` → `bg-ni-gold`, `text-ni-gold`).

```css
@theme {
  --color-ni-navy: #1B2A4A;
  --color-ni-navy-dark: #0F1D35;
  --color-ni-gold: #D4A832;
  --color-ni-gold-light: #E8C45A;
  --color-ni-gold-dark: #B8922A;
  --color-ni-steel: #4A5568;
  --color-ni-steel-light: #718096;
  --color-ni-bg: #FFFFFF;
  --color-ni-bg-soft: #F7F8FA;
  --color-ni-text: #1F2937;
  --color-ni-text-muted: #6B7280;
  --color-ni-border: #D9E2EC;

  --font-sans: 'Inter', system-ui, sans-serif;
}
```

| Token        | Value     | Use                        |
|--------------|-----------|----------------------------|
| `ni-navy`    | `#1B2A4A` | Primary brand color, headings |
| `ni-gold`    | `#D4A832` | Accent, primary buttons    |
| `ni-steel`   | `#4A5568` | Secondary neutral          |
| `ni-bg-soft` | `#F7F8FA` | Alternating section background |
| `ni-text`    | `#1F2937` | Body text                  |

## Component Classes

Reusable patterns are defined under `@layer components` in `global.css`:

- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-accent` — button variants
- `.section`, `.section-alt` — vertical section spacing (alt adds a soft bg)
- `.container-narrow` — centered max-width content container
- `.card` — bordered, rounded surface with hover elevation

## Base Layer

The `@layer base` block sets smooth scrolling, the Inter font on `body`,
responsive heading sizes, and link transitions.
