# 09 — Media Performance Budget & Reduction Analysis

**Note:** Total media repository footprint (`public/assets/`) must **never** be confused with initial page payload. Initial above-the-fold page load on `/` only downloads **1 poster + 1 active hero video + 1 brand logo** (`~4.15 MiB` on desktop, `~2.34 MiB` on mobile).

---

## 1. Original vs. Production Library Size Comparison

| Category | Original Size (`source-assets/`) | Primary Optimized Set Size (`public/assets/`) | Complete Variant Set Size (`public/assets/`) | Reduction (Primary Set) | Reduction (All Variants) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **5 Photographs** | `16,524,026` B (`15.76 MiB`) | `986,044` B (`0.94 MiB`, `1280w` set) | `3,450,264` B (`3.29 MiB`, `480w–1920w` × 5 = 20 files) | `94.0%` | `79.1%` |
| **14 Videos** | `387,351,935` B (`369.41 MiB`) | `39,316,036` B (`37.49 MiB`, 14 primary MP4s) | `46,254,276` B (`44.11 MiB`, 16 MP4s) | `89.8%` | `88.1%` |
| **14 Video Posters** | *(Generated from videos)* | `1,623,196` B (`1.55 MiB`) | `1,623,196` B (`1.55 MiB`) | N/A | N/A |
| **Brand Logo (`BRAND-01`)** | `25,486` B (`0.02 MiB`) | `25,486` B (`image.webp`) | `59,680` B (`0.06 MiB`, `1600w+800w+400w`) | `0%` (unmodified) | N/A |
| **TOTAL MEDIA LIBRARY** | **`403,901,447` B (`385.19 MiB`)** | **`41,950,762` B (`40.01 MiB`)** | **`51,387,416` B (`49.01 MiB`)** | **`89.6%`** | **`87.3%`** |

---

## 2. Target Budget vs. Actual Achieved

| Budget Item | Phase 03 Target | Measured Result | Status |
| :--- | :--- | :--- | :--- |
| **Desktop Primary Hero (`hero-desktop-1080p.mp4`)** | `~3–5 MB` | **`3.98 MiB`** (`4,170,393` B) | **Within Target** |
| **Mobile Primary Hero (`hero-mobile-720p.mp4`)** | `~1.5–2.5 MB` | **`2.20 MiB`** (`2,306,783` B) | **Within Target** |
| **Responsive Image (`480w`)** | `30–80 KB` | **`33.8 – 44.0 KB`** | **Within Target** |
| **Responsive Image (`768w`)** | `60–150 KB` | **`68.2 – 100.9 KB`** | **Within Target** |
| **Responsive Image (`1280w`)** | `120–300 KB` | **`144.3 – 253.7 KB`** | **Within Target** |
| **Responsive Image (`1920w`)** | `200–500 KB` | **`257.8 – 466.2 KB`** | **Within Target** |
| **Video Posters (`14` WebPs)** | `40–200 KB` | **`37.6 – 199.0 KB`** | **Within Target** |
| **Decorative Video Loops (`12` primary)** | `~1–4 MB` each | **`1.44 – 3.65 MiB`** (`VID-10` is `4.26 MiB` at 12s 1080p high-detail aerial) | **11/12 inside; `VID-10` +0.26 MiB for aerial clarity** |
| **Primary Optimized Media Library** | `~25–45 MiB` | **`40.01 MiB`** (`41,950,762` B) | **Within Target (`89.6%` reduction)** |
