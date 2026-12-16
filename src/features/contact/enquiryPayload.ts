import emailjs from '@emailjs/browser';
import { COMPANY_CONFIG } from '@/config/company';
import { formatIndianDisplayDate } from './contactConfig';
import { CONTACT_MODAL_COPY, CONTACT_MODE_CONFIG } from './contactModes';
import type {
  ContactFormDraftState,
  ContactMode,
  EmailJsConfig,
  EmailJsEnvKey,
  EnquiryPayload,
  EnquirySubmissionResult,
  QuoteRequestPayload,
} from './contactTypes';
import {
  describeAudienceRange,
  describeBudgetRange,
  describeServiceOption,
  normalizeDraftForValidation,
} from './contactValidation';

function buildQuoteEventDateInfo(draft: ContactFormDraftState): QuoteRequestPayload['eventDate'] {
  if (draft.eventDateFlexibility === 'undecided') {
    return {
      flexibility: 'undecided',
      displayDate: 'Not decided yet',
    };
  }
  if (draft.eventDate) {
    const formatted = formatIndianDisplayDate(draft.eventDate);
    return {
      flexibility: draft.eventDateFlexibility,
      isoDate: draft.eventDate,
      displayDate:
        draft.eventDateFlexibility === 'tentative' ? `${formatted} (Tentative)` : formatted,
    };
  }
  return {
    flexibility: 'tentative',
    displayDate: 'Tentative (date still open)',
  };
}

function buildVenueInfo(draft: ContactFormDraftState): QuoteRequestPayload['venue'] {
  if (draft.venueStatus === 'undecided') {
    return {
      status: 'undecided',
      ...(draft.venue ? { location: draft.venue } : {}),
      displayLocation: draft.venue
        ? `Not decided (considering: ${draft.venue})`
        : 'Not decided yet',
    };
  }
  if (!draft.venue) {
    return {
      status: draft.venueStatus,
      displayLocation: 'City / venue open to discussion',
    };
  }
  return {
    status: draft.venueStatus,
    location: draft.venue,
    displayLocation: draft.venueStatus === 'tentative' ? `${draft.venue} (Tentative)` : draft.venue,
  };
}

/**
 * Serializes validated form state into a clean discriminated union payload.
 * Inactive quote-only fields remain in React state during mode switches and are
 * omitted strictly from general Contact Us payloads.
 */
export function buildEnquiryPayload(
  rawDraft: ContactFormDraftState,
  mode: ContactMode,
  context: { sourceRoute: string; sourceSection: string },
): EnquiryPayload {
  const draft = normalizeDraftForValidation(rawDraft);
  const serviceId = draft.serviceId || 'other';
  const serviceName = describeServiceOption(serviceId) ?? 'Other / Not sure yet';

  if (mode === 'quote') {
    return {
      enquiryType: 'quote',
      fullName: draft.fullName,
      email: draft.email,
      phone: draft.phone,
      serviceId,
      serviceName,
      eventDate: buildQuoteEventDateInfo(draft),
      venue: buildVenueInfo(draft),
      ...(draft.audienceRange ? { audienceRange: draft.audienceRange } : {}),
      ...(draft.budgetRange ? { budgetRange: draft.budgetRange } : {}),
      message: draft.message,
      contactAcknowledgement: true,
      sourceRoute: context.sourceRoute,
      sourceSection: context.sourceSection,
    };
  }

  return {
    enquiryType: 'contact',
    fullName: draft.fullName,
    email: draft.email,
    ...(draft.phone ? { phone: draft.phone } : {}),
    serviceId,
    serviceName,
    message: draft.message,
    contactAcknowledgement: true,
    sourceRoute: context.sourceRoute,
    sourceSection: context.sourceSection,
  };
}

export function getEmailJsMissingKeys(): EmailJsEnvKey[] {
  const missing: EmailJsEnvKey[] = [];
  if (!import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()) missing.push('VITE_EMAILJS_SERVICE_ID');
  if (!import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim()) {
    missing.push('VITE_EMAILJS_CONTACT_TEMPLATE_ID');
  }
  if (!import.meta.env.VITE_EMAILJS_QUOTE_TEMPLATE_ID?.trim()) {
    missing.push('VITE_EMAILJS_QUOTE_TEMPLATE_ID');
  }
  if (!import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()) missing.push('VITE_EMAILJS_PUBLIC_KEY');
  return missing;
}

export function getEmailJsConfiguration(): EmailJsConfig | null {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '';
  const contactTemplateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID?.trim() ?? '';
  const quoteTemplateId = import.meta.env.VITE_EMAILJS_QUOTE_TEMPLATE_ID?.trim() ?? '';
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';

  if (!serviceId || !contactTemplateId || !quoteTemplateId || !publicKey) {
    return null;
  }

  return {
    serviceId,
    contactTemplateId,
    quoteTemplateId,
    publicKey,
  };
}

function sanitizeProviderError(error: unknown): {
  httpStatus?: number;
  providerText?: string;
} {
  if (!error || typeof error !== 'object') {
    return {
      providerText: typeof error === 'string' ? error.slice(0, 200) : 'Unknown error',
    };
  }
  const maybeRecord = error as { status?: unknown; text?: unknown; message?: unknown };
  const httpStatus = typeof maybeRecord.status === 'number' ? maybeRecord.status : undefined;
  const rawText =
    typeof maybeRecord.text === 'string'
      ? maybeRecord.text
      : typeof maybeRecord.message === 'string'
        ? maybeRecord.message
        : '';
  // Redact any accidental email-like tokens before console diagnostics
  const sanitized = rawText
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[redacted-email]')
    .trim()
    .slice(0, 200);
  return {
    ...(httpStatus !== undefined ? { httpStatus } : {}),
    ...(sanitized ? { providerText: sanitized } : {}),
  };
}

export function buildEmailJsTemplateParams(payload: EnquiryPayload): Record<string, string> {
  const modeMeta = CONTACT_MODE_CONFIG[payload.enquiryType];

  const baseParams: Record<string, string> = {
    to_email: COMPANY_CONFIG.contact.email,
    reply_to: payload.email,
    email_subject: modeMeta.emailSubject,
    enquiry_type: modeMeta.tabLabel,
    from_name: payload.fullName,
    from_email: payload.email,
    phone: payload.phone || 'Not provided',
    service_id: payload.serviceId,
    service_name: payload.serviceName,
    message: payload.message,
    source_route: payload.sourceRoute,
    source_section: payload.sourceSection,
  };

  if (payload.enquiryType === 'quote') {
    const audienceLabel = payload.audienceRange
      ? (describeAudienceRange(payload.audienceRange) ?? payload.audienceRange)
      : 'Not specified';
    const budgetLabel = payload.budgetRange
      ? (describeBudgetRange(payload.budgetRange) ?? payload.budgetRange)
      : 'Not specified';

    return {
      ...baseParams,
      event_date_status: payload.eventDate.flexibility,
      event_date: payload.eventDate.displayDate,
      venue_status: payload.venue.status,
      venue_location: payload.venue.displayLocation,
      audience_size: audienceLabel,
      budget_range: budgetLabel,
    };
  }

  return baseParams;
}

/**
 * Direct EmailJS browser SDK submission without intermediate review/mailto fallback.
 * Captures sanitized status/text diagnostics without logging PII or credentials.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
  const config = getEmailJsConfiguration();
  if (!config) {
    const missingKeys = getEmailJsMissingKeys();
    console.error(
      `[ContactModal] EmailJS configuration missing (${missingKeys.join(', ')}). Request to EmailJS API was not sent.`,
    );
    return {
      status: 'not-configured',
      message: CONTACT_MODAL_COPY.submitError,
      missingKeys,
    };
  }

  const templateId =
    payload.enquiryType === 'quote' ? config.quoteTemplateId : config.contactTemplateId;
  const templateParams = buildEmailJsTemplateParams(payload);

  try {
    const response = await emailjs.send(config.serviceId, templateId, templateParams, {
      publicKey: config.publicKey,
    });
    if (response.status >= 200 && response.status < 300) {
      return {
        status: 'accepted',
        receivedAtIso: new Date().toISOString(),
      };
    }
    const sanitized = sanitizeProviderError(response);
    console.error(
      `[ContactModal] EmailJS unexpected status=${sanitized.httpStatus ?? 'unknown'}: ${sanitized.providerText ?? 'No details'}`,
    );
    return {
      status: 'server-error',
      message: CONTACT_MODAL_COPY.submitError,
      ...sanitized,
    };
  } catch (error) {
    const sanitized = sanitizeProviderError(error);
    console.error(
      `[ContactModal] EmailJS request failed (status=${sanitized.httpStatus ?? 'network'}): ${sanitized.providerText ?? 'Request rejected'}`,
    );
    return {
      status: 'server-error',
      message: CONTACT_MODAL_COPY.submitError,
      ...sanitized,
    };
  }
}
