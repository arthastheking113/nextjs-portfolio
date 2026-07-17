---
name: conventions
description: Coding patterns to match in every change to this repo.
metadata:
  type: convention
---

- **Component shape:** `const X = () => { ... }; export default X;`, one feature folder
  under `components/<feature>/`, `.jsx` extension.
- **Content = hardcoded data arrays** declared at the top of each component and mapped
  in JSX. Edit the array to change content; don't add a data layer. See [[data-locations]].
- **Styling = inline Tailwind utilities**, using the custom palette/scale in
  `tailwind.config.js` and shared component classes in `styles/globals.css`
  (`about-box`, `after-effect`, `socialbtn`, `resume-btn`, `fillter-btn`).
- **Images:** `next/image` with explicit `width`/`height`; `src` under `/images/...`.
- **Theming:** `useTheme()` from `next-themes`; **dark = `theme === "dark" ||
  theme === undefined`** (undefined on first render is coerced to dark). Match exactly.
- **Helper imports use the misspelled folder `utilis/`** (e.g.
  `../../utilis/scrollTo`). See [[known-issues]].
- Don't add TypeScript, a state manager, a router migration, or heavy deps without the
  user asking.

Fuller version: `../docs/conventions.md`.
