import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { SERVICE_CATEGORIES } from '@/data/services';
import { useInteraction } from '@/hooks/useInteraction';
import type { ServiceId } from '@/types/service';
import { prepareEmailDraft } from './contactSubmission';
import {
  CONTACT_LIMITS,
  OTHER_SERVICE,
  readContactEnquiry,
  validateContactEnquiry,
  type ContactEnquiry,
  type ContactErrors,
} from './contactValidation';

const INPUTS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number (optional)', type: 'tel', autoComplete: 'tel' },
] as const;

export function ContactForm() {
  const { servicePreselection, clearServicePreselection } = useInteraction();
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draft, setDraft] = useState<ReturnType<typeof prepareEmailDraft> | null>(null);
  const [copyMessage, setCopyMessage] = useState('');
  const [conflictServiceId, setConflictServiceId] = useState<ServiceId | null>(null);
  const firstInvalid = useRef<HTMLElement | null>(null);
  const selectRef = useRef<HTMLSelectElement | null>(null);
  const handledNonceRef = useRef<number>(0);

  useEffect(() => {
    if (!servicePreselection || servicePreselection.nonce === handledNonceRef.current) return;
    handledNonceRef.current = servicePreselection.nonce;

    const selectEl = selectRef.current;
    const requestedId = servicePreselection.serviceId;
    if (!selectEl) return;

    if (!selectEl.value || selectEl.value === requestedId) {
      selectEl.value = requestedId;
      setConflictServiceId(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
      clearServicePreselection();
    } else {
      setConflictServiceId(requestedId);
    }
  }, [clearServicePreselection, servicePreselection]);

  function applyConflictSwitch() {
    if (!conflictServiceId || !selectRef.current) return;
    selectRef.current.value = conflictServiceId;
    setConflictServiceId(null);
    setDraft(null);
    setCopyMessage('');
    setErrors((prev) => ({ ...prev, service: undefined }));
    clearServicePreselection();
  }

  function keepExistingSelection() {
    setConflictServiceId(null);
    clearServicePreselection();
  }

  useLayoutEffect(() => {
    firstInvalid.current?.focus();
    firstInvalid.current = null;
  }, [errors]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const enquiry = readContactEnquiry(new FormData(form));
    const nextErrors = validateContactEnquiry(enquiry);
    const invalidControl = Array.from(form.elements).find(
      (control) => 'name' in control && Boolean(nextErrors[control.name as keyof ContactEnquiry]),
    );
    firstInvalid.current = invalidControl instanceof HTMLElement ? invalidControl : null;
    setErrors(nextErrors);
    setCopyMessage('');
    setDraft(firstInvalid.current ? null : prepareEmailDraft(enquiry));
  }

  function describeField(name: keyof ContactEnquiry) {
    return {
      id: `contact-${name}`,
      name,
      'aria-invalid': Boolean(errors[name]) || undefined,
      'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  function fieldError(name: keyof ContactEnquiry) {
    return (
      errors[name] && (
        <p className="contact-error" id={`contact-${name}-error`}>
          {errors[name]}
        </p>
      )
    );
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.copyText);
      setCopyMessage('Enquiry copied.');
    } catch {
      setCopyMessage(
        'Clipboard access is unavailable. You can open the email draft or contact us directly.',
      );
    }
  }

  return (
    <form
      className="contact-form"
      noValidate
      aria-label="Project enquiry"
      onSubmit={prepare}
      onChange={() => {
        setDraft(null);
        setCopyMessage('');
      }}
    >
      {INPUTS.map(({ name, label, type, autoComplete }) => (
        <div className="contact-field" key={name}>
          <label htmlFor={`contact-${name}`}>{label}</label>
          <input
            {...describeField(name)}
            type={type}
            autoComplete={autoComplete}
            required={name !== 'phone'}
            maxLength={CONTACT_LIMITS[name]}
          />
          {fieldError(name)}
        </div>
      ))}
      <div className="contact-field">
        <label htmlFor="contact-service">Interested service</label>
        <select ref={selectRef} {...describeField('service')} required defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICE_CATEGORIES.map((service) => (
            <option value={service.id} key={service.id}>
              {service.title}
            </option>
          ))}
          <option value={OTHER_SERVICE}>Other / Not Sure</option>
        </select>
        {conflictServiceId ? (
          <div className="contact-preselect-banner" role="status">
            <p>
              Preserve your current service choice or switch to{' '}
              <strong>
                {SERVICE_CATEGORIES.find((item) => item.id === conflictServiceId)?.title ??
                  conflictServiceId}
              </strong>
              ?
            </p>
            <div className="contact-preselect-actions">
              <button type="button" onClick={applyConflictSwitch}>
                Switch service
              </button>
              <button type="button" onClick={keepExistingSelection}>
                Keep current
              </button>
            </div>
          </div>
        ) : null}
        {fieldError('service')}
      </div>
      <div className="contact-field contact-field-wide">
        <label htmlFor="contact-brief">Project brief</label>
        <textarea {...describeField('brief')} rows={4} maxLength={CONTACT_LIMITS.brief} required />
        {fieldError('brief')}
      </div>
      <div className="contact-form-actions contact-field-wide">
        <p>Prepare a draft here, then open your email app to review and send it.</p>
        <button type="submit" className="contact-submit">
          Prepare email enquiry
        </button>
        {draft && (
          <div className="contact-draft">
            <p role="status">Draft ready to open in your email app.</p>
            <a href={draft.href}>Open email app</a>
            <button type="button" onClick={() => void copyDraft()}>
              Copy enquiry
            </button>
          </div>
        )}
        <p role="status">{copyMessage}</p>
      </div>
    </form>
  );
}
