# Data & Components

Structured content is stored as typed TypeScript modules in `src/data/` and
rendered by components in `src/components/`. This keeps copy and imagery
separate from layout.

## Data Models

### Projects — `src/data/projects.ts`

Project portfolio entries. Rendered as a grid of `ProjectCard` components on the
Projects page:

![Projects page](../assets/screenshots/projects.png)

The data model:

```ts
interface Project {
  name: string;       // e.g. "Northeastern University"
  location: string;   // e.g. "Boston, MA"
  image: string;      // path under /images/projects/
  featured?: boolean; // surfaced on the homepage
}
```

### Equipment — `src/data/equipment.ts`

Facility equipment shown on the Facilities page via `EquipmentCard`:

![Facilities page](../assets/screenshots/facilities.png)

The data model:

```ts
interface Equipment {
  name: string;        // e.g. "CNC Burning System"
  description: string;
  image: string;       // path under /images/equipment/
}
```

To add or edit portfolio/equipment content, update these files — no markup
changes are needed. Cards iterate over the exported arrays.

## Component Catalog

| Component             | Consumes        | Used on                       |
|-----------------------|-----------------|-------------------------------|
| `Header.astro`        | —               | Every page (via layout)       |
| `Footer.astro`        | —               | Every page (via layout)       |
| `Hero.astro`          | props           | Most pages                    |
| `ServiceCard.astro`   | props           | Services pages, homepage      |
| `ProjectCard.astro`   | `projects.ts`   | Projects page, homepage       |
| `EquipmentCard.astro` | `equipment.ts`  | Facilities page               |
| `FeatureGrid.astro`   | props           | Various                       |
| `StatsBar.astro`      | props           | Homepage, About, Facilities   |
| `TestimonialBlock.astro` | props        | Homepage                      |
| `CTASection.astro`    | props           | Most pages                    |
| `ContactForm.astro`   | Formspree       | Contact page                  |
| `icons.ts`            | —               | Imported by other components  |

## Icons

`src/components/icons.ts` exports an inline SVG icon set (construction and
contact themed) used across cards and sections. Icons render inline, so they
inherit color via `currentColor` and Tailwind text utilities.

## Images

- Referenced images resolve from `public/images/...` and are served as-is.
- Keep source/original imagery in `assets/`; only files needed at runtime
  belong in `public/`.
