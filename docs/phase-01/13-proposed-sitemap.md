# 13 — Proposed Sitemap & Reference Pattern Mapping

**Status:** Preliminary Proposal (Subject to Client Approval; No Routes Implemented in Phase 01)

---

## 1. Proposed Main Pages

| Route | Page Name | Purpose & Confirmed Content Scope | Mapped Two26 Studio Design Pattern |
| :--- | :--- | :--- | :--- |
| `/` | **Home** | Primary brand statement, end-to-end positioning, service marquee/showcase, 8-service overview along interactive path, why The Hype Co. (quality, safety, timely delivery), FAQ, and high-impact Footer | Two26 Studio `/` section cadence (Hero + Ambient Video → Tilted Marquee → Pinned Statement Reveal → Showcase Strip → Services Path → Credibility/Approach Stage → FAQ → `100svh` Orange Footer) |
| `/about` | **About Us** | Company introduction (*young, creative, execution-focused firm*), leadership (Proprietor: Javed K Shaikh), Maharashtra / Mumbai Metropolitan Region focus, end-to-end concept-to-ground philosophy, working principles | Two26 Studio `/about` layout (Display Hero + Story Winding Path + Leadership/Founders Grid + Behind-the-Execution Strip + Core Operating Rules `01–04` + Capabilities Pill Cloud) |
| `/services` | **Services** | Complete hub introducing all 8 event, exhibition, experiential, MICE, wedding, sports, digital, and PR verticals | Combines Two26 Studio `/` Services DrawSVG narrative + `/work` clean editorial grid structure adapted for the 8 service pillars |
| `/work` | **Our Work** | Genuine portfolio showcase of completed events & activations (**Requires genuine client project assets before publishing real case studies**) | Two26 Studio `/work` (`10em` right-aligned display Hero + 3-col / 2-col 3D-entrance grid with hover image swaps) |
| `/work/:slug` | **Project Detail (Reusable)** | Individual case study template: Client/Event context, execution challenge, production solution, year/location, deliverables scope pills, genuine photo & video gallery | Two26 Studio `/work/heygluco` (`< Back to our work` minimal header, full-bleed Hero, sticky year + Context/Solution split, scope pills, full-bleed media) |
| `/contact` | **Contact Us** *(plus Global Contact Overlay)* | Dedicated inquiry route (`/contact`) **plus** instant full-screen `"Let's Talk"` modal overlay accessible from Header & Footer (`+91 9820605638`, `connectjavedkshaikh@gmail.com`, Maharashtra/MMR service region, inquiry form) | Two26 Studio `#ff5400` Contact Modal pattern adapted into both quick overlay & full `/contact` page for B2B event RFP inquiries |

---

## 2. Proposed Individual Service Pages (8 Verticals from Visual Asset Guide)

Each service route reuses an approved editorial service-detail layout modeled on Two26 Studio's case-study/about rhythm (Display Hero + Scope Overview + End-to-End Execution Flow + Service Visuals + Inquiry CTA):

| # | Service Category | Proposed Route |
| :--- | :--- | :--- |
| **01** | Events & Live Experiences | `/services/events-live-experiences` |
| **02** | Exhibitions, Trade Shows & Conferences | `/services/exhibitions-trade-shows-conferences` |
| **03** | Experiential Marketing & Brand Activations | `/services/experiential-marketing-brand-activations` |
| **04** | MICE & Corporate Travel | `/services/mice-corporate-travel` |
| **05** | Weddings & Social Celebrations | `/services/weddings-social-celebrations` |
| **06** | Sports & Entertainment | `/services/sports-entertainment` |
| **07** | Digital & Integrated Communication | `/services/digital-integrated-communication` |
| **08** | PR & Media Engagement | `/services/pr-media-engagement` |

---

## 3. Content Boundary Matrix (Confirmed vs. Proposed vs. Missing)

- **Confirmed Client Facts:** Brand name (`THE HYPE CO.`), tagline (`EVENTS • EXHIBITIONS • EXPERIENCES`), Proprietor (`Javed K Shaikh`), contact (`+91 9820605638`, `connectjavedkshaikh@gmail.com`), Maharashtra / Mumbai Metropolitan Region market, end-to-end concept-to-ground capability, target audiences (corporates, brands, individuals), 8 service titles, values (quality, safety, timely delivery).
- **Proposed Architecture (Requires Approval):** Multi-page React Router sitemap above, interactive `"Let's Talk"` modal + `/contact` page, reusable `/services/:slug` and `/work/:slug` templates.
- **Missing / Requires Client Approval Before Publishing:** Detailed copy for each of the 8 services, FAQ Q&As, genuine portfolio projects & photos/videos for `/work`, physical office address, social links, legal registration proof (do NOT claim registered status from application letter), and confirmation of legal structure wording.
