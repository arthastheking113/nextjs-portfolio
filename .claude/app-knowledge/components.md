# Components reference

Every component is a functional component with a default export. Feature folders
live under `components/`. Content-bearing components declare their data as a local
array (see [content-data.md](content-data.md)).

## header/

### `Header.jsx`
Top bar: logo (`next/image`), `DarkMode` + `DarkModeMobile` toggles, and the
**mobile** hamburger menu (`useState` `menuOpen`). Holds a local `headerMenu` array
(About/Resume/Skills/Works/Contact, each with a `react-icons` icon and `routePath`).
On click, calls `ScrollTo(routePath)` (from `utilis/scrollTo`) and closes the menu.
Uses `isActiveLink` + `useRouter().asPath` to mark the active link.

### `HeaderNavigation.jsx`
The **desktop** nav card (`hidden lg:block`). Contains a **duplicate** of the same
`headerMenu` array. Renders horizontal nav buttons that call `ScrollTo(routePath)`.
⚠️ Keep this menu in sync with `Header.jsx`.

## mode/

### `DarkMode.jsx` / `DarkModeMobile.jsx`
Theme toggles (sun/moon icons from `react-icons/fi`) via `useTheme()`. `DarkMode` is
the desktop variant (`hidden lg:flex`); `DarkModeMobile` is the mobile variant
(`lg:hidden`). ⚠️ `DarkMode` also *sets* the theme to `dark` during render if it's
`undefined`/`"system"` — a side-effect-in-render anti-pattern (see
[gotchas.md](gotchas.md) #7). Toggle logic: light↔dark.

## about/

### `Intro.jsx`
"About Me" heading (`id="#home"`) + three hardcoded prose paragraphs. No data array.

### `SidebarInfo.jsx`
Left sidebar card: avatar image, name **"Lan Le"**, title "Software Engineer",
`<Social />`, `<Info />`, and a **Download Resume** button linking to
`/images/Lan - Resume.pdf` (`download` attr). Uses a raw `<img>` for the download
icon (the rest of the app uses `next/image`).

### `Info.jsx`
Sidebar contact rows from `personalContent`: Phone (`tel:4023040329`), Location
(Texas, USA), Email (`mailto:lanle97work@gmail.com`), each with a `react-icons/fa`
icon.

## service/

### `Service.jsx`
"What I do" — maps `serviceData` (5 cards: System Design, Web Development, App
Development, Management, Agentic AI Development) into `.about-box` cards. Each card has an SVG icon
(`/images/icons/...`), title, description, and a light-mode `bg` color; dark mode uses
`transparent`.

## Resume/

### `ResumeCard.jsx`
Maps `resumeData` (two groups: **Education**, **Experience**) into dated timeline
entries. Icons from `react-icons/md`. Dark mode uses transparent bg with a border.

## skills/

### `Skills.jsx`
Maps `skillsData` (5 groups: Languages, Frameworks, Tests, Cloud Infrastructure,
Tools) into rows of framework logos (`/images/frameworks/*`), each an external link.
Group icons from `react-icons`. Light-mode group `bg` vs. dark `#1d1d1d`.

## works/

### `Works.jsx`
The projects grid + modal. Maps `portfolioData` into a **react-masonry-css** grid of
clickable cards; clicking a card sets `singleData` and opens a **react-modal** with
project detail (tag, framework/`langages`, preview link, GitHub link, description,
large image). `Modal.setAppElement("#__next")` at module top. Reads `useTheme()` for
card backgrounds. ⚠️ `portfolioData` has a stray leading comma (index 0 = `undefined`).

## contact/

### `Address.jsx`
Maps `addressData` (Phone / Email / Address cards) with icon images from
`/images/contact/*`. Theme-conditional backgrounds.

### `ContactForm.jsx`
The EmailJS message form (`useRef` on the form, `emailjs.sendForm`). Fields:
`from_name`, `reply_to`, `message`, a hidden `subject`. Shows a spinner while
submitting and a toast on success/error. ⚠️ Hardcoded EmailJS ids and leftover
`console.log`s. Exported as `CommonContact` but imported as `ContactForm`. See
[contact-form-emailjs.md](contact-form-emailjs.md).

## social/

### `Social.jsx`
Maps `socialContent` (GitHub `arthastheking113`, LinkedIn `duy-lan-le-445262163`)
into `.socialbtn` icon links.

## seo/

### `Seo.jsx`
Renders a `next/head` `<Head>` with title/description/OpenGraph/Twitter meta. Mirrors
the meta in `pages/_document.js` — keep both in sync.

## footer/

### `Footer.jsx`
Copyright line with the current year (`new Date().getFullYear()`) linking to LinkedIn.

### `ScrollToTop.jsx`
Floating back-to-top button (`id="btn-back-to-top"`). On `window.onscroll`, toggles
its own visibility based on scroll position; on click, scrolls to top. Manipulates the
DOM directly rather than via React state.

## Hooks/ and utilis/

- `Hooks/UseData.js` — ⚠️ **orphaned & broken** (see [gotchas.md](gotchas.md) #1).
- `utilis/scrollTo.js` — `ScrollTo(id)` → `getElementById(id).scrollIntoView()`.
- `utilis/linkActiveChecker.js` — `isActiveLink(menuPath, routePath)` compares paths
  (stripping trailing `/<digits>`).
