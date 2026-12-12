import { SERVICE_CATEGORIES } from '@/data/services';

export const OTHER_SERVICE = 'other';
export const CONTACT_LIMITS = { name: 120, email: 254, phone: 40, brief: 2000 };

export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  brief: string;
}

export type ContactErrors = Partial<Record<keyof ContactEnquiry, string>>;

export function readContactEnquiry(form: FormData): ContactEnquiry {
  return {
    name: String(form.get('name') ?? '').trim(),
    email: String(form.get('email') ?? '').trim(),
    phone: String(form.get('phone') ?? '').trim(),
    service: String(form.get('service') ?? ''),
    brief: String(form.get('brief') ?? '').trim(),
  };
}

export function describeService(id: string) {
  return id === OTHER_SERVICE
    ? 'Other / Not Sure'
    : SERVICE_CATEGORIES.find((service) => service.id === id)?.title;
}

export function validateContactEnquiry(enquiry: ContactEnquiry): ContactErrors {
  const { name, email, phone, service, brief } = enquiry;
  const errors: ContactErrors = {};
  if (!name) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    errors.phone = 'Enter a phone number with 7 to 15 digits.';
  }
  if (!describeService(service)) errors.service = 'Choose an interested service.';
  if (!brief) errors.brief = 'Tell us a little about your project.';

  for (const field of Object.keys(CONTACT_LIMITS) as (keyof typeof CONTACT_LIMITS)[]) {
    const limit = CONTACT_LIMITS[field];
    if (enquiry[field].length > limit) errors[field] = `Use ${limit} characters or fewer.`;
  }
  return errors;
}
