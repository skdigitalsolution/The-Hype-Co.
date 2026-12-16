import type {
  AudienceSizeValue,
  BudgetRangeValue,
  ContactFormDraftState,
  EventDateFlexibility,
  OptionItem,
  VenueStatus,
} from './contactTypes';

export const OTHER_SERVICE = 'other' as const;

export const CONTACT_LIMITS = {
  fullName: 120,
  email: 254,
  phone: 32,
  venue: 160,
  message: 2000,
} as const;

export const EVENT_DATE_FLEXIBILITY_OPTIONS: readonly OptionItem<EventDateFlexibility>[] = [
  { value: 'specific', label: 'Confirmed date' },
  { value: 'tentative', label: 'Tentative date' },
  { value: 'undecided', label: 'Not decided yet' },
];

export const VENUE_STATUS_OPTIONS: readonly OptionItem<VenueStatus>[] = [
  { value: 'confirmed', label: 'Confirmed venue' },
  { value: 'tentative', label: 'Tentative city / venue' },
  { value: 'undecided', label: 'Not decided yet' },
];

/**
 * Proposed enquiry audience brackets for project scoping (subject to client review;
 * does not imply fixed capacity caps).
 */
export const AUDIENCE_SIZE_OPTIONS: readonly OptionItem<Exclude<AudienceSizeValue, ''>>[] = [
  { value: 'below-50', label: 'Below 50 guests' },
  { value: '50-100', label: '50–100 guests' },
  { value: '101-250', label: '101–250 guests' },
  { value: '251-500', label: '251–500 guests' },
  { value: '501-1000', label: '501–1,000 guests' },
  { value: 'above-1000', label: 'Above 1,000 guests' },
  { value: 'not-decided', label: 'Not decided yet' },
];

/**
 * Proposed indicative budget segmentation options for client-side briefing only
 * (not service pricing or package quotations).
 */
export const BUDGET_RANGE_OPTIONS: readonly OptionItem<Exclude<BudgetRangeValue, ''>>[] = [
  { value: 'below-1-lakh', label: 'Below ₹1 lakh' },
  { value: '1-3-lakh', label: '₹1–3 lakh' },
  { value: '3-5-lakh', label: '₹3–5 lakh' },
  { value: '5-10-lakh', label: '₹5–10 lakh' },
  { value: '10-25-lakh', label: '₹10–25 lakh' },
  { value: 'above-25-lakh', label: 'Above ₹25 lakh' },
  { value: 'open-to-discussion', label: 'Open to discussion' },
];

export function createInitialContactDraft(
  initialServiceId: ContactFormDraftState['serviceId'] = '',
): ContactFormDraftState {
  return {
    fullName: '',
    email: '',
    phone: '',
    serviceId: initialServiceId,
    eventDateFlexibility: 'tentative',
    eventDate: '',
    venueStatus: 'tentative',
    venue: '',
    audienceRange: '',
    budgetRange: '',
    message: '',
    contactAcknowledgement: false,
  };
}

export function getTodayLocalIsoDate(reference = new Date()): string {
  const year = reference.getFullYear();
  const month = String(reference.getMonth() + 1).padStart(2, '0');
  const day = String(reference.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatIndianDisplayDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const [, yearStr, monthStr, dayStr] = match;
  const parsed = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
