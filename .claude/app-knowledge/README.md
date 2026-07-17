# App Knowledge — lan-le-portfolio

The technical encyclopedia for this codebase: how it's built and how each piece
works. This is reference material ("how does *X* work?"). For procedures ("how do I
*do* X?") see [`../docs/`](../docs/README.md); for quick durable facts see
[`../memory/MEMORY.md`](../memory/MEMORY.md).

## Contents

| File | What it covers |
|------|----------------|
| [overview.md](overview.md) | What the site is, its scope, and top-level shape. |
| [architecture.md](architecture.md) | Rendering model, directory layout, data flow, build output. |
| [page-composition.md](page-composition.md) | How `pages/` and `index.js` assemble the single page. |
| [components.md](components.md) | Every component, what it renders, and its data. |
| [content-data.md](content-data.md) | The hardcoded data arrays and how to edit content. |
| [styling-and-theming.md](styling-and-theming.md) | Tailwind config, custom classes, dark mode. |
| [contact-form-emailjs.md](contact-form-emailjs.md) | The EmailJS contact flow and its config. |
| [gotchas.md](gotchas.md) | Bugs and non-obvious traps — read before editing. |

## The 30-second model

A single scrolling page (`pages/index.js`) composed of ~13 presentational
components, each owning its content as a hardcoded array. Theming via `next-themes`
(class-based dark mode). Styling via Tailwind utilities + a small custom CSS layer.
The only interactivity: a dark-mode toggle, a project modal, anchor-scroll
navigation, a back-to-top button, and a client-side EmailJS contact form. No backend,
no database, no tests, no TypeScript.
