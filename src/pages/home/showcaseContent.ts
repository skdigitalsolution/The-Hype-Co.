import { IMAGE_REGISTRY, VIDEO_REGISTRY } from '@/data/assets';
import type { CanonicalImageId, VideoAssetId } from '@/types/media';

export interface ShowcaseMarqueeTile {
  id: string;
  label: string;
  mediaKind: 'image' | 'poster' | 'video';
  imageId?: CanonicalImageId;
  videoId?: VideoAssetId;
  alt: string;
  objectPosition?: string;
}

export interface ShowcaseCardItem {
  id: string;
  code: string;
  serviceCategory: string;
  atmosphereTitle: string;
  primaryKind: 'image' | 'video';
  primaryImageId?: CanonicalImageId;
  primaryVideoId?: VideoAssetId;
  hoverPosterVideoId: VideoAssetId;
  alt: string;
  hoverAlt: string;
  objectPosition?: string;
  isStockIllustration: true;
  publishingReviewNote?: string;
}

export const SHOWCASE_SECTION_COPY = {
  eyebrow: 'Capabilities • Atmosphere',
  headingLines: ['Experience', 'The Hype'] as const,
  disclaimer:
    'Illustrative stock photography and footage previewing the service atmospheres of THE HYPE CO.',
} as const;

export const SHOWCASE_MARQUEE_TILES: ReadonlyArray<ShowcaseMarqueeTile> = [
  {
    id: 'mq-01',
    label: 'Live Stage & DJ Lighting',
    mediaKind: 'video',
    videoId: 'VID-04',
    alt: 'DJ performing under concert stage lighting',
  },
  {
    id: 'mq-02',
    label: 'Corporate Auditorium',
    mediaKind: 'image',
    imageId: 'IMG-01',
    alt: IMAGE_REGISTRY['IMG-01'].altTemplate,
  },
  {
    id: 'mq-03',
    label: 'Wedding Floral Stage',
    mediaKind: 'image',
    imageId: 'IMG-03',
    alt: IMAGE_REGISTRY['IMG-03'].altTemplate,
  },
  {
    id: 'mq-04',
    label: 'Festival Crowd Atmosphere',
    mediaKind: 'video',
    videoId: 'VID-08',
    alt: 'Live music festival audience bathed in stage light',
  },
  {
    id: 'mq-05',
    label: 'Cultural Night Event',
    mediaKind: 'poster',
    videoId: 'VID-09',
    alt: VIDEO_REGISTRY['VID-09'].title,
  },
  {
    id: 'mq-06',
    label: 'Press & Broadcast Coverage',
    mediaKind: 'image',
    imageId: 'IMG-05',
    alt: IMAGE_REGISTRY['IMG-05'].altTemplate,
  },
];

export const SHOWCASE_CARDS: ReadonlyArray<ShowcaseCardItem> = [
  {
    id: 'showcase-01',
    code: '01',
    serviceCategory: 'Events & Live Experiences',
    atmosphereTitle: 'Keynotes & Stage Productions',
    primaryKind: 'image',
    primaryImageId: 'IMG-01',
    hoverPosterVideoId: 'VID-05',
    alt: IMAGE_REGISTRY['IMG-01'].altTemplate,
    hoverAlt: 'Live concert audience experiencing synchronized lighting',
    isStockIllustration: true,
  },
  {
    id: 'showcase-02',
    code: '02',
    serviceCategory: 'Weddings & Social Celebrations',
    atmosphereTitle: 'Bespoke Stage & Floral Design',
    primaryKind: 'image',
    primaryImageId: 'IMG-03',
    hoverPosterVideoId: 'VID-12',
    alt: IMAGE_REGISTRY['IMG-03'].altTemplate,
    hoverAlt: 'Warm golden floral arches illuminating an Indian wedding venue',
    isStockIllustration: true,
  },
  {
    id: 'showcase-03',
    code: '03',
    serviceCategory: 'Cultural & Concert Nights',
    atmosphereTitle: 'High-Energy Live Productions',
    primaryKind: 'video',
    primaryVideoId: 'VID-09',
    hoverPosterVideoId: 'VID-11',
    alt: 'Nighttime Indian cultural festival audience and stage glow',
    hoverAlt: 'Energetic live crowd under festive confetti bursts',
    isStockIllustration: true,
  },
  {
    id: 'showcase-04',
    code: '04',
    serviceCategory: 'Exhibitions & Activations',
    atmosphereTitle: 'On-Ground Brand Engagements',
    primaryKind: 'image',
    primaryImageId: 'IMG-02',
    hoverPosterVideoId: 'VID-03',
    alt: IMAGE_REGISTRY['IMG-02'].altTemplate,
    hoverAlt: 'Evening hospitality table atmosphere at a curated gala event',
    objectPosition: 'center 25%',
    isStockIllustration: true,
    publishingReviewNote:
      'Uses Indian street kiosk atmosphere proxy (IMG-02) with incidental public stall visuals; illustrative service context only.',
  },
  {
    id: 'showcase-05',
    code: '05',
    serviceCategory: 'Sports & Entertainment',
    atmosphereTitle: 'Stadium Scale Crowd Energy',
    primaryKind: 'image',
    primaryImageId: 'IMG-04',
    hoverPosterVideoId: 'VID-08',
    alt: IMAGE_REGISTRY['IMG-04'].altTemplate,
    hoverAlt: 'Packed festival crowd enjoying evening live music entertainment',
    isStockIllustration: true,
    publishingReviewNote:
      'Contains incidental stadium perimeter branding (IMG-04); sports atmosphere illustration only, not a client claim.',
  },
  {
    id: 'showcase-06',
    code: '06',
    serviceCategory: 'PR & Media Engagement',
    atmosphereTitle: 'Press Briefings & Live Coverage',
    primaryKind: 'image',
    primaryImageId: 'IMG-05',
    hoverPosterVideoId: 'VID-13',
    alt: IMAGE_REGISTRY['IMG-05'].altTemplate,
    hoverAlt: 'Illuminated gala stage prepared for VIP & media appearances',
    isStockIllustration: true,
    publishingReviewNote:
      'Contains visible broadcast microphone logos (IMG-05); editorial capability illustration only, no media endorsement implied.',
  },
];
