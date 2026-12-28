# Signal — Design System

The design system behind this portfolio. Live reference: [`design-system.html`](design-system.html).

## Identity
- **Graphite neutrals + one signal colour (electric lime `#c3f04f`).** Lime is reserved for the primary action,
  live status, and the current/selected item. Everything else is neutral.
- **Engineered, not decorated:** mono labels (`/01`), a blueprint grid backdrop, browser-frame mockups.
- **Type:** Geist (UI) · Geist Mono (labels, data) · IBM Plex Sans Arabic (RTL).

## Token architecture (`css/tokens.css`)
| Layer | Example | Rule |
|---|---|---|
| 1. Primitives | `--gray-900`, `--lime-400`, `--space-4`, `--radius-lg` | Raw values. Never used by components for colour. |
| 2. Semantic | `--color-surface`, `--color-fg-muted`, `--color-accent-text` | Meaning-based. Remapped per theme (`[data-theme="light"]`). |
| 3. Component | `.btn`, `.card`, `.chip`, `.badge` in `css/style.css` | Consume semantic tokens only. |

### Colour tokens
| Token | Use |
|---|---|
| `--color-bg` / `--color-bg-subtle` | Page background / recessed areas (project covers) |
| `--color-surface` / `-2` / `-3` | Cards → nested elements → hover/pressed |
| `--color-border` / `--color-border-strong` | Hairlines / hover & emphasis |
| `--color-fg` / `-muted` / `-subtle` | Primary text / body copy / labels & meta |
| `--color-accent` + `--color-accent-fg` | Accent **fills** and the text placed on them |
| `--color-accent-text` | Accent used **as text** (darker in light mode for AA) |
| `--color-accent-soft` / `--color-accent-border` | Tinted badge / icon-tile backgrounds and outlines |
| `--color-focus` | Focus ring |

All text pairs meet **WCAG AA (≥ 4.5:1)** in both themes.

### Scales
- **Type (fluid, clamp):** `--text-2xs` 11 · `xs` 12 · `sm` 14 · `base` 16 · `md` 17–19 · `lg` 18–22 · `xl` 22–28 · `2xl` 30–48 · `3xl` 44–88
- **Spacing (4px grid):** `--space-1` 4 · `2` 8 · `3` 12 · `4` 16 · `5` 20 · `6` 24 · `8` 32 · `10` 40 · `12` 48 · `16` 64 · `20` 80 · `24` 96 · `--space-section` fluid
- **Radius:** `xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `full`
- **Elevation:** `--shadow-sm` · `md` · `lg` · `glow` (primary hover only)
- **Motion:** `--duration-fast` 140 · `base` 220 · `slow` 480 · `slower` 720 ms, `--ease-out`. All set to 0 under `prefers-reduced-motion`.
- **Z-index:** `--z-sticky` 100 · `--z-floating` 200 · `--z-overlay` 1000

## Components
| Class | Variants | Notes |
|---|---|---|
| `.btn` | `.btn-primary` `.btn-secondary` `.btn-ghost` · `.btn-sm` `.btn-lg` | One primary per view. Arrow icon: `.btn-arrow` (mirrors in RTL). |
| `.icon-btn` | — | 40×40 round; always needs `aria-label`. |
| `.badge` | `.badge-accent` `.badge-live` (+ `.dot-pulse`) | Status / meta. |
| `.chip` | `.chip-sm` (mono) | Skills and project tags. |
| `.card` | `.card-interactive` | Use `.card-label` for mono section labels inside. |
| `.icon-tile` | — | 44×44 accent-tinted icon holder. |
| `.section-head` | `.section-index` + `.section-title` | Every section starts with one. |
| `.filter-btn` | `.active` + `aria-pressed` | Segmented filters. |
| `.mockup-frame` | `.mockup-chrome`, `.mockup-url` | Neutral browser frame for screenshots. |
| `.check-list` | — | Accent-marker bullet list. |
| `.stats-row` / `.stat` | — | `<dl>` with hairline dividers. |

## Rules
1. **No raw hex in components.** Add a semantic token if one is missing.
2. **Logical properties only** (`margin-inline-start`, `inset-inline-end`) so Arabic RTL works automatically.
3. **Arabic:** tracking is reset to 0 (negative tracking breaks joined letters); line-height of large headings is raised.
4. **Accessibility:** visible `:focus-visible` ring, `aria-label` on icon-only buttons, dialog focus is trapped and restored.
5. **Theme:** set on `<html data-theme>` before first paint by the inline script in `<head>`; saved in `localStorage("theme")`.

## Adding a project
Add an object to `projects` in `js/script.js`: `title`, `tags` (shown), `stack` (used by filters), `descEn`, `descAr`,
`link` (or `null`), and optional `images` (`src`, `captionEn`, `captionAr`, `path`). The first project is rendered as the
full-width featured card. Without `images`, a neutral branded cover is shown.
