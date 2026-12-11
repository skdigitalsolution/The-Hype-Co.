# 04 — Reference Website Overview

**Primary Reference:** `https://two26.studio/`  
**Additional Reference:** `https://two26.studio/work`  
**Inspection Method:** Live Google Chrome inspection via Chrome DevTools MCP across Desktop (`1920×1080`, `1440×900`, `1280×800`) and Tablet (`1024×768`, `768×1024`) viewports, DOM/computed-style extraction, network header inspection, and 50 archived screenshots in [`references/`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references).

---

## 1. Creative Direction & Brand Personality

Two26 Studio is a Bucharest-based boutique branding and digital design studio founded by Bogdan and Diana Apalaghiei. Its website rejects generic corporate agency layouts in favor of an **editorial-meets-playful-craft** visual system built on:

1. **Bold Monumental Condensed Typography + Humanist Grotesque Contrast:** Huge uppercase condensed display headlines (`MD Nichrome Test Bold/Dark`) paired with clean, unpretentious grotesque body/UI copy (`Neue Montreal`).
2. **High-Impact Warm Palette:** Electric international orange (`#ff5400`), soft blush hero surface (`#f9e2e1`), warm cream editorial canvas (`#fdf8f5`), and sharp ink black (`#000000`).
3. **Handcrafted Illustration & Video Integration:** Custom line-drawn character illustrations, looping hero illustrated video, animated Lottie service icons, and organic winding SVG paths connecting sections rather than boxed grid dividers.
4. **Playful Tilted Pill Annotations:** Small black or orange rotated pill tags (`"Branding & design"`, `"Independent studio"`, `"No funny business"`, `"Professional overthinkers"`) layered deliberately across display typography.
5. **Choreographed Scroll Storytelling:** Every band flows seamlessly into the next via pinned word-by-word color reveals, tilted/arched marquee ribbons, 3D-to-flat perspective card entrances, scroll-drawn S-curve SVG paths, stacked interactive testimonial cards, chat-bubble FAQ accordions, and a full-viewport (`100svh`) signature orange footer.

---

## 2. Homepage Section Architecture (`https://two26.studio/`)

Computed `<main class="main">` height at `1920×1080`: **`17,035.1 px`** (including ScrollTrigger pin spacing).

| Order | Section | Background Tone | Key Visual & Interactive Role | Reference Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| **00** | **Preloader Overlay** | `#f9e2e1` (Blush Pink) | Full-screen intro drawing the `TWO 26` SVG logotype stroke in `#ff5400`, then transitioning out (`data-two26-loader-done="true"`) | [`08_preloader_mid_1440x900.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/08_preloader_mid_1440x900.png) |
| **01** | **Hero Section** | `#f9e2e1` (Blush Pink) | Centered 2-line display H1 (`LOOKING SUSPICIOUSLY GOOD`), 3 tilted `#000` pills (`Branding & design`, `Independent studio`, `No funny business`), looping walking founders video (`1920×853`), two cats at bottom corners | [`01_home_1920x1080_hero.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/01_home_1920x1080_hero.png) |
| **02** | **Tilted Marquee Ribbon** | `#ff5400` Strip | Continuous scrolling uppercase strip (`LET'S MAKE IT MAKE SENSE • GOOD LOOKS INCLUDED •`) angled across the Hero-to-About transition | [`02_home_1920x1080_about_initial.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/02_home_1920x1080_about_initial.png) |
| **03** | **A Bit About Us (Pinned)** | `#fdf8f5` (Warm Cream) | Pinned centered editorial manifesto (`5em` MD Nichrome Dark); words scrub from pale peach → `#ff5400` → `#000`, punctuated by 3 tilted `#ff5400` pills | [`04_home_1920x1080_about_pills.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/04_home_1920x1080_about_pills.png) |
| **04** | **Showcase Marquee** | `#fdf8f5` | Infinite horizontal strip of square project media tiles (both static renders and looping square `666.66×666.66` videos) | [`05_home_1920x1080_about_end_showcase.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/05_home_1920x1080_about_end_showcase.png) |
| **05** | **Selected Works** | `#fdf8f5` | Label `FEATURED PROJECTS` + centered `SELECTED WORKS`, 3-column × 2-row tall portrait project cards (`43em` height) with 3D-to-flat scroll entrance + hover image swap, followed by *"WE COULD KEEP GOING..."* + `"See all projects"` CTA | [`07_home_1920x1080_works_row1.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/07_home_1920x1080_works_row1.png) |
| **06** | **Our Services** | `#fdf8f5` | `OUR SERVICES` / `THIS IS OUR THING` above a winding full-section S-curve SVG path that draws in `#ff5400` as you scroll past 7 capabilities (`Brand Strategy` → `Art Direction`), each with an animated Lottie icon badge and bordered description pill | [`10_home_services_1.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/10_home_1920x1080_services_1.png) |
| **07** | **Testimonials** | `#fdf8f5` + `#ff5400` Container | `TESTIMONIALS` / `APPARENTLY, THEY LIKE US` above a large rounded `#ff5400` stage holding 5 fanned `#fdf8f5` quote cards (`click` advances stack, custom circular `↑` cursor) + 5-dash vertical indicator | [`14_home_testimonials_stack.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/14_home_1920x1080_testimonials_stack.png) |
| **08** | **FAQ** | `#fdf8f5` | Split 2-column layout: sticky-feel left column (`FREQUENTLY ASKED QUESTIONS` / `THINGS YOU MIGHT ASK` + sleeping cat with orange arrow) & right column of 7 chat-bubble accordion items with `26` orange avatar badge | [`15_home_1920x1080_faq.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/15_home_1920x1080_faq.png) |
| **09** | **Footer** | `#ff5400` | Full `100svh` orange footer with subtle tonal decorative loop paths, `"Okay, that's enough website"`, `"Let's Talk"` CTA, email/location/hours/links, and monumental edge-to-edge `#fdf8f5` `TWO 26` logotype | [`17_home_footer_bottom.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/desktop/17_home_1920x1080_footer_bottom.png) |

---

## 3. Global Overlay Elements
- **Fixed Header (`header.header`, `z-index: 999`):** Transparent bar (`height: 98.6px` at `1920px`) spanning three zones: Left pill links (`Work`, `About us`), Center orange `TWO 26` SVG logo (`127×28px`), Right studio hours (`Monday–Friday 10:00–17:00`) + magnetic `"Let's Talk"` CTA pill.
- **Full-Screen Contact Modal:** Triggered by any `"Let's Talk"` CTA. Full `#ff5400` overlay with white `TWO 26` logo, white `× Close` pill, display headline (`WANT TO START A NEW PROJECT? or just say hello!`), direct email links (`bogdan@two26.studio`, `diana@two26.studio`), illustrated hand holding `"LET'S TALK :)"` card, and outlined bottom `Instagram` / `LinkedIn` pills. ([`04_contact_modal_open.png`](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-01/references/interactions/04_contact_modal_open.png))
- **Awwwards Fixed Badge:** `53.08×171.36px` black vertical ribbon pinned at `top: 50%; right: 0` (`z-index: 999`) — external recognition badge specific to Two26 Studio (not to be copied onto The Hype Co.).
