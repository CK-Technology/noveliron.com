# Alpine.js

[Alpine.js](https://alpinejs.dev) 3.x provides the small amount of client-side
interactivity the site needs. It is intentionally minimal — Astro renders
static HTML, and Alpine adds behavior only where required.

## Loading

Alpine is loaded from a CDN in `BaseLayout.astro`:

```html
<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
```

The `@types/alpinejs` dev dependency provides editor type support; it does not
bundle Alpine into the build.

## Usage

Alpine directives are used inline in components, primarily:

- **Mobile navigation** in `Header.astro` — a toggle (`x-data`, `x-show`,
  `@click`) opens and closes the mobile menu.
- **Form interactions** in `ContactForm.astro`.

## FOUC Prevention

Elements that should stay hidden until Alpine initializes use `x-cloak`. The
matching rule lives in `global.css`:

```css
[x-cloak] {
  display: none !important;
}
```

## When to Reach for Alpine

Prefer plain HTML/CSS first. Use Alpine only for stateful UI that must respond
to user input on the client (toggles, disclosure, simple form state). Anything
that can be expressed statically should stay in Astro markup.
