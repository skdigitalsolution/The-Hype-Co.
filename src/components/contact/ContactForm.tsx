import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react';
import { gsap } from '@/animations/core/gsap';
import { SERVICE_CATEGORIES } from '@/data/services';
import {
  AUDIENCE_SIZE_OPTIONS,
  BUDGET_RANGE_OPTIONS,
  CONTACT_LIMITS,
  EVENT_DATE_FLEXIBILITY_OPTIONS,
  OTHER_SERVICE,
  VENUE_STATUS_OPTIONS,
  createInitialContactDraft,
  formatIndianDisplayDate,
  getTodayLocalIsoDate,
} from '@/features/contact/contactConfig';
import { CONTACT_MODAL_COPY, CONTACT_MODE_CONFIG } from '@/features/contact/contactModes';
import type {
  AudienceSizeValue,
  BudgetRangeValue,
  ContactErrors,
  ContactFieldName,
  ContactFormDraftState,
  ContactMode,
  EventDateFlexibility,
  VenueStatus,
} from '@/features/contact/contactTypes';
import { describeServiceOption, validateEnquiryDraft } from '@/features/contact/contactValidation';
import { buildEnquiryPayload, submitEnquiry } from '@/features/contact/enquiryPayload';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ServiceId } from '@/types/service';

interface ContactFormProps {
  scrollContainerRef: RefObject<HTMLDivElement | null>;
}

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ scrollContainerRef }: ContactFormProps) {
  const {
    isContactOpen,
    contactRequest,
    closeContact,
    clearContactRequest,
    clearServicePreselection,
  } = useInteraction();
  const reducedMotion = useReducedMotion();

  const [mode, setMode] = useState<ContactMode>('contact');
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [draft, setDraft] = useState<ContactFormDraftState>(() => createInitialContactDraft());
  const [errors, setErrors] = useState<ContactErrors>({});
  const [conflictServiceId, setConflictServiceId] = useState<ServiceId | null>(null);
  const [sourceMeta, setSourceMeta] = useState<{ sourceRoute: string; sourceSection: string }>({
    sourceRoute: '/',
    sourceSection: 'global-cta',
  });
  const [handledRequestId, setHandledRequestId] = useState<number>(0);
  const [prevModalOpen, setPrevModalOpen] = useState<boolean>(isContactOpen);

  const formRef = useRef<HTMLFormElement | null>(null);
  const quotePanelRef = useRef<HTMLDivElement | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const contactTabRef = useRef<HTMLButtonElement | null>(null);
  const quoteTabRef = useRef<HTMLButtonElement | null>(null);
  const firstInvalid = useRef<HTMLElement | null>(null);
  const isSubmittingRef = useRef<boolean>(false);

  const minDateIso = useMemo(() => getTodayLocalIsoDate(), []);
  const modeMeta = CONTACT_MODE_CONFIG[mode];
  const isSubmitting = submissionState === 'submitting';

  // Reset completed success view only when modal re-opens cleanly (avoids fade-out flash)
  if (isContactOpen !== prevModalOpen) {
    setPrevModalOpen(isContactOpen);
    if (isContactOpen && submissionState === 'success') {
      setSubmissionState('idle');
    }
  }

  // Adjust state during render for monotonic typed open requests while protecting active drafts
  if (contactRequest && contactRequest.requestId !== handledRequestId) {
    setHandledRequestId(contactRequest.requestId);
    setSourceMeta({
      sourceRoute: contactRequest.sourceRoute,
      sourceSection: contactRequest.sourceSection,
    });

    if (submissionState === 'success' || submissionState === 'error') {
      setSubmissionState('idle');
    }

    if (contactRequest.mode) {
      setMode(contactRequest.mode);
      setErrors({});
    }

    if (contactRequest.serviceId) {
      const requestedId = contactRequest.serviceId;
      if (!draft.serviceId || draft.serviceId === requestedId) {
        setDraft((prev) => ({ ...prev, serviceId: requestedId }));
        setConflictServiceId(null);
        setErrors((prev) => ({ ...prev, serviceId: undefined }));
      } else {
        setConflictServiceId(requestedId);
      }
    }
  }

  // Acknowledge handled open requests back to InteractionProvider cleanly after render
  useEffect(() => {
    if (!contactRequest || contactRequest.requestId !== handledRequestId) return;
    if (
      contactRequest.serviceId &&
      (!draft.serviceId || draft.serviceId === contactRequest.serviceId)
    ) {
      clearServicePreselection();
    }
    clearContactRequest();
  }, [
    clearContactRequest,
    clearServicePreselection,
    contactRequest,
    draft.serviceId,
    handledRequestId,
  ]);

  // Controlled slide-in when revealing Quote fields; instant when reduced-motion is preferred
  useLayoutEffect(() => {
    const el = quotePanelRef.current;
    if (!el || mode !== 'quote' || submissionState === 'success' || reducedMotion) return;
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
    );
    return () => {
      tween.kill();
    };
  }, [mode, submissionState, reducedMotion]);

  // Move focus cleanly to first invalid field after validation fails
  useLayoutEffect(() => {
    if (firstInvalid.current) {
      firstInvalid.current.focus();
      firstInvalid.current = null;
    }
  }, [errors]);

  // Move focus to THANK YOU! heading after direct submission succeeds
  useLayoutEffect(() => {
    if (submissionState === 'success') {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      successHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [submissionState, scrollContainerRef]);

  function updateField<K extends ContactFieldName>(key: K, value: ContactFormDraftState[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submissionState === 'error') {
      setSubmissionState('idle');
    }
  }

  function handleModeSwitch(nextMode: ContactMode) {
    if (isSubmitting) return;
    if (nextMode === mode) {
      if (submissionState === 'success') setSubmissionState('idle');
      return;
    }
    setMode(nextMode);
    setSubmissionState('idle');
    setErrors({});
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (isSubmitting) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const targetMode: ContactMode = mode === 'contact' ? 'quote' : 'contact';
      handleModeSwitch(targetMode);
      if (targetMode === 'contact') contactTabRef.current?.focus();
      else quoteTabRef.current?.focus();
    }
  }

  function applyConflictSwitch() {
    if (!conflictServiceId || isSubmitting) return;
    updateField('serviceId', conflictServiceId);
    setConflictServiceId(null);
    clearServicePreselection();
  }

  function keepExistingSelection() {
    if (isSubmitting) return;
    setConflictServiceId(null);
    clearServicePreselection();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const form = event.currentTarget;
    const nextErrors = validateEnquiryDraft(draft, mode);

    const invalidControl = Array.from(form.elements).find(
      (control) =>
        'name' in control &&
        Boolean(nextErrors[(control as HTMLInputElement).name as ContactFieldName]),
    );
    firstInvalid.current = invalidControl instanceof HTMLElement ? invalidControl : null;
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (submissionState === 'error') setSubmissionState('idle');
      return;
    }

    isSubmittingRef.current = true;
    setSubmissionState('submitting');

    try {
      const payload = buildEnquiryPayload(draft, mode, sourceMeta);
      const result = await submitEnquiry(payload);

      if (result.status === 'accepted') {
        setDraft(createInitialContactDraft());
        setErrors({});
        setConflictServiceId(null);
        clearServicePreselection();
        setSubmissionState('success');
      } else {
        setSubmissionState('error');
      }
    } catch {
      setSubmissionState('error');
    } finally {
      isSubmittingRef.current = false;
    }
  }

  function handleBackToWebsite() {
    closeContact();
  }

  function describeField(name: ContactFieldName) {
    return {
      id: `contact-${name}`,
      name,
      'aria-invalid': Boolean(errors[name]) || undefined,
      'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  function renderFieldError(name: ContactFieldName) {
    return errors[name] ? (
      <p className="contact-error" id={`contact-${name}-error`}>
        <span aria-hidden="true">!</span> {errors[name]}
      </p>
    ) : null;
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const formattedSelectedDate =
    draft.eventDateFlexibility === 'undecided'
      ? 'Not decided yet'
      : draft.eventDate
        ? formatIndianDisplayDate(draft.eventDate)
        : '';

  return (
    <div className="contact-panel">
      <div
        className="contact-mode-switch"
        role="tablist"
        aria-label="Choose enquiry mode"
        onKeyDown={handleTabKeyDown}
      >
        <button
          ref={contactTabRef}
          type="button"
          role="tab"
          id="tab-contact"
          disabled={isSubmitting}
          aria-selected={mode === 'contact'}
          aria-controls="contact-form-panel"
          tabIndex={mode === 'contact' ? 0 : -1}
          className={`contact-mode-pill${mode === 'contact' ? ' is-active' : ''}`}
          onClick={() => handleModeSwitch('contact')}
        >
          {CONTACT_MODE_CONFIG.contact.tabLabel}
        </button>
        <button
          ref={quoteTabRef}
          type="button"
          role="tab"
          id="tab-quote"
          disabled={isSubmitting}
          aria-selected={mode === 'quote'}
          aria-controls="contact-form-panel"
          tabIndex={mode === 'quote' ? 0 : -1}
          className={`contact-mode-pill${mode === 'quote' ? ' is-active' : ''}`}
          onClick={() => handleModeSwitch('quote')}
        >
          {CONTACT_MODE_CONFIG.quote.tabLabel}
        </button>
      </div>

      <div
        id="contact-form-panel"
        role="tabpanel"
        aria-labelledby={mode === 'contact' ? 'tab-contact' : 'tab-quote'}
      >
        {submissionState === 'success' ? (
          <section
            className="contact-success-card"
            role="status"
            aria-labelledby="contact-success-heading"
          >
            <h3 id="contact-success-heading" ref={successHeadingRef} tabIndex={-1}>
              {CONTACT_MODAL_COPY.successHeading}
            </h3>
            <p className="contact-success-lead">{CONTACT_MODAL_COPY.successBody}</p>
            <div className="contact-success-actions">
              <button type="button" className="contact-submit" onClick={handleBackToWebsite}>
                {CONTACT_MODAL_COPY.successCta}
              </button>
            </div>
          </section>
        ) : (
          <form
            ref={formRef}
            className="contact-form"
            noValidate
            aria-label={modeMeta.tabLabel}
            onSubmit={handleSubmit}
          >
            <div className="contact-form-header contact-field-wide">
              <h3>{modeMeta.formHeading}</h3>
              <p>{modeMeta.formSubcopy}</p>
            </div>

            {submissionState === 'error' ? (
              <p className="contact-error-summary contact-field-wide" role="alert">
                {CONTACT_MODAL_COPY.submitError}
              </p>
            ) : null}

            {errorCount > 0 ? (
              <p className="contact-error-summary contact-field-wide" role="alert">
                Please check the highlighted {errorCount === 1 ? 'field' : `${errorCount} fields`}{' '}
                below. Your entered details remain intact.
              </p>
            ) : null}

            <div className="contact-field">
              <label htmlFor="contact-fullName">Full name *</label>
              <input
                {...describeField('fullName')}
                type="text"
                autoComplete="name"
                required
                disabled={isSubmitting}
                maxLength={CONTACT_LIMITS.fullName}
                value={draft.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
              />
              {renderFieldError('fullName')}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address *</label>
              <input
                {...describeField('email')}
                type="email"
                autoComplete="email"
                required
                disabled={isSubmitting}
                maxLength={CONTACT_LIMITS.email}
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
              {renderFieldError('email')}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-phone">
                Phone number {mode === 'quote' ? '*' : '(optional)'}
              </label>
              <input
                {...describeField('phone')}
                type="tel"
                autoComplete="tel"
                required={mode === 'quote'}
                disabled={isSubmitting}
                maxLength={CONTACT_LIMITS.phone}
                placeholder="+91 98XXXXXXXX"
                value={draft.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
              {renderFieldError('phone')}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-serviceId">
                {mode === 'quote' ? 'Event type / Service *' : 'Service of interest *'}
              </label>
              <select
                {...describeField('serviceId')}
                required
                disabled={isSubmitting}
                value={draft.serviceId}
                onChange={(e) =>
                  updateField('serviceId', e.target.value as ContactFormDraftState['serviceId'])
                }
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {SERVICE_CATEGORIES.map((service) => (
                  <option value={service.id} key={service.id}>
                    {service.title}
                  </option>
                ))}
                <option value={OTHER_SERVICE}>Other / Not sure yet</option>
              </select>
              {renderFieldError('serviceId')}
            </div>

            {conflictServiceId ? (
              <div className="contact-preselect-banner contact-field-wide" role="status">
                <p>
                  Keep your current service choice or switch to{' '}
                  <strong>{describeServiceOption(conflictServiceId) ?? conflictServiceId}</strong>?
                </p>
                <div className="contact-preselect-actions">
                  <button type="button" disabled={isSubmitting} onClick={applyConflictSwitch}>
                    Switch service
                  </button>
                  <button type="button" disabled={isSubmitting} onClick={keepExistingSelection}>
                    Keep current
                  </button>
                </div>
              </div>
            ) : null}

            {mode === 'quote' ? (
              <div ref={quotePanelRef} className="contact-quote-section contact-field-wide">
                <div className="contact-field">
                  <label htmlFor="contact-eventDateFlexibility">Expected event date status</label>
                  <select
                    {...describeField('eventDateFlexibility')}
                    disabled={isSubmitting}
                    value={draft.eventDateFlexibility}
                    onChange={(e) => {
                      const nextFlex = e.target.value as EventDateFlexibility;
                      setDraft((prev) => ({
                        ...prev,
                        eventDateFlexibility: nextFlex,
                        eventDate: nextFlex === 'undecided' ? '' : prev.eventDate,
                      }));
                      setErrors((prev) => ({
                        ...prev,
                        eventDateFlexibility: undefined,
                        eventDate: undefined,
                      }));
                    }}
                  >
                    {EVENT_DATE_FLEXIBILITY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {renderFieldError('eventDateFlexibility')}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-eventDate">
                    Expected event date{' '}
                    {draft.eventDateFlexibility === 'specific'
                      ? '*'
                      : draft.eventDateFlexibility === 'tentative'
                        ? '(optional)'
                        : '(not required)'}
                  </label>
                  <input
                    {...describeField('eventDate')}
                    type="date"
                    min={minDateIso}
                    disabled={isSubmitting || draft.eventDateFlexibility === 'undecided'}
                    value={draft.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                  />
                  {formattedSelectedDate ? (
                    <span className="contact-field-hint">
                      Display format: {formattedSelectedDate}
                    </span>
                  ) : null}
                  {renderFieldError('eventDate')}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-venueStatus">Venue status</label>
                  <select
                    {...describeField('venueStatus')}
                    disabled={isSubmitting}
                    value={draft.venueStatus}
                    onChange={(e) => updateField('venueStatus', e.target.value as VenueStatus)}
                  >
                    {VENUE_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {renderFieldError('venueStatus')}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-venue">City / venue name (optional)</label>
                  <input
                    {...describeField('venue')}
                    type="text"
                    disabled={isSubmitting}
                    maxLength={CONTACT_LIMITS.venue}
                    placeholder="City, venue name, or leave blank if undecided"
                    value={draft.venue}
                    onChange={(e) => updateField('venue', e.target.value)}
                  />
                  {renderFieldError('venue')}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-audienceRange">Expected audience size (optional)</label>
                  <select
                    {...describeField('audienceRange')}
                    disabled={isSubmitting}
                    value={draft.audienceRange}
                    onChange={(e) =>
                      updateField('audienceRange', e.target.value as AudienceSizeValue)
                    }
                  >
                    <option value="">Select audience range (optional)</option>
                    {AUDIENCE_SIZE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="contact-field-hint">
                    Indicative planning range only — not a capacity limit.
                  </span>
                  {renderFieldError('audienceRange')}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-budgetRange">Estimated budget (optional)</label>
                  <select
                    {...describeField('budgetRange')}
                    disabled={isSubmitting}
                    value={draft.budgetRange}
                    onChange={(e) => updateField('budgetRange', e.target.value as BudgetRangeValue)}
                  >
                    <option value="">Select discussion range (optional)</option>
                    {BUDGET_RANGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="contact-field-hint">
                    Discussion guide only — not package pricing or a minimum fee.
                  </span>
                  {renderFieldError('budgetRange')}
                </div>
              </div>
            ) : null}

            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-message">{modeMeta.messageLabel} *</label>
              <textarea
                {...describeField('message')}
                rows={4}
                disabled={isSubmitting}
                maxLength={CONTACT_LIMITS.message}
                required
                placeholder={modeMeta.messagePlaceholder}
                value={draft.message}
                onChange={(e) => updateField('message', e.target.value)}
              />
              {renderFieldError('message')}
            </div>

            <div className="contact-field contact-field-wide">
              <label className="contact-checkbox-label" htmlFor="contact-contactAcknowledgement">
                <input
                  {...describeField('contactAcknowledgement')}
                  type="checkbox"
                  disabled={isSubmitting}
                  checked={draft.contactAcknowledgement}
                  onChange={(e) => updateField('contactAcknowledgement', e.target.checked)}
                />
                <span>{CONTACT_MODAL_COPY.acknowledgementLabel} *</span>
              </label>
              <p className="contact-field-hint">{CONTACT_MODAL_COPY.consentNote}</p>
              {renderFieldError('contactAcknowledgement')}
            </div>

            <div className="contact-form-actions contact-field-wide">
              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? CONTACT_MODAL_COPY.submittingLabel : modeMeta.submitLabel}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
