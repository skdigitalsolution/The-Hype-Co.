# Media Licensing & Brand Clearance Register

## 1. Summary

Every asset originating from client documents has verified commercial clearance documented with screenshot proof under `source-assets/license-proofs/` (`30` PNG captures, hardlink-indexed under `source-assets/client-media/license-proofs/`). Paid downloads, watermarked media, ZIP-excluded photos, and Mixkit Restricted Personal clips remain strictly excluded.

## 2. Licence Tiers

| Platform | Items Covered | Licence Scope | Attribution Needed | Verification Proof |
| --- | --- | --- | --- | --- |
| **Proprietary Client Brand** | `BRAND-01` (`image.webp`, derived transparent emblem/wordmark) | Supplied by Proprietor Javed K Shaikh for THE HYPE CO. | No | Client file `source-assets/image.webp` |
| **Pexels Free License** | `IMG-01..05`, `VID-09..14` | Commercial website display allowed; cannot redistribute raw stock files | Optional (none embedded in UI) | `license_01_pexels.png` + individual item PNGs |
| **Pixabay Content License** | `VID-01`, `VID-02` | Commercial digital display allowed subject to third-party rights | No | `license_02_pixabay.png` + individual page PNGs |
| **Mixkit Stock Video Free** | `VID-03..08` | Verified Free Commercial Video items only (`REJ-01` rejected for Restricted Personal licence) | No | `license_03_mixkit_free_modal.png`, `license_04_mixkit_overview.png` |

## 3. Third-Party Branding & Caution Decisions

| Asset ID | Observed Third-Party Marking | Action Taken |
| --- | --- | --- |
| `IMG-02` | Visible Kwality Wall's decals & Maharashtra government shop kiosk board | **Excluded** from Exhibitions (`SRV-02`) & Activations (`SRV-03`) public showcases; retained only on internal `DesignSystemPage` test harness |
| `IMG-04` | Visible TATA IPL / RuPay / stadium perimeter boards | Displayed strictly on Home Showcase Card 05 (`Large-Scale Public & Sporting Audiences`) with explicit non-affiliation stock disclosure |
| `IMG-05` | Visible Zee Media & News Capital TV channel microphones | **Avoided** on active PR/Media surfaces; replaced cleanly with unbranded `PHOTO-PRESS` |
| `VID-06` | Daytime UK festival sponsor booths | Held offline in pending festival bucket (`work/concerts-festivals`) rather than corporate/brand activations |
| `VID-10` | Stage truss text `"ALSEACE 20"` | Held offline in pending festival bucket with flagged caution note |
| `REJ-01` | Mixkit 48509 Restricted Personal License | **Permanently rejected** (`rejected_mixkit_48509_restricted_license.png`) |
