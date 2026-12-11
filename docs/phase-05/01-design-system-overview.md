# 01 — Phase 05 Design System Overview

## 1. Objective & Scope
Phase 05 establishes the production visual design system, self-hosted licensed typography, fluid scaling architecture, layout containers, reusable UI/media primitives, and GSAP motion design tokens for **THE HYPE CO.** inside `C:\Users\Home\Desktop\the-hype-co`.

- **Primary Visual Baseline:** [Two26 Studio](https://two26.studio/) (including `/work`, `/about`, and `/work/heygluco` audited in Phase 01).
- **Phase Boundary:** Styling foundations, tokens, typography, primitives, and a removable/development-only [DesignSystemPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/development/DesignSystemPage.tsx) only. Final homepage sections, navigation bar, preloader, hero video composition, marquees, route transitions, and inner pages remain intentionally out of scope for Phase 06+.

## 2. Technology Stack Baseline
Confirmed against [package.json](file:///C:/Users/Home/Desktop/the-hype-co/package.json):
- **React / React DOM:** `19.3.1`
- **React Router:** `8.5.4`
- **Vite / TypeScript:** `8.4.2` / `5.9.3`
- **Tailwind CSS (`@tailwindcss/vite`):** `4.3.5`
- **GSAP / `@gsap/react` / Lenis:** `3.15.1` / `2.1.2` / `1.3.30`
- **Tooling:** ESLint `10.16.0`, Prettier `3.10.2`

## 3. Styling Cascade & File Architecture
All global stylesheets are imported once in [index.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/index.css) with strict Tailwind v4 cascade layers:

| Layer / File | Role | Location |
| :--- | :--- | :--- |
| Tailwind v4 `@import 'tailwindcss'` | Base preflight + `@layer utilities` | [index.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/index.css) |
| Font declarations | Self-hosted WOFF2 `@font-face` (`Barlow Condensed`, `DM Sans`) | [fonts.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/fonts.css) |
| Design tokens | Fluid `--size-font`, palette, semantic surfaces, spacing, radii | [tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css) |
| `@layer base` reset | Accessible baseline reset (`body`, `code`, `:focus-visible`, `.skip-link`) | [reset.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/reset.css) |
| `@layer components` typography | `.type-display-*`, `.type-section-heading`, `.type-body-*`, responsive stops | [typography.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/typography.css) |
| `@layer components` layout | `.hype-section*`, `.hype-container*`, `.hype-grid-2/3` | [layout.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/layout.css) |
| `@layer components` utilities | `.surface-*`, `.media-perspective-stage`, `.icon-stroke` | [utilities.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/utilities.css) |
| `@layer components` motion | `--motion-*` CSS vars and `.transition-surface` | [motion.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/motion.css) |

> [!IMPORTANT]
> Wrapping `reset.css` inside `@layer base` and design-system classes inside `@layer components` is essential under Tailwind CSS v4 so utility overrides such as `text-[var(--color-brand-cream)]` on dark `<Button>` instances always win over inherited `button { color: inherit; }`.

## 4. Delivered Application & Verification Modules
- **Tokens & Constants:** [tokens.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/tokens.css), [theme.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/config/theme.ts), [motionTokens.ts](file:///C:/Users/Home/Desktop/the-hype-co/src/animations/presets/motionTokens.ts)
- **UI Primitives:** [ArrowIcon.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/ArrowIcon.tsx), [Button.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/Button.tsx), [Pill.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/Pill.tsx), [TextLink.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/TextLink.tsx), [SectionLabel.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/SectionLabel.tsx)
- **Media Primitive:** [MediaFrame.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/media/MediaFrame.tsx)
- **Verification Route:** [DesignSystemPage.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/development/DesignSystemPage.tsx) mounted at `/` in [router.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/app/router.tsx), replacing the temporary `FoundationVerificationPage.tsx`.
