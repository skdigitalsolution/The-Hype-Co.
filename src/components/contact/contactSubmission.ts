import { COMPANY_CONFIG } from '@/config/company';
import { describeService, type ContactEnquiry } from './contactValidation';

export function prepareEmailDraft(enquiry: ContactEnquiry) {
  const subject = `Project Enquiry — ${COMPANY_CONFIG.brandName}`;
  const body = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    ...(enquiry.phone ? [`Phone: ${enquiry.phone}`] : []),
    `Interested service: ${describeService(enquiry.service)}`,
    '',
    'Project brief',
    enquiry.brief,
  ]
    .join('\n')
    .replace(/\r?\n/g, '\r\n');

  const query = new URLSearchParams({ subject, body }).toString().replace(/\+/g, '%20');
  return {
    href: `${COMPANY_CONFIG.contact.emailHref}?${query}`,
    copyText: `Subject: ${subject}\n\n${body}`,
  };
}
