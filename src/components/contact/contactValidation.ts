export {
  AUDIENCE_SIZE_OPTIONS,
  BUDGET_RANGE_OPTIONS,
  CONTACT_LIMITS,
  OTHER_SERVICE,
} from '@/features/contact/contactConfig';
export type { ContactErrors, ContactFormDraftState } from '@/features/contact/contactTypes';
export {
  describeAudienceRange,
  describeBudgetRange,
  describeServiceOption as describeService,
  validateEnquiryDraft,
} from '@/features/contact/contactValidation';
