import { SERVICE_CATEGORIES } from '@/data/services';
import {
  AUDIENCE_SIZE_OPTIONS,
  BUDGET_RANGE_OPTIONS,
  CONTACT_LIMITS,
  EVENT_DATE_FLEXIBILITY_OPTIONS,
  OTHER_SERVICE,
  VENUE_STATUS_OPTIONS,
  formatIndianDisplayDate,
  getTodayLocalIsoDate,
} from './contactConfig';
import type { ContactErrors, ContactFormDraftState, ContactMode } from './contactTypes';

export function describeServiceOption(serviceId: string): string | undefined {
  if (serviceId === OTHER_SERVICE) return 'Other / Not sure yet';
  return SERVICE_CATEGORIES.find((item) => item.id === serviceId)?.title;
}

export function describeAudienceRange(value: string): string | undefined {
  return AUDIENCE_SIZE_OPTIONS.find((item) => item.value === value)?.label;
}

export function describeBudgetRange(value: string): string | undefined {
  return BUDGET_RANGE_OPTIONS.find((item) => item.value === value)?.label;
}

export function isValidCalendarIsoDate(raw: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const dt = new Date(year, month - 1, day);
  return dt.getFullYear() === year && dt.getMonth() === month - 1 && dt.getDate() === day;
}

export function normalizeDraftForValidation(draft: ContactFormDraftState): ContactFormDraftState {
  return {
    ...draft,
    fullName: draft.fullName.trim(),
    email: draft.email.trim(),
    phone: draft.phone.trim(),
    eventDate: draft.eventDate.trim(),
    venue: draft.venue.trim(),
    message: draft.message.trim(),
  };
}

export function validateEnquiryDraft(
  rawDraft: ContactFormDraftState,
  mode: ContactMode,
): ContactErrors {
  const draft = normalizeDraftForValidation(rawDraft);
  const errors: ContactErrors = {};

  if (!draft.fullName) {
    errors.fullName = 'Enter your full name.';
  } else if (draft.fullName.length > CONTACT_LIMITS.fullName) {
    errors.fullName = `Use ${CONTACT_LIMITS.fullName} characters or fewer.`;
  }

  if (!draft.email) {
    errors.email = 'Enter your email address.';
  } else if (draft.email.length > CONTACT_LIMITS.email) {
    errors.email = `Use ${CONTACT_LIMITS.email} characters or fewer.`;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) {
    errors.email = 'Enter a valid email address (for example, name@domain.com).';
  }

  const digits = draft.phone.replace(/\D/g, '');
  if (mode === 'quote' && !draft.phone) {
    errors.phone = 'Enter a phone number so we can discuss quote requirements.';
  } else if (draft.phone) {
    if (draft.phone.length > CONTACT_LIMITS.phone) {
      errors.phone = `Use ${CONTACT_LIMITS.phone} characters or fewer.`;
    } else if (!/^\+?[\d\s().-]+$/.test(draft.phone) || digits.length < 7 || digits.length > 15) {
      errors.phone =
        'Enter a valid phone number with 7 to 15 digits (international prefix allowed).';
    }
  }

  if (!draft.serviceId || !describeServiceOption(draft.serviceId)) {
    errors.serviceId =
      mode === 'quote'
        ? 'Select the event type or service.'
        : 'Choose a service or Other / Not sure yet.';
  }

  if (mode === 'quote') {
    const validFlex = EVENT_DATE_FLEXIBILITY_OPTIONS.some(
      (opt) => opt.value === draft.eventDateFlexibility,
    );
    if (!validFlex) {
      errors.eventDateFlexibility = 'Choose an event date option.';
    }

    if (draft.eventDateFlexibility !== 'undecided') {
      if (draft.eventDateFlexibility === 'specific' && !draft.eventDate) {
        errors.eventDate =
          'Select a confirmed date, or change date status to Tentative / Not decided yet.';
      } else if (draft.eventDate) {
        if (!isValidCalendarIsoDate(draft.eventDate)) {
          errors.eventDate = 'Enter a valid calendar date.';
        } else if (draft.eventDate < getTodayLocalIsoDate()) {
          errors.eventDate = `Choose today or a future date (on or after ${formatIndianDisplayDate(getTodayLocalIsoDate())}), or mark Not decided yet.`;
        }
      }
    }

    const validVenueStatus = VENUE_STATUS_OPTIONS.some((opt) => opt.value === draft.venueStatus);
    if (!validVenueStatus) {
      errors.venueStatus = 'Choose a valid venue option.';
    }

    if (draft.venue.length > CONTACT_LIMITS.venue) {
      errors.venue = `Use ${CONTACT_LIMITS.venue} characters or fewer.`;
    }

    if (draft.audienceRange && !describeAudienceRange(draft.audienceRange)) {
      errors.audienceRange = 'Select a valid estimated audience range.';
    }

    if (draft.budgetRange && !describeBudgetRange(draft.budgetRange)) {
      errors.budgetRange = 'Select a valid budget discussion range.';
    }
  }

  if (!draft.message) {
    errors.message =
      mode === 'quote'
        ? 'Describe your event requirements or ideas.'
        : 'Tell us a little about your question or project.';
  } else if (draft.message.length > CONTACT_LIMITS.message) {
    errors.message = `Use ${CONTACT_LIMITS.message} characters or fewer.`;
  }

  if (!draft.contactAcknowledgement) {
    errors.contactAcknowledgement =
      'Confirm that these details may be used to respond to your enquiry.';
  }

  return errors;
}
