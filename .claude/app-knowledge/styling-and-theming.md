# Styling & theming

## Tailwind setup (`tailwind.config.js`)

- **Content globs:** `./pages/**/*` and `./components/**/*` — new component folders
  under these are picked up automatically; anything outside won't be scanned.
- **`darkMode: "class"`** — dark styles activate when a `.dark` class is on `<html>`,
  which `next-themes` toggles.
- **Container:** centered, with custom `screens` (sm/md `100%`, lg `992px`, xl `1280px`).
- **Custom `fontFamily`:** `poppins` (default via `globals.css`) and `robotoSlab`.
  Both fonts are loaded in `pages/_document.js`.
- **Custom `fontSize` scale** — note it's **non-standard**: e.g. `text-4xl` = 25px,
  `text-5xl` = 26px, `text-7xl` = 40px. Don't assume default Tailwind sizes.
- **Custom `colors`** — a large bespoke palette. Frequently used tokens:
  `gray` (#F3F6F6), `gray-lite` (#44566C, the body text color), `color-910`
  (#A6A6A6, dark-mode muted text), plus `color-50`…`color-990`. Prefer these tokens
  over ad-hoc hex where one exists, but inline `[#hex]` values are common in the
  codebase too.
- **Custom `backgroundImage`:** `homeBg`, `homeBg-dark`, `homeTwoBg-dark` map to files
  in `public/images/background/` (`bg.jpg`, `bg-dark.jpg`, `bgtwo.jpg`). `previewBg`
  maps to `/images/preview/previewbg.png` — but that `preview/` folder does **not**
  currently exist, so `previewBg` is a dangling/unused token.
- **`boxShadow.icon`** and default plugins only (`plugins: []`).

## Global CSS (`styles/globals.css`)

- `@tailwind base/components/utilities`.
- `html { @apply font-poppins }` and `scroll-behavior: smooth` (powers the
  anchor-scroll navigation).
- Reusable component classes (use these instead of re-writing utility strings):
  - `.about-box` — the service-card container.
  - `.after-effect` — the underlined section-heading style (used by "About Me").
  - `.socialbtn` — social/icon button.
  - `.resume-btn`, `.fillter-btn` — button styles.
- `#root { overflow: hidden }`.

## Custom CSS (`styles/custom.css`)

- `.ReactModal__Overlay` — dims the backdrop for the project modal.
- `.my-masonry-grid` / `.my-masonry-grid_column` — layout for `react-masonry-css` in
  `Works.jsx` (30px gutters).
- `.no-scrollbar`, `.scrollbarLight`, `.scrollbarDark` — scrollbar styling.
- Some `.slick-*` / `.swiper-*` rules exist but the corresponding carousels aren't
  currently used.

## Theming with next-themes

- `ThemeProvider attribute="class"` wraps the app in `pages/_app.js`.
- Components read the theme with `const { theme } = useTheme()`.
- **The dark test used throughout is:**
  ```js
  theme === "dark" || theme === undefined
  ```
  `next-themes` returns `undefined` on the very first (server/first-paint) render;
  the app treats that as dark. **Match this exact expression** for any new
  theme-conditional style, or the first paint will flash the wrong colors.
- Many components apply a light-mode `bg` (from their data) and switch to
  `transparent` or a dark hex in dark mode via an inline `style={{ background: ... }}`.
- Toggling is done in `mode/DarkMode.jsx` (desktop) and `mode/DarkModeMobile.jsx`
  (mobile). `DarkMode.jsx` force-defaults an undefined/system theme to `dark`
  (see [gotchas.md](gotchas.md) #7).

## Practical rules for changes

- Reuse existing tokens/classes; keep utility strings inline (that's the house style).
- Always design for **both** themes — check the `theme === undefined` (first-paint =
  dark) case, not just an explicit light/dark toggle.
- Remember the **non-standard font-size scale** when picking `text-*`.
