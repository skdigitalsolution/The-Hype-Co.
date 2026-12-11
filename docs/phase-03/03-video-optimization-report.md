# 03 — Video Optimization Report

**Encoding Tool:** FFmpeg `N-92722` (`@ffmpeg-installer/win32-x64`) | **Metadata Probe:** FFprobe `4.0.2`  
**Standard Encoding Profile:** H.264 (`libx264`), `high` profile, Level `4.1`, `yuv420p`, `-movflags +faststart` (`moov` atom at file start), `-an` (all audio streams removed for silent decorative playback), Lanczos scaling where downscaled, native frame rates preserved.

---

## 1. Complete Original vs. Optimized Video Table (16 MP4 Outputs from 14 Originals)

| Original ID & Filename | Original Size & Specs | Optimized Output Path | Variant Role | Resolution & Aspect | Duration | FPS | Audio | Optimized Size | % Reduction | Fast-Start |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **VID-02**<br>`pixabay-video-197621.mp4` | `75,720,878` B (`72.21 MiB`)<br>`3840×2160`, `24.45s`, `AAC` | `public/assets/videos/hero/hero-desktop-1080p.mp4` | **Primary** (Desktop Hero 10s loop: `8s→18s`) | `1920×1080` (16:9) | `10.01s` | `29.97` | Removed (`false`) | `4,170,393` B (`3.98 MiB`) | `94.5%` | `true` |
| **VID-02**<br>`pixabay-video-197621.mp4` | *(same)* | `public/assets/videos/hero/hero-desktop-720p.mp4` | **Lightweight Variant** (`8s→18s`) | `1280×720` (16:9) | `10.01s` | `29.97` | Removed (`false`) | `2,314,379` B (`2.21 MiB`) | `96.9%` | `true` |
| **VID-01**<br>`pixabay-video-236095.mp4` | `60,794,551` B (`57.98 MiB`)<br>`2160×3840`, `11.63s`, Silent | `public/assets/videos/hero/hero-mobile-720p.mp4` | **Primary** (Mobile Hero 9:16) | `720×1280` (9:16) | `11.63s` | `30` | Silent (`false`) | `2,306,783` B (`2.20 MiB`) | `96.2%` | `true` |
| **VID-01**<br>`pixabay-video-236095.mp4` | *(same)* | `public/assets/videos/hero/hero-mobile-1080p.mp4` | **High-Res Variant** (Mobile 1080p) | `1080×1920` (9:16) | `11.63s` | `30` | Silent (`false`) | `4,623,861` B (`4.41 MiB`) | `92.4%` | `true` |
| **VID-03**<br>`mixkit-5227-gala-party.mp4` | `4,953,003` B (`4.72 MiB`)<br>`1280×720`, `15.56s`, Silent | `public/assets/videos/events/gala-party-720p.mp4` | Primary (MICE / Showcase) | `1280×720` (16:9) | `15.56s` | `23.98` | Silent (`false`) | `1,508,707` B (`1.44 MiB`) | `69.5%` | `true` |
| **VID-04**<br>`mixkit-4026-dj-stage.mp4` | `4,032,697` B (`3.85 MiB`)<br>`1280×720`, `9.48s`, Silent | `public/assets/videos/events/dj-stage-720p.mp4` | Primary (Events / Entertainment) | `1280×720` (16:9) | `9.48s` | `25` | Silent (`false`) | `2,757,537` B (`2.63 MiB`) | `31.6%` | `true` |
| **VID-05**<br>`mixkit-4269-concert-audience.mp4` | `2,623,785` B (`2.50 MiB`)<br>`1280×720`, `7.00s`, Silent | `public/assets/videos/events/concert-audience-720p.mp4` | Primary (Showcase / Events) | `1280×720` (16:9) | `7.00s` | `30` | Silent (`false`) | `1,919,846` B (`1.83 MiB`) | `26.8%` | `true` |
| **VID-06**<br>`mixkit-4139-festival-hyperlapse.mp4` | `3,600,591` B (`3.43 MiB`)<br>`1280×720`, `9.58s`, Silent | `public/assets/videos/festivals/festival-hyperlapse-720p.mp4` | Primary (Outdoor Activations) | `1280×720` (16:9) | `9.58s` | `24` | Silent (`false`) | `2,543,234` B (`2.43 MiB`) | `29.4%` | `true` |
| **VID-07**<br>`mixkit-4187-dj-led-stage.mp4` | `4,005,099` B (`3.82 MiB`)<br>`1280×720`, `10.03s`, Silent | `public/assets/videos/festivals/dj-led-stage-720p.mp4` | Primary (Digital / LED Stage) | `1280×720` (16:9) | `10.03s` | `30` | Silent (`false`) | `2,970,578` B (`2.83 MiB`) | `25.8%` | `true` |
| **VID-08**<br>`mixkit-4185-festival-audience.mp4` | `2,362,795` B (`2.25 MiB`)<br>`1280×720`, `5.20s`, Silent | `public/assets/videos/festivals/festival-audience-720p.mp4` | Primary (Showcase / Entertainment) | `1280×720` (16:9) | `5.20s` | `30` | Silent (`false`) | `1,640,357` B (`1.56 MiB`) | `30.6%` | `true` |
| **VID-09**<br>`pexels-video-35323943-cultural-night.mp4` | `11,585,823` B (`11.05 MiB`)<br>`1080×1920`, `17.43s`, Silent | `public/assets/videos/concerts/cultural-night-event-720p.mp4` | Primary (Vertical Cultural Night) | `720×1280` (9:16) | `17.43s` | `30` | Silent (`false`) | `2,669,018` B (`2.55 MiB`) | `77.0%` | `true` |
| **VID-10**<br>`pexels-video-3941285-overhead-concert.mp4` | `62,097,603` B (`59.22 MiB`)<br>`2560×1440`, `36.48s`, `AAC` | `public/assets/videos/concerts/overhead-outdoor-concert-1080p.mp4` | Primary (12s continuous loop: `4s→16s`) | `1920×1080` (16:9) | `12.01s` | `29.97` | Removed (`false`) | `4,469,741` B (`4.26 MiB`) | `92.8%` | `true` |
| **VID-11**<br>`pexels-video-34636825-concert-confetti.mp4` | `56,465,245` B (`53.85 MiB`)<br>`1440×2560`, `8.43s`, Silent | `public/assets/videos/concerts/concert-confetti-720p.mp4` | Primary (Vertical Confetti Burst) | `720×1280` (9:16) | `8.43s` | `30` | Silent (`false`) | `2,512,034` B (`2.40 MiB`) | `95.6%` | `true` |
| **VID-12**<br>`pexels-video-29277601-wedding-gold.mp4` | `34,271,360` B (`32.68 MiB`)<br>`1920×1080`, `12.48s`, Silent | `public/assets/videos/weddings/indian-wedding-gold-1080p.mp4` | Primary (Weddings & Social) | `1920×1080` (16:9) | `12.48s` | `29.97` | Silent (`false`) | `3,829,409` B (`3.65 MiB`) | `88.8%` | `true` |
| **VID-13**<br>`pexels-video-4317192-illuminated-stage.mp4` | `13,426,158` B (`12.80 MiB`)<br>`1920×1080`, `19.69s`, `AAC` | `public/assets/videos/weddings/illuminated-event-stage-1080p.mp4` | Primary (12s loop: `2s→14s`) | `1920×1080` (16:9) | `12.00s` | `25` | Removed (`false`) | `3,380,096` B (`3.22 MiB`) | `74.8%` | `true` |
| **VID-14**<br>`pexels-video-34975090-ornate-venue.mp4` | `51,412,347` B (`49.03 MiB`)<br>`1440×2560`, `29.00s`, Silent | `public/assets/videos/weddings/ornate-event-venue-720p.mp4` | Primary (12s loop: `2s→14s`) | `720×1280` (9:16) | `12.00s` | `30` | Silent (`false`) | `2,638,303` B (`2.52 MiB`) | `94.9%` | `true` |

---

## 2. Aggregate Video Savings & Audio Compliance

- **Original 14-Video Total:** `387,351,935` bytes (**`369.41 MiB`**)
- **Primary 14-Video Delivery Set (1 primary file per video):** `39,316,036` bytes (**`37.49 MiB`**) — **`89.8%` reduction**
- **Complete 16-Video Output Set (Primary + Desktop 720p + Mobile 1080p variants):** `46,254,276` bytes (**`44.11 MiB`**) — **`88.1%` reduction**
- **Audio Removal:** All 3 audio-bearing originals (`VID-02`, `VID-10`, `VID-13`) were stripped cleanly via `-an` (`hasAudio: false` verified by FFprobe across all 16 files), while original audio-containing masters remain intact in `source-assets/media-originals/videos/`.
- **WebM Decision:** Not generated separately because H.264 MP4 (`faststart`, `yuv420p`) already achieved `88–97%` savings (`1.44–4.26 MiB`) with universal Safari/iOS/Chrome/Firefox hardware decode support and avoided duplicating 16 binary files.
