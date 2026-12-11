# 03 — Brand & Logo Analysis

**Inspected Asset:** [`source-assets/image.webp`](file:///C:/Users/Home/Desktop/the-hype-co/source-assets/image.webp)  
**Inspection Method:** Direct visual inspection (`read_file` image view) and pixel-level decoding via Windows Imaging Component (`PresentationCore` `BitmapDecoder` -> `Bgra32`).  
**Constraint:** Original logo was **not** redesigned, cropped, distorted, or modified.

---

## 1. Technical File Specifications

| Property | Measured Value |
| :--- | :--- |
| **Filename** | `image.webp` |
| **File Size** | 25,486 bytes (~24.9 KB) |
| **Dimensions** | `1600 × 1600` px |
| **Aspect Ratio** | `1 : 1` (Square, ratio `1.0`) |
| **Resolution / DPI** | `72 × 72` DPI |
| **Transparency** | Opaque (`a = 255` across all pixels; solid black canvas, no alpha channel transparency) |

---

## 2. Visual Anatomy & Design Elements

1. **Background Canvas:** Full-bleed solid black (`#000000`) square background.
2. **Brand Symbol (Upper Center):**
   - Vibrant orange circular emblem featuring a bold, geometric, clean sans-serif uppercase **`H`** cut out in pure black (`#000000`) in the center.
   - Around the perimeter of the circle is a subtle double-ring / layered arc accent: an outer concentric dark ring and a small lifted orange crest arc at the top (`~#FF6F03`), giving slight dimensional depth / badge framing.
3. **Wordmark (`THE HYPE CO.`):**
   - Centered horizontally below the circular mark.
   - Set in a **heavy / extra-bold geometric sans-serif**, uppercase, with tight-to-balanced letterforms (`THE HYPE CO.`) including the trailing period.
   - Color: Pure white (`#FFFFFF`).
4. **Tagline (`EVENTS • EXHIBITIONS • EXPERIENCES`):**
   - Centered below the wordmark, spanning roughly the width of `THE HYPE CO.`.
   - Set in a **regular/light geometric sans-serif**, uppercase, wide letter-spacing (tracked out), separated by bullet dots (`•`).
   - Color: Warm muted coral-orange (`#FE6C37` peak sampled pixel, anti-aliased range `#D25D37`–`#FE6C37`), noticeably softer than the primary `#FF5000` emblem so the wordmark and symbol retain primary hierarchy.

---

## 3. Extracted Color Values (Pixel-Sampled)

| Element | Sampled Hex (Dominant / Peak) | RGB Equivalent | Notes |
| :--- | :--- | :--- | :--- |
| **Canvas & Inner `H`** | `#000000` | `rgb(0, 0, 0)` | Solid black (WebP compression artifacts `#010101`–`#030303` near edges) |
| **Primary Emblem Orange** | `#FF5000` / `#FE5100` / `#FD5100` | `rgb(255, 80, 0)` | High-saturation international orange body of the circular mark |
| **Emblem Top Crest Highlight** | `#FF6F03` / `#FE7005` | `rgb(255, 111, 3)` | Slightly brighter orange rim accent on top arc |
| **Wordmark (`THE HYPE CO.`)** | `#FFFFFF` | `rgb(255, 255, 255)` | Pure white |
| **Tagline (`EVENTS • EXHIBITIONS • EXPERIENCES`)** | `#FE6C37` (peak), `#D25D37`–`#C56138` (anti-aliased strokes) | `rgb(254, 108, 55)` | Softer warm orange-terracotta at small stroke weight |

---

## 4. Readability & Usage Evaluation

### 4.1 Readability Assessment
- **High-contrast at full size:** White wordmark + `#FF5000` circle on `#000000` has strong contrast.
- **Small-size limitation:** Because the tagline `EVENTS • EXHIBITIONS • EXPERIENCES` is thin, tracked-out, and small relative to the `1600×1600` square lockup, it becomes illegible below ~180px total lockup width (such as inside a 40–56px desktop navbar).
- **Solid black background limitation:** Because `image.webp` has no alpha transparency (`#000000` solid box), placing it unedited onto a light, off-white, warm stone, or photo/video background produces a hard black square box unless either:
  1. Placed strictly on `#000000` surfaces, or
  2. Transparent-background / SVG-vectorized emblem & wordmark variants are authorized by the client in a future asset phase.

### 4.2 Potential Website Applications (Without Overriding Reference Aesthetic)
| Context | Recommended Approach | Notes |
| :--- | :--- | :--- |
| **Navbar** | Compact **wordmark-only** (`THE HYPE CO.`) or **circular `H` emblem + wordmark** horizontal lockup (or clean typographic mark matching Two26 Studio's minimal nav) | Full square `1600×1600` stacked logo with tagline is too tall and illegible at navbar height |
| **Footer** | Full lockup (emblem + wordmark + tagline) on dark footer surface, or wide wordmark matching reference footer scale | Works cleanly if footer surface is pure black/near-black |
| **Favicon / App Icon** | **Circular `H` emblem** (`#FF5000` circle with `#000000` `H`) cropped/exported at `32×32`, `180×180`, `512×512` in Phase 02 | Instantly recognizable at 16–32px; tagline and wordmark are unreadable at favicon scale |
| **Preloader Animation** | **Circular `H` emblem** or minimal typographic counter/reveal matching Two26 Studio's loading choreography | Can use `#FF5000` sparingly as a signature accent pulse/reveal on dark preloader if appropriate |

### 4.3 Color Palette Governance
Per project direction, **Two26 Studio's visual color palette remains the primary design baseline**. The `#FF5000` orange from `image.webp` must **not** overwrite the reference site's neutral/editorial surfaces or force an orange-and-black theme if Two26 Studio uses a different palette; instead, `#FF5000` is reserved strictly for brand mark integrity and controlled micro-accents where compatible.
