# Content & data

There is **no CMS, database, JSON, or API** behind the content. Every piece of text,
link, and image reference is a JavaScript literal declared inside the component that
renders it. **Editing content = editing that array (or inline JSX).**

## Where each thing lives

| Content | File | Symbol |
|---|---|---|
| Service / "What I do" cards | `components/service/Service.jsx` | `serviceData` |
| Résumé (Education + Experience) | `components/Resume/ResumeCard.jsx` | `resumeData` |
| Skills groups + logos | `components/skills/Skills.jsx` | `skillsData` |
| Projects | `components/works/Works.jsx` | `portfolioData` |
| Sidebar contact rows | `components/about/Info.jsx` | `personalContent` |
| Contact section cards | `components/contact/Address.jsx` | `addressData` |
| Social links | `components/social/Social.jsx` | `socialContent` |
| Nav menu (×2 files) | `components/header/Header.jsx`, `HeaderNavigation.jsx` | `headerMenu` |
| About paragraphs | `components/about/Intro.jsx` | inline JSX |
| Name/title/résumé link | `components/about/SidebarInfo.jsx` | inline JSX |
| SEO meta | `components/seo/Seo.jsx`, `pages/_document.js` | inline |

## Data-shape notes

- **`serviceData`**: `{ icon (svg path), title, des, color, bg }`.
- **`resumeData`**: `[{ title, icon, items: [{ date, title, place, bg, id? }] }]`.
  Two groups: Education (1 entry), Experience (5 entries).
- **`skillsData`**: `[{ title, icon (JSX), items: [{ img, alt, link }], bg }]`.
  Groups: Languages, Frameworks, Tests, Cloud Infrastructure, Tools.
- **`portfolioData`**: `{ id, tag, title, img, imgSmall, bg, client?, langages,
  link, linkText, github, githubText, description }`. ⚠️ Array starts with a stray
  `,` so `[0]` is `undefined`; the key for tech stack is misspelled **`langages`**.
- **`personalContent` / `addressData`**: contact rows/cards with `icon`, `name`/
  `title`, and JSX `meta`/`info` (phone `402 304 0329`, email `lanle97work@gmail.com`,
  location Texas, USA).
- **`socialContent`**: `{ link, icon (JSX), iconClass }`.
- **`headerMenu`**: `{ name, routePath ("#..."), icon (JSX) }`. Duplicated across the
  two header files.

## Assets

Images live under `public/images/`:
- `about/avatar.jpg` — sidebar avatar (also the SEO/OG image).
- `work_images/*` — project screenshots referenced by `portfolioData`.
- `frameworks/*` — skill logos referenced by `skillsData`.
- `icons/*` — service card icons.
- `contact/*` — contact card icons.
- `logo/*`, `download.png`, `background/*`.
- `Lan - Resume.pdf` — the downloadable résumé (filename contains spaces).

When adding content that needs an image, drop the file under the right
`public/images/...` subfolder and reference it by absolute path (`/images/...`).

## How to edit content safely

- Copy the shape of an existing array entry exactly (same keys, including the
  misspelled `langages`).
- If you add a nav-linked section, update **both** header files and match the
  `id`/`routePath` (see [gotchas.md](gotchas.md) #3, #4).
- Procedure with examples: [../docs/adding-content.md](../docs/adding-content.md).
