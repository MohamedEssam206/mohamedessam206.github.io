# Changelog

## 2026-12-28

### Feature
* "Signal" design system: three-layer tokens in `css/tokens.css` (primitives → semantic → component), with light and dark themes.
* Theme toggle that remembers your choice and starts from the system preference, with no flash on load.
* Living style guide `design-system.html` and usage docs `DESIGN-SYSTEM.md`.
* New projects: **KeyGo** (Laravel 13 holiday-rental platform) and **Qersh ERP** (NestJS multi-tenant SaaS ERP, 8 screenshots).
* The first project shows as a full-width featured card; filters show project counts; new NestJS filter.

### Improvement
* Full visual redesign: Geist / Geist Mono / IBM Plex Sans Arabic typography, fluid type scale, 4px spacing grid, SVG icons in place of emoji.
* Accessibility: skip link, visible focus rings, `aria-expanded` / `aria-pressed`, focus trapped and restored in the lightbox, WCAG AA contrast in both themes, support for `prefers-reduced-motion`.
* Performance: replaced the fixed full-screen blur layers with a static grid; scroll handling runs through one throttled passive listener; covers have fixed aspect ratios (no layout shift); script loads with `defer`.
* SEO: canonical URL, Open Graph URL and image, theme-color, and an SVG favicon.
* RTL uses logical CSS properties in place of one-off overrides.

### Fix
* `localStorage` failures (private mode) no longer break the page.

### Fix
* Versioned the CSS and JS links (`?v=2`) so browsers don't combine the new HTML with a cached old stylesheet after a deploy.
* KeyGo now has 6 real screenshots (public website and admin dashboard, captured from a local demo database).
* Each project card ends with clear "View live site" and "Screenshots" buttons; projects without a public link show their status.
* Each project shows its website domain as a clickable link under the title, and in the browser-frame address bar on the cover.
