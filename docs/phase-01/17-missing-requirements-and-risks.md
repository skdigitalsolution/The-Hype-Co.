# 17 — Missing Requirements, Risks & Research Limitations

---

## 1. Missing Client Content & Assets (Blockers for Future Phases)

| Item | Severity | Details & Impact | Required Action |
| :--- | :--- | :--- | :--- |
| **Genuine Portfolio Projects ("Our Work")** | **CRITICAL BLOCKER** (for `/work` & `/work/:slug`) | Zero real event photos, videos, client names, or case studies were supplied. The Visual Asset Guide explicitly warns against misrepresenting stock media as executed Hype Co. events. | Client must supply genuine project photos/videos and case study details, OR `/work` must remain hidden/marked "Portfolio Coming Soon / In Curation" until real assets arrive. |
| **Service Descriptions (8 Categories)** | **HIGH** | `The_Hype_Co_Stock_Visual_Asset_Guide` provides category names and image descriptions, not service copy. Document 1 ends before the promised *"detailed note on our business"*. | Obtain or draft & approve concise descriptions for all 8 services + deliverables list. |
| **Detailed Business Note Missing from Doc 1** | **HIGH** | `THE%20HYPE%20CO..docx` states *"The detailed note on our business is given on the following pages"*, but no following pages exist in the `.docx`. | Confirm with client if a second/complete version of the business profile document exists. |
| **Real Client Testimonials** | **MEDIUM–HIGH** | Two26 Studio features a centerpiece 5-card Testimonials stack, whereas The Hype Co. has 0 supplied testimonials. | Either obtain real client testimonials OR adapt that interactive card-stack pattern to showcase **The Hype Co.'s Core Pillars / Execution Standards** (`Quality`, `Safety`, `Timely Delivery`, `Concept-to-Ground`, `MMR & Pan-India Reach` if confirmed). |
| **Transparent / Vector Brand Logo** | **MEDIUM** | `source-assets/image.webp` is a `1600×1600` raster image with a solid `#000000` background (no alpha transparency). Placing it on Two26's `#fdf8f5` cream or `#f9e2e1` blush header creates a black box. | Client approval to extract/vectorize clean transparent SVG variants (circular `H` mark + horizontal wordmark) for light/dark/orange surfaces while preserving exact original geometry and colors. |
| **Duplicate & Unmatched Stock Images** | **MEDIUM** | Only 5 unique stock photos cover 8 categories (`IMG-01` reused 3×, `IMG-02` reused 2×). Guide flags `IMG-02` is a street stall (not a trade-show booth) and `IMG-01` is weak for Digital/LED tech. | In Phase 02, source 3 additional verified free-licence stock visuals from Pexels/Pixabay/Mixkit for categories 02, 04, and 07 so every service page has distinct imagery. |
| **Business & Contact Metadata** | **LOW–MEDIUM** | Missing: physical office street address, social media URLs, operating hours, WhatsApp link, custom domain email (`@thehypeco...`), and confirmation of `Proprietor` vs `Proprietor / Partner` + firm registration approval status. | Client confirmation before Phase 05 (Global Shell & Footer). |

---

## 2. Technical, Licensing & Implementation Risks

1. **Font Licensing Risk (`MD Nichrome` & `Neue Montreal`):**
   - Two26 Studio uses `MDNichromeTest-Bold.woff`, `MDNichromeTest-Dark.woff` (Mass-Driver test files) and `NeueMontreal-Regular/Medium.otf` (Pangram Pangram).
   - **Risk:** Copying `.woff`/`.otf` files from Two26's CDN or using "Test/Trial" fonts in production violates foundry licensing.
   - **Mitigation:** Client must either purchase commercial webfont licences or approve zero-cost SIL OFL equivalents (e.g., `Barlow Condensed` / `Big Shoulders Display` + `DM Sans` / `Plus Jakarta Sans`) in Phase 03.
2. **Custom Illustration Replacement Risk:**
   - Two26 Studio's personality relies heavily on bespoke black-and-orange line illustrations (walking founders, cats, sleeping cat, hand holding card) and 7 Lottie animations.
   - **Risk:** Generic stock icons or flat corporate illustrations would ruin the visual fidelity.
   - **Mitigation:** Plan custom, cohesive editorial/event-production illustrations or crisp vector motion graphics tailored to The Hype Co. (stage, rigging, exhibition pavilion, live crowd, lighting) in Phase 02/03 rather than copying Two26's cats/founders.
3. **Mobile Performance & Video Payload Risk:**
   - Two26 Studio loads heavy desktop video + 7 Lottie files + multiple Vimeo iframes.
   - **Risk:** Unoptimized 4K stock videos (`3840×2160` / `2160×3840`) from Pixabay will stall mobile LCP.
   - **Mitigation:** Compress desktop video (`<=1080p` / `720p`, `<4–5 MB`), serve dedicated mobile vertical/lightweight clip (`<2.5 MB`) with WebP poster image, and respect `prefers-reduced-motion`.
4. **Cloudflare / Automated HTTP Block:**
   - Direct non-browser requests (`Invoke-WebRequest`) to `two26.studio/robots.txt` and `sitemap.xml` returned `403 Forbidden`. All reference analysis must rely on real browser inspection.

---

## 3. Research Limitations (Current Status)
- **Desktop (`1920×1080`, `1440×900`, `1280×800`), Tablet (`1024×768`, `768×1024`), & Mobile (`430×932`, `390×844`, `375×812`) Inspection:** **Completed** across `/`, `/work`, `/about`, and `/work/heygluco` (61 archived screenshots across all 4 reference categories + computed CSS, DOM, font, and interaction audits).
- **Minor Settling Note:** Preloader timing caused 3 desktop/tablet `/work` captures (`31`, `33`, `35`) and 2 mobile `/work` captures (`42`, `45`) to capture mid-preloader or mid-entrance; settled `/work` renders were verified via `18_work_1920x1080_hero.png`, `05_work_768x1024_loaded.png`, and DOM inspection.
