# 08 — Reference Fidelity Comparison (Two26 Studio vs. THE HYPE CO.)

## Side-by-Side Comparison Boards
- `1920×1080`: [01_comparison_1920x1080.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/01_comparison_1920x1080.png)
- `1440×900` Marquee: [02_comparison_marquee_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/02_comparison_marquee_1440x900.png)
- `1440×900` Cards & Hover: [03_comparison_cards_hover_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/03_comparison_cards_hover_1440x900.png)
- `768×1024` Tablet: [04_comparison_tablet_768x1024.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/04_comparison_tablet_768x1024.png)
- `390×844` Mobile: [05_comparison_mobile_390x844.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/05_comparison_mobile_390x844.png)
- `375×812` Mobile: [06_comparison_mobile_375x812.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-10/verification/comparisons/06_comparison_mobile_375x812.png)

## 1. Closely Matched Characteristics
- Warm cream `#FDF8F5` backdrop seam below `AboutSection` pin spacer.
- Infinite square `31.25em` marquee tiles (`144 px/s` base speed, `0.95 -> 1.0` proximity pinch wave, upward scroll reversal & transient velocity boost).
- Asymmetric split eyebrow + centered stacked condensed `h2` (`EXPERIENCE / THE HYPE`).
- `6`-card responsive grid (`3 -> 2 -> 1`, `43em -> 40em -> 35em`) with matched `inset(42.5%)` + `36px` clip-mask, `perspective(800px)` `rotate(±4deg) rotateY(±16deg) rotateX(25deg) scale(1.45) -> flat` (`1.25s power3.out`, `top 85%`, clean reverse on upward scroll).
- Organic DrawSVG SVG `<mask>` hover transition paired with elastic northeast arrow rotation.

## 2. Documented Differences & Justified Adaptations
1. **Honest Illustrative Content:** Replaces real Two26 case-study titles and clickable project links with non-linking `<article>` cards (`01`–`06`) previewing Hype Co. service categories via licensed stock photos/posters.
2. **Fonts:** Self-hosted `Barlow Condensed` + `DM Sans` (`SIL OFL-1.1`) substitute commercial `Mdnichrometest Dark` / `Neuemontreal`.
3. **Accessibility Additions:** Added `"Pause showcase reel"` button (`aria-pressed`), `aria-hidden` marquee clones, offscreen video pausing, mobile softened 3D scale (`1.22` vs `1.45`), and reduced-motion poster strip.
4. **No Bottom Work-Page CTA Strip:** `We could keep going... / See all projects` from Two26's homepage belongs after genuine case-study routes (`/work`) exist; Showcase ends cleanly on `#FDF8F5` ready for Phase 11 (`Our Services`).
