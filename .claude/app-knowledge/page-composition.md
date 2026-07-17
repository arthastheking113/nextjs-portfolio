# Page composition

## `pages/_app.js`

Wraps every page. Renders a `react-toastify` `<ToastContainer>` (top-right,
2s autoclose) and a `next-themes` `<ThemeProvider attribute="class">` around
`<Component />`. Imports the global stylesheets (`styles/globals.css`,
`styles/custom.css`). This is where theming and toasts are made available app-wide.

## `pages/_document.js`

Custom `<Html lang="en">` document. Loads Google Fonts (**Poppins** + **Roboto
Slab**) via a stylesheet `<link>`, sets the `<title>`, SEO/OpenGraph/Twitter meta,
keywords, viewport, and favicon. Note: the same title/description/image meta is also
emitted by `components/seo/Seo.jsx` on the page itself — **if you change SEO text,
change both places** to keep them consistent.

## `pages/index.js` — the whole page

`HomePage` is a single component that imports every section and lays them out in a
12-column grid. Structure:

```
<section> (full-page background, dark-mode bg swap)
  <Seo />                         ← per-page <Head> meta
  <Header />                      ← logo, theme toggle, mobile nav
  <div grid grid-cols-12>
    <div col-span-4 (sticky)>     ← left column, desktop
      <SidebarInfo />             ← avatar, name, contacts, socials, résumé button
    <div col-span-8>              ← right column: the content card
      <HeaderNavigation />        ← desktop nav (hidden on mobile)
      <div rounded card>
        <Intro />                 ← About Me
        <section id-less>  <Service />   under "What I do!"
        <section>  h3 id="#resume"  <ResumeCard />
        <section>  h3 id="#skill"   <Skills />
        <section>  h3 id="#project" <Works />
        <section>  h3 id="#contact" <Address /> + <ContactForm />
        <Footer />
  <ScrollToTop />                 ← floating back-to-top button
```

### Section anchors

Headings carry ids used for anchor navigation: `#home` (in `Intro.jsx`), `#resume`,
`#skill`, `#project`, `#contact`. **The `#` is part of the literal `id` string**
(e.g. `id="#resume"`), because navigation calls `getElementById("#resume")`. See
[gotchas.md](gotchas.md) #3. The "What I do" block has no id (it isn't a nav target).

### Adding a section

1. Create `components/<feature>/<Feature>.jsx`.
2. Import it in `index.js` and wrap it in a `<section>` with an `<h3 id="#name">`.
3. Add `{ name, routePath: "#name", icon }` to `headerMenu` in **both**
   `components/header/Header.jsx` and `components/header/HeaderNavigation.jsx`.
4. Keep `routePath` === the heading `id`. See
   [../docs/adding-content.md](../docs/adding-content.md).

## `pages/404.js`

Standalone not-found page: renders `<Seo />` plus a full-screen dark background,
a "404!" heading, and a "Back To Home" `next/link` to `/`.

## `pages/api/hello.js`

Default `create-next-app` sample route returning `{ name: 'John Doe' }`. **Unused** —
safe to ignore or delete; nothing calls it.
