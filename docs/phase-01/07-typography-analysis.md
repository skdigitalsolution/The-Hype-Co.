# 07 — Typography Analysis

**Audit Method:** Extracted directly from `document.fonts`, `@font-face` rules, and Chrome DevTools `getComputedStyle` on `https://two26.studio/` and `/work`.  
*(Note: `simply-circular`, `degular`, `neue-haas-grotesk`, `Mulish`, and `Inter` observed in Chrome's `document.fonts` came from a user-installed Chrome extension, not from Two26 Studio, and are excluded from this specification.)*

---

## 1. Confirmed Reference Font Families

| CSS Variable | Loaded Family Name | Font File Observed on Webflow CDN | Weight | Role |
| :--- | :--- | :--- | :--- | :--- |
| `--font-primary` | `Mdnichrometest` | `MDNichromeTest-Bold.woff` | `700` | Monumental uppercase Hero H1 headlines (`LOOKING SUSPICIOUSLY GOOD`, `A FEW PROJECTS TO BRAG ABOUT`, `SMALL STUDIO, BIG BRAND ENERGY`, `HEYGLUCO`) |
| `--font-primary-dark` | `"Mdnichrometest Dark"` | `MDNichromeTest-Dark.woff` | `400` (Heavy visual weight baked into Dark cut) | Section H2 headings (`SELECTED WORKS`, `THIS IS OUR THING`, `APPARENTLY, THEY LIKE US`, `THINGS YOU MIGHT ASK`), About manifesto (`p.about-para`), Footer heading (`footer-heading`), Service titles, Office rules |
| `--font-secondary` | `Neuemontreal` | `NeueMontreal-Medium.otf` | `500` | Pill labels (`.hero-pill-text`), Nav links, FAQ questions (`.faq-ques`), Card category subtitles, Eyebrow labels |
| `--font-secondary` | `Neuemontreal` | `NeueMontreal-Regular.otf` | `400` | Body paragraphs, FAQ answers, Testimonial quotes, Intro paragraphs, Footer metadata |

---

## 2. Fluid Typography & Root Scaling Architecture

Two26 Studio drives **all** typography and spacing through `em` units relative to a viewport-clamped `body { font-size: var(--size-font); }`:

```css
--size-unit: 16;
--size-container: clamp(var(--size-container-min), 100vw, var(--size-container-max));
--size-font: calc(var(--size-container) / (var(--size-container-ideal) / var(--size-unit)));
```

| Breakpoint | Media Query | Ideal Width | Clamp Min → Max | Resulting `1em` (`body` font-size) |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `>= 992px` | `1440` | `992px` → `1920px` | `11.02px` (`992px`) → **`16.00px` (`1440px`)** → **`21.3333px` (`1920px`)** |
| **Tablet** | `<= 991px` | `834` | `768px` → `991px` | **`14.7338px` (`768px`)** → `19.01px` (`991px`) |
| **Mobile Landscape** | `<= 767px` | `550` | `480px` → `767px` | `13.96px` (`480px`) → `22.31px` (`767px`) |
| **Mobile Portrait** | `<= 479px` | `390` | `320px` → `479px` | `13.13px` (`320px`) → **`16.00px` (`390px`)** → `19.65px` (`479px`) |

---

## 3. Observed Type Scale & Computed Metrics

| Element / Selector | Font Family | Weight | Relative Size | Computed at `1920px` | Computed at `1440px` | Line Height | Letter Spacing | Transform / Align |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`h1.heading.left-align`** (`/work`, `/about`) | `Mdnichrometest` | `700` | `10em` | `213.333px` | `160px` | `80%` (`170.67px`) | `normal` | `uppercase`, `right` |
| **`h1.heading`** (Home Hero) | `Mdnichrometest` | `700` | `8em` (`7em` at `<=991px`) | `170.667px` | `128px` (`103.26px` at `768px`) | `80%` (`136.53px`) | `normal` | `uppercase`, `center` |
| **`h2.section-heading`** | `"Mdnichrometest Dark"` | `400` | `6.25em` | `133.333px` | `100px` | `85%` (`113.33px`) | `normal` | `uppercase`, `left`/`center` |
| **`p.about-para`** (About Manifesto) | `"Mdnichrometest Dark"` | `400` | `5em` | `106.667px` | `80px` | `105%` (`112px`) | `-1px` | Sentence case, `center` |
| **`h2.footer-heading`** | `"Mdnichrometest Dark"` | `400` | `3.75em` | `80px` | `60px` | `105%` (`84px`) | `normal` | Sentence case, `left` |
| **`.faq-ques`** | `Neuemontreal` | `500` | `1.125em` | `24px` | `18px` | `80%` (`19.2px`) | `normal` | Sentence case |
| **`.hero-pill-text`** | `Neuemontreal` | `500` | `1em` | `21.3333px` | `16px` | `20px` (inherited) | `normal` | Sentence case |
| **Navbar links (`Work`, `About us`)** | `Neuemontreal` | `500` *(visual)* | `~0.875–1em` | `~18–21px` | `~14–16px` | `20px` | `normal` | Sentence case |

---

## 4. Font Licensing Verification & Legal Alternatives for The Hype Co.

### 4.1 Legal Availability Check
1. **MD Nichrome (`MDNichromeTest-Bold.woff`, `MDNichromeTest-Dark.woff`):**
   - Designed by **Mass-Driver** (commercial foundry). The `Test` suffix in `MDNichromeTest` explicitly denotes a trial/test font file embedded on Two26 Studio's Webflow project.
   - **Legal Rule:** We **cannot** copy or redistribute `.woff`/`.otf` files from `cdn.prod.website-files.com` without a commercial licence. Commercial web use of MD Nichrome requires purchasing a webfont licence from Mass-Driver, or using a legally licensed / open-source visual equivalent.
2. **Neue Montreal (`NeueMontreal-Medium.otf`, `NeueMontreal-Regular.otf`):**
   - Designed by **Pangram Pangram Foundry**. Commercial web licences are available for purchase (`pangrampangram.com`), while free trial weights are strictly for personal/pitch testing (not commercial production).

### 4.2 Recommended Legal Font Alternatives (If Commercial Licences Are Not Purchased)

| Reference Font | Visual Characteristics | Recommended Open-Source / Google Fonts Alternative (Free Commercial SIL OFL) | Commercial Foundry Option |
| :--- | :--- | :--- | :--- |
| **MD Nichrome Bold / Dark** | Condensed/semi-condensed, high-impact retro-modern grotesque with flat terminals, tight `80%–85%` line-height, bold personality | **Syne** (700/800) or **Barlow Condensed** (700/800) or **Anton** / **Archivo Narrow** / **Space Grotesk** + **Antonio** *(best condensed match: **Barlow Condensed** 700/800 or **Bebas Neue** / **Big Shoulders Display** for ultra-tight uppercase display, paired with **Plus Jakarta Sans** / **Space Grotesk** for mixed-case manifesto)* | Purchase **MD Nichrome** webfont licence from Mass-Driver |
| **Neue Montreal Regular / Medium** | Clean, neo-grotesque Swiss sans with neutral aperture, crisp legibility at `14–24px`, modern editorial warmth | **Plus Jakarta Sans** (400/500) or **Inter** / **DM Sans** / **Manrope** (**DM Sans** or **Plus Jakarta Sans** matches Neue Montreal's humanist warmth best) | Purchase **Neue Montreal** webfont licence from Pangram Pangram |

*(Recommendation for Phase 03/04: Confirm with the client whether they wish to purchase MD Nichrome + Neue Montreal web licences or use zero-cost commercial SIL OFL alternatives such as **Barlow Condensed** / **Big Shoulders Display** + **DM Sans** / **Plus Jakarta Sans**.)*
