# Architecture

## Rendering model

Next.js **16.2.10 Pages Router** (React 18.3.1, Node 24). There is no `app/`
directory, no Server Components, no `getServerSideProps`/`getStaticProps` — the page
is a plain client-rendered React tree. `reactStrictMode` is on. `i18n` is configured
with a single locale (`en`). The build emits a **standalone** server
(`output: "standalone"`) and runs on **Turbopack**.

## Directory layout

```
pages/                     Next.js Pages Router entry points
├── _app.js                Wraps every page: ThemeProvider + ToastContainer
├── _document.js           <html>: Google Fonts, SEO/meta, favicon
├── index.js               THE page — imports & lays out all sections
├── 404.js                 Custom not-found page
└── api/hello.js           Unused sample API route (scaffold)

components/<feature>/      Presentational components, grouped by section
├── about/     Intro.jsx, SidebarInfo.jsx, Info.jsx
├── contact/   ContactForm.jsx, Address.jsx
├── footer/    Footer.jsx, ScrollToTop.jsx
├── header/    Header.jsx, HeaderNavigation.jsx
├── mode/      DarkMode.jsx, DarkModeMobile.jsx
├── Resume/    ResumeCard.jsx          (note capital R)
├── seo/       Seo.jsx
├── service/   Service.jsx
├── skills/    Skills.jsx
├── social/    Social.jsx
└── works/     Works.jsx

utilis/                    Helpers — FOLDER IS MISSPELLED (not "utils")
├── scrollTo.js            ScrollTo(id) → element.scrollIntoView()
└── linkActiveChecker.js   isActiveLink(menuPath, routePath)

Hooks/UseData.js           Orphaned & broken — imports a non-existent Context/

styles/
├── globals.css            @tailwind layers + custom component classes
└── custom.css             Masonry grid, modal overlay, scrollbar styling

public/images/             All assets (avatar, projects, framework logos, resume PDF)
```

## Data flow

There is essentially **no cross-component data flow**. Each component is
self-contained: it declares its own content as a local array/const and renders it.
There is no props drilling for content, no React Context in use (the one hook that
would provide context is broken — see [gotchas.md](gotchas.md)), and no global store.

The only shared runtime state is the **theme**, provided by `next-themes`'
`ThemeProvider` in `pages/_app.js` and read via `useTheme()` in the components that
style conditionally.

Cross-cutting UI state that *is* shared uses the DOM directly rather than React:
- `ScrollToTop.jsx` reads/writes `document.documentElement.scrollTop` and toggles a
  button's visibility via `document.getElementById(...).style`.
- Navigation scrolls via `getElementById(id).scrollIntoView()` in `utilis/scrollTo.js`.

## Third-party runtime dependencies

- **next-themes** — dark/light theme (class strategy).
- **@emailjs/browser** — client-side email send from the contact form.
- **react-toastify** — toast notifications (contact form success/error).
- **react-modal** — project detail modal (`Modal.setAppElement("#__next")`).
- **react-masonry-css** — the projects masonry grid.
- **react-icons** — all iconography.

## Build & output

`npm run build` produces a standalone Next server (Turbopack). No custom webpack
config, no env-var requirements at build time. Lint is a **separate** step
(`npm run lint` → `eslint .`, ESLint 9 flat config via
`eslint-config-next/core-web-vitals`) — Next 16 no longer runs ESLint during the
build. See [../docs/deployment.md](../docs/deployment.md).
