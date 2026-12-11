# 02 — Image Optimization Report

**Processing Tool:** Sharp (`tools/media-processing/node_modules/sharp` — libvips / libwebp, Lanczos3 resampling, EXIF stripped, sRGB preserved)  
**Canonical Principle:** Zero duplicate files across service folders; shared photographs map via `production-asset-manifest.json`. Zero upscaling, zero permanent cropping, original aspect ratios preserved.

---

## 1. Original vs. Optimized Responsive WebP Inventory

| Original ID & Filename | Original Size & Dimensions | Service Usage | Variant Width | Dimensions | Output Path | Optimized Size | % Reduction vs Original |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **IMG-01**<br>`pexels-photo-22669860.jpg` | `1,752,347` B (`1.67 MiB`)<br>`5478×3652` (3:2) | Events & Live Experiences;<br>MICE & Corporate Travel;<br>Digital & Integrated Comm (support) | `480w`<br>`768w`<br>`1280w`<br>`1920w` | `480×320`<br>`768×512`<br>`1280×853`<br>`1920×1280` | `public/assets/images/events/corporate-event-auditorium-480w.webp`<br>`public/assets/images/events/corporate-event-auditorium-768w.webp`<br>`public/assets/images/events/corporate-event-auditorium-1280w.webp`<br>`public/assets/images/events/corporate-event-auditorium-1920w.webp` | `34,602` B (`33.8 KB`)<br>`69,826` B (`68.2 KB`)<br>`147,780` B (`144.3 KB`)<br>`263,948` B (`257.8 KB`) | `98.0%`<br>`96.0%`<br>`91.6%`<br>`84.9%` |
| **IMG-02**<br>`pexels-photo-14471096.jpg` | `5,226,044` B (`4.98 MiB`)<br>`6936×9248` (3:4) | Exhibitions (mood proxy only);<br>Experiential Marketing & Brand Activations | `480w`<br>`768w`<br>`1280w`<br>`1920w` | `480×640`<br>`768×1024`<br>`1280×1707`<br>`1920×2560` | `public/assets/images/exhibitions/indian-event-booth-480w.webp`<br>`public/assets/images/exhibitions/indian-event-booth-768w.webp`<br>`public/assets/images/exhibitions/indian-event-booth-1280w.webp`<br>`public/assets/images/exhibitions/indian-event-booth-1920w.webp` | `40,648` B (`39.7 KB`)<br>`80,938` B (`79.0 KB`)<br>`176,816` B (`172.7 KB`)<br>`323,924` B (`316.3 KB`) | `99.2%`<br>`98.5%`<br>`96.6%`<br>`93.8%` |
| **IMG-03**<br>`pexels-photo-14395559.jpg` | `3,650,487` B (`3.48 MiB`)<br>`6720×4480` (3:2) | Weddings & Social Celebrations | `480w`<br>`768w`<br>`1280w`<br>`1920w` | `480×320`<br>`768×512`<br>`1280×853`<br>`1920×1280` | `public/assets/images/weddings/indian-wedding-stage-480w.webp`<br>`public/assets/images/weddings/indian-wedding-stage-768w.webp`<br>`public/assets/images/weddings/indian-wedding-stage-1280w.webp`<br>`public/assets/images/weddings/indian-wedding-stage-1920w.webp` | `37,768` B (`36.9 KB`)<br>`84,736` B (`82.8 KB`)<br>`197,144` B (`192.5 KB`)<br>`390,114` B (`381.0 KB`) | `99.0%`<br>`97.7%`<br>`94.6%`<br>`89.3%` |
| **IMG-04**<br>`pexels-photo-36950379.jpg` | `2,345,166` B (`2.24 MiB`)<br>`4284×5712` (3:4) | Sports & Entertainment | `480w`<br>`768w`<br>`1280w`<br>`1920w` | `480×640`<br>`768×1024`<br>`1280×1707`<br>`1920×2560` | `public/assets/images/sports-entertainment/hyderabad-cricket-stadium-480w.webp`<br>`public/assets/images/sports-entertainment/hyderabad-cricket-stadium-768w.webp`<br>`public/assets/images/sports-entertainment/hyderabad-cricket-stadium-1280w.webp`<br>`public/assets/images/sports-entertainment/hyderabad-cricket-stadium-1920w.webp` | `45,066` B (`44.0 KB`)<br>`103,366` B (`100.9 KB`)<br>`259,778` B (`253.7 KB`)<br>`477,378` B (`466.2 KB`) | `98.1%`<br>`95.6%`<br>`88.9%`<br>`79.6%` |
| **IMG-05**<br>`pexels-photo-35743103.jpg` | `3,549,982` B (`3.39 MiB`)<br>`6000×4000` (3:2) | PR & Media Engagement | `480w`<br>`768w`<br>`1280w`<br>`1920w` | `480×320`<br>`768×512`<br>`1280×853`<br>`1920×1280` | `public/assets/images/pr-media/media-press-coverage-480w.webp`<br>`public/assets/images/pr-media/media-press-coverage-768w.webp`<br>`public/assets/images/pr-media/media-press-coverage-1280w.webp`<br>`public/assets/images/pr-media/media-press-coverage-1920w.webp` | `44,316` B (`43.3 KB`)<br>`92,320` B (`90.2 KB`)<br>`204,526` B (`199.7 KB`)<br>`375,270` B (`366.5 KB`) | `98.8%`<br>`97.4%`<br>`94.2%`<br>`89.4%` |

---

## 2. Aggregate Image Savings & Target Compliance

- **Original 5-Photo Total:** `16,524,026` bytes (**`15.76 MiB`**)
- **Primary Delivery Set (`1280w` across all 5 photos):** `986,044` bytes (**`0.94 MiB`**) — **`94.0%` reduction**
- **Complete 20-File Responsive Variant Set (`480w` + `768w` + `1280w` + `1920w`):** `3,450,264` bytes (**`3.29 MiB`**) — **`79.1%` total reduction** even including every breakpoint!
- **Target Audit:** Every single variant (`480w`: 33.8–44.0 KB, `768w`: 68.2–100.9 KB, `1280w`: 144.3–253.7 KB, `1920w`: 257.8–466.2 KB) falls cleanly inside the Phase 03 target bands with crisp visual clarity verified on all `1280w` assets.
