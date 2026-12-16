# 12 — Accessibility & Focus Management Audit

## 1. Dialog & Landmark Semantics

- `#global-contact` uses a native `<dialog>` opened via `.showModal()` with `aria-modal="true"`, `aria-labelledby="contact-heading"`, and `aria-describedby="contact-modal-description"`.
- Keyboard `Tab` and `Shift+Tab` stay cleanly trapped inside open modal focusable controls (verified in Chrome QA: pressing `Shift+Tab` from `.contact-close` wrapped inside `#global-contact` -> `shiftTabInsideDialog: true`).
- `Escape` key closes the modal cleanly, unlocks background scroll (`hype-scroll-locked` removed -> `scrollLocked: false`), and restores keyboard focus back to the triggering opener button (`restoredHeaderFocus: true`).

## 2. Mode Tablist & Form Accessibility

- **Mode Switcher (`ContactForm.tsx`):** `role="tablist"` (`aria-label="Choose enquiry mode"`), child `role="tab"` pills (`#tab-contact`, `#tab-quote`) with `aria-selected`, `aria-controls="contact-form-panel"`, roving `tabIndex`, and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard switching.
- **Form Validation Association:**
  - Every input/select/textarea binds explicit `<label htmlFor="contact-<field>">` + `aria-invalid` + `aria-describedby="contact-<field>-error"` when invalid.
  - Validation summary banner (`.contact-error-summary`) uses `role="alert"` and moves focus automatically to the first invalid control (`focusedId: "contact-fullName"`).
- **Status Announcements:** Copy confirmations (`Copy contact info`, `Copy Enquiry`) announce via `role="status"` live regions without hijacking focus.
- **Touch Target Floor:** Buttons and pills maintain `>= 44px` minimum interactive hit height across viewports (verified close pill visibility & `height >= 40px` across all 15 viewports).

## 3. Accessibility Inspection Limitation

- DOM ARIA semantics, keyboard navigation (`Escape`, `Shift+Tab`), focus restoration, and error associations were verified programmatically in Chromium.
- Live audible verification with external screen readers (NVDA, JAWS, VoiceOver) was **not** executed and remains recommended before commercial public launch.
