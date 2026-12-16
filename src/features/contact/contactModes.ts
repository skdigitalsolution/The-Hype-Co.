import type { ContactMode } from './contactTypes';

export interface ContactModeMeta {
  readonly id: ContactMode;
  readonly tabLabel: string;
  readonly formHeading: string;
  readonly formSubcopy: string;
  readonly submitLabel: string;
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly emailSubject: string;
}

export const CONTACT_MODE_CONFIG: Record<ContactMode, ContactModeMeta> = {
  contact: {
    id: 'contact',
    tabLabel: 'Contact Us',
    formHeading: 'Start a conversation.',
    formSubcopy: 'Share your ideas, questions or event requirements with us.',
    submitLabel: 'Submit Enquiry',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell us what you are planning, exploring or would like to discuss.',
    emailSubject: 'New Website Enquiry | The Hype Co.',
  },
  quote: {
    id: 'quote',
    tabLabel: 'Get a Quote',
    formHeading: 'Tell us about your event.',
    formSubcopy:
      'Share provisional details so we can understand your event scope before discussion. No automatic price is calculated.',
    submitLabel: 'Send Quote Request',
    messageLabel: 'Event requirements',
    messagePlaceholder:
      'Outline your occasion, stage/setup needs, entertainment or production scope.',
    emailSubject: 'New Quote Request | The Hype Co.',
  },
};

export const CONTACT_MODAL_COPY = {
  headingLines: ["Let's create", 'some hype.'] as const,
  supportingCopy: "Tell us what you have in mind. Let's bring your next experience to life.",
  submittingLabel: 'Sending Enquiry...',
  consentNote:
    'Your details will be sent to The Hype Co. through our email delivery service and used to respond to your enquiry.',
  acknowledgementLabel:
    'I confirm I would like THE HYPE CO. to use these details only to respond to this enquiry.',
  successHeading: 'THANK YOU!',
  successBody: 'Your enquiry has been submitted successfully.',
  successCta: 'Back to Website',
  submitError: 'Unable to send your enquiry. Please try again.',
} as const;
