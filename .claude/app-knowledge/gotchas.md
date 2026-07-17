# Gotchas — read before editing

Non-obvious traps and real bugs in this repo. Verified against source on 2026-07-17.
The `qc` agent checks the diff against these; the `developer` agent must avoid them.

## 1. `Hooks/UseData.js` is dead code and will crash if used

```js
import { MyContext } from '../Context/ContextProvider';   // ← no such file
const UseData = () => useContext(MyContext);
```

There is **no `Context/` directory** anywhere in the repo, and `UseData` is imported
**nowhere**. Any component that imports this hook will fail to compile/run. It's
leftover scaffolding. **Options:** delete it, or (only if a task genuinely needs
shared state) create `Context/ContextProvider.jsx` exporting `MyContext` first. Never
wire it into a component as-is.

## 2. The helper folder is `utilis/`, not `utils/`

Real imports look like `import { ScrollTo } from "../../utilis/scrollTo"`. A "helpful"
rename to `utils/` (or an import assuming that spelling) breaks the build. If you ever
rename it, update **every** import: `Header.jsx`, `HeaderNavigation.jsx`.

## 3. Section anchor `id`s literally contain `#`

Headings are written `id="#home"`, `id="#resume"`, `id="#skill"`, `id="#project"`,
`id="#contact"`. Navigation does:

```js
export const ScrollTo = (id) => document.getElementById(id).scrollIntoView();
// called as ScrollTo("#resume") → getElementById("#resume")
```

So the `#` is **part of the element id**, not a URL fragment. It works only because
the menu `routePath` and the heading `id` are the same `#...` string. When adding or
renaming a section, keep `routePath` === `id` (both including the `#`).

## 4. The nav menu is duplicated in two files

`headerMenu` is declared independently in `components/header/Header.jsx` (mobile
hamburger) **and** `components/header/HeaderNavigation.jsx` (desktop bar). They must
stay identical. Change one → change the other.

## 5. `portfolioData` starts with a stray comma

```js
const portfolioData = [,   // ← index 0 is `undefined`
  { id: "1", ... },
  ...
];
```

`.map` / `.find` survive it via optional chaining, but it's a latent bug. Don't
replicate the leading comma when copying the array shape; ideally remove it if you're
already editing the array.

## 6. Misspelled data key `langages`

`portfolioData` entries use `langages` (not `languages`) for the tech-stack field, and
`Works.jsx` reads `singleData?.langages`. Match the existing (misspelled) key when
adding projects, or the modal shows nothing there.

## 7. `DarkMode.jsx` sets state during render

```js
if (theme === undefined || theme === "system") {
  setTheme("dark");   // ← side effect in the render body
}
```

This mutates theme during render — a React anti-pattern that happens to work here.
It's why the app defaults to dark. Don't copy this into new components (use an effect
if you need to default a value).

## 8. SEO meta is defined twice

`components/seo/Seo.jsx` and `pages/_document.js` both emit title/description/OG/
Twitter meta. Change SEO copy in **both** or they drift.

## 9. EmailJS ids hardcoded

Service/template/public keys are inline in `ContactForm.jsx`. The public key is meant
to be public; still prefer `NEXT_PUBLIC_EMAILJS_*` env vars if you refactor. See
[contact-form-emailjs.md](contact-form-emailjs.md).

## 10. Minor smells (don't spread them)

- Leftover `console.log`s in `ContactForm.jsx`.
- A raw `<img>` for the download icon in `SidebarInfo.jsx` (everything else uses
  `next/image`).
- Non-standard Tailwind font-size scale (`text-5xl` = 26px, not the default) — see
  [styling-and-theming.md](styling-and-theming.md).
- `Resume/` folder is capitalized; imports are case-sensitive on Linux/CI even if
  macOS is forgiving — keep the capital `R`.

## 11. `next/image` + SVG requires `dangerouslyAllowSVG`

`next/image` refuses to serve SVG sources (the optimizer returns **400**) unless
`images.dangerouslyAllowSVG` is enabled in `next.config.js`. Several skill logos are
SVGs (`ios.svg`, `docker.svg`, `trpc.svg`, `playwright-logo.svg`), so the config now
sets:

```js
images: {
  dangerouslyAllowSVG: true,
  contentDispositionType: "attachment",
  contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
}
```

This is safe because every SVG is a first-party static asset and the CSP sandbox
blocks any script inside them. If you add an SVG logo, it will work; if you ever
remove this config, the SVG logos silently break (broken image, no build error).

## 12. No tests, no typecheck

The only automated guardrails are `npm run lint` and `npm run build`. Manual visual
verification (both themes, mobile + desktop nav) is required for any UI change.
