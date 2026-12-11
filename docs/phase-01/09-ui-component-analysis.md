# 09 — UI Component Analysis

**Inspected Pages:** `https://two26.studio/`, `https://two26.studio/work`, `https://two26.studio/about`, `https://two26.studio/work/heygluco`  
**Visual Evidence:** [`references/desktop/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop), [`references/interactions/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions)

---

## 1. Global Header & Navigation (`header.header`)
- **Structure:** Fixed transparent bar (`position: fixed; inset: 0 0 auto; z-index: 999; height: 98.6px` at `1920px`).
- **Left Zone:** Horizontal pair of cream pill links (`.navbar-link-btn`: `Work`, `About us`):
  - `background-color: #fdf8f5`, `border-radius: 100px`, `height: 2.25em` (`48px` at `1920px`), `padding: 0 1.125em 0 1.25em`, `overflow: hidden`.
  - **Hover:** Embedded SVG path (`.stroke-fill-code`) animates via GSAP `DrawSVGPlugin` flooding the pill with `#ff5400` while text remains crisp ([`02_nav_pill_hover_work.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/02_nav_pill_hover_work.png)).
- **Center Zone:** Inline SVG logo (`.logo-svg`, `127×28px`, `#ff5400`) linking to `/`.
- **Right Zone:** Working hours two-line text (`Monday–Friday` / `10:00–17:00`) + magnetic `"Let's Talk"` CTA pill (`.cta-btn`).
- **Case Study Variant (`/work/heygluco`):** Replaces left pill pair with a single `< Back to our work` cream pill and hides the center logo & hours for an uncluttered visual showcase ([`30_case_heygluco_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/30_case_heygluco_1920x1080_hero.png)).
- **Mobile Menu (`.ham-navbar` / `.two26-nav-toggle-btn`):** Observed in stylesheet rules (`@media (max-width: 768px) .hamburger-links > * { will-change: transform, opacity; transform-origin: center center; }`); live mobile screenshot inspection pending mobile browser pass.

## 2. Primary Magnetic CTA Button (`.cta-btn`)
- **Geometry:** `background-color: #000`, `border-radius: 100px`, `min-width: 6.875em` (`146.67px` at `1920px`), `height: 47.97px`, `padding: 0.1875em 0.1875em 0.1875em 1.25em`, `display: inline-flex; justify-content: space-between; overflow: hidden`.
- **Anatomy:** White/cream label (`Let's Talk`, `See all projects`) on left + circular `#ff5400` badge on right housing a `10×10px` black diagonal northeast arrow SVG (`.svg-arrow-cta`).
- **Hover State:** Inner orange circle scales up `10x` to flood the black pill with `#ff5400`, arrow animates diagonally (`-25deg` / bounce), and button tracks cursor magnetically ([`03_nav_cta_hover_lets_talk.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/03_nav_cta_hover_lets_talk.png)).

## 3. Tilted Annotation Pills (`.hero-pill` & About Pills)
- **Hero Variant:** Solid `#000000` rounded-full pill, `#f9e2e1` `NeueMontreal` Medium text (`1em`), rotated slightly (`~-5deg` to `+6deg`), layered over the H1.
- **About Variant:** Solid `#ff5400` rounded-full pill, `#fdf8f5` white text, rotated (`-5deg` to `+5deg`), popping over the pinned manifesto paragraph.

## 4. Project Preview Card (`a.project-card`)
- **Geometry (`1920px`):** `height: 43em` (`917.3px`), `display: flex; flex-direction: column; overflow: hidden; transform-style: preserve-3d`.
- **Visual Structure:**
  1. Tall rounded-corner portrait media frame (`~85%` of card height, `border-radius: ~14–16px`).
  2. Clean footer strip below media containing:
     - Left: Circular project brand icon (`~40–44px`) + uppercase condensed **Project Name** (`MD Nichrome Dark`, `#000`) + uppercase small **Category** (`Neue Montreal Medium`, `#ff5400`).
     - Right: Circular `#ff5400` arrow button (`↗`).
- **Hover State:** Media crossfades/swaps cleanly from primary artwork to secondary photograph (verified on HeyGluco card: plush teal dragon → arm sensor photo in [`01_work_card_hover_heygluco.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/01_work_card_hover_heygluco.png)).

## 5. Service Node Component (`Our Services`)
- Each of the 7 capabilities pairs:
  1. **Uppercase Condensed Title** split across an **inline animated Lottie SVG badge** (e.g., `BRAND` `[Lottie]` `STRATEGY`).
  2. **Outlined Pill Description:** Rounded `1px solid #ff5400` capsule (`border-radius: 100px`) tilted slightly or tucked below the right word, containing concise 2-line `#ff5400` description text.

## 6. Interactive Stacked Testimonials Stage
- **Outer Container:** Large rounded `#ff5400` rectangle inset inside `#fdf8f5` margin.
- **Card Stack:** 5 `#fdf8f5` cards with `1px solid #ff5400` border, rounded corners, large `#ff5400` bold headline pull-quote (`MD Nichrome Dark`), circular headshot avatar, author name/role, and multi-line quote body (`Neue Montreal`).
- **Controls & Cursor:** Clicking anywhere on the stage advances to the next card (`initTestimonialsStack`); right edge displays a 5-dash vertical progress indicator; hovering displays a custom black circular `↑` cursor ([`05_testimonials_card2_cursor.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/05_testimonials_card2_cursor.png)).

## 7. Chat-Bubble FAQ Accordion
- **Collapsed Row:** Warm sand-cream pill (`#f3e6de`), rounded corners (`~20px`), `1.125em` `Neue Montreal Medium` question text.
- **Expanded State:** Question pill adopts `1px solid #ff5400` border with squared bottom-right speech-bubble corner; below it opens an asymmetric cream reply bubble with a subtle border, squared bottom-right corner, and a circular `#ff5400` `"26"` avatar badge on the right ([`06_faq_item2_expanded.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/06_faq_item2_expanded.png)).
- **Behaviour:** Single-open accordion (clicking a new question collapses the previously active reply).

## 8. Global Contact Modal Overlay
- **Surface:** Full-viewport fixed `#ff5400` overlay (`z-index` above header).
- **Top Bar:** White `TWO 26` logo left + white `× Close` pill right.
- **Body:** Left massive `#fdf8f5` `WANT TO START A NEW PROJECT?` + muted `"or just say hello!"`; Right labeled email links (`bogdan@two26.studio`, `diana@two26.studio`) + custom hand-holding-sign illustration; Bottom corners hold outlined `Instagram` and `LinkedIn` pill buttons ([`04_contact_modal_open.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/04_contact_modal_open.png)).

## 9. Full-Viewport Signature Footer (`footer.footer`)
- **Height:** `100svh` (`#ff5400` background with faint tonal curved strokes).
- **Upper Grid:** Left `"Okay, that's enough website"` (`3.75em`) + `"Let's Talk"` CTA + `Email us`; Right 2-column navigation (`Main Menu`, `Work`, `About us`), hours, `Behance`, `LinkedIn`, `Handmade by humans. Well, digitally`, `Bucharest, Romania`.
- **Bottom Anchor:** Copyright line above monumental edge-to-edge `#fdf8f5` `TWO 26` logotype ([`17_home_footer_bottom.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/17_home_footer_bottom.png)).
