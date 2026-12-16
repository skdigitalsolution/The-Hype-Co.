# 07 — Quote Request Workflow & Review State

## 1. Non-Binding Event Brief Philosophy

THE HYPE CO. delivers custom event production, exhibitions, brand activations, MICE travel, social celebrations, concerts, digital campaigns, and PR engagements — none of which carry automated instant pricing. `Get a Quote` (`CONTACT_MODE_CONFIG.quote`) makes this transparent immediately under `"TELL US ABOUT YOUR EVENT."`:
- Subcopy: *"Share provisional details so we can understand your event scope before discussion. No automatic price is calculated."*
- Indicative hints under selects:
  - Audience size: *"Indicative planning range only — not a capacity limit."*
  - Estimated budget: *"Discussion guide only — not package pricing or a minimum fee."*

## 2. Configurable Dropdown Options (`src/features/contact/contactConfig.ts`)

- **Event Date Status (`EVENT_DATE_FLEXIBILITY_OPTIONS`):**
  - `tentative` — Tentative date (default)
  - `specific` — Confirmed date
  - `undecided` — Not decided yet
  - Selecting a date previews `"Display format: 15 Jun 2027"` (`formatIndianDisplayDate()`) beneath the `<input type="date">`, preventing day/month ambiguity across browser locales.
- **Venue Status (`VENUE_STATUS_OPTIONS`):**
  - `tentative` — Tentative city / venue (default)
  - `confirmed` — Venue confirmed
  - `undecided` — Venue not decided yet
- **Audience Size (`AUDIENCE_SIZE_OPTIONS`):** `< 50`, `50–150`, `151–500`, `501–1,000`, `1,000+`, `To be discussed`.
- **Budget Discussion Range (`BUDGET_RANGE_OPTIONS`):** `Under ₹5 lakh`, `₹5–10 lakh`, `₹10–25 lakh`, `₹25–50 lakh`, `₹50 lakh+`, `Open / Let's discuss` — framed strictly as discussion aids, not quotes or minimum fees.

## 3. Structured Review View (`.contact-review-card`)

Submitting a valid `Contact Us` or `Get a Quote` form transitions to `view === 'review'` rather than falsely claiming server submission:
- Heading (`#contact-review-heading`, `tabIndex={-1}`, receives focus): `"Your enquiry is ready."`
- Lead: *"Review your details below, then open your email app to send it or copy the text."*
- Clean `<dl>` summary rendering only active-mode fields (`Enquiry Mode`, `Full Name`, `Email Address`, `Phone Number`, `Company / Organization`, `Service of Interest`, quote rows when in `quote` mode, and `Message` / `Event Requirements`).
- Interactive controls: `Open Email Draft ↗`, `Copy Enquiry`, and `Edit Details` (returns cleanly to the editable form with zero data loss).
- Note: Verified in `phase28-qa-report.json` (`hasFormattedDate: true`, `hasVenue: true`, `hasAudience: true`, `hasBudget: true`, `hasFakeSuccess: false`).
