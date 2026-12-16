# 01 — Phase 29 Direct EmailJS Submission & Dashboard Template Setup

## 1. Summary of Phase 29 Architecture Changes

Phase 29 replaces the Phase 28 intermediate enquiry review / `mailto:` draft workflow with direct client-side submission using the official `@emailjs/browser` SDK (`package.json` dependency `@emailjs/browser`), while preserving all existing branding, colors, layout, modal entrance/exit motion, and left-column direct `Email Us: connectjavedkshaikh@gmail.com` / `Call Us` / `Copy contact info` utilities.

### Removed Draft & Review Elements
- Removed **Review Your Enquiry**, **Review Quote Request**, **Edit Details**, **Open Email Draft**, **Copy Enquiry**, `.contact-review-card`, `prepareEmailDraft()`, `mailto:` submission builders, and email-draft preparation notices from `ContactForm.tsx`, `contactModes.ts`, `contactSubmission.ts`, `enquiryPayload.ts`, and `contact.css`.
- Removed **Company / Organization** completely across form JSX, `ContactFormDraftState`, `EnquiryPayload`, `CONTACT_LIMITS`, validation, EmailJS template params, and browser QA tests. Remaining primary fields sit cleanly in a balanced 2×2 grid (`Full name *` | `Email address *`, `Phone number` | `Service`).

### Direct Submit, Loading, Success & Error States
- **Submit CTAs:** `Submit Enquiry` (`Contact Us`) and `Send Quote Request` (`Get a Quote`).
- **Loading & Duplicate Guard:** Validates fields cleanly first, switches button copy to `Sending Enquiry...`, sets `disabled={isSubmitting}` + `aria-busy="true"`, and guards submission synchronously with `isSubmittingRef`.
- **Success State (`result.status === 'accepted'`):** Clears the submitted form state and renders `THANK YOU!` / `Your enquiry has been submitted successfully.` / `Back to Website` without falsely claiming confirmed inbox receipt solely from the EmailJS HTTP response.
- **Error State (Network Error or Missing Env Config):** Displays `Unable to send your enquiry. Please try again.`, preserves all entered form values, never triggers `mailto:`, and never renders false success copy.
- **Privacy Notice:** Replaced the draft notice with: `"Your details will be sent to The Hype Co. through our email delivery service and used to respond to your enquiry."` above the unchecked `#contact-contactAcknowledgement` checkbox.

---

## 2. Required Authorized `.env` Variables

Populate these variables inside an untracked local `.env` file (matching `.env.example`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_CONTACT_TEMPLATE_ID=your_contact_template_id
VITE_EMAILJS_QUOTE_TEMPLATE_ID=your_quote_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 3. EmailJS Dashboard Template Configuration Checklist

Configure **two templates** inside the EmailJS dashboard connected to your authorized email service:

| Setting | Template 1 — Contact Us (`VITE_EMAILJS_CONTACT_TEMPLATE_ID`) | Template 2 — Get a Quote (`VITE_EMAILJS_QUOTE_TEMPLATE_ID`) |
| :--- | :--- | :--- |
| **To Email (Fixed Recipient)** | `connectjavedkshaikh@gmail.com` (set directly in template) | `connectjavedkshaikh@gmail.com` (set directly in template) |
| **Reply-To** | `{{reply_to}}` | `{{reply_to}}` |
| **Subject** | `New Website Enquiry | The Hype Co.` | `New Quote Request | The Hype Co.` |
| **From Name** | `{{from_name}}` | `{{from_name}}` |

### Variables Supplied Automatically by `buildEmailJsTemplateParams()`

**Sent on both Contact Us and Get a Quote:**
- `to_email` (`connectjavedkshaikh@gmail.com`), `reply_to`, `email_subject`, `enquiry_type`, `from_name`, `from_email`, `phone`, `service_id`, `service_name`, `message`, `source_route`, `source_section`.

**Sent additionally on Get a Quote only:**
- `event_date_status`, `event_date`, `venue_status`, `venue_location`, `audience_size`, `budget_range`.

*(Neither template receives any `company` parameter.)*
