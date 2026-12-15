# Phase 22 — MICE Formats (`FOUR WAYS TO CONNECT.`) & Screened Real Photography

## 1. Visual Screening & Licensing Ledger (Phase 22 Additions)

In addition to the screened Phase 21.1 photography library (`PHOTO-CONF-HALL`, `PHOTO-STAGE-RIG`, `PHOTO-BANQUET`, `PHOTO-SEMINAR`, `PHOTO-PODIUM`, `PHOTO-CLEAN-BOOTH`), two new unbranded corporate venue photographs from Unsplash Free License were visually inspected and added to `UPGRADED_PHOTO_REGISTRY` (`src/data/assets.ts`), while three candidates containing visible commercial screen/event signage (`photo-conference-stage.jpg`, `photo-roundtable-hall.jpg`, `photo-indoor-keynote.jpg`) and one museum hall candidate (`photo-executive-lounge.jpg`) were **rejected and deleted**.

| Registry ID | Creator & Unsplash ID | Original Origin Archive | WebP Derivatives (`480w / 768w / 1280w / 1920w`) | Aspect | Assigned Placement on `SRV-04` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`PHOTO-MEETING-CIRCLE`** | Kin Shing Lai (`Bx7nJG0x6xo`) | `photo-meeting-circle.jpg` | `42,306 B` / `82,254 B` / `168,854 B` / `367,286 B` | `3:4` | **`M — Meetings`** thumbnail in `MiceFormatThumb`. |
| **`PHOTO-CONF-SEATING`** | Wesley Tingey (`lOe0QvadnI0`) | `photo-conference-seating.jpg` | `78,896 B` / `197,712 B` / `570,288 B` / `1,252,474 B` | `2:3` | **`C — Conferences`** thumbnail in `MiceFormatThumb`. |

---

## 2. M-I-C-E Directory Implementation (`ServiceCategorySection`)
- Reuses expandable accessible category rows (`button[aria-expanded]` + `hidden` detail panel + default visible summary copy).
- Oversized `M`, `I`, `C`, `E` display identifiers sit alongside `4:3` rounded photographic thumbnails (`MiceFormatThumb`: `PHOTO-MEETING-CIRCLE`, `PHOTO-BANQUET`, `PHOTO-CONF-SEATING`, `PHOTO-CLEAN-BOOTH`) — avoiding flat generic vector boxes while respecting Global Design Lock spacing and border geometry.
