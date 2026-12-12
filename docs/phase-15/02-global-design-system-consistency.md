# 02 — Global Design System Consistency

Audit of `src/styles/` tokens against all eight rendered homepage sections plus Header, Preloader, and ContactModal.

## 1. Palette & Surface Alternation

| Section | Background Token | Primary Ink / Accent | Focus Treatment |
| :--- | :--- | :--- | :--- |
| Global Header / Preloader | Transparent / `--color-brand-blush` (`#F9E2E1`) | `#FF5400`, `#000000`, `#FDF8F5` | `--color-focus-ring` (`2px solid #FF5400`) |
| Hero | `--color-bg-hero` (`#F9E2E1`) | `#E04A00` headline, `#000000` pills | `2px` visible outline |
| Curved Marquee | `--color-bg-primary` (`#FDF8F5`) canvas + `#FF5400` curve | `#FDF8F5` cream type on `#FF5400` | Visible toggle outline |
| Pinned About | `--color-bg-primary` (`#FDF8F5`) | `#F8B89B` → `#FF5400` → `#000000` | N/A |
| Showcase & Services | `--color-bg-primary` (`#FDF8F5`) | `#000000` / `#FF5400` + `#F9C8B3` track | Accessible button & controls |
| Execution Principles | `--color-brand-primary` (`#FF5400`) stage | `#FDF8F5` cards + `#000000` body | Visible outline on Previous/Next |
| FAQ Accordion | `--color-bg-primary` (`#FDF8F5`) | `#F3E6DE` rows + `#FF5400` open stroke | `2px` ring on accordion buttons |
| Footer & ContactModal | `--color-brand-primary` (`#FF5400`) | `#FDF8F5` display + `#000000` body & controls | `2px solid #000000` high contrast on orange |

## 2. Typography & Consistency Audit

- **Fonts Served:** Exclusively local `Barlow Condensed` (`700`, `800`) and `DM Sans` (`400`, `500`) WOFF2 assets loaded from `/assets/fonts/` (`0` external font requests).
- **Heading Semantics:** Verified `<h1>` count === `1` (`#home-heading` in HeroSection), followed cleanly by 37 ordered `h1–h3` headings without skipped levels or arbitrary font imports.
- **Accessibility Polish Applied:** Added missing `aria-pressed={paused}` on [MarqueeSection.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/pages/home/MarqueeSection.tsx) so all three homepage pause buttons (`Pause video`, `Pause marquee`, `Pause showcase reel`) expose consistent toggle states, plus direct `aria-hidden="true"` on `.home-marquee-svg` (`decorativeMissingHidden: 0`).
