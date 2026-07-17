---
name: data-locations
description: Which component data array holds which piece of site content.
metadata:
  type: reference
---

All site content is a hardcoded array inside a component. To edit content, edit the
array — there is no CMS or JSON source.

| Content                     | File                                          | Array            |
|-----------------------------|-----------------------------------------------|------------------|
| "What I do" service cards   | `components/service/Service.jsx`              | `serviceData`    |
| Resume: education/experience| `components/Resume/ResumeCard.jsx`            | `resumeData`     |
| Skills (grouped logos)      | `components/skills/Skills.jsx`                | `skillsData`     |
| Projects / portfolio        | `components/works/Works.jsx`                  | `portfolioData`  |
| Sidebar contact rows        | `components/about/Info.jsx`                    | `personalContent`|
| Contact section cards       | `components/contact/Address.jsx`              | `addressData`    |
| Social links                | `components/social/Social.jsx`                | `socialContent`  |
| Nav menu (BOTH files!)      | `components/header/Header.jsx` + `HeaderNavigation.jsx` | `headerMenu` |
| About paragraphs (prose)    | `components/about/Intro.jsx`                   | inline JSX       |
| Name / title / résumé PDF   | `components/about/SidebarInfo.jsx`             | inline JSX       |
| SEO title/description/meta  | `components/seo/Seo.jsx` + `pages/_document.js`| inline           |

Notes:
- The nav `headerMenu` is **duplicated** in two files — update both. See [[known-issues]].
- Résumé PDF served at `public/images/Lan - Resume.pdf` (note the spaces in the name).
- Project images live in `public/images/work_images/`; framework logos in
  `public/images/frameworks/`.

Full breakdown: `../app-knowledge/content-data.md`.
