# Client Word Document OOXML Media Audit

**Workspace:** `C:\Users\Home\Desktop\the-hype-co`
**Audit Date:** 2026-12-15
**Audited Source Directory:** `source-assets/`

---

## 1. Audited Word Documents

| Document Filename | File Size (Bytes) | Word Media Folder (`word/media/`) | OOXML Relationships External Hyperlinks | Word Page Preview Thumbnail |
| --- | ---: | --- | ---: | --- |
| `source-assets/THE HYPE CO..docx` | `14,052` | `0` files | `0` external URLs | Absent |
| `source-assets/The_Hype_Co_Stock_Visual_Asset_Guide (1).docx` | `39,711` | `0` files | `15` external URLs (`rId9..rId23`) | `docProps/thumbnail.jpeg` (`8,324` B) |

> **Factual Note:** Only `The_Hype_Co_Stock_Visual_Asset_Guide (1).docx` is present in `source-assets/`. No unnumbered duplicate `The_Hype_Co_Stock_Visual_Asset_Guide.docx` exists in the workspace. Neither document was modified or overwritten during inspection.

---

## 2. OOXML Deep Inspection Findings

### 2.1 `source-assets/THE HYPE CO..docx`
- Pure text registration/company introduction letter dated `26-11-2026`, signed by Proprietor **Javed K Shaikh** (`+91 9820605638`, `connectjavedkshaikh@gmail.com`).
- Documents end-to-end event capabilities (Concept & Planning, Design & Production, Permissions & Liaisoning, Coordination & Execution, Corporate Events, Exhibitions, Brand Activations, MICE, Weddings, Sports & Entertainment, Digital Communication, PR & Media Engagement) and company values.
- Contains **zero** embedded photographs, **zero** embedded video blobs, **zero** hyperlinks, and **zero** client portfolio photos.

### 2.2 `source-assets/The_Hype_Co_Stock_Visual_Asset_Guide (1).docx`
- Contains **zero** photographs or video files inside `word/media/`.
- Contains one OOXML preview artifact at `docProps/thumbnail.jpeg` (`8,324` bytes), extracted safely to `source-assets/client-media/extracted/stock-guide-docprops-thumbnail.jpeg` strictly for archival traceability (not suitable for public web rendering).
- Contains **15 verified external `rId` hyperlinks (`rId9..rId23`)** organized across 8 service categories:
  - `rId9..rId13`: **5 individual Pexels photograph URLs** (`IMG-01..IMG-05`).
  - `rId14..rId15`: **2 individual Pixabay video URLs** (`VID-01`, `VID-02`).
  - `rId16..rId19`: **4 stock collection / search URLs** (Mixkit Event `COL-01`, Mixkit Festival `COL-02`, Pexels Concert Search `SRC-01`, Pexels Indian Wedding Stage Search `SRC-02`), from which **12 verified Free License videos (`VID-03..VID-14`)** were selected and downloaded in Phase 02 while **`REJ-01` (`mixkit-48509`)** was rejected due to Restricted Personal License.
  - `rId20..rId23`: **4 Stock Library License Reference Pages** (`Pexels License`, `Pixabay Content License`, `Mixkit Free License`, `Mixkit Overview`), backed by **30 captured PNG proof screenshots** in `source-assets/license-proofs/` (mirrored via NTFS hardlinks into `source-assets/client-media/license-proofs/`).

### 2.3 Original Brand Logo (`source-assets/image.webp`)
- Only genuine proprietary image supplied by the client (`1600×1600` WebP, `25,486` bytes original).
- Transparent dark- and light-background emblem variants + preloader lockup animation layers live in `public/assets/brand/transparent/`.

---

## 3. Summary Conclusion

Every visual visualised on the public website that originates from client Word documents comes from the **19 licensed stock media items** referenced in `The_Hype_Co_Stock_Visual_Asset_Guide (1).docx` (`IMG-01..05`, `VID-01..14`) plus the **1 client brand emblem** (`source-assets/image.webp`). Zero authentic completed-project client photographs or videos were supplied inside `.docx` packages; all public stock assets are strictly disclosed and never framed as past **The Hype Co.** client executions.
