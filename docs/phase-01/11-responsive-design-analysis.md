# 11 — Responsive Design Analysis

**Viewports Audited Live:**
- **Desktop:** `1920×1080`, `1440×900`, `1280×800`
- **Tablet:** `1024×768`, `768×1024`
- **Mobile:** `430×932`, `390×844`, `375×812`

**Screenshots:** [`references/desktop/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop) (35), [`references/tablet/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet) (5), [`references/mobile/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/mobile) (11), [`references/interactions/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions) (10).

---

## 1. Breakpoint & Fluid Scaling Matrix

| Breakpoint Tier | CSS Media Query | Ideal Width | Clamp Range (`--size-container`) | Computed `1em` (`body` `font-size`) |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `>= 992px` | `1440` | `992px` – `1920px` | `21.3333px` (`1920px`), `16.00px` (`1440px`), `14.22px` (`1280px`), `11.38px` (`1024px`) |
| **Tablet** | `<= 991px` | `834` | `768px` – `991px` | `14.7338px` (`768px`) |
| **Mobile Landscape** | `<= 767px` | `550` | `480px` – `767px` | `13.96px` (`480px`) – `22.31px` (`767px`) |
| **Mobile Portrait** | `<= 479px` | `390` | `320px` – `479px` | `17.645px` (`430px`), `16.0119px` (`390px`), `15.4145px` (`375px`) |

---

## 2. Measured Cross-Viewport Layout & Typography Transformations

| Component / Element | Desktop (`1920×1080` / `1440×900`) | Tablet (`1024×768` / `768×1024`) | Mobile (`430×932` / `390×844` / `375×812`) |
| :--- | :--- | :--- | :--- |
| **Header Navigation** | Fixed 3-zone bar (`98.6px` at `1920px`): Left pills (`Work`, `About us`), Center `TWO 26`, Right hours + `Let's Talk` | Remains horizontal 3-zone at both `1024×768` and `768×1024` (tighter gap at `768px`) | Below `768px`: Logo left + square orange-bordered `.two26-nav-toggle-btn` (`38.5×38.5px` at `375px`) right; opens frosted blush overlay with right-aligned giant pills (`Work`, `About us`, `Let's Talk`) |
| **Home `h1.heading`** | `8em` (`170.67px` at `1920px`, `128px` at `1440px`), 2 lines | Drops to `7em` at `<=991px` (`103.26px` at `768px`), wraps to **3 lines** | Drops to `4.5em` at `<=479px` (`72.05px` at `390px`), wraps to **3 lines**; arched orange marquee visible above the fold |
| **Work `h1.heading.left-align`** | `10em` (`213.33px` at `1920px`), `text-align: right` | Scales proportionally (`~103px` at `768px`) | `4em` (`64.05px` at `390px`), `width: 90%`, `text-align: center` |
| **Pinned `p.about-para`** | `5em` (`106.67px` at `1920px`), `max-width: 13em` | Scales proportionally | `2.5em` (`40.03px` at `390px`), narrow `max-width: 7em` (`280.2px`), `height: 504.4px`; still pinned & scrubbed |
| **Section `h2.section-heading`** | `6.25em` (`133.33px` at `1920px`), `max-width: 3em` | Scales proportionally | `3em` (`48.04px` at `390px`), `text-align: center`, `max-width: 3em` (`144.1px`) |
| **Project Grid (`/`, `/work`)** | **3 columns**, `height: 43em` (`917.3px` at `1920px`), orange `↗` badge on caption row | **2 columns** at `768×1024` ([`03_home_768x1024_works.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/tablet/03_home_768x1024_works.png)) | **1 column**, `height: 35em` (`560.4px` at `390px`), hides caption arrow circle, retains 3D ScrollTrigger un-tilt |
| **Showcase Marquee** | 3–4 square tiles visible simultaneously | 2–3 square tiles visible | ~2 square tiles visible simultaneously |
| **Our Services** | Scattered horizontal-offset nodes along DrawSVG S-curve + Lottie icon + tilted pill description | Scales along curve | Retains DrawSVG S-curve + Lottie icons; stacks 2-word headings onto 2 lines; **hides description pill boxes** |
| **Footer (`footer.footer`)** | `100svh` `#ff5400`, 3-column upper metadata grid + full-width `TWO 26` | Scales cleanly inside `100svh` | `100svh` (`844.7px` at `390px`); stacked headline/CTA/email + 2-column `Main Menu`/`Socials` + 2-column location/tagline + `TWO 26` wordmark |

---

## 3. Responsive UX Lessons Applied to The Hype Co.
1. **Header Contrast on Scroll (Improvement over Reference):** On mobile (`44_home_390x844_footer.png`), Two26's fixed orange `TWO 26` header wordmark overlaps the white `"Okay, that's enough website"` footer heading on `#ff5400`. For The Hype Co., dynamically invert/hide or apply a subtle frosted pill backdrop on the fixed header over the orange footer.
2. **Service Descriptions on Mobile:** Rather than deleting service descriptions entirely on `<768px` (as Two26 does), render clean compact micro-descriptions beneath mobile service titles so event/exhibition buyers on mobile still see scope clarity.
3. **Tablet `768px` Header Margin:** Ensure sufficient breathing room between center brand mark and right CTA/hours at `768px` (or switch to compact hamburger below `992px` if needed).
