import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceCategory, ServiceSlug } from '@/types/service';

export type ServiceIllustrationKind =
  'events' | 'exhibitions' | 'activations' | 'mice' | 'weddings' | 'sports' | 'digital' | 'pr';

export interface HomepageServicePresentation {
  slug: ServiceSlug;
  category: ServiceCategory;
  /** Left side of the inline display lockup (or line 1 with badge on mobile) */
  wordBefore: string;
  /** Right side of the inline display lockup (or line 2 on mobile) */
  wordAfter: string;
  /** Concise factual scope text inside the tilted editorial capsule */
  scopeCapsule: string;
  /** Accessible descriptive scope summary */
  ariaScope: string;
  illustration: ServiceIllustrationKind;
  /** Slight alternating editorial capsule rotation in degrees */
  capsuleTiltDeg: number;
}

const SERVICE_PRESENTATION_MAP: Record<
  ServiceSlug,
  Omit<HomepageServicePresentation, 'category' | 'slug'>
> = {
  'events-live-experiences': {
    wordBefore: 'Events &',
    wordAfter: 'Experiences',
    scopeCapsule: 'Launches, annual meets & live shows',
    ariaScope: 'Corporate events, product launches, annual meets, conferences, and live events',
    illustration: 'events',
    capsuleTiltDeg: -5,
  },
  'exhibitions-trade-shows-conferences': {
    wordBefore: 'Exhibitions',
    wordAfter: '& Conferences',
    scopeCapsule: 'Stall design, fabrication & trade shows',
    ariaScope: 'Exhibition stall design, fabrication, trade-show management, and on-site signage',
    illustration: 'exhibitions',
    capsuleTiltDeg: 4.5,
  },
  'experiential-marketing-brand-activations': {
    wordBefore: 'Brand',
    wordAfter: 'Activations',
    scopeCapsule: 'Experiential campaigns & roadshows',
    ariaScope: 'Brand activation campaigns, consumer engagement, installations, and roadshows',
    illustration: 'activations',
    capsuleTiltDeg: -5,
  },
  'mice-corporate-travel': {
    wordBefore: 'MICE &',
    wordAfter: 'Travel',
    scopeCapsule: 'Meetings, incentives & corporate travel',
    ariaScope: 'Meetings, incentives, conferences, exhibitions, and corporate travel coordination',
    illustration: 'mice',
    capsuleTiltDeg: 4,
  },
  'weddings-social-celebrations': {
    wordBefore: 'Weddings &',
    wordAfter: 'Celebrations',
    scopeCapsule: 'Weddings, sangeet & social events',
    ariaScope: 'Weddings, sangeet, birthdays, anniversaries, social and festival celebrations',
    illustration: 'weddings',
    capsuleTiltDeg: -5,
  },
  'sports-entertainment': {
    wordBefore: 'Sports &',
    wordAfter: 'Entertainment',
    scopeCapsule: 'Sporting events, concerts & cultural shows',
    ariaScope:
      'Sporting events, live entertainment, concerts, public events, and cultural programs',
    illustration: 'sports',
    capsuleTiltDeg: 4.5,
  },
  'digital-integrated-communication': {
    wordBefore: 'Digital',
    wordAfter: 'Communication',
    scopeCapsule: 'Integrated event & campaign communication',
    ariaScope: 'Digital and integrated communication aligned with event and brand experiences',
    illustration: 'digital',
    capsuleTiltDeg: -5,
  },
  'pr-media-engagement': {
    wordBefore: 'PR & Media',
    wordAfter: 'Engagement',
    scopeCapsule: 'Press outreach & media coordination',
    ariaScope: 'PR and media engagement coordination supporting client announcements and events',
    illustration: 'pr',
    capsuleTiltDeg: 4,
  },
};

export const SERVICES_SECTION_HEADER = {
  eyebrow: 'What We Do',
  headingLines: ['Our', 'Services'] as const,
} as const;

export const HOMEPAGE_SERVICES: readonly HomepageServicePresentation[] = SERVICE_CATEGORIES.map(
  (category) => ({
    ...SERVICE_PRESENTATION_MAP[category.slug],
    slug: category.slug,
    category,
  }),
);
