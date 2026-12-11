# 08 — Layout System Analysis

**Audit Scope:** Layout structure, viewport scaling, grids, spacing rhythm, aspect ratios, sticky/pinned sections, and overlapping elements observed at `1920×1080`, `1440×900`, `1280×800`, `1024×768`, and `768×1024`.

---

## 1. Global Canvas & Scroll Architecture

- **Full-Bleed Proportional Canvas:** Two26 Studio does **not** constrain sections inside a narrow centered `1200px` wrapper. Instead, margins, paddings, typography, and card heights scale proportionally via `--size-font` (`1em = 16px` at `1440px`, `21.3333px` at `1920px`, `14.7338px` at `768px`).
- **Scroll Container Mechanics:** `html, body` are locked (`position: fixed; overflow: hidden; inset: 0; height: 100%; width: 100%`) while Lenis smooth scrolling drives `<main class="main">` (`width: 100%`).
- **Measured Total Document Height (`<main class="main">` at `1920×1080`):**
  - Homepage (`/`): **`17,035.1 px`** (includes ScrollTrigger pin duration for the About section).
  - Work Index (`/work`): **`4,076.27 px`**.

---

## 2. Section Proportions & Grid Systems (Observed at Desktop & Tablet)

| Section / Page | Layout Structure | Proportions & Measurements (`1920×1080`) | Tablet Transformation (`768×1024`) |
| :--- | :--- | :--- | :--- |
| **Header (`header.header`)** | Fixed 3-zone top bar (`inset: 0 0 auto; z-index: 999`) | Height `98.6px` (~`4.6em`); edge-padded left nav pills, dead-center SVG wordmark (`127×28px`), right hours + CTA pill | 3-zone header remains horizontal even at `768×1024` (tight spacing between hours and wordmark observed in [`02_home_768x1024_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/02_home_768x1024_hero.png)) |
| **Home Hero (`.section-hero`)** | Full-viewport centered vertical stack (`#f9e2e1`) | Centered H1 (`width: 1330.3px`, `273.1px` tall) + 3 floating tilted black pills overlapping the H1 + full-width bottom video (`1920×853px`) + illustrated cats at bottom corners | H1 drops from `8em` to `7em` (`103.26px` at `768px`), wrapping to 3 lines; arched marquee ribbon rises into bottom of viewport ([`02_home_768x1024_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/02_home_768x1024_hero.png)) |
| **Tilted Marquee Ribbon** | Full-width rotated / arched `#ff5400` strip (`overflow: hidden` parent) | Spans `>100vw` tilted across section seam between `#f9e2e1` Hero and `#fdf8f5` About | Visible immediately below hero at `768×1024` |
| **A Bit About Us (Pinned)** | Full-viewport (`100vh`) centered editorial block | Eyebrow `A BIT ABOUT US` above `p.about-para` (`max-width: 13em = 1386.67px`, `height: 672.09px`, centered 6 lines at `1920px`) + 3 overlapping rotated orange pills | Proportional scaling keeps centered editorial block readable |
| **Showcase Marquee** | Infinite horizontal flex track | Square tiles (`666.66×666.66px` videos and matching cards) with generous rounded corners (`~12–16px`) and tight uniform gaps | Scales cleanly, top tiles visible above Selected Works ([`03_home_768x1024_works.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/03_home_768x1024_works.png)) |
| **Selected Works & `/work` Grid** | Split header + 3-column CMS project grid | Top eyebrow left (`FEATURED PROJECTS`), centered `SELECTED WORKS` (`400px` max-width); 3 equal columns, card height **`43em` (`917.3px` at `1920px`)**, portrait `~2:3` media container with rounded corners + clean metadata row below | Switches from **3 columns to 2 columns** at `<=991px` ([`03_home_768x1024_works.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/03_home_768x1024_works.png)) |
| **Our Services** | Asymmetric scattered layout along S-curve SVG | Left-aligned `OUR SERVICES` + `THIS IS OUR THING` (`max-width: 3em`), then 7 service nodes staggered left/right/center along a continuous vertical S-curve SVG stroke | Expected stacked/simplified flow on narrower screens (mobile verification pending) |
| **Testimonials** | Centered heading + inset `#ff5400` rounded container | Large orange rounded stage (`~95%` width, generous vertical padding) housing stacked centered cards (`~60%` width) + 5-dash right-edge indicator | Scales proportionally inside `#fdf8f5` margin |
| **FAQ** | 2-column asymmetric split (`~40% / 60%`) | Left: heading + large sleeping cat illustration; Right: vertical stack of 7 rounded pill/chat-bubble items (`padding`, generous vertical gap) | Stacks or tightens per tablet/mobile breakpoints |
| **`/work` & `/about` Heroes** | Right-aligned `10em` display H1 + bottom-left illustration + bottom-right intro text | `h1.heading.left-align` spans `1765.35px` (`text-align: right`), overlapping character illustration left (`~45%`) and `Neuemontreal` intro paragraph right (`~35%`) | Scales proportionally at `768×1024` ([`05_work_768x1024_loaded.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/05_work_768x1024_loaded.png)) |
| **Footer (`footer.footer`)** | `100svh` full-bleed orange container | Top 3-column metadata/navigation grid (`25%` left CTA / `25%` spacer or center / right link columns + hours) + bottom edge-to-edge monumental `TWO 26` logotype | Remains bottom-anchored `100svh` |

---

## 3. Overlapping & Layered Composition Patterns
1. **Tilted Micro-Pills Over Display Type:** Signature Two26 device across Home Hero (`3` black pills), Work Hero (`2` black pills), About Hero (`2` black pills), and Pinned About Paragraph (`3` orange pills). They sit at `-4deg` to `+6deg` angles directly over glyph counters/baselines to create tactile editorial depth.
2. **Inline Badge Splitting Service Titles:** In `Our Services`, each Lottie icon sits inline *between* the two words of the capability (e.g., `BRAND [Lottie] STRATEGY`, `WEB [Lottie] DESIGN`), with the rounded description pill tucked beneath the second word.
3. **Fanned Card Depth:** Testimonials cards stack with slight opposing rotations (`-3deg` to `+3deg`) and subtle `1px` orange hairlines (`#ff5400`) on `#fdf8f5` cards so every edge behind the active card stays crisp.
4. **Hero-to-Video Seam:** In `/`, the bottom edge of the illustrated walking founders video blends seamlessly into `#f9e2e1` because the video background itself is color-matched to `#f9e2e1`, while the two cats sit in foreground corners.
