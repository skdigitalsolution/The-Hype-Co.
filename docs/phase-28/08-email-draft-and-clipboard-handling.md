# 08 — Email Draft & Clipboard Handling

## 1. Local Client Email Draft Composition (`prepareEmailDraft`)

`src/features/contact/enquiryPayload.ts` converts every validated `EnquiryPayload` into a `PreparedEmailDraft`:
- **Recipient:** `COMPANY_CONFIG.contact.email` (`connectjavedkshaikh@gmail.com`).
- **Subject Lines:**
  - General enquiry: `"Contact Enquiry — [Service Name] | THE HYPE CO."`
  - Quote request: `"Quote Request — [Service Name] | THE HYPE CO."`
- **Line Separators:** Explicit CRLF (`\r\n`) before `encodeURIComponent()` so Windows Mail, Outlook, Apple Mail, and mobile mail apps preserve section breaks cleanly.
- **No Sensitive Metadata in Subject/URL Routing:** Browser URL query params (`window.location.href`), `sessionStorage`, and `localStorage` remain completely free of user PII (`urlHasFormData: false`, `storageHasEmail: false`).

## 2. Mailto URL Length Protection (`MAX_MAILTO_HREF_LENGTH = 1850`)

Windows shells and browser protocol handlers frequently truncate `mailto:` URIs above ~2,000 bytes. `prepareEmailDraft` implements progressive safety:
1. Build complete body (`copyText`) containing mode, identity, selected service, quote fields (when `mode === 'quote'`), and complete message/requirements.
2. Encode `mailto:` link. If `mailtoHref.length <= 1850`, `isMailtoTruncated` stays `false`.
3. If `mailtoHref.length > 1850`, trim the URL-encoded message preview while preserving `[Full message copied separately via Copy Enquiry]`, set `isMailtoTruncated: true`, and render an explicit warning box on the Review Card guiding the visitor to use **Copy Enquiry**.

## 3. Clipboard Utilities & Permission Fallbacks

Two dedicated copy affordances exist with `role="status"` announcements:
1. **Direct Company Info Copy (`ContactModal.tsx`):** Copies `"THE HYPE CO. | Phone: +91 9820605638 | Email: connectjavedkshaikh@gmail.com"` via `navigator.clipboard.writeText(...)` and catches blocked clipboard errors with a clear guidance message.
2. **Complete Enquiry Copy (`ContactForm.tsx`):** Copies the untruncated plain-text `preparedDraft.copyText` (including origin metadata `Source Page` / `Trigger Section` for internal routing context) and falls back gracefully if clipboard permissions are denied.
