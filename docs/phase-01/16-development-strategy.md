# 16 — Sequential Development Strategy

**Governance Rule:** Never generate the entire website in one operation. Every phase and every page must be developed, verified, and approved sequentially.

---

## 1. Phase-by-Phase Execution Roadmap

### Phase 01 — Project Requirements, Reference Research & Visual Analysis *(Current Phase)*
- Inspect supplied client documents, original logo, and live reference website (`https://two26.studio/` and `/work`).
- Produce complete research documentation (`01` through `18`) and reference screenshots.
- **Gate:** Explicit user/client approval before proceeding to Phase 02.

### Phase 02 — Asset Collection, Licensing Proof & Media Optimization
- Download approved individual stock photos (`IMG-01`–`IMG-05`) and selected video backgrounds (`VID-01`, `VID-02`, plus 1–3 distinct supplementary clips from `COL-01`/`COL-02`/`SRC-01`/`SRC-02` so shared categories do not repeat identical photos).
- Capture timestamped licence/creator proof screenshots for every downloaded file.
- Optimize images (`WebP` + responsive `srcset` widths, `<250 KB`) and videos (muted MP4/WebM + poster frames, compressed for mobile).
- Request missing genuine portfolio assets and transparent/vector logo variants from the client.

### Phase 03 — Design System & Project Architecture
- Formalize CSS design tokens (color tokens, fluid typography scale, spacing scale, grid rules, motion timing/easing tokens) derived directly from the Phase 01 Two26 Studio audit.
- Define folder architecture, data schemas, and content boundary rules (stock vs. genuine work).

### Phase 04 — Project Foundation Setup
- Initialize minimal project scaffold (`React` + `Vite` + `TypeScript` + `Tailwind CSS` + `React Router` + `GSAP` + `Lenis`).
- Configure font loading, base reset, smooth-scroll provider, and route transition framework.

### Phase 05 — Global Navigation, Preloader & Shared Components
- Build persistent Header/Navbar, Mobile Menu, Footer, Cursor/Hover primitives, Page Transition wrapper, and Preloader.
- Validate desktop, tablet, and mobile responsiveness of the global shell before building pages.

### Phase 06 — Homepage Development (Section by Section)
1. Build each Homepage section sequentially in isolation matching Two26 Studio's section proportions and visual rhythm.
2. Implement Homepage GSAP + ScrollTrigger choreography (hero entrance, scroll reveals, parallax/pinning if applicable).
3. Test Homepage across desktop (`1920×1080`, `1440×900`, `1280×800`), tablet (`1024×768`, `768×1024`), and mobile (`430×932`, `390×844`, `375×812`) plus Lighthouse performance checks.
4. **Gate:** Visual review & explicit approval of Homepage before starting any secondary page.

### Phase 07+ — Individual Secondary Pages (Strictly One Page at a Time)
Apply the identical Build → Animate → Desktop/Tablet/Mobile Test → Review & Approve cycle individually to each page:
1. **About Us** (`/about`)
2. **Services Overview** (`/services`)
3. **Individual Service Pages** (8 routes, built and verified sequentially or via approved shared template tested per service)
4. **Our Work** (`/work`) — *blocked for live case studies until genuine client project assets are supplied*
5. **Reusable Project Detail Page** (`/work/:slug`)
6. **Contact Us** (`/contact`)

---

## 2. Change Control & Quality Rules
- Do **not** build multiple pages simultaneously.
- Do **not** modify previously approved pages or global shell components unless explicitly required by a later defect or approved change request.
- Every page must pass desktop, tablet, and mobile visual + motion verification before moving on.
