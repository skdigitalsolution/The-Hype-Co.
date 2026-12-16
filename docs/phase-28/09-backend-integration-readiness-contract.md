# 09 — Backend Integration Readiness Contract (Phase 29 Interface)

## 1. Design Boundary Verification

Phase 28 contains **zero** backend endpoints, SMTP credentials, webhook URLs, third-party form keys, or auto-sending behavior. Searching compiled `dist/assets/*.js` after `vite build` returned `0` matches for `sk_live`, `AKIA`, `nodemailer`, `sendgrid`, or `smtp`.

## 2. Typed Discriminated Payload Contract (`src/features/contact/contactTypes.ts`)

Both frontend review rendering and future Phase 29 HTTP submission share the exact discriminated union:

```ts
export type EnquiryPayload = ContactUsPayload | QuoteRequestPayload;
```

Common verified envelope (`EnquiryBasePayload`):
- `mode: 'contact' | 'quote'`
- `fullName: string`, `email: string`, `phone: string`, `company: string`
- `serviceId: ServiceId | 'other'`, `serviceName: string`
- `message: string`
- `contactAcknowledgement: boolean`
- `sourceRoute: string`, `sourceSection: string`
- `submittedAtIso: string` (generated at Review/Submit trigger time, never during render)

Mode-specific extensions on `QuoteRequestPayload`:
- `eventDateFlexibility: 'specific' | 'tentative' | 'undecided'`
- `eventDate: string` (normalized ISO date or `'Not decided yet'`)
- `venueStatus: 'confirmed' | 'tentative' | 'undecided'`
- `venue: string`
- `audienceRange: AudienceSizeValue | ''`
- `budgetRange: BudgetRangeValue | ''`

## 3. Adapter Stub & Swap Path (`src/features/contact/enquiryPayload.ts`)

`submitEnquiry(payload, signal?)` currently returns:
```ts
{
  status: 'unconfigured',
  message: 'Direct server submission is not connected yet. Please open the email draft or copy your enquiry below.',
}
```
typed against `EnquirySubmissionResult` (`status: 'submitted' | 'unconfigured' | 'error'`) and `EnquirySubmitter`.

### How Phase 29 Connects Without UI Rewrites
1. Provide a real HTTPS `POST` adapter implementing `EnquirySubmitter` (e.g., inside `src/features/contact/enquiryPayload.ts` gated by environment configuration) with CSRF/turnstile/honeypot verification handled server-side.
2. In `ContactForm.tsx` `handleSubmit`, call `submitEnquiry(payload)` while retaining `prepareEmailDraft(payload)` as immediate resilient fallback whenever `status !== 'submitted'` or network fails.
3. No field components, validation rules (`contactValidation.ts`), trigger buttons, or `InteractionProvider` contracts require refactoring.
