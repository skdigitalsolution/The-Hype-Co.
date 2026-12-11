# 05 — Magnetic CTA Implementation

## 1. Design & Interaction Fidelity ([MagneticCTA.tsx](file:///C:/Users/Home/Desktop/the-hype-co/src/components/ui/MagneticCTA.tsx))
Implements Two26 Studio's `.cta-btn` interaction pattern:
- **Anatomy:** Outer stable hit `<button type="button">` containing `#000000` rounded pill (`trackWrapRef`), right-anchored circular `#FF5400` radial flood orb (`circleFloodRef` at `z-0`), and `innerContentRef` (`z-10`) carrying `"Let's Talk"` cream ink + black northeast `<ArrowIcon />`.
- **Pointer Tracking (Zero React State):** Desktop fine pointers (`matchMedia('(hover: hover) and (pointer: fine)') && !prefersReducedMotion`) track offset relative to button center (`0.35x` clamped `±14px/12px` outer wrap; `0.15x` clamped `±6px/5px` inner content) via `gsap.to(..., { overwrite: 'auto', ease: 'power3.out' })`.
- **Hover Flood & Arrow Kick:** On `mouseenter`, the right orange orb scales `14x` behind `innerContentRef` (`0.45s`, `power3.out`), flooding the pill seamlessly (`#FF5400`) while the text and diagonal arrow nudge (`back.out(2)`) remain unoccluded (`z-10` above `z-0`).
- **Elastic Release:** On `mouseleave`, tracked offsets snap home using exact measured `elastic.out(1.1, 0.4)` (`MOTION_EASE.magneticElastic`, `0.72s`) and orb scales back to `1`.

## 2. Touch, Reduced Motion & Temporary Destination
- Magnetic mouse tracking is disabled cleanly on coarse/touch pointers and `prefers-reduced-motion: reduce` (preserving clean CSS surface swap and `:focus-visible` ring).
- Clicking any CTA pill invokes `triggerContactAction()` -> opens honest `mailto:connectjavedkshaikh@gmail.com` client inquiry (`subject: Project Inquiry — THE HYPE CO.`) until the full-screen `#FF5400` Contact Modal is built in its dedicated future phase.
