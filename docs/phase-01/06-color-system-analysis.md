# 06 — Color System Analysis

**Methodology:** Primary design tokens and computed RGB/hex values extracted directly from Two26 Studio's Webflow stylesheet (`two-26-1dc3272b155235f70ebef7d3d0fb78a1.webflow.shared.b7bbff796.css`) and Chrome DevTools `getComputedStyle`. Secondary/surface tints not bound to root CSS variables are marked explicitly as screenshot-observed or computed-inherited.

---

## 1. Confirmed CSS Root Color Tokens

| Token (Reference Name) | Hex Value | Computed RGB | Source | Role on Two26 Studio |
| :--- | :--- | :--- | :--- | :--- |
| `--brand-primary` | `#ff5400` | `rgb(255, 84, 0)` | Computed CSS (`var(--brand-primary)`) | Primary display H1 headlines, active scroll-revealed words, rotated About pills, DrawSVG active service stroke, Testimonials showcase stage, Footer background, Contact Modal background, CTA inner circle, nav pill hover flood, FAQ active outline, `26` avatar badge, project card category text & arrow buttons |
| `--brand-white` | `#fdf8f5` | `rgb(253, 248, 245)` | Computed CSS (`var(--brand-white)`) | Warm cream page canvas, navbar link pill background, Testimonial card surface, Footer heading/text/monumental `TWO 26` wordmark, Contact Modal headline & close pill |
| `--brand-black` | `#000000` | `rgb(0, 0, 0)` | Computed CSS (`var(--brand-black)`) | Section H2 headings, settled About manifesto copy, `"Let's Talk"` CTA pill fill, hero tilted pills, nav link text, office rule headings, body paragraphs |
| `--brand-accent` | `#f9e2e1` | `rgb(249, 226, 225)` | Computed CSS (`var(--brand-accent)`) | Preloader full-screen background, Homepage Hero background, Hero pill text color (`color` & `-webkit-text-stroke-color`) |

---

## 2. Extended Surface, Border, & State Palette (Computed + Visual Audit)

| Usage | Value | Verification Method | Notes |
| :--- | :--- | :--- | :--- |
| **Header Bar Background** | `rgba(0, 0, 0, 0)` (Transparent) | Computed CSS | Floats fixed over hero blush, cream sections, and orange footer |
| **Collapsed FAQ Item Background** | Warm sand-blush (~`#f3e6de`–`#f2e5dd`) | Screenshot-sampled (`15_home_faq.png`) | Soft tonal contrast against `#fdf8f5` section background |
| **FAQ Active Question Border** | `1px solid #ff5400` | Computed CSS + Screenshot (`15_home_faq.png`) | Highlighted orange border on expanded question pill |
| **FAQ Expanded Answer Border** | Subtle warm gray/beige hairline (~`#d8cfc9`) | Screenshot (`15_home_faq.png`) | Outlines white/cream reply bubble |
| **Office Rules Divider Line** | `1px solid #ff5400` (or warm orange hairline) | Screenshot (`28_about_1920x1080_office_rules.png`) | Horizontal animated divider rules under `THE OFFICE RULES 01–04` |
| **Services Inactive Path Track** | Pale peach (~`#f9c8b3` / `#ff5400` at low opacity) | Screenshot (`10_home_services_1.png`) | Unfilled background SVG stroke before DrawSVG scrubs `#ff5400` over it |
| **About Text Unrevealed State** | Pale peach (~`#f8b89b`) | Screenshot (`02_home_1920x1080_about_initial.png`, `04_home_1920x1080_about_pills.png`) | SplitText initial state before scrubbing through `#ff5400` to `#000000` |
| **Services Description Pill Border** | `1px solid #ff5400` | Screenshot (`10_home_services_1.png`) | Thin orange pill outline around dark-orange/orange body copy |
| **Footer Decorative Loop Strokes** | Slightly lighter/translucent orange on `#ff5400` | Screenshot (`17_home_footer_bottom.png`) | Subtle low-contrast tonal ribbon texture behind footer grid |
| **Contact Modal Subhead** | Soft peach-white (`rgba(253,248,245,0.65)` approx.) | Screenshot (`04_contact_modal_open.png`) | `"or just say hello!"` beneath bold `#fdf8f5` headline |
| **Case Study Hero (`heygluco`)** | Soft cyan-to-slate radial/linear gradient + `#fdf8f5` H1 | Screenshot (`30_case_heygluco_1920x1080_hero.png`) | Project-specific brand palette per case study CMS item |
| **Default Inherited Body Text** | `#333333` (`rgb(51, 51, 51)`) | Computed CSS (`body`) | Webflow base body color where `#000000` isn't explicitly applied |

---

## 3. Compatibility Assessment with The Hype Co. Brand Colors

| Brand Element | The Hype Co. (`image.webp`) | Two26 Studio Reference | Design Alignment Decision |
| :--- | :--- | :--- | :--- |
| **Primary Accent** | `#FF5000` (International Orange) | `#ff5400` (Vibrant Orange) | **99% Visual Match** — `#ff5400` / `#FF5000` align naturally without altering the reference aesthetic |
| **Light Editorial Surfaces** | N/A (Logo is on black box) | `#fdf8f5` (Cream) & `#f9e2e1` (Blush) | **Preserve Two26 Studio surfaces** (`#fdf8f5`, `#f9e2e1`) for the website canvas; do NOT turn the whole site black-and-orange |
| **Ink / Contrast** | `#000000` | `#000000` | **Exact Match** — Used for section headings, CTA pills, body hierarchy, and tilted badges |
| **High-Contrast Text on Orange** | `#FFFFFF` | `#fdf8f5` | Use `#fdf8f5` (or `#FFFFFF` inside exact logo asset) for warm editorial harmony |
