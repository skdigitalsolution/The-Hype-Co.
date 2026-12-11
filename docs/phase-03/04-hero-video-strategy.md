# 04 — Hero Video Strategy (Desktop & Mobile)

---

## 1. Desktop Homepage Hero (`VID-02`: `pixabay-video-197621.mp4`)

### 1.1 Source Audit & Segment Selection
- **Original Clip:** `3840×2160` (16:9), `24.45s`, `29.97 fps`, `72.21 MiB`, `AAC` audio.
- **Visual Frame Audit (`docs/phase-03/previews/vid02_t02s.jpg` – `vid02_t22s.jpg`):**
  - `0s–6s`: Camera starts tightly over crowd heads before the main stage lights enter frame.
  - **`8s–18s` (Selected 10.01s Continuous Hero Loop):** Smooth continuous drone pull-back keeping the illuminated cyan/blue concert stage, FOH mix booth, and dense festival crowd centered cleanly without exposing empty parking lots seen after `20s`.
- **Poster Frame Selection:** `t = 12s` (`public/assets/posters/hero-desktop-poster.webp`, `1280×720`, `153.6 KB`).

### 1.2 Desktop Deliverables & Parameters
| Variant | Path | Resolution | Duration | Size | Encoding Profile | Intended Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop Primary** | `public/assets/videos/hero/hero-desktop-1080p.mp4` | `1920×1080` | `10.01s` | `3.98 MiB` (`4,170,393` B) | `libx264`, `high@L4.1`, `yuv420p`, CRF `26`, `maxrate 3200k`, `-an`, `+faststart` | Standard desktop (`>= 768px`) |
| **Desktop Lightweight** | `public/assets/videos/hero/hero-desktop-720p.mp4` | `1280×720` | `10.01s` | `2.21 MiB` (`2,314,379` B) | `libx264`, `high@L4.1`, `yuv420p`, CRF `27`, `maxrate 1800k`, `-an`, `+faststart` | Save-Data / slower connection fallback |

---

## 2. Mobile Homepage Hero (`VID-01`: `pixabay-video-236095.mp4`)

### 2.1 Source Audit & Composition Preservation
- **Original Clip:** `2160×3840` (9:16 Vertical), `11.63s`, `30 fps`, `57.98 MiB`, silent.
- **Visual Frame Audit (`vid01_t02s.jpg`, `vid01_t05s.jpg`):** Entire `11.63s` clip is continuous overhead aerial Dandiya/Garba celebration under magenta/red stage lighting. Kept full `11.63s` duration and exact `9:16` vertical composition (zero stretching/cropping).
- **Poster Frame Selection:** `t = 2.5s` (`public/assets/posters/hero-mobile-poster.webp`, `720×1280`, `125.3 KB`).

### 2.2 Mobile Deliverables & Parameters
| Variant | Path | Resolution | Duration | Size | Encoding Profile | Intended Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile Primary** | `public/assets/videos/hero/hero-mobile-720p.mp4` | `720×1280` | `11.63s` | `2.20 MiB` (`2,306,783` B) | `libx264`, `high@L4.1`, `yuv420p`, CRF `27`, `maxrate 1500k`, `-an`, `+faststart` | Default mobile (`<= 767px`) |
| **Mobile High-Quality** | `public/assets/videos/hero/hero-mobile-1080p.mp4` | `1080×1920` | `11.63s` | `4.41 MiB` (`4,623,861` B) | `libx264`, `high@L4.1`, `yuv420p`, CRF `26`, `maxrate 3000k`, `-an`, `+faststart` | High-DPI mobile / Showcase vertical hero |

---

## 3. Target Alignment Check
- Desktop primary hero target (`3–5 MB`): **`3.98 MiB`** (Pass)
- Mobile primary hero target (`1.5–2.5 MB`): **`2.20 MiB`** (Pass)
- Simultaneous dual-download prevention: Render only one `<video>` element at runtime via viewport/reduced-motion matchMedia.
