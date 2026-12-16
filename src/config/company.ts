import type { CompanyConfig } from '@/types/company';

/**
 * Confirmed client profile derived strictly from Phase 01 verified documents.
 * Unconfirmed fields remain explicitly undefined — do not invent missing values.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  brandName: 'THE HYPE CO.',
  legalTitle: 'The Hype Co.',
  tagline: 'EVENTS • EXHIBITIONS • EXPERIENCES',
  proprietor: 'Javed K Shaikh',
  industry: 'Event Management, Exhibitions, Brand Activations and Production Services',
  region: 'Maharashtra, India',
  primaryMarket: 'Mumbai Metropolitan Region',
  contact: {
    phoneDisplay: '+91 9820605638',
    phoneHref: 'tel:+919820605638',
    email: 'connectjavedkshaikh@gmail.com',
    emailHref: 'mailto:connectjavedkshaikh@gmail.com',
    streetAddress: undefined,
    mapUrl: undefined,
    officeHours: undefined,
    whatsappUrl: undefined,
  },
  socials: {
    instagram: undefined,
    linkedin: undefined,
    behance: undefined,
    youtube: undefined,
  },
  referenceSite: {
    name: 'Two26 Studio',
    url: 'https://two26.studio/',
  },
};
