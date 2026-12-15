# Logo assets and usage audit

Source: source-assets/image.webp, 1600 × 1600 RGB, SHA-256 8acbf8804819e4149e2056d684720f58d2ea93b4ed55106a63f3cbe91191e170. Source and legacy public originals are preserved. See [asset manifest](asset-manifest.json) and reproducible tools/phase214-assets.mjs.

Region-aware raster alpha extraction removes the exterior black field and de-mattes antialiased edges. The enclosed emblem retains 53,862 opaque black detail pixels, including the H and grooves. Retained pixels composite onto black with maximum channel error zero. This metric does not independently prove every source-region classification; the [background proof](verification/assets/background-proof.png) provides visual review on cream, blush, gray and black.

Original PNG/WebP masters preserve original artwork colors; the dark-background output uses the same original light wordmark. The light-background output changes only wordmark color to dark, retaining source alpha and shapes. **This proposed variant requires client approval.** It is used in the local preloader preview on blush; it has not been published. Header uses the original emblem.

Circle and H animation layers partition actual source raster pixels. They are not newly drawn geometry or an approximate vector trace. The complete source emblem replaces both partitions at 0.80 seconds. Supporting curved energy paths are original decorative motion graphics. No generative AI was used.

| Surface | Result |
| --- | --- |
| Desktop/mobile Header | Original transparent emblem, 160px asset; transparent wrapper; existing badge geometry, padding, focus, hover and link retained |
| Mobile navigation | Existing Header identity retained; no second logo introduced |
| Preloader | Five cropped transparent raster layers, approximately 85KB total |
| ContactModal | Original transparent emblem; existing 52px presentation retained |
| Footer | Existing typographic brand presentation retained |
| Favicons | Reviewed transparent emblem at 16/32px and rebuilt ICO; previous icons archived under verification/before |
| Apple touch icon / Open Graph | Existing intentional opaque brand panels preserved |

Runtime does not request 1600px masters. Header asset is 7,918 bytes versus previous 10,618 bytes. The optional 800px emblem is a modest upscale from the native 720px crop and is not used at runtime. Source crop coordinates describe artwork extraction, never screen docking positions.
