# 02 — Verified Client Contact Data Mapping

## 1. Source Verification Against Supplied Company Documents

All company contact metadata was cross-checked against `docs/phase-01/02-client-document-analysis.md` (derived from `THE HYPE CO..docx`) and `src/config/company.ts`.

| Field | Status | Value in `COMPANY_CONFIG` / Codebase | Usage on Website |
| :--- | :--- | :--- | :--- |
| Brand Name | Verified | `THE HYPE CO.` (`wordmarkText: 'The Hype Co.'`) | Header/Modal lockup, `mailto:` subject, review card & copy output |
| Proprietor / Contact Person | Verified | `Javed K Shaikh` | Shown in `ContactModal` operating metadata & `Footer` |
| Phone Number | Verified | `+91 9820605638` (`tel:+919820605638`) | Interactive `Call Us` link & `Copy contact info` clipboard text |
| Email Address | Verified | `connectjavedkshaikh@gmail.com` | Interactive `Email Us` `mailto:` trigger & review draft destination |
| Operating Region / State | Verified | `Mumbai Metropolitan Region`, `Maharashtra, India` | Displayed as verified regional context only inside `ContactModal` |
| Street / Office Address | Missing / Unsupplied | `streetAddress: undefined` | **Omitted** — zero fabricated street, building, or pin code |
| Map URL / Embed | Missing / Unsupplied | `mapUrl: undefined` | **Omitted** — zero third-party or approximate map iframe |
| Office Hours | Missing / Unsupplied | `officeHours: undefined` | **Omitted** — zero invented response hours or SLA promises |
| WhatsApp / Social Links | Unauthorized / Missing | `whatsappUrl: undefined`, `socials: undefined` | **Omitted** — no `wa.me` or external social profile links |
| Registration Certificate / GSTIN | Excluded from display | Registration application letter used only as internal capability reference | Never claimed or displayed as issued certificate |

## 2. Configurability Guardrails

- `src/types/company.ts` adds optional `mapUrl: string | undefined` to `CompanyConfig.contact` alongside `streetAddress`, `officeHours`, `whatsappUrl`, and `socials`.
- `src/config/company.ts` keeps every unverified optional field explicitly `undefined`, ensuring components guard against missing fields cleanly and never invent fallback copy or external URLs.
- Browser verification (`phase28-qa-report.json`) confirmed `hasEmailHref: true`, `hasPhoneHref: true`, `hasRegion: true`, `hasWhatsapp: false`, and `hasFakeMap: false` inside the live rendered `#global-contact` modal.
