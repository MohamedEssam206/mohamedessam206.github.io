# Design System — Portfolio Redesign

## Business Analysis
- **Problem:** The portfolio uses a generic "dark + indigo/purple gradient" look that reads as a template.
  Hard-coded colors, sizes and spacing are scattered across `style.css`; there is no shared design language.
- **Goal:** A world-class, consistent visual identity driven by a documented design system
  (tokens → components → page), bilingual (EN / AR-RTL), light + dark themes.
- **Expected behavior:** Every existing feature keeps working — i18n, typing effect, project filters,
  gallery lightbox, mobile nav, scroll reveal, back-to-top.
- **Edge cases:** RTL layout, long Arabic strings, mobile ≤ 375px, keyboard-only users,
  `prefers-reduced-motion`, `prefers-color-scheme`, no-JS / blocked `localStorage`.

## Technical Analysis
- **Affected files:** `index.html`, `css/style.css`, `js/script.js`.
- **New files:** `css/tokens.css` (design tokens), `design-system.html` (living style guide),
  `DESIGN-SYSTEM.md` (usage docs), `Changelog.md`.
- **No backend / DB / API changes. No migrations.**
- **Risks:** Breaking JS hooks (IDs, `data-i18n` keys, class names used by JS:
  `.reveal`, `.filter-btn`, `.project-cover`, `.nav-links.open`, `.lightbox.open`, `.back-to-top.visible`).
  → All preserved.
- **Dependencies:** Google Fonts (Geist, Geist Mono, IBM Plex Sans Arabic) with system fallbacks.

## Architecture
Three token layers (no build step, plain CSS custom properties):
1. **Primitives** — raw palette, type scale, spacing scale, radii, durations.
2. **Semantic** — `--color-bg`, `--color-fg-muted`, `--color-accent`… switched per theme.
3. **Component** — buttons, chips, cards, nav, section headers consume semantic tokens only.

## Performance Analysis
- Two parallel `<link>` stylesheets (no `@import` waterfall), fonts via `preconnect` + `display=swap`.
- Theme applied before first paint by a tiny inline script (no flash of wrong theme).
- Replaced animated full-screen blurred glows (costly `filter: blur(90px)` on fixed layers)
  with a static CSS gradient + grid background.
- Images keep `loading="lazy"`; covers get fixed aspect-ratio → no layout shift (CLS).
- Scroll handlers merged into one `requestAnimationFrame`-throttled, passive listener.

## Execution Plan
- [x] Analyze current implementation
- [x] Build `css/tokens.css` (primitives + semantic, light/dark)
- [x] Rewrite `css/style.css` on tokens (base, components, sections, RTL, responsive, motion)
- [x] Update `index.html` (fonts, meta/OG, theme toggle, SVG icons, structure tweaks)
- [x] Update `js/script.js` (theme toggle, throttled scroll, a11y in lightbox)
- [x] Create `design-system.html` living style guide + `DESIGN-SYSTEM.md`
- [x] Validate in browser: EN/AR, light/dark, desktop/mobile, filters, lightbox, keyboard
- [x] Code review
- [x] Security review
- [x] Update Changelog.md
