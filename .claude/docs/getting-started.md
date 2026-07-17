# Getting started

## Prerequisites

- **Node 24** — required and pinned via `engines.node` in `package.json` and
  `.nvmrc` (run `nvm use` if you use nvm). Older Node majors are rejected by the
  engines field and are discontinued on Vercel.
- **npm** — the package manager. The single lockfile is `package-lock.json`
  (the old `yarn.lock` was removed so Vercel unambiguously uses npm).

## Install

```bash
npm install
```

## Run the dev server

```bash
npm run dev
```

Open http://localhost:3000. The page hot-reloads on save. Everything is a single
page — scroll or use the nav to reach a section.

## Lint

```bash
npm run lint
```

Runs `eslint .` (ESLint 9 flat config in `eslint.config.mjs`, extending
`eslint-config-next/core-web-vitals`). Keep it clean; a new warning is worth fixing
before you hand off. Note: `next lint` was removed in Next 16, and `next build` no
longer runs ESLint — lint is its own step.

## Production build

```bash
npm run build     # emits a standalone build (output: "standalone")
npm run start     # serves the production build locally
```

There is **no test script and no typecheck** — `build` + `lint` + a manual look are
the full verification story.

## Project map (where to look)

- Page assembly: `pages/index.js` (+ `_app.js`, `_document.js`).
- Sections: `components/<feature>/`.
- Content to edit: the data arrays inside each component (see
  [../app-knowledge/content-data.md](../app-knowledge/content-data.md)).
- Styling: `tailwind.config.js`, `styles/globals.css`, `styles/custom.css`.
- Helpers: `utilis/` (note the spelling).

## Before you edit anything

Skim [../app-knowledge/gotchas.md](../app-knowledge/gotchas.md). A handful of
non-obvious traps (a broken hook, a misspelled folder, `#`-in-id anchors, a duplicated
nav menu) will save you a confusing debugging session.
