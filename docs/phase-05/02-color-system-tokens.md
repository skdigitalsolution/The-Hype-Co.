# 02 — Color System & Semantic Tokens

## 1. Canonical Color Source of Truth
All palette values originate once in [tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css) (lines 44–83) and are exposed through `@theme` in [index.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/index.css) and mirrored by CSS variable reference in [theme.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/config/theme.ts). No dark mode tokens exist, matching the fixed Two26 Studio palette.

## 2. Reference Palette Tokens

| Token | Hex Value | Observed Reference Role |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#FF5400` | Primary orange brand ink, hero H1 accent, interactive hover fill, active DrawSVG stroke |
| `--color-brand-cream` | `#FDF8F5` | Primary editorial page background, navigation pill fill, inverse button/card ink |
| `--color-brand-black` | `#000000` | Primary body & display ink, dark CTA buttons, footer foundation |
| `--color-brand-blush` | `#F9E2E1` | Hero backdrop canvas, preloader curtain, section stage surface |
| `--color-brand-cream-secondary` | `#F3E6DE` | FAQ accordion surface, secondary sand callout cards, media loading plate |
| `--color-brand-peach` | `#F8B89B` | Initial unlit text state for scroll-scrubbed manifesto reveal |
| `--color-brand-path-inactive` | `#F9C8B3` | Inactive winding service path stroke behind animated `#FF5400` progress |

## 3. Semantic Surface, Text & Interactive Tokens

| Semantic Token | Resolves To | Purpose |
| :--- | :--- | :--- |
| `--color-bg-primary` | `var(--color-brand-cream)` | Default document & page canvas |
| `--color-bg-hero` | `var(--color-brand-blush)` | Hero & editorial stage sections |
| `--color-bg-subtle` | `var(--color-brand-cream-secondary)` | Secondary containers & FAQ pills |
| `--color-bg-inverse` | `var(--color-brand-black)` | High-contrast dark surfaces & footer |
| `--color-bg-accent` | `var(--color-brand-primary)` | Accent CTAs & contact modal backdrop |
| `--color-text-primary` | `var(--color-brand-black)` | Headings and primary copy |
| `--color-text-muted` | `#403B38` | Supporting captions and secondary descriptions |
| `--color-text-inverse` | `var(--color-brand-cream)` | Light typography on black or orange surfaces |
| `--color-text-accent` | `var(--color-brand-primary)` | Highlighted statements and active labels |
| `--color-text-reveal-inactive` | `var(--color-brand-peach)` | Unrevealed pinned reveal word state |
| `--color-interactive-primary` | `var(--color-brand-primary)` | Primary button & hover tint |
| `--color-interactive-primary-hover` | `#E04A00` | Deepened orange on active hover |
| `--color-interactive-dark` | `var(--color-brand-black)` | Dark pill CTA baseline |
| `--color-border-subtle` | `rgba(0, 0, 0, 0.14)` | Card & navigation pill outlines |
| `--color-border-muted` | `rgba(0, 0, 0, 0.08)` | Horizontal section dividers |
| `--color-service-path-inactive` | `var(--color-brand-path-inactive)` | Base SVG path track |
| `--color-focus-ring` | `var(--color-brand-primary)` | Keyboard `:focus-visible` indicator |

## 4. Isolated Original Logo Colors
Kept strictly separate in `LOGO_ISOLATED_COLORS` so the logo's slight tint variations do not pollute or override the reference design palette:
- `--color-logo-emblem-orange`: `#FF5000`
- `--color-logo-crest-orange`: `#FF6F03`
- `--color-logo-wordmark-white`: `#FFFFFF`
- `--color-logo-tagline-orange`: `#FE6C37`
- `--color-logo-canvas-black`: `#000000`
