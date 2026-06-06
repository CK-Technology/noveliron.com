# Getting Started

## Prerequisites

- **Node.js** 18.20.8+ / 20.3.0+ / 22+ (required by Astro 6)
- **pnpm** — the project's package manager

## Install

```bash
pnpm install
```

`esbuild` and `sharp` are allowed to run their install scripts via the
`onlyBuiltDependencies` setting in `package.json`.

## Run the Dev Server

```bash
pnpm dev
```

The dev server starts at `http://localhost:4321` with hot module reloading.

## Build

```bash
pnpm build
```

Outputs the static site to `dist/`. The build pre-renders every route and emits
hashed CSS assets.

## Preview a Production Build

```bash
pnpm preview
```

Serves the contents of `dist/` locally so you can verify the production output
before deploying.

## Scripts Reference

| Script         | Command          | Purpose                          |
|----------------|------------------|----------------------------------|
| `pnpm dev`     | `astro dev`      | Local development with hot reload |
| `pnpm build`   | `astro build`    | Production static build           |
| `pnpm preview` | `astro preview`  | Serve the built site locally      |
| `pnpm astro`   | `astro`          | Run the Astro CLI directly        |
