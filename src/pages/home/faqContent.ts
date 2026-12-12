import { COMPANY_CONFIG } from '@/config/company';

interface FAQEntry {
  id: string;
  question: string;
  answer: string;
  approval: 'client-review';
  contact?: true;
}

export const faqContent: readonly FAQEntry[] = [
  {
    id: 'services',
    question: 'What services does The Hype Co. offer?',
    answer:
      'We offer event management, exhibitions, brand activations, MICE and corporate travel, weddings and social celebrations, sports and entertainment, digital communication, and PR and media engagement.',
    approval: 'client-review',
  },
  {
    id: 'end-to-end',
    question: 'Do you manage events from start to finish?',
    answer:
      'Yes. We work from concept and design through planning, production and on-ground execution.',
    approval: 'client-review',
  },
  {
    id: 'event-types',
    question: 'Do you handle corporate and social events?',
    answer:
      'Yes. We work on corporate events and conferences as well as weddings and social celebrations.',
    approval: 'client-review',
  },
  {
    id: 'exhibition-stalls',
    question: 'Can you design and fabricate exhibition stalls?',
    answer:
      'We offer exhibition services. Share your stall brief with us so we can discuss design, fabrication and on-site requirements for your project.',
    approval: 'client-review',
  },
  {
    id: 'custom-experiences',
    question: 'Can you create a customised event experience?',
    answer:
      'Share your objectives, audience, venue and budget so we can discuss a concept suited to your event.',
    approval: 'client-review',
  },
  {
    id: 'cost',
    question: 'How much does an event cost?',
    answer:
      'Pricing depends on the project scope, venue, scale and production needs. Share your brief so we can discuss what your event requires.',
    approval: 'client-review',
  },
  {
    id: 'location',
    question: 'Where do you provide your services?',
    answer: `We are based in ${COMPANY_CONFIG.region}, with a focus on the ${COMPANY_CONFIG.primaryMarket}. Ask us about availability for your event location.`,
    approval: 'client-review',
  },
  {
    id: 'start',
    question: 'How do I get started?',
    answer:
      'Share your event requirements with us so we can discuss your brief and the next steps.',
    approval: 'client-review',
    contact: true,
  },
];
