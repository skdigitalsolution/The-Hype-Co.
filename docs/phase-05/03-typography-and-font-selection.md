# 03 — Typography Selection, Visual Comparison & Font Architecture

## 1. Licensing Decision
Phase 01 identified the commercial test fonts used on Two26 Studio (`MD Nichrome Test Bold/Dark` and `Neue Montreal Regular/Medium`). Those files are copyrighted commercial software and were neither extracted from the reference site nor installed. Instead, 7 legally verified **SIL Open Font License 1.1** (`@fontsource/*`, `hasLICENSE: true`) candidates were evaluated inside an isolated tool workspace (`tools/font-eval/`, ignored from app builds).

## 2. Candidates Evaluated & Visual Comparison

### Display Candidates (vs. Reference `MD Nichrome Test`)
- **Barlow Condensed (`700`, `800`) — SELECTED:** Medium-condensed editorial proportion (`~0.68` width ratio vs. full-width sans) with rounded geometric bowls (`C`, `O`, `G`, `S`, `D`) and clean multi-line tight leading (`0.84–0.88`) without ascender/descender overlap.
- **Big Shoulders Display:** Excessively condensed vertically; stretched line height visually and felt significantly narrower than `MD Nichrome`.
- **Antonio:** Too narrow across uppercase display headlines (`WE CREATE HYPE.`), losing Two26's stockier poster presence.
- **Archivo Narrow:** Boxier horizontal terminals felt overly mechanical/technical compared with Two26's playful warmth.

### Body Candidates (vs. Reference `Neue Montreal`)
- **DM Sans (`400`, `500`) — SELECTED:** Clean neo-grotesque geometry, open counters, crisp figure proportions (`9–5`), and high legibility across pill navigation (`Work`, `Let's Talk`), body copy, and FAQ bubbles.
- **Plus Jakarta Sans:** Slightly rounder apertures and wider horizontal rhythm than `Neue Montreal`.
- **Instrument Sans:** Slightly tighter tracking in lowercase editorial paragraphs.

### Comparison Evidence
- Desktop board (`1440×900`): [01_typography_comparison_1440x900.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-05/verification/typography/01_typography_comparison_1440x900.png)
- Mobile board (`390×844`): [02_typography_comparison_390x844.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-05/verification/typography/02_typography_comparison_390x844.png)
- Verified specimens tested: `THE HYPE CO.`, `EVENTS. EXHIBITIONS. EXPERIENCES.`, `WE CREATE HYPE.`, `FROM CONCEPT TO EXECUTION.`, `EXPERIENCES THAT MAKE AN IMPACT.`, `LET'S TALK.`, `WHAT WE DO.`

### Remaining Honest Visual Differences
- `MD Nichrome` possesses signature stylized ink traps (e.g., deep notches on `G`, `S`, `R`, `A`, `K`) and slightly squarer terminal endings that **Barlow Condensed** simplifies into clean grotesque strokes. `Barlow Condensed` delivers the closest open-licensed structural proportion (~85–90% visual rhythm match); if an exact typographic twin is desired before final brand launch, licensing **MD Nichrome** and **Neue Montreal** commercially remains the recommended upgrade path.

## 3. Self-Hosted Font Inventory & Footprint
Zero external font CDN calls (no Google Fonts or Adobe Fonts) are made at runtime. All WOFF2 binaries and licenses live inside `public/assets/fonts/`:

| File | Family & Weight | Size (Bytes) | Role / Preload |
| :--- | :--- | ---: | :--- |
| [barlow-condensed-latin-700-normal.woff2](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/display/barlow-condensed-latin-700-normal.woff2) | Barlow Condensed `700` | `22,444` | Section headings, manifesto, subheadings |
| [barlow-condensed-latin-800-normal.woff2](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/display/barlow-condensed-latin-800-normal.woff2) | Barlow Condensed `800` | `22,464` | Hero `Display XL` / `Display LG` (**Preloaded**) |
| [dm-sans-latin-400-normal.woff2](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/body/dm-sans-latin-400-normal.woff2) | DM Sans `400` | `14,200` | Default copy, captions (**Preloaded**) |
| [dm-sans-latin-500-normal.woff2](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/body/dm-sans-latin-500-normal.woff2) | DM Sans `500` | `14,304` | Pills, buttons, labels, lead body |
| **Total Webfont Payload** | **4 Latin WOFF2 files** | **`73,412` (`71.69 KB`)** | `font-display: swap` in [fonts.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/fonts.css) |

- License Records: [barlow-condensed-OFL-1.1.txt](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/licences/barlow-condensed-OFL-1.1.txt) (`6,167 B`), [dm-sans-OFL-1.1.txt](file:///C:/Users/Home/Desktop/the-hype-co/public/assets/fonts/licences/dm-sans-OFL-1.1.txt) (`4,502 B`).
- Chrome DevTools verification confirmed `document.fonts.status === "loaded"` across all 4 faces with `200 OK` local responses.

## 4. Typography Ramp ([typography.css](file:///C:/Users/Home/Desktop/the-hype-co/src/styles/typography.css))

| Class | Font / Weight | Desktop Scale (`1440px` `1em=16px`) | Line Height | Mobile Portrait (`<=479px`) |
| :--- | :--- | :--- | :--- | :--- |
| `.type-display-xl` | Barlow Condensed `800` | `10em` (`~160px`) | `0.84` | `4em` (`~64px` at `390px`) |
| `.type-display-lg` | Barlow Condensed `800` | `8em` (`~128px`) | `0.85` | `4.5em` |
| `.type-display-md` / `.type-section-heading` | Barlow Condensed `700` | `6.25em` (`~100px`) | `0.88` | `3em` |
| `.type-manifesto` | Barlow Condensed `700` | `5em` (`~80px`) | `1.04` | `2.5em` |
| `.type-subheading` | Barlow Condensed `700` | `max(1.75rem, 3.75em)` | `1.05` | Scales down cleanly (`>= 28px`) |
| `.type-body-lg` | DM Sans `500` | `max(1.0625rem, 1.125em)` | `1.35` | `>= 17px` readability floor |
| `.type-body` | DM Sans `400` | `max(0.9375rem, 1em)` | `1.50` | `>= 15px` readability floor |
| `.type-body-sm` | DM Sans `400` | `max(0.875rem, 0.875em)` | `1.50` | `>= 14px` readability floor |
| `.type-label` | DM Sans `500` | `max(0.75rem, 0.8125em)` | `1.20` | `>= 12px` uppercase (`0.08em`) |
| `.type-nav` / `.type-pill` / `.type-button` | DM Sans `500` | `max(0.875rem, 0.95em)` | `1.20` | `>= 14px` |
| `.type-caption` | DM Sans `400` | `max(0.75rem, 0.78em)` | `1.40` | `>= 12px` floor |
