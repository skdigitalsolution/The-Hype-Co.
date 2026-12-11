# 05 — Reference Page Inventory

**Audit Scope:** All publicly accessible internal routes and external endpoints discovered via live inspection of `https://two26.studio/`.

---

## 1. Accessible Public Pages Discovered

| Page Title (Observed `<title>`) | Exact URL | Page Role | Inspected Live? | Key Sections & Differences | Reference Screenshots |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Two26 Studio | Boutique Design Studio` | `https://two26.studio/` | Homepage | **Yes** | Preloader, Blush Hero + video, Tilted Marquee, Pinned About Reveal, Showcase Marquee, 6-Card Selected Works, 7-Step DrawSVG Services, Stacked Testimonials, Chat-Bubble FAQ, Full-Viewport Orange Footer | [`01_home_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/01_home_1920x1080_hero.png) – [`17_home_1920x1080_footer_bottom.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/17_home_1920x1080_footer_bottom.png) |
| `Work - Two26 Studio | Boutique Design Studio` | `https://two26.studio/work` | Portfolio Index | **Yes** | Cream `#fdf8f5` Hero (`10em` right-aligned `A FEW PROJECTS TO BRAG ABOUT` + 2 black tilted pills + cat-in-box illustration + intro paragraph); Full 8-project 3-col grid (`4076.27px` total `<main>` height at `1920px`); Orange Footer | [`18_work_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/18_work_1920x1080_hero.png) – [`22_work_1920x1080_footer.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/22_work_1920x1080_footer.png) |
| `About Us - Two26 Studio | Boutique Design Studio` | `https://two26.studio/about` | Studio / About Page | **Yes** | Cream Hero (`SMALL STUDIO, BIG BRAND ENERGY` + founders illustration + intro copy); Winding orange path into `HOW WE STARTED`; Dual-hand founder story; `#ff5400` 3-col Team Portraits (`THIS IS PRETTY MUCH EVERYONE`); 4-col `BEHIND THE WORK` collage; Scroll-expanding `THE OFFICE RULES 01–04`; `WE'VE GOT RANGE` outline pill cloud; Footer | [`23_about_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/23_about_1920x1080_hero.png) – [`29_about_1920x1080_capabilities.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/29_about_1920x1080_capabilities.png) |
| `Work — Two26 Creative Studio` | `https://two26.studio/work/heygluco` | CMS Case Study Detail | **Yes** | Minimal 2-button header (`< Back to our work` + `Let's Talk`); Full-bleed gradient/illustrated hero (`HEYGLUCO` bottom-left); Split editorial (`The Context` / `The Solution` + sticky `Project year - 2026`); Scope pill tags; Full-width gallery & 8 autoplaying muted Vimeo background embeds; Footer | [`30_case_heygluco_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/30_case_heygluco_1920x1080_hero.png) – [`33_case_heygluco_1920x1080_media.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/33_case_heygluco_1920x1080_media.png) |

---

## 2. All CMS Case Study Routes Discovered on `/work`

| # | Project Name | Category Label | Exact URL | Appears on Homepage? |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **HEYGLUCO** | Health & Wellness | `https://two26.studio/work/heygluco` | Yes (Row 1, Col 1) |
| 2 | **THE BAGEL BAR** | Food & Beverage | `https://two26.studio/work/bagel-bar` | Yes (Row 1, Col 2) |
| 3 | **TANTI MARIA** | Food & Retail | `https://two26.studio/work/tanti-maria` | Yes (Row 1, Col 3) |
| 4 | **MUNCHIES AND CREAM** | Food & Beverage | `https://two26.studio/work/munchies-and-cream` | Yes (Row 2, Col 1) |
| 5 | **MVP** | Fitness / Sports | `https://two26.studio/work/mvp` | Yes (Row 2, Col 2) |
| 6 | **YUM YUM** | Food & Beverage | `https://two26.studio/work/yum-yum` | Yes (Row 2, Col 3) |
| 7 | **LP ONE (LPI)** | Discovered on `/work` Row 3 | `https://two26.studio/work/lpi` | No (`/work` only) |
| 8 | **MERCI** | Discovered on `/work` Row 3 | `https://two26.studio/work/merci` | No (`/work` only) |

---

## 3. Navigation & Trigger Links Inventory
- **Primary Header:** `Work` (`/work`), `About us` (`/about`), Center Logo (`/`), `Let's Talk` (`#` → opens Contact Modal overlay).
- **Footer Links:** `Work` (`/work`), `About us` (`/about`), `Let's Talk` (`#` → opens Contact Modal), `Behance` (`#` placeholder in current live site), `LinkedIn` (`https://www.linkedin.com/company/two26-studio/`), `bogdan@two26.studio` (`mailto:`).
- **Contact Modal Links:** `bogdan@two26.studio`, `diana@two26.studio`, `Instagram` (`https://www.instagram.com/two26_studio/`), `LinkedIn`, `Close` (`href="/work"` intercepted with `preventDefault()`).
- **No Dedicated Standalone `/contact` or `/services` Route:** Contact is handled via a global full-screen modal overlay, and Services live directly on the Homepage (plus capability pills on `/about`).
- **HTTP Discovery Note:** Direct non-browser requests to `/robots.txt` and `/sitemap.xml` returned `403 Forbidden` (Cloudflare edge challenge on non-browser clients).
