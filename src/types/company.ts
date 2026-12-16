export interface CompanyConfig {
  brandName: string;
  legalTitle: string;
  tagline: string;
  proprietor: string;
  industry: string;
  region: string;
  primaryMarket: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    /** Missing client data — kept undefined until confirmed. */
    streetAddress: string | undefined;
    mapUrl: string | undefined;
    officeHours: string | undefined;
    whatsappUrl: string | undefined;
  };
  socials: {
    instagram: string | undefined;
    linkedin: string | undefined;
    behance: string | undefined;
    youtube: string | undefined;
  };
  referenceSite: {
    name: string;
    url: string;
  };
}
