# Project Structure

```
noveliron.com/
├── src/
│   ├── pages/                  # File-based routes
│   │   ├── index.astro         # Homepage
│   │   ├── about.astro
│   │   ├── careers.astro
│   │   ├── contact.astro
│   │   ├── facilities.astro
│   │   ├── leadership.astro
│   │   ├── projects.astro
│   │   ├── safety.astro
│   │   └── services/           # Services overview + 5 sub-pages
│   ├── components/             # Reusable Astro components + icons.ts
│   ├── layouts/
│   │   └── BaseLayout.astro     # Shared document shell
│   ├── data/
│   │   ├── projects.ts          # Project portfolio data
│   │   └── equipment.ts         # Facility equipment data
│   ├── styles/
│   │   └── global.css           # Tailwind @import, @theme, component layers
│   └── env.d.ts
├── public/
│   └── images/                  # Served as-is (hero, projects, equipment, ...)
├── assets/                      # Source imagery
├── docs/                        # This documentation tree
├── astro.config.mjs             # Site URL + Tailwind Vite plugin
├── tsconfig.json                # Strict TS config + path aliases
├── package.json
├── README.md                    # Project overview
├── SECURITY.md                  # Vulnerability reporting policy
└── LICENSE                      # Proprietary, all rights reserved
```

## Conventions

### Routing
Routes are file-based. A file at `src/pages/foo.astro` serves `/foo/`. Nested
folders map to nested paths — `src/pages/services/estimating.astro` serves
`/services/estimating/`.

### Path Aliases
`tsconfig.json` defines aliases for clean imports:

| Alias           | Resolves to        |
|-----------------|--------------------|
| `@/*`           | `src/*`            |
| `@components/*` | `src/components/*` |
| `@layouts/*`    | `src/layouts/*`    |
| `@data/*`       | `src/data/*`       |

### Images
- `public/images/` is served at `/images/...` without processing.
- `assets/` holds source imagery and is not served directly.

### Styling
All global styling, the brand palette (`@theme`), and reusable component
classes live in `src/styles/global.css`, imported once by `BaseLayout.astro`.
There is no `tailwind.config.mjs` — Tailwind v4 is configured in CSS.
