import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceIllustrationKind } from '@/pages/home/servicesContent';
import type { CanonicalImageId, UpgradedPhotoId, VideoAssetId } from '@/types/media';
import type { ServiceCategory, ServiceId, ServiceSlug } from '@/types/service';

export type ServiceMediaKind = 'photo-video' | 'photo' | 'vector-exhibition' | 'video-poster';

export interface ServiceMediaPlan {
  kind: ServiceMediaKind;
  assetLabel: string;
  imageId?: CanonicalImageId;
  upgradedPhotoId?: UpgradedPhotoId;
  videoId?: VideoAssetId;
  secondaryPosterVideoId?: VideoAssetId;
  aspect: 'landscape' | 'portrait' | 'wide';
  objectPosition?: string;
  alt: string;
  hasThirdPartySignage: boolean;
  visualBasisNote: string;
}

export interface ServiceFeatureSpec {
  id: ServiceId;
  orderLabel: string;
  slug: ServiceSlug;
  category: ServiceCategory;
  shortTitle: string;
  illustration: ServiceIllustrationKind;
  headlineTag: string;
  summary: string;
  highlights: readonly string[];
  media: ServiceMediaPlan;
  layoutVariant: 'lead-wide' | 'media-right' | 'media-left' | 'split-balanced';
}

const SERVICE_FEATURE_DETAILS: Record<
  ServiceId,
  Omit<ServiceFeatureSpec, 'id' | 'orderLabel' | 'slug' | 'category'>
> = {
  'SRV-01': {
    shortTitle: 'Events & Live',
    illustration: 'events',
    headlineTag: 'Corporate & Live Production',
    summary:
      'End-to-end planning, staging and on-ground coordination for corporate gatherings, launches and live stage programmes.',
    highlights: [
      'Corporate events',
      'Product launches',
      'Annual meetings',
      'Dealer meetings',
      'Conferences',
      'Seminars',
      'Award functions',
      'Live event coordination',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Conference audience and live event production',
      upgradedPhotoId: 'PHOTO-CONF-HALL',
      videoId: 'VID-05',
      aspect: 'wide',
      alt: 'Conference audience and live event production',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'lead-wide',
  },
  'SRV-02': {
    shortTitle: 'Exhibitions',
    illustration: 'exhibitions',
    headlineTag: 'Stalls, Pavilions & Show Floors',
    summary:
      'Design, fabrication coordination and on-site trade-show setup structured around visitor flow, visibility and schedules.',
    highlights: [
      'Exhibition stall design',
      'Custom fabrication',
      'Modular exhibition stalls',
      'Pavilions',
      'Display counters',
      'Branding & signage',
      'Trade-show coordination',
      'On-site management',
    ],
    media: {
      kind: 'photo',
      assetLabel: 'Visitors exploring modular displays in a real exhibition hall',
      upgradedPhotoId: 'PHOTO-EXHIBITION-HALL',
      aspect: 'landscape',
      alt: 'Visitors exploring modular displays in a real exhibition hall',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'media-right',
  },
  'SRV-03': {
    shortTitle: 'Brand Activations',
    illustration: 'activations',
    headlineTag: 'Audience Participation',
    summary:
      'Public-facing activations, interactive installations and on-ground campaigns built to invite engagement and brand recall.',
    highlights: [
      'Brand activations',
      'Experiential installations',
      'Consumer engagement',
      'Promotional activities',
      'Roadshows',
      'Interactive brand experiences',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Participants wearing VR headsets in an interactive experience',
      upgradedPhotoId: 'PHOTO-PARTICIPATION',
      videoId: 'VID-17',
      aspect: 'landscape',
      alt: 'Participants wearing VR headsets in an interactive experience',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'media-left',
  },
  'SRV-04': {
    shortTitle: 'MICE & Travel',
    illustration: 'mice',
    headlineTag: 'Meetings & Group Coordination',
    summary:
      'Structured coordination for meetings, incentives, conferences and exhibitions paired with corporate group logistics.',
    highlights: [
      'Meetings',
      'Incentives',
      'Conferences',
      'Exhibitions',
      'Corporate travel coordination',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Chairs arranged for a focused meeting',
      upgradedPhotoId: 'PHOTO-MEETING-CIRCLE',
      videoId: 'VID-16',
      aspect: 'landscape',
      alt: 'Chairs arranged for a focused meeting',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'split-balanced',
  },
  'SRV-05': {
    shortTitle: 'Weddings & Social',
    illustration: 'weddings',
    headlineTag: 'Personal & Festive Occasions',
    summary:
      'Stage décor, venue atmosphere and day-of coordination for weddings, sangeets, family milestones and community celebrations.',
    highlights: [
      'Weddings',
      'Sangeet',
      'Birthdays',
      'Anniversaries',
      'Festival celebrations',
      'Social event coordination',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Indian wedding mandap with floral garlands',
      upgradedPhotoId: 'PHOTO-WEDDING-MANDAP',
      videoId: 'VID-12',
      aspect: 'landscape',
      alt: 'Indian wedding mandap with floral garlands',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'media-right',
  },
  'SRV-06': {
    shortTitle: 'Sports & Concerts',
    illustration: 'sports',
    headlineTag: 'Large-Format Public Gatherings',
    summary:
      'On-ground scheduling, stage coordination and crowd operations for sporting events, live concerts and cultural programmes.',
    highlights: [
      'Sports events',
      'Live concerts',
      'Entertainment events',
      'Public events',
      'Cultural programs',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'PHOTO-SPORTS-STADIUM + VID-08 (Stadium crowd & live concert audience)',
      upgradedPhotoId: 'PHOTO-SPORTS-STADIUM',
      videoId: 'VID-08',
      aspect: 'landscape',
      alt: 'Packed sports stadium stands and evening concert festival audience',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Unbranded Pexels stadium crowd photo paired with Mixkit live entertainment audience clip; not completed The Hype Co. project work.',
    },
    layoutVariant: 'media-left',
  },
  'SRV-07': {
    shortTitle: 'Digital & Visual',
    illustration: 'digital',
    headlineTag: 'Integrated Event Communication',
    summary:
      'Creative concepts, visual direction and coordinated brand presentation shaped around an agreed event brief.',
    highlights: [
      'Event communication',
      'Visual alignment',
      'Creative direction',
      'Production coordination',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Multimedia editing workspace and illustrative live display footage',
      upgradedPhotoId: 'PHOTO-DIGITAL-WORKSPACE',
      videoId: 'VID-07',
      aspect: 'landscape',
      alt: 'Multimedia editing workspace and illustrative live display footage',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'split-balanced',
  },
  'SRV-08': {
    shortTitle: 'PR & Media',
    illustration: 'pr',
    headlineTag: 'PR & Media Engagement',
    summary:
      'Creative concepts, presentation design and on-ground production coordinated around an agreed communication-event brief.',
    highlights: [
      'Creative concepts',
      'Presentation design',
      'Production coordination',
      'On-ground execution',
    ],
    media: {
      kind: 'photo-video',
      assetLabel: 'Outdoor interview production and press-interaction footage',
      upgradedPhotoId: 'PHOTO-PR-INTERVIEW',
      videoId: 'VID-15',
      aspect: 'landscape',
      alt: 'Outdoor interview production and press-interaction footage',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Licensed illustrative stock; not The Hype Co. project work. See service media manifest.',
    },
    layoutVariant: 'media-right',
  },
};

export const SERVICES_HERO_CONTENT = {
  eyebrow: '(WHAT WE DO)',
  headlineLine1: 'BIG IDEAS.',
  headlineLine2: 'REAL EXPERIENCES.',
  pills: ['8 Core Disciplines', 'Concept to Ground'] as const,
  introCopy:
    'Event management, exhibitions, brand activations and production services across Maharashtra, shaped for companies, brands and social occasions.',
} as const;

export const SERVICES_INTRO_CONTENT = {
  eyebrow: '(END-TO-END SCOPE)',
  statement:
    'From the first idea to the final experience, we bring planning, creativity, production and execution together.',
} as const;

export const SERVICES_FEATURE_LIST: readonly ServiceFeatureSpec[] = SERVICE_CATEGORIES.map(
  (category) => ({
    id: category.id,
    orderLabel: `0${category.order}`,
    slug: category.slug,
    category,
    ...SERVICE_FEATURE_DETAILS[category.id],
  }),
);

export const INTEGRATED_CAPABILITIES_CONTENT = {
  eyebrow: '(INTEGRATED CAPABILITIES)',
  headingLines: ['EVERY DETAIL.', 'ONE EXPERIENCE.'] as const,
  lead: 'Different occasions call for connected services rather than isolated vendors. Planning, creative direction, fabrication and on-site coordination align from a single brief.',
  clusters: [
    {
      index: '01',
      title: 'Concept & Stage',
      pairings: ['Events & Live Experiences', 'Exhibitions, Trade Shows & Conferences'],
      note: 'Stage architecture, exhibition stalls and seating layouts planned together so sightlines and timelines stay aligned.',
    },
    {
      index: '02',
      title: 'Audience & Brand',
      pairings: [
        'Experiential Marketing & Brand Activations',
        'Digital & Integrated Communication',
      ],
      note: 'Physical stalls, roadshows and screen messaging reinforce the same brand story across every touchpoint.',
    },
    {
      index: '03',
      title: 'Guests & Schedule',
      pairings: ['MICE & Corporate Travel', 'Weddings & Social Celebrations'],
      note: 'Arrivals, programme transitions and hospitality flow coordinated calmly around corporate delegates or wedding guests.',
    },
    {
      index: '04',
      title: 'Live Crowd & Media',
      pairings: ['Sports & Entertainment', 'PR & Media Engagement'],
      note: 'Stage programming and press check-in logistics operate in sync without disrupting public event safety.',
    },
  ] as const,
} as const;

export const SERVICE_APPROACH_CONTENT = {
  eyebrow: '(HOW IT COMES TOGETHER)',
  headingLines: ['FROM BRIEF', 'TO GROUND.'] as const,
  lead: 'Every service moves through five practical stages built around quality, safety and timely delivery.',
  stages: [
    {
      step: '01',
      title: 'Understand the brief',
      copy: 'Clarify audience, venue, dates, constraints and practical objectives before pitching visual concepts.',
    },
    {
      step: '02',
      title: 'Develop the concept',
      copy: 'Shape creative direction, layout logic and key experience moments tailored to the occasion.',
    },
    {
      step: '03',
      title: 'Plan the experience',
      copy: 'Organise floor plans, guest movement, technical checklists and show-calling sequences.',
    },
    {
      step: '04',
      title: 'Coordinate design and production',
      copy: 'Align fabrication, signage, staging visuals and vendor schedules ahead of load-in.',
    },
    {
      step: '05',
      title: 'Deliver on-ground execution',
      copy: 'Oversee setup, cue timing, safety checks and live coordination until close.',
    },
  ] as const,
} as const;

export const SERVICES_CONTACT_CONTENT = {
  eyebrow: '(START A CONVERSATION)',
  headingLines: ["WHAT'S YOUR", 'NEXT BIG IDEA?'] as const,
  copy: "Tell us what you have in mind. Let's explore how we can bring it to life.",
  ctaLabel: "Let's Talk",
} as const;
