# 05 — Layout Containers, Grids & Spacing System

## 1. Layout Primitives ([layout.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/layout.css))

| Primitive Class | Behavior & Width | Use Case |
| :--- | :--- | :--- |
| `.hype-section` | Full-bleed width; `padding-block: var(--space-section-md)` | Standard editorial band vertical rhythm |
| `.hype-section-compact` | Full-bleed width; `padding-block: var(--space-section-sm)` | Dense cards, comparison grids, bands |
| `.hype-section-tall` | Full-bleed width; `padding-block: var(--space-section-lg)` | High-drama manifesto & spotlight stages |
| `.hype-container` | `max-width: 120rem`, centered, `padding-inline: var(--space-gutter)` | Primary page sections |
| `.hype-container-wide` | `max-width: 120rem`, centered, `padding-inline: clamp(0.75rem, 1.5vw, 1.75rem)` | Selected Works showcase grids & header row |
| `.hype-container-narrow` | `max-width: min(92vw, 68rem)`, centered | Manifesto statements & long-form reading |
| `.hype-grid-2` | `2` equal tracks (`minmax(0, 1fr)`), collapses to `1` column at `<= 767px` | Two-column FAQ / editorial splits |
| `.hype-grid-3` | `3` equal tracks at `>= 992px` -> `2` tracks at `768–991px` -> `1` track at `<= 767px` | Matches Two26 Selected Works responsive grid |

## 2. Fluid Spacing & Radius Scale ([tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css))

- `--space-gutter`: `clamp(1rem, 2.5vw, 2.5rem)`
- `--space-section-sm`: `clamp(3rem, 5em, 6.5rem)`
- `--space-section-md`: `clamp(4.5rem, 7.5em, 10rem)`
- `--space-section-lg`: `clamp(6rem, 10em, 13rem)`
- `--space-grid-gap`: `clamp(1rem, 1.5em, 2rem)`
- `--radius-pill`: `9999px`
- `--radius-card`: `1rem`
- `--radius-stage`: `1.5rem`
- `--radius-bubble`: `1.25rem`

## 3. Overflow Prevention Findings
Browser verification at `1024×768` and `320×568` uncovered two practical overflow edge cases fixed during Phase 05:
1. Grid tracks without `min-w-0` allow unbreakable horizontal rows (long CSS custom-property tokens beside hex strings) to expand parent columns beyond container bounds — prevented via `min-w-0` on grid cards and stacked token headers.
2. Inline `<code>` file paths without break opportunities exceeded `320px` width by `12px` — resolved globally inside `@layer base` (`code { overflow-wrap: anywhere; }`).
