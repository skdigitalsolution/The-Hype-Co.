# Phase 21.1 — Real Photography Research, Visual Screening & Licensing Ledger

## 1. Sourcing Mandate & Quality Screening Criteria

All new Phase 21.1 photographs were acquired to replace illustration-heavy sections across the `6` implemented routes (`/`, `/about`, `/services`, `/services/events-live-experiences`, `/services/exhibitions-trade-shows-conferences`, `/services/experiential-marketing-brand-activations`) and remediate third-party branding flagged in existing `IMG-02` / `IMG-05` slots without altering the company's existing `14` licensed stock videos (`VID-01..VID-14`).

**Mandatory Screening Rules Enforced:**
1. **License:** Unsplash Free Commercial License (`unsplash.com`), permitting commercial redistribution, web optimization (`WebP`), and responsive cropping without attribution obligations (though full creator names and source photo IDs are archived below and in `src/data/assets.ts`).
2. **Third-Party Branding Screening:** Every downloaded full-resolution candidate was visually inspected before conversion. Four downloaded candidates (`photo-display-counter.jpg`, `photo-exhibition-hall.jpg`, `photo-brand-activation.jpg`, `photo-tent-stalls.jpg`) were **rejected and deleted** from `source-assets/visual-upgrade/real-photography/` because close inspection revealed visible third-party signage, event sponsor logos, or branded booth fascia.
3. **Format & Responsive Targets:** Originals are archived inside `source-assets/visual-upgrade/real-photography/`. Optimized responsive derivatives (`480w`, `768w`, `1280w`, `1920w` `.webp`) live inside `public/assets/visual-upgrade/photography/` and are registered in `UPGRADED_PHOTO_REGISTRY` inside `src/data/assets.ts`.

---

## 2. Verified Unbranded Photography Inventory (8 Retained Photographs)

| Registry ID | Slug & Source Asset | Creator & Unsplash ID | Original Dimensions | Production WebP Variants (`480w / 768w / 1280w / 1920w`) | Aspect Ratio | Primary Route Assignments |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `PHOTO-CONF-HALL` | `photo-conference-hall` | Headway (`F2KRf_QfCqw`) | `5472 × 3648` | `13,790 B` / `25,976 B` / `55,710 B` / `112,852 B` | `3:2` | `/about` Story Block 1; `/` `SRV-02` path medallion |
| `PHOTO-STAGE-RIG` | `photo-stage-lighting` | Ambitious Studio \| Rick Barrett (`dadr6UMaAoA`) | `5770 × 3847` | `12,026 B` / `25,882 B` / `55,892 B` / `100,964 B` | `3:2` | `/about` Story Block 2; `/` Execution Principles badge (`safety`) |
| `PHOTO-BANQUET` | `photo-banquet-decor` | Francesco Liotti (`Srus1IfxzUc`) | `4000 × 5000` | `62,910 B` / `122,424 B` / `244,988 B` / `497,988 B` | `4:5` | `/about` Audience Card & Modal (`Social & Ceremonial Hosts`); `/` `SRV-04` path medallion (`MICE & Corporate Travel` / Hospitality context) |
| `PHOTO-PRESS` | `photo-press-briefing` | Clint Patterson (`Wce1i00U8eM`) | `6024 × 4024` | `7,420 B` / `13,954 B` / `29,318 B` / `65,806 B` | `3:2` | `/` Showcase Marquee (`mq-06`); `/` `SRV-08` path medallion; `/services` `SRV-08` card |
| `PHOTO-PODIUM` | `photo-podium-stage` | Wesley Tingey (`bWRX_obQAl8`) | `5004 × 6254` | `11,474 B` / `21,818 B` / `44,878 B` / `85,280 B` | `4:5` | `/` Showcase Grid (`showcase-06` — `MICE & Corporate Travel`); `/` `SRV-07` path medallion (`Digital & Integrated Communication`) |
| `PHOTO-CLEAN-BOOTH` | `photo-clean-booth` | Mockaps (`ZwUi6HyUVlQ`) | `3840 × 2560` | `5,398 B` / `10,282 B` / `20,372 B` / `37,256 B` | `3:2` | `/about` Audience Card & Modal (`Exhibitors & Pavilion Partners`); `/` Showcase Grid (`showcase-04`); `/` Execution badge (`quality`) |
| `PHOTO-NETWORKING` | `photo-networking-hall` | Jakob Dalbjörn (`cuKJre3nyYc`) | `4569 × 3046` | `25,618 B` / `55,338 B` / `147,552 B` / `401,910 B` | `3:2` | `/services` `SRV-03` card (`Experiential Marketing & Brand Activations`) |
| `PHOTO-SEMINAR` | `photo-seminar-notes` | The Climate Reality Project (`Hb6uWq0i4MI`) | `5472 × 3648` | `16,052 B` / `30,144 B` / `63,588 B` / `143,918 B` | `3:2` | `/about` Audience Card & Modal (`Corporate Event Teams`); `/` Execution badge (`timely-delivery`) |

---

## 3. Existing Phase 02 / 03 Client Stock Media Preserved & Flagged Audit

| Canonical ID | Usage Status in Phase 21.1 | Notes |
| :--- | :--- | :--- |
| `IMG-01`, `IMG-03`, `IMG-04` | Preserved across approved hero, showcase, and service cards (`IMG-01` corporate hall, `IMG-03` wedding stage, `IMG-04` cricket stadium). | Verified in prior Phase 02–03 licensing logs; kept clean and unbranded. |
| `IMG-02` (`pexels-photo-14471096.jpg`) | **Replaced in `/services` (`SRV-03`) & `/` Showcase (`showcase-04`)** using `PHOTO-NETWORKING` and `PHOTO-CLEAN-BOOTH`. | Avoids misrepresenting a street kiosk as an enterprise trade-show booth or corporate experiential build. |
| `IMG-05` (`pexels-photo-1047442.jpg`) | **Replaced in `/` Showcase (`showcase-06`, `mq-06`) & `/services` (`SRV-08`)** using `PHOTO-PODIUM` and `PHOTO-PRESS`. | Resolves third-party commercial sponsorship signage concerns in concert hall photography. |
| `VID-01..VID-14` | Preserved intact with existing Phase 03 responsive MP4 + WebP posters (`HeroMedia`, `ShowcaseCard`, `ShowcaseMarquee`, `ServiceMedia`). | Existing `publishingNote` disclosures in `src/data/assets.ts` (`VID-06`, `VID-10`) remain active for client final cut review. |

---

## 4. Attribution & Compliance Notes

- **Truthful Captioning:** UI labels and alt attributes across `/`, `/about`, and `/services` describe each image accurately as real event/production environments (e.g., `"Delegates seated in rows facing a dimly lit conference keynote presentation"`, `"Contemporary minimalist modular exhibition stand..."`), never fabricating fake **The Hype Co.** client project claims or false venue names.
- **Original Client Asset Readiness:** Every `UPGRADED_PHOTO_REGISTRY` entry supports drop-in replacement once commissioned photography of actual **The Hype Co.** events is delivered.
