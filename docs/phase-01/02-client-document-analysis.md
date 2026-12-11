# 02 — Client Document Analysis

**Source Documents:**
1. [`THE%20HYPE%20CO..docx`](file:///C:/Users/Home/Desktop/the-hype-co/source-assets/THE%2520HYPE%2520CO..docx) (14,052 bytes)
2. [`The_Hype_Co_Stock_Visual_Asset_Guide (1).docx`](file:///C:/Users/Home/Desktop/the-hype-co/source-assets/The_Hype_Co_Stock_Visual_Asset_Guide%20(1).docx) (39,711 bytes)

**Inspection Method:** Full OOXML archive extraction (`word/document.xml`, `word/_rels/document.xml.rels`, `word/header*.xml`, `word/footer*.xml`) via PowerShell `System.IO.Compression.ZipFile`. All paragraphs, headings, bullet lists, and all 15 external hyperlinks (`rId9`–`rId23`) were extracted verbatim.

---

## 1. Document 1 — Company Introduction (`THE%20HYPE%20CO..docx`)

### 1.1 Document Metadata & Nature
- **Document Header:** `INTRODUCTION LETTERTHE HYPE CO.` / `THE HYPE CO.` / `(PROPRIEOTOR FIRM)` *(typo in original source)*
- **Date:** `26-11-2026`
- **Addressee:** `The Concerned Authority, [Shop & Establishment Department / Udyam Registration / GST Department], Government of Maharashtra`
- **Subject:** `Application for Registration of Firm – Brief Note : - on Nature of Business of M/s The Hype Co.`
- **External Hyperlinks:** None (`document.xml.rels` contains only internal Word XML relationships `rId1`–`rId6`).
- **Note on Referenced Pages:** The letter states *"The detailed note on our business is given on the following pages for your kind perusal"*, however `word/document.xml` ends immediately after the signature block (`Mobile: 9820605638`) — **no additional pages exist in this `.docx` file**.

### 1.2 Extracted Factual Information

| Category | Extracted Fact (Verbatim / Direct from Document) | Website Usability |
| :--- | :--- | :--- |
| **Firm Name** | `THE HYPE CO.` / `M/s THE HYPE CO.` / `M/s The Hype Co.` | Usable |
| **Entity Type** | Proprietorship Firm (`Proprietor` in body text; signature reads `Proprietor / Partner`) | Confirm whether to list as Proprietorship |
| **Proprietor** | `Javed K Shaikh` | Usable (Leadership / Contact) |
| **Mobile** | `9820605638` (combined with project brief: `+91 9820605638`) | Usable |
| **Email** | `CONNECTJAVEDKSHAIKH@GMAIL.COM` (lowercase `connectjavedkshaikh@gmail.com`) | Usable |
| **Geography / Market** | State of Maharashtra, specifically **Mumbai Metropolitan Region** (*"commercial and entertainment capital of India"*) | Usable |
| **Business Nature** | Professional services in **Event Management, Exhibitions, Brand Activations, and Production Work** | Usable |
| **Company Positioning** | *"We are a young, creative and execution-focused firm."* | Usable (Editorial About/Intro copy) |
| **Business Objective / Approach** | Provide **end-to-end solutions** from **concept and design to final execution on ground** | Usable |
| **Target Audience** | **Corporate clients, brands, and individuals** | Usable |
| **Core Values / Philosophy** | **Quality, safety, and timely delivery** | Usable |
| **Registration Status** | Application letter requesting registration under Shop & Establishment / Udyam / GST (dated `26-11-2026`) | **Compliance Restriction:** Do NOT display letter verbatim; do NOT claim firm is officially registered/certified based solely on this application |

### 1.3 Information Missing or Requiring Client Confirmation (from Document 1)
1. **Detailed Business Note:** The letter references *"following pages"* with a detailed note, which are absent from the file.
2. **Physical Office Address:** Only "State of Maharashtra" and "Mumbai Metropolitan Region" are mentioned; no street address, city/pin code, or studio location is supplied.
3. **Registration / Legal Numbers:** No GSTIN, Udyam number, or Shop & Establishment certificate number is provided; current registration approval status is unconfirmed.
4. **Founder / Team Bio & Years of Experience:** Described as a *"young, creative and execution-focused firm"*; founding year, team size, and leadership bio are absent.
5. **Social Media & Domain:** No Instagram, LinkedIn, YouTube, WhatsApp Business link, or official domain/custom email (currently Gmail) is provided.
6. **Genuine Portfolio Projects / Clients / Testimonials:** Zero past events, client names, or case studies are listed.

---

## 2. Document 2 — Visual Asset Guide (`The_Hype_Co_Stock_Visual_Asset_Guide (1).docx`)

### 2.1 Document Structure & Purpose
- **Title:** `THE HYPE CO. — WEBSITE VISUAL ASSET COLLECTION`
- **Subtitle:** `Curated Indian event photography & commercial-use stock video sources`
- **Purpose:** Maps stock visuals from **Pexels**, **Pixabay**, and **Mixkit** to **8 service categories** and **homepage background videos**, plus a 7-point copyright & publishing checklist.
- **Total External Hyperlinks:** **15 external links** (`rId9`–`rId23`), containing **11 media source/collection/search URLs** (with duplicates across categories) and **4 stock library licence URLs**.

### 2.2 All Eight Service Categories Extracted

| # | Service Category (Exact Heading) | Visual Description & Notes in Guide | Exact Embedded URL (`rId`) | Link Type | Shared / Duplicate Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **Events & Live Experiences** | Corporate audience / stage atmosphere — Pexels – audience in a large auditorium with dynamic stage lighting (`5,478 × 3,652`). Best for service tile or corporate-event section. | `https://www.pexels.com/photo/people-sitting-at-event-22669860/` (`rId9`) | Individual Photograph | Shared with **04** and **07** (`rId9`) |
| **02** | **Exhibitions, Trade Shows & Conferences** | Exhibition / event booth atmosphere — Pexels – Indian street booth with lights and visitors gathering in the evening. Note: *"Use as an India-grounded activation/booth visual; it is not a purpose-built trade-show booth photograph."* | `https://www.pexels.com/photo/people-standing-near-a-stall-14471096/` (`rId10`) | Individual Photograph | Shared with **03** (`rId10`) |
| **03** | **Experiential Marketing & Brand Activations** | Indian public-facing activation / crowd engagement — Pexels – Indian booth with a crowd gathering in the evening. *"crop to focus on the booth and people."* | `https://www.pexels.com/photo/people-standing-near-a-stall-14471096/` (`rId10`) | Individual Photograph | Shared with **02** (`rId10`) |
| **04** | **MICE & Corporate Travel** | Conference audience / gala atmosphere — Pexels – seated audience in a lit auditorium. *"Use for conferences, delegate engagement and indoor corporate gatherings."* | `https://www.pexels.com/photo/people-sitting-at-event-22669860/` (`rId9`) | Individual Photograph | Shared with **01** and **07** (`rId9`) |
| **05** | **Weddings & Social Celebrations** | Indian wedding stage — Pexels – vibrant Indian wedding stage with floral garlands and golden columns (`6,720 × 4,480`). Landscape orientation. | `https://www.pexels.com/photo/golden-columns-and-colorful-flowers-on-stage-14395559/` (`rId11`) | Individual Photograph | Unique |
| **06** | **Sports & Entertainment** | Indian stadium / cricket crowd — Pexels – packed Hyderabad cricket stadium. *"Use for sports events and stadium-scale audience engagement."* | `https://www.pexels.com/photo/exciting-cricket-match-at-hyderabad-stadium-36950379/` (`rId12`) | Individual Photograph | Unique |
| **07** | **Digital & Integrated Communication** | Live event / conference audience visual — Pexels – dynamic auditorium lighting and audience. Note: *"Use as a supporting image only; ideally add a genuine interactive-tech or LED installation image from your own portfolio."* | `https://www.pexels.com/photo/people-sitting-at-event-22669860/` (`rId9`) | Individual Photograph | Shared with **01** and **04** (`rId9`) |
| **08** | **PR & Media Engagement** | Indian media / press coverage — Pexels – journalists and videographers gathered with cameras in Ahmedabad. | `https://www.pexels.com/photo/indian-media-coverage-event-in-ahmedabad-35743103/` (`rId13`) | Individual Photograph | Unique |

### 2.3 Homepage Background Video Links Extracted

| # | Description in Guide | Exact Embedded URL (`rId`) | Link Classification | Dimensions / Format Noted |
| :--- | :--- | :--- | :--- | :--- |
| **V1** | Pixabay – Dandiya Nights concert crowd in front of stage (India/Gujarat tags) | `https://pixabay.com/videos/party-crowd-dancers-dance-lights-236095/` (`rId14`) | **Individual Video** | Vertical 4K/HD (`2160 × 3840`), MP4/MOV |
| **V2** | Pixabay – Concert, festival and crowd (*"check the clip itself"*) | `https://pixabay.com/videos/concert-festival-crowd-people-197621/` (`rId15`) | **Individual Video** | 4K MP4 (`3840 × 2160`), Landscape |
| **V3** | Mixkit – Event stock videos (concert crowds, gala events, DJ stages, wedding details) | `https://mixkit.co/free-stock-video/event/` (`rId16`) | **Video Collection / Category Page** | Must check individual clip licence |
| **V4** | Mixkit – Festival stock videos (festival crowd, concert, DJ-stage footage) | `https://mixkit.co/free-stock-video/festival/` (`rId17`) | **Video Collection / Category Page** | Must check individual clip licence |
| **V5** | Pexels – Concert event videos | `https://www.pexels.com/search/videos/concert%20event/` (`rId18`) | **Search Result Page** | Dynamic search results |
| **V6** | Pexels – Indian wedding stage videos | `https://www.pexels.com/search/videos/indian%20wedding%20stage/` (`rId19`) | **Search Result Page** | Dynamic search results |

### 2.4 Stock Library Licence References Extracted

| Library | Exact Embedded URL (`rId`) | Link Classification | Summary from Guide |
| :--- | :--- | :--- | :--- |
| **Pexels** | `https://www.pexels.com/license/` (`rId20`) | Stock Library Licence Page | Free commercial use; attribution not required (appreciated) |
| **Pixabay** | `https://pixabay.com/service/license-summary/` (`rId21`) | Stock Library Licence Page | Free use, generally no attribution; prohibited uses & third-party rights still apply |
| **Mixkit (Free Video Modal)** | `https://mixkit.co/license/modal/videoFree/` (`rId22`) | Stock Library Licence Page | Only videos marked *Stock Video Free License* permitted for commercial websites |
| **Mixkit (Overview)** | `https://mixkit.co/license/` (`rId23`) | Stock Library Licence Page | Contains both Free and Restricted licences — verify each clip before use |

### 2.5 Deduplication & Gap Summary from Document 2
- **Total unique individual photographs:** **5** (`22669860`, `14471096`, `14395559`, `36950379`, `35743103`) mapped across **8** service categories.
  - `pexels-photo-22669860` is reused **3 times** (Categories 01, 04, 07).
  - `pexels-photo-14471096` is reused **2 times** (Categories 02, 03).
- **Total unique individual video pages:** **2** (`pixabay 236095` portrait 2160×3840; `pixabay 197621` landscape 3840×2160).
- **Collection/Search pages (not direct files):** **4** (`mixkit event`, `mixkit festival`, `pexels concert event search`, `pexels indian wedding stage search`).
- **Publishing Rules:**
  - Never represent stock assets as executed Hype Co. portfolio work.
  - Retain screenshot/PDF proof of licence status and creator name upon download in Phase 02.
  - Inspect visible third-party logos, trademarks, and identifiable faces before publishing.
  - Genuine client photographs are still missing for the **Our Work / Portfolio** page, dedicated **Exhibitions trade-show booth** visuals, and **Digital/LED interactive tech** visuals.
