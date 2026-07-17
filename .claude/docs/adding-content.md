# Adding & editing content

Almost all content is a hardcoded array inside the component that renders it (see
[../app-knowledge/content-data.md](../app-knowledge/content-data.md)). Here are the
common recipes.

## Add a project

1. Add a screenshot to `public/images/work_images/<name>.png`.
2. In `components/works/Works.jsx`, append an object to `portfolioData` copying the
   existing shape (keep the misspelled key **`langages`**):
   ```js
   {
     id: "5",
     tag: "Web Application",
     title: "My New Project",
     img: "/images/work_images/<name>.png",
     imgSmall: "/images/work_images/<name>.png",
     bg: "#F3FAFF",
     langages: "Next.js, Tailwind",
     link: "https://example.com/",
     linkText: "example.com",
     github: "https://github.com/arthastheking113/<repo>",
     githubText: "<repo>",
     description: "One-line description shown in the modal.",
   }
   ```
3. `id` must be unique (it drives the modal lookup). Lint + build.

## Add a skill / logo

1. Add the logo to `public/images/frameworks/<name>.png` (or `.svg`).
2. In `components/skills/Skills.jsx`, add an item to the right group's `items` array:
   ```js
   { img: "/images/frameworks/<name>.png", alt: "<name>", link: "https://..." }
   ```
   Groups are: Languages, Frameworks, Tests, Cloud Infrastructure, Tools. To add a new
   group, push a `{ title, icon: <SomeIcon />, items: [...], bg: "#..." }` object.

## Add a résumé entry

In `components/Resume/ResumeCard.jsx`, add to the `items` of the **Education** or
**Experience** group:
```js
{ date: "JAN 2025 - PRESENT", title: "Role Title", place: "Company", bg: "#EEF5FA" }
```

## Edit contact info

- Sidebar rows: `personalContent` in `components/about/Info.jsx`.
- Contact-section cards: `addressData` in `components/contact/Address.jsx`.
- Update the `tel:` / `mailto:` hrefs too, not just the visible text.

## Edit the About text

Prose lives inline in `components/about/Intro.jsx`. Name/title/résumé button are inline
in `components/about/SidebarInfo.jsx`. The résumé PDF is
`public/images/Lan - Resume.pdf` (replace the file, keep the name — or update the href).

## Update SEO

The title / description / `og:*` / `twitter:*` meta is duplicated in **both**
`components/seo/Seo.jsx` and `pages/_document.js` — change both so they don't drift.
The `keywords` meta exists **only** in `pages/_document.js`.

## Add a whole new section (with nav link)

1. Create `components/<feature>/<Feature>.jsx` using the data-array pattern.
2. In `pages/index.js`, import it and add a `<section>` with `<h3 id="#name">`.
3. Add the menu entry to **both** header files:
   ```js
   { name: "Name", routePath: "#name", icon: <SomeIcon /> }
   ```
   in `components/header/Header.jsx` **and** `components/header/HeaderNavigation.jsx`.
4. **`routePath` must equal the heading `id`, including the `#`.**
5. Lint + build; verify the nav scrolls to it in light+dark and mobile+desktop.

## After any content change

Run `npm run lint` and `npm run build`. Visually check the affected section in both
themes. If you added a section or changed navigation, check **both** the mobile
hamburger and the desktop nav.
