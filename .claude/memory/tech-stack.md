---
name: tech-stack
description: Framework and library versions, plus the hard Pages-Router constraint.
metadata:
  type: reference
---

- **Next.js 16.2.10**, **Pages Router** (`pages/`) — NOT the App Router. Do not add an
  `app/` directory or Server Components. Builds/dev run on **Turbopack**.
- **React 18.3.1**, JavaScript + JSX only. **No TypeScript** in this project.
- **Node 24** is required and pinned (`engines.node: "24.x"` in `package.json`,
  plus `.nvmrc`). Vercel reads `engines.node`; also set Node 24.x in the Vercel
  dashboard (Project → Settings).
- **Tailwind CSS 3.2**, `darkMode: "class"`, custom palette + font scale in
  `tailwind.config.js`.
- **next-themes** for theming (class strategy). **@emailjs/browser** for the contact
  form (client-side). UI: `react-icons`, `react-toastify`, `react-modal`,
  `react-masonry-css`.
- `next.config.js`: `i18n` locales `["en"]`, `reactStrictMode: true`,
  `output: "standalone"`, and `images.dangerouslyAllowSVG` (for SVG logos).
- Scripts: `dev`, `build`, `start`, `lint`. **No test script, no typecheck.**
  Lint is **ESLint 9 flat config** (`eslint.config.mjs` importing
  `eslint-config-next/core-web-vitals`); the `lint` script is `eslint .`
  (Next 16 removed `next lint`).
- Package manager is **npm** — single lockfile `package-lock.json` (the old
  `yarn.lock` was removed to keep Vercel's package-manager detection unambiguous).

Verification bar is therefore: `npm run build` succeeds + `npm run lint` clean +
manual visual check. See [[workflow]] and [[conventions]].
