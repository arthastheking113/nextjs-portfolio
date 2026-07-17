# Overview

## What it is

`lan-le-portfolio` is a **single-page personal portfolio** for Lan Le, a
Software Engineer. It presents, top to bottom:

1. **Header / nav** — logo, theme toggle, and section navigation.
2. **Sidebar** — avatar, name, title, contact quick-facts, socials, résumé download.
3. **About** — three intro paragraphs.
4. **What I do** — five service cards (System Design, Web, App, Management, Agentic AI Development).
5. **Résumé** — Education + Experience timelines.
6. **Skills** — grouped tech logos (Languages, Frameworks, Tests, Cloud, Tools).
7. **Projects** — portfolio cards that open a detail modal.
8. **Contact** — phone/email/address cards + an EmailJS message form.
9. **Footer** + a floating back-to-top button.

## Scope and intent

It is intentionally a **static marketing/CV site**. There is:

- **No backend / API** you own (the one API route, `pages/api/hello.js`, is unused
  scaffold). Email sending is delegated to the third-party EmailJS service, entirely
  client-side.
- **No database or CMS.** Every piece of content is a JavaScript literal inside the
  component that renders it.
- **No auth, no user state, no routing beyond the single page** (navigation is
  in-page anchor scrolling) plus a `404` page.
- **No tests and no TypeScript.**

The guiding principle for changes: keep it simple. Most requests reduce to "edit a
hardcoded array" or "add/adjust a Tailwind class." Reach for new infrastructure only
when the user explicitly asks.

## Deployment target

Built with `output: "standalone"` and served at **https://lanle.me** (originally
bootstrapped from `create-next-app`; Vercel-friendly). See
[../docs/deployment.md](../docs/deployment.md).
