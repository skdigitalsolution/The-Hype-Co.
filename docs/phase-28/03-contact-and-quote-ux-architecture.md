# 03 — Contact & Quote UX Architecture

## 1. Unified Two-Mode Full-Screen Modal Design

Rather than splitting contact and quotation requests into separate routes or introducing a SaaS-style wizard/calculator, Phase 28 keeps all contact journeys anchored inside the established full-screen orange `ContactModal` (`src/components/contact/ContactModal.tsx` & `src/components/contact/contact.css`):

1. **Left Sticky Reference Column (Desktop `>= 992px`) / Top Intro (Tablet & Mobile):**
   - Oversized `Barlow Condensed` display headline: `"LET'S CREATE SOME HYPE."` (`#contact-heading`, described via `aria-describedby="contact-modal-description"`).
   - Concise prompt: *"Tell us what you have in mind. Let's bring your next experience to life."*
   - Direct `Email Us: connectjavedkshaikh@gmail.com` (`mailto:`) and `Call Us: +91 9820605638` (`tel:`) links.
   - `Copy contact info` pill button with accessible `role="status"` clipboard confirmation (and explicit fallback notice if clipboard permission is unavailable).
   - Operating scope disclosure: *"Operating region: Mumbai Metropolitan Region, Maharashtra, India · Contact: Javed K Shaikh"*.

2. **Right Interactive Flow (`src/components/contact/ContactForm.tsx`):**
   - **Accessible Mode Switcher (`role="tablist"`):** Rounded pill control containing `Contact Us` (`#tab-contact`) and `Get a Quote` (`#tab-quote`) with left/right/Home/End keyboard arrow navigation and roving `tabIndex`.
   - **Contact Us (`START A CONVERSATION.`):** Streamlined 6-field general enquiry flow (`Full name *`, `Email address *`, `Phone number (optional)`, `Company / Organization (optional)`, `Service of interest *`, `Message *`, plus non-preselected acknowledgement checkbox).
   - **Get a Quote (`TELL US ABOUT YOUR EVENT.`):** Extends the shared identity fields inside a visually grouped warm-orange container (`.contact-quote-section`) with required phone contact, event date flexibility + optional calendar picker (`dd-mm-yyyy` input displaying formatted `15 Jun 2027` preview), venue status + venue/city input, indicative planning guest range, and indicative discussion budget range — explicitly noting no automatic pricing is calculated.
   - **Review State (`.contact-review-card`):** Displays only fields belonging to the active mode (`Contact Us` excludes quote-only fields even if previously entered in the draft), presents transparent client-side mail/copy instructions, and offers three actions: `Open Email Draft ↗`, `Copy Enquiry`, and `Edit Details`.

## 2. File Modularity (`src/features/contact/`)

| File | Responsibility | Size (Bytes) |
| :--- | :--- | :--- |
| `src/features/contact/contactTypes.ts` | Discriminated unions (`ContactUsPayload \| QuoteRequestPayload`), draft & field types, Phase 29 `EnquirySubmitter` contract | 2,860 |
| `src/features/contact/contactConfig.ts` | Configurable audience/budget/date/venue options, `OTHER_SERVICE`, limits, initial draft builder, Indian display date formatter | 3,240 |
| `src/features/contact/contactModes.ts` | Mode labels, headings, button CTAs, and transparent modal subcopy | 1,954 |
| `src/features/contact/contactValidation.ts` | Pure validation rules with Unicode name support, international phone check, non-past date verification | 5,441 |
| `src/features/contact/enquiryPayload.ts` | Mode-clean payload factory, bounded `mailto:` builder (`<= 1850` chars), copy-text formatter, Phase 29 `submitEnquiry` stub | 6,700 |
| `src/components/contact/contactValidation.ts` | Backwards-compatible re-export barrel | 404 |
| `src/components/contact/contactSubmission.ts` | Backwards-compatible re-export barrel | 144 |
