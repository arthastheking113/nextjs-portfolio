# Conventions

Follow these so a diff reads like the code around it. Deeper rationale lives in
[../app-knowledge/](../app-knowledge/README.md).

## Language & framework

- **JavaScript + JSX only.** No TypeScript. `.jsx` for components, `.js` for
  pages/helpers.
- **Next.js Pages Router.** Pages go in `pages/`. No `app/` directory, no Server
  Components, no data-fetching functions — the site is client-rendered static content.

## Components

- Functional components: `const Name = () => { ... }` with `export default Name`.
- One **feature folder** per section under `components/<feature>/`. Component files are
  PascalCase; the `Resume/` folder is capitalized (keep it).
- Declare content as a **local data array** at the top of the component and `.map` it
  in JSX. This is the core pattern — don't add props drilling, JSON files, or a data
  layer for content.

## Styling

- **Inline Tailwind utility classes** are the house style — keep them inline rather
  than extracting to CSS, except for the shared classes already in
  `styles/globals.css` (`about-box`, `after-effect`, `socialbtn`, `resume-btn`,
  `fillter-btn`), which you should reuse.
- Use the **custom palette/scale** in `tailwind.config.js`. Remember the **font-size
  scale is non-standard** (e.g. `text-5xl` = 26px). Inline `[#hex]` values are common
  and acceptable, but prefer a named token when one fits.

## Theming (always design for both)

- Read theme via `const { theme } = useTheme()` (`next-themes`).
- Dark is the expression **`theme === "dark" || theme === undefined`** — copy it
  verbatim for conditional styles (undefined = first paint = dark).
- Every visual change must be checked in **light and dark**.

## Images

- Use **`next/image`** with explicit `width`/`height` and a `/images/...` path. Put
  new assets under the matching `public/images/<subfolder>/`.

## Imports

- Helper folder is **`utilis/`** (misspelled). Match it exactly.
- Do **not** import `Hooks/UseData.js` — it's broken (see
  [../app-knowledge/gotchas.md](../app-knowledge/gotchas.md)).

## Navigation & sections

- A nav-linked section needs a heading whose `id` **equals** its menu `routePath`,
  with the `#` as part of the id (e.g. `id="#skill"`). The four content sections use
  `<h3>`; the About heading is an `<h2>` — the id↔routePath match is what matters,
  not the tag level.
- The nav `headerMenu` array is **duplicated** in `Header.jsx` and
  `HeaderNavigation.jsx` — update both.

## Scope discipline

- Keep changes minimal and in-scope. Don't introduce TypeScript, a router migration,
  a state manager, a CMS, or heavy dependencies unless the user explicitly asks.
- If you fix a documented gotcha, update the docs/memory that describe it in the same
  change.

## Housekeeping

- Don't add `console.log`s (there are a few legacy ones; don't add more).
- Match existing (even misspelled) data keys like `langages` so the UI keeps working,
  but don't introduce new typos.
