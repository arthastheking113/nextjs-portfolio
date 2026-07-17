# Deployment

The site is served at **https://lanle.me**. It was bootstrapped from
`create-next-app` and is Vercel-friendly, but is configured for a standalone build so
it can run anywhere Node runs.

## Build

```bash
npm run build     # produces .next/ with a standalone server bundle
npm run start     # serve the production build locally to smoke-test
```

`next.config.js` sets `output: "standalone"`, so `npm run build` also emits a
self-contained server under `.next/standalone/` (plus copy `.next/static` and
`public/` alongside it when deploying to a bare Node host).

## Node version (Vercel)

- **Node 24 is required.** It is pinned via `engines.node: "24.x"` in `package.json`
  and `.nvmrc`. Vercel reads `engines.node`, **and** you should set **Node.js Version
  → 24.x** in the Vercel dashboard (Project → Settings → Build & Deployment). Older
  majors (18.x) are discontinued on Vercel and will fail the build with
  *"Found invalid or discontinued Node.js Version."*
- **Package manager:** npm, single lockfile `package-lock.json`. The old `yarn.lock`
  was removed so Vercel unambiguously uses npm (two lockfiles risked Vercel building
  the wrong versions).

## No build-time configuration required

- No environment variables are required to build or run. The contact form's EmailJS
  ids are currently hardcoded in `components/contact/ContactForm.jsx` (the public key
  is meant to be public). If you migrate them to env vars, use `NEXT_PUBLIC_EMAILJS_*`
  and set them in the host's env / `.env.local` — and document it here.
- `i18n` is configured with a single locale (`en`).

## Deploy options

- **Vercel** (simplest): connect the GitHub repo `arthastheking113/nextjs-portfolio`;
  Vercel auto-detects Next.js. Push to the default branch to deploy.
- **Any Node host / container**: run `npm run build`, then run the standalone server
  (`node .next/standalone/server.js`) with `.next/static` and `public/` in place.

## Pre-deploy checklist

1. `npm run lint` — clean.
2. `npm run build` — succeeds.
3. `npm run start` and smoke-test locally: all sections render, dark/light toggle
   works, nav scrolls (mobile + desktop), project modal opens, contact form submits.
4. Confirm any content/SEO edits are reflected and consistent across `Seo.jsx` and
   `_document.js`.
5. Confirm no secrets were newly hardcoded and no `.env*` files are committed
   (`.gitignore` already excludes `.env*.local`).

## Notes

- `git status` at repo root should be clean of build artifacts — `.next/`, `/out/`,
  `/build`, `node_modules/` are gitignored.
- There is currently a stray untracked `lan-le-resume.md` at repo root (a resume draft)
  — unrelated to the app build; don't ship it as site content unless asked.
