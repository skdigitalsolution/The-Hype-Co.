# Phase 28 — Let's Talk expansion plan

Retain the existing navbar CTA and one global ContactModal. Contact Us and Get a Quote may be accessible tab modes within that dialog, with labeled tab panels, keyboard focus management and owner-keyed scroll locking. Preserve enquiry drafts and explicit keep/switch service conflict behavior. No extra marketing routes, duplicated form or submission endpoint is introduced now.

Original company letter verifies +91 9820605638 and connectjavedkshaikh@gmail.com. Centralized company config matches. Maharashtra/MMR is a service region, not an office address. Request confirmed street address, locality, postcode and approved map pin; show no office-specific Google Maps until confirmed. Reserve privacy review for map embed consent/external requests.

Quote fields and validation proposal:

| Field | Requirement / validation |
| --- | --- |
| Event type | Canonical service reference or bounded free text; client may be unsure |
| Event date | Optional valid date; allow flexible/not finalized; clarify multi-day needs |
| Venue | Optional bounded text; allow undecided |
| Expected audience | Optional positive whole number; no invented capacity promise |
| Budget | Optional currency plus amount/description or undecided; no prices or unapproved budget bands |
| Name | Required trimmed bounded text |
| Phone | Require at least one valid contact channel with email; international-friendly |
| Email | Require at least one valid contact channel with phone; email syntax validation |
| Additional requirements | Optional bounded text; discourage unnecessary sensitive information |

Use inline errors, associated descriptions, accessible error summary and retained input on failure. Confirm client-required channels and field limits before implementation. Require real authorized provider/endpoint, delivery recipient, spam protection, server-side validation, rate limits, privacy/retention disclosure and consent wording before submission. Never claim delivered leads or immediate quotations from a draft/mailto flow. No automatic submission.
