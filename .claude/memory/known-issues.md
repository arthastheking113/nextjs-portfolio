---
name: known-issues
description: Real gotchas and bugs in the repo that will bite an unaware agent.
metadata:
  type: issue
---

Verified against source on 2026-07-17. Full detail: `../app-knowledge/gotchas.md`.

1. **`Hooks/UseData.js` is dead/broken.** It does
   `import { MyContext } from '../Context/ContextProvider'`, but no `Context/`
   directory exists. The hook is imported nowhere. Using it as-is crashes. Either
   delete it or create the missing context before relying on it.
2. **Helper folder is misspelled `utilis/`** (not `utils`). Imports must match:
   `../../utilis/scrollTo`, `../../utilis/linkActiveChecker`.
3. **Section anchor ids contain a literal `#`** — `<h3 id="#resume">`. `ScrollTo`
   does `getElementById(routePath)` where `routePath` is `#resume`, so the `#` is
   part of the id. Menu `routePath` must equal the section `id` exactly.
4. **Nav menu duplicated** in `Header.jsx` (mobile) and `HeaderNavigation.jsx`
   (desktop). Change both.
5. **`portfolioData` in `Works.jsx` starts with a stray leading comma** (`[,`), so
   index 0 is `undefined`; optional chaining masks it. Don't replicate the typo.
6. **EmailJS ids are hardcoded** in `components/contact/ContactForm.jsx`
   (serviceID/templateID/publicKey). Public key is exposable by design; still, don't
   add new hardcoded secrets — use `NEXT_PUBLIC_*` env vars if config is needed.
7. **`DarkMode.jsx` calls `setTheme` during render** (side effect in render body) —
   a React anti-pattern that works but is fragile; don't copy it into new components.
8. Minor: leftover `console.log`s in `ContactForm.jsx`; a raw `<img>` for the
   download icon in `SidebarInfo.jsx`; spelling `langages` used as a data key in
   `Works.jsx`. Match existing keys when editing, but don't spread the typos to new code.
