import type { ServiceId } from '@/types/service';

export type ContactMode = 'contact' | 'quote';

export type EventDateFlexibility = 'specific' | 'tentative' | 'undecided';
export type VenueStatus = 'confirmed' | 'tentative' | 'undecided';

export interface OptionItem<T extends string = string> {
  readonly value: T;
  readonly label: string;
}

export type AudienceSizeValue =
  '' | 'below-50' | '50-100' | '101-250' | '251-500' | '501-1000' | 'above-1000' | 'not-decided';

export type BudgetRangeValue =
  | ''
  | 'below-1-lakh'
  | '1-3-lakh'
  | '3-5-lakh'
  | '5-10-lakh'
  | '10-25-lakh'
  | 'above-25-lakh'
  | 'open-to-discussion';

/**
 * Unified interactive form draft kept in React memory so switching modes or checking
 * another CTA preserves entered shared or quote fields until acceptance.
 */
export interface ContactFormDraftState {
  fullName: string;
  email: string;
  phone: string;
  serviceId: ServiceId | 'other' | '';
  eventDateFlexibility: EventDateFlexibility;
  eventDate: string;
  venueStatus: VenueStatus;
  venue: string;
  audienceRange: AudienceSizeValue;
  budgetRange: BudgetRangeValue;
  message: string;
  contactAcknowledgement: boolean;
}

export type ContactFieldName = keyof ContactFormDraftState;
export type ContactErrors = Partial<Record<ContactFieldName, string>>;

interface EnquiryBasePayload {
  fullName: string;
  email: string;
  phone?: string;
  serviceId: ServiceId | 'other';
  serviceName: string;
  message: string;
  contactAcknowledgement: true;
  sourceRoute: string;
  sourceSection: string;
}

export interface ContactUsPayload extends EnquiryBasePayload {
  enquiryType: 'contact';
}

export interface QuoteRequestPayload extends EnquiryBasePayload {
  enquiryType: 'quote';
  phone: string;
  eventDate: {
    flexibility: EventDateFlexibility;
    isoDate?: string;
    displayDate: string;
  };
  venue: {
    status: VenueStatus;
    location?: string;
    displayLocation: string;
  };
  audienceRange?: Exclude<AudienceSizeValue, ''>;
  budgetRange?: Exclude<BudgetRangeValue, ''>;
}

/** Discriminated union ensuring Contact Us payloads omit inactive quote-only fields. */
export type EnquiryPayload = ContactUsPayload | QuoteRequestPayload;

export type EmailJsEnvKey =
  | 'VITE_EMAILJS_SERVICE_ID'
  | 'VITE_EMAILJS_CONTACT_TEMPLATE_ID'
  | 'VITE_EMAILJS_QUOTE_TEMPLATE_ID'
  | 'VITE_EMAILJS_PUBLIC_KEY';

export interface EmailJsConfig {
  readonly serviceId: string;
  readonly contactTemplateId: string;
  readonly quoteTemplateId: string;
  readonly publicKey: string;
}

export type EnquirySubmissionResult =
  | {
      status: 'accepted';
      receivedAtIso: string;
    }
  | {
      status: 'not-configured';
      message: string;
      missingKeys: readonly EmailJsEnvKey[];
    }
  | {
      status: 'server-error';
      message: string;
      httpStatus?: number;
      providerText?: string;
    };

export type EnquirySubmitter = (payload: EnquiryPayload) => Promise<EnquirySubmissionResult>;
