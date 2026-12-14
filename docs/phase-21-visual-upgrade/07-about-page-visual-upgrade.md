# Phase 21.1 — About Us Page (`/about`) Visual Upgrade Documentation

## 1. Visual Audit & Upgrade Summary

Before Phase 21.1, `/about` relied heavily on thick-stroke cartoon illustrations across its Hero stage doorway, vertical ScrollStory cards, and `WHO WE CREATE FOR` audience cards + dialogs. Phase 21.1 upgrades all six visual placements to cohesive photorealistic 3D architectural imagery and genuine unbranded photography without altering layout proportions or GSAP ScrollTrigger timelines.

**Modified Files:** `src/pages/about/data/aboutContent.ts`, `src/pages/about/AboutPage.tsx`, `src/pages/about/about.css`.

---

## 2. Section-by-Section Replacements

| Section | Previous Visual | Upgraded Phase 21.1 Visual | Motion & Accessibility Impact |
| :--- | :--- | :--- | :--- |
| **About Hero (`BEFORE THE DOORS OPEN`)** | Flat orange/white cartoon doorway SVG (`Illustration.tsx` `door`). | **`3D-ABOUT-PORTAL` (`about-portal-3d`)** — matte limestone portal frame with obsidian doors ajar glowing warm tungsten (`1248×832` WebP) framed with clean rounded border + caption disclosing conceptual 3D status. | Floating `"Production"` and `"Planning"` tilted capsules (`data-about-float`) and SplitText entrance preserved intact. |
| **Story Band 1 (`WHO'S COMING THROUGH THE DOOR?`)** | Flat oversized conference ID badge vector. | **`PHOTO-CONF-HALL` (`photo-conference-hall`)** — genuine conference audience listening to a keynote session (`3:2`), layered cleanly inside `.about-story-media`. | Continuous `.about-story-path` `#FF5400` DrawSVG ribbon preserved underneath without overlap or masking glitches. |
| **Story Band 2 (`DESIGN MEETS DELIVERY.`)** | Flat abstract stage blueprint card vector. | **`PHOTO-STAGE-RIG` (`photo-stage-lighting`)** — genuine backstage lighting towers, aluminum stage deck risers, and flight cases prepared for showtime. | DrawSVG ribbon and staggered typography copy timing unchanged. |
| **Audience Cards (`01 / 02 / 03` `THREE WAYS TO READ A ROOM`) & Dialog Modals** | Flat icon squares (`Companies`, `Brands`, `Individuals`). | **Real Unbranded Photography inside `.about-audience-media` & `.about-dialog-media`:**<br>- `01 Companies` -> `PHOTO-SEMINAR`<br>- `02 Brands` -> `PHOTO-CLEAN-BOOTH`<br>- `03 Individuals` -> `PHOTO-BANQUET` | Circular dark numeric pill badges (`01`, `02`, `03`) rendered over clean photos; native `<dialog>` popup opens full card detail with matching crisp imagery and keyboard close (`Esc` / button). Mobile single-column stacking rules added to `about.css`. |

---

## 3. Code Cleanliness Note

`src/pages/about/Illustration.tsx` is no longer imported by `AboutPage.tsx` (`Select-String` confirms zero active runtime callers), keeping build chunks free of the old flat illustration vectors while avoiding premature file deletion inside unrelated refactors.
