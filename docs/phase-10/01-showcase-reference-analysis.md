# 01 — Showcase Reference Analysis (Two26 Studio)

## 1. Inspection Sources & Scope
- **Archived Phase 01 Evidence:** [05_home_1920x1080_about_end_showcase.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/05_home_1920x1080_about_end_showcase.png), [06_home_1920x1080_showcase_works_head.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/06_home_1920x1080_showcase_works_head.png), [07_home_1920x1080_works_row1.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/07_home_1920x1080_works_row1.png), [08_home_1920x1080_works_row2.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/08_home_1920x1080_works_row2.png), [03_home_768x1024_works.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/03_home_768x1024_works.png), [47_home_375x812_works.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/mobile/47_home_375x812_works.png).
- **Targeted Live Chrome Inspection (`1440×900`, `768×1024`, `390×844` on `https://two26.studio/`):** Measured live geometry and GSAP timelines inside `section.section-slider-showcase` and `section.section-projects`.

## 2. Measured Reference Structure & Motion Mechanics (`1440×900`)
- **Marquee Track (`section.section-slider-showcase`):**
  - Section height `820.40px` (`padding: 160.09px 0px`), inner track width `9072.47px` (`6` unique items cloned `3x` = `18` slides), square tiles `500.26 × 500.26px` (`31.25em`), `borderRadius: 12.01px` (`0.75em`), gap `4.00px` (`0.25em`).
  - Glides right-to-left (`~-144.69 px/s`, `~20.91s` per `3025px` set wrap), reverses left-to-right on upward scroll with transient boost (`0.92` frame decay), and applies a center proximity scale (`0.95` at horizontal viewport center -> `1.0` toward edges).
- **Heading Band (`section.section-projects-header`):**
  - Left eyebrow (`FEATURED PROJECTS`, `18.01px` `Neuemontreal` uppercase) aligned top-left with centered stacked condensed `h2` (`SELECTED WORKS`, `100.05px` `Mdnichrometest Dark`, `85.05px` line height, `300.16px` max width).
- **Cards Grid (`.projects-list` & `a.project-card`):**
  - Grid: `3` columns (`1fr 1fr 1fr`) at desktop (`gap: 32.02px`), `2` columns at `<= 991px` (`height: 40em`), `1` column at `<= 767px` (`height: 35em`, right arrow badge hidden).
  - Desktop card dimensions: `453.58 × 688.37px` (`43em`), media radius `16.01px` (`1em`), caption row `74.80px`.
  - **Per-card ScrollTrigger (`start: 'top 85%'`, `toggleActions: 'play none none reverse'`):** `1.25s` `power3.out` timeline animating outer mask (`clipPath: inset(42.5%) -> inset(0%)`, `borderRadius: 36px -> 0px`) and card (`perspective(800px) rotate(±4deg) rotateY(±16deg) rotateX(25deg) scale(1.45) -> flat scale(1)`), reverting smoothly on upward scroll.
  - **Hover Media Switch (`initProjectCardHover()`):** SVG `<mask>` (`DrawSVGPlugin`) sweeps across `viewBox="0 0 709 1012"` to paint alternate artwork (`0.95s`–`1.40s`, `1.3x` reverse speed on leave) while arrow springs `-45deg -> 0deg`.
