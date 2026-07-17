# CLAUDE.md

Guidance for Claude Code (and any agent) working in this repository. Claude Code
loads this file automatically at the start of every session — keep it accurate.

## What this is

`lan-le-portfolio` — a single-page personal portfolio website for **Lan Le**,
a Software Engineer. It is a static-content marketing/CV site: one scrolling page
with About, Resume, Skills, Projects, and Contact sections. There is no database,
no CMS, and no authenticated backend. All content is hardcoded in React components.

- **Live site:** https://lanle.me
- **Repo:** https://github.com/arthastheking113/nextjs-portfolio

## Stack (exact versions in `package.json`)

- **Next.js 16.2.10** using the **Pages Router** (`pages/`), _not_ the App Router.
  Builds/dev use **Turbopack**. Requires **Node 24** (pinned via `engines.node` in
  `package.json` + `.nvmrc`).
- **React 18.3.1**, JavaScript + JSX only (no TypeScript).
- **Tailwind CSS 3.2** with `darkMode: "class"` and a custom palette/scale.
- **next-themes** for dark/light theming (class strategy). The app forces dark by
  default via `components/mode/DarkMode.jsx`, not via a `defaultTheme` prop.
- **@emailjs/browser** for the contact form (client-side email, no server).
- UI libs: `react-icons`, `react-toastify`, `react-modal`, `react-masonry-css`.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build (output: "standalone")
npm run start    # serve the production build
npm run lint     # eslint . (ESLint 9 flat config via eslint-config-next)
```

There is **no test suite**. "Verification" means `npm run build` succeeds,
`npm run lint` is clean (currently 0 errors / 2 warnings), and the page renders
correctly. Note: Next 16 no longer runs ESLint during `next build`, so lint is a
separate step.

## How the code is organized

- `pages/` — `_app.js` (ThemeProvider + ToastContainer), `_document.js` (fonts +
  SEO meta), `index.js` (composes every section), `404.js`, `api/hello.js` (unused
  scaffold).
- `components/<feature>/` — one folder per section; each component holds its own
  hardcoded data array (e.g. `Works.jsx` → `portfolioData`, `Skills.jsx` →
  `skillsData`). **To change site content, edit these arrays.**
- `utilis/` — helper functions. **Note the spelling: `utilis`, not `utils`.**
- `Hooks/` — `UseData.js` only, and it is **broken/orphaned** (see gotchas).
- `styles/` — `globals.css` (Tailwind layers + component classes) and
  `custom.css` (masonry grid, modal, scrollbars).
- `public/images/` — all assets (avatar, project shots, framework logos, resume PDF).

## Non-obvious gotchas — read before editing

1. **`Hooks/UseData.js` is dead code.** It imports `../Context/ContextProvider`,
   which does not exist. Importing/using this hook will crash. Delete it or build
   the missing context — do not wire it into components as-is.
2. **The folder is `utilis/` (misspelled).** Imports must match exactly:
   `../../utilis/scrollTo`.
3. **Section anchors literally contain `#` in the `id`** — e.g.
   `<h3 id="#resume">`. `ScrollTo(routePath)` calls `getElementById("#resume")`,
   so the `#` is part of the id string, not a URL fragment. Keep menu `routePath`
   and section `id` values identical when adding sections.
4. **Content is duplicated across `Header.jsx` and `HeaderNavigation.jsx`** — the
   nav menu array exists in both (mobile vs. desktop). Update both.
5. **Theme-conditional styling pattern:** components treat
   `theme === "dark" || theme === undefined` as dark. `next-themes` returns
   `undefined` on the first render, so undefined is intentionally coerced to dark.
6. **EmailJS keys are hardcoded** in `components/contact/ContactForm.jsx`. The
   public key is safe to expose by design, but service/template ids live in source.
7. `portfolioData` in `Works.jsx` starts with a stray leading comma (`[,`), so
   index 0 is `undefined`; optional chaining hides it. Don't copy the typo.

Full detail lives in `.claude/app-knowledge/gotchas.md`.

## Conventions

- Match the surrounding style: functional components, default export, feature
  folders, Tailwind utility classes inline, data arrays at the top of the component.
- Use `next/image` for images (existing pattern), not raw `<img>`.
- Keep everything client-renderable; this site ships as static/standalone output.
- Don't introduce TypeScript, a state manager, or a data layer unless asked — the
  project is deliberately simple.

## The agent workflow for this repo

This repo defines three specialized subagents in `.claude/agents/`:

- **planner** — read-only; turns a request into a grounded, step-by-step plan.
- **developer** — implements changes following the conventions above.
- **qc** — verifies changes (build/lint/convention/gotcha checks) before done.

A typical non-trivial change flows **planner → developer → qc**. See
`.claude/docs/agent-workflow.md`.

## Where to find more

- `.claude/README.md` — map of the whole `.claude/` setup.
- `.claude/app-knowledge/` — deep technical reference (architecture, components, data).
- `.claude/docs/` — operational playbooks (setup, deploy, conventions, workflow).
- `.claude/memory/` — durable, evolving facts for agents (start at `MEMORY.md`).
