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
      assetLabel: 'IMG-01 + VID-05 (Stock auditorium & live audience)',
      imageId: 'IMG-01',
      videoId: 'VID-05',
      aspect: 'wide',
      alt: 'Corporate auditorium audience beneath stage lighting during a live event',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Unflagged stock auditorium photo and concert crowd clip; illustrative atmosphere only.',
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
      kind: 'vector-exhibition',
      assetLabel: 'Original 3D Architectural Pavilion Visualization',
      aspect: 'landscape',
      alt: 'Three-quarter architectural 3D render of a modern exhibition pavilion with pale oak floor, blush acoustic walls and reception desk',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Upgraded Phase 21.1 photorealistic 3D architectural model intentionally avoiding street kiosk proxy imagery.',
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
      kind: 'photo',
      assetLabel: 'PHOTO-NETWORKING (Indoor hall activation & overhead truss audience)',
      upgradedPhotoId: 'PHOTO-NETWORKING',
      aspect: 'landscape',
      objectPosition: 'center center',
      alt: 'Crowd participating inside a large illuminated event hall with overhead production truss and presentation screen',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Upgraded Phase 21.1 licensed indoor crowd activation photograph replacing flagged outdoor kiosk proxy (IMG-02).',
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
      kind: 'video-poster',
      assetLabel: 'VID-03 + IMG-01 fallback (Corporate gala atmosphere)',
      imageId: 'IMG-01',
      videoId: 'VID-03',
      aspect: 'wide',
      alt: 'Formal evening corporate dinner and conference venue lighting atmosphere',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Unflagged stock gala video and corporate auditorium poster; does not imply hotel or airline partnerships.',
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
      assetLabel: 'IMG-03 + VID-12 (Indian wedding stage & floral décor)',
      imageId: 'IMG-03',
      videoId: 'VID-12',
      aspect: 'landscape',
      alt: 'Indian wedding stage decorated with warm lighting, golden columns and floral garlands',
      hasThirdPartySignage: false,
      visualBasisNote: 'Unflagged stock wedding stage photograph paired with venue lighting clip.',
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
      kind: 'video-poster',
      assetLabel: 'VID-08 (Live evening festival audience atmosphere)',
      videoId: 'VID-08',
      aspect: 'wide',
      alt: 'Packed outdoor music and cultural audience watching an illuminated live stage',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Unflagged festival crowd clip used cleanly in place of flagged stadium sponsor photography.',
    },
    layoutVariant: 'media-left',
  },
  'SRV-07': {
    shortTitle: 'Digital & Visual',
    illustration: 'digital',
    headlineTag: 'Integrated Event Communication',
    summary:
      'Aligned event messaging, on-site visual screen assets and communication support built around live launch moments.',
    highlights: [
      'Event communication',
      'Visual alignment',
      'LED & stage visuals',
      'Launch support',
    ],
    media: {
      kind: 'video-poster',
      assetLabel: 'VID-07 (Matrix LED stage screen production)',
      videoId: 'VID-07',
      aspect: 'wide',
      alt: 'Multi-panel matrix LED lighting screens behind a live event production booth',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Unflagged Mixkit LED stage clip used cleanly alongside documented communication scope.',
    },
    layoutVariant: 'split-balanced',
  },
  'SRV-08': {
    shortTitle: 'PR & Media',
    illustration: 'pr',
    headlineTag: 'Press & Coverage Logistics',
    summary:
      'Media desk logistics, press check-in and announcement coordination structured to support live launches and public events.',
    highlights: [
      'Media coordination',
      'Press desk support',
      'Event publicity',
      'Launch coverage logistics',
    ],
    media: {
      kind: 'photo',
      assetLabel: 'PHOTO-PRESS (Unbranded press briefing microphone setup)',
      upgradedPhotoId: 'PHOTO-PRESS',
      aspect: 'landscape',
      alt: 'Clean stage microphone mounted on a press briefing stand inside an event hall',
      hasThirdPartySignage: false,
      visualBasisNote:
        'Upgraded Phase 21.1 unbranded press briefing photograph avoiding third-party TV news microphone flags.',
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
