import type {
  BrandAsset,
  CanonicalImageAsset,
  CanonicalImageId,
  CanonicalVideoAsset,
  ImageWidth,
  Render3DId,
  ResponsiveMediaAsset,
  UpgradedPhotoId,
  VideoAssetId,
} from '@/types/media';
import { getPublicAssetUrl } from '@/utils/assetUrl';

export const BRAND_ASSETS: BrandAsset = {
  id: 'BRAND-01',
  originalUrl: getPublicAssetUrl('assets/brand/image.webp'),
  variants: {
    400: {
      width: 400,
      height: 400,
      url: getPublicAssetUrl('assets/brand/optimized/the-hype-co-logo-400w.webp'),
    },
    800: {
      width: 800,
      height: 800,
      url: getPublicAssetUrl('assets/brand/optimized/the-hype-co-logo-800w.webp'),
    },
    1600: {
      width: 1600,
      height: 1600,
      url: getPublicAssetUrl('assets/brand/image.webp'),
    },
  },
  aspectRatio: '1:1',
  hasOpaqueBlackBackground: true,
};

/** Transparent derivatives extracted from the client raster; full originals remain archived. */
export const BRAND_LOGO = {
  emblem: {
    url: getPublicAssetUrl('assets/brand/transparent/the-hype-co-emblem-160w.webp'),
    width: 160,
    height: 160,
  },
  layers: {
    circle: getPublicAssetUrl('assets/brand/transparent/animation/circle.webp'),
    h: getPublicAssetUrl('assets/brand/transparent/animation/h.webp'),
    emblem: getPublicAssetUrl('assets/brand/transparent/animation/emblem.webp'),
    // Proposed light-background color adaptation; original white artwork is also preserved.
    wordmark: getPublicAssetUrl('assets/brand/transparent/animation/wordmark-light.webp'),
    tagline: getPublicAssetUrl('assets/brand/transparent/animation/tagline.webp'),
  },
} as const;

export const IMAGE_REGISTRY: Record<CanonicalImageId, CanonicalImageAsset> = {
  'IMG-01': {
    id: 'IMG-01',
    title: 'Corporate Event Auditorium',
    altTemplate: 'Audience seated in a corporate event auditorium under stage lighting',
    aspectRatio: '3:2',
    orientation: 'landscape',
    naturalWidth: 5478,
    naturalHeight: 3652,
    variants: {
      480: {
        width: 480,
        height: 320,
        url: getPublicAssetUrl('assets/images/events/corporate-event-auditorium-480w.webp'),
      },
      768: {
        width: 768,
        height: 512,
        url: getPublicAssetUrl('assets/images/events/corporate-event-auditorium-768w.webp'),
      },
      1280: {
        width: 1280,
        height: 853,
        url: getPublicAssetUrl('assets/images/events/corporate-event-auditorium-1280w.webp'),
      },
      1920: {
        width: 1920,
        height: 1280,
        url: getPublicAssetUrl('assets/images/events/corporate-event-auditorium-1920w.webp'),
      },
    },
    isStockVisual: true,
    publishingNote: 'Shared canonical image for Events, MICE & Digital support; stock visual only.',
  },
  'IMG-02': {
    id: 'IMG-02',
    title: 'Indian Event Booth',
    altTemplate: 'Evening crowd gathered around an illuminated outdoor event stall in India',
    aspectRatio: '3:4',
    orientation: 'portrait',
    naturalWidth: 6936,
    naturalHeight: 9248,
    variants: {
      480: {
        width: 480,
        height: 640,
        url: getPublicAssetUrl('assets/images/exhibitions/indian-event-booth-480w.webp'),
      },
      768: {
        width: 768,
        height: 1024,
        url: getPublicAssetUrl('assets/images/exhibitions/indian-event-booth-768w.webp'),
      },
      1280: {
        width: 1280,
        height: 1707,
        url: getPublicAssetUrl('assets/images/exhibitions/indian-event-booth-1280w.webp'),
      },
      1920: {
        width: 1920,
        height: 2560,
        url: getPublicAssetUrl('assets/images/exhibitions/indian-event-booth-1920w.webp'),
      },
    },
    isStockVisual: true,
    publishingNote: 'Street booth atmosphere proxy; not a corporate trade-show booth.',
  },
  'IMG-03': {
    id: 'IMG-03',
    title: 'Indian Wedding Stage',
    altTemplate: 'Indian wedding stage decorated with golden columns and floral garlands',
    aspectRatio: '3:2',
    orientation: 'landscape',
    naturalWidth: 6720,
    naturalHeight: 4480,
    variants: {
      480: {
        width: 480,
        height: 320,
        url: getPublicAssetUrl('assets/images/weddings/indian-wedding-stage-480w.webp'),
      },
      768: {
        width: 768,
        height: 512,
        url: getPublicAssetUrl('assets/images/weddings/indian-wedding-stage-768w.webp'),
      },
      1280: {
        width: 1280,
        height: 853,
        url: getPublicAssetUrl('assets/images/weddings/indian-wedding-stage-1280w.webp'),
      },
      1920: {
        width: 1920,
        height: 1280,
        url: getPublicAssetUrl('assets/images/weddings/indian-wedding-stage-1920w.webp'),
      },
    },
    isStockVisual: true,
  },
  'IMG-04': {
    id: 'IMG-04',
    title: 'Hyderabad Cricket Stadium',
    altTemplate: 'Packed cricket stadium stands in India during a live match',
    aspectRatio: '3:4',
    orientation: 'portrait',
    naturalWidth: 4284,
    naturalHeight: 5712,
    variants: {
      480: {
        width: 480,
        height: 640,
        url: getPublicAssetUrl(
          'assets/images/sports-entertainment/hyderabad-cricket-stadium-480w.webp',
        ),
      },
      768: {
        width: 768,
        height: 1024,
        url: getPublicAssetUrl(
          'assets/images/sports-entertainment/hyderabad-cricket-stadium-768w.webp',
        ),
      },
      1280: {
        width: 1280,
        height: 1707,
        url: getPublicAssetUrl(
          'assets/images/sports-entertainment/hyderabad-cricket-stadium-1280w.webp',
        ),
      },
      1920: {
        width: 1920,
        height: 2560,
        url: getPublicAssetUrl(
          'assets/images/sports-entertainment/hyderabad-cricket-stadium-1920w.webp',
        ),
      },
    },
    isStockVisual: true,
    publishingNote: 'Contains third-party stadium sponsor boards; use only for sports context.',
  },
  'IMG-05': {
    id: 'IMG-05',
    title: 'Media & Press Coverage',
    altTemplate: 'Journalists and broadcast camera crews covering an Indian press event',
    aspectRatio: '3:2',
    orientation: 'landscape',
    naturalWidth: 6000,
    naturalHeight: 4000,
    variants: {
      480: {
        width: 480,
        height: 320,
        url: getPublicAssetUrl('assets/images/pr-media/media-press-coverage-480w.webp'),
      },
      768: {
        width: 768,
        height: 512,
        url: getPublicAssetUrl('assets/images/pr-media/media-press-coverage-768w.webp'),
      },
      1280: {
        width: 1280,
        height: 853,
        url: getPublicAssetUrl('assets/images/pr-media/media-press-coverage-1280w.webp'),
      },
      1920: {
        width: 1920,
        height: 1280,
        url: getPublicAssetUrl('assets/images/pr-media/media-press-coverage-1920w.webp'),
      },
    },
    isStockVisual: true,
    publishingNote: 'Visible third-party media mic branding; editorial category illustration only.',
  },
};

export const VIDEO_REGISTRY: Record<VideoAssetId, CanonicalVideoAsset> = {
  'VID-01': {
    id: 'VID-01',
    title: 'Dandiya Nights Crowd Vertical',
    orientation: 'portrait',
    aspectRatio: '9:16',
    posterUrl: getPublicAssetUrl('assets/posters/hero-mobile-poster.webp'),
    posterWidth: 720,
    posterHeight: 1280,
    primary: {
      url: getPublicAssetUrl('assets/videos/hero/hero-mobile-720p.mp4'),
      width: 720,
      height: 1280,
      durationSeconds: 11.63,
      codec: 'h264',
      hasAudio: false,
    },
    alternate: {
      url: getPublicAssetUrl('assets/videos/hero/hero-mobile-1080p.mp4'),
      width: 1080,
      height: 1920,
      durationSeconds: 11.63,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-02': {
    id: 'VID-02',
    title: 'Nighttime Concert Festival Aerial',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/hero-desktop-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/hero/hero-desktop-1080p.mp4'),
      width: 1920,
      height: 1080,
      durationSeconds: 10.01,
      codec: 'h264',
      hasAudio: false,
    },
    alternate: {
      url: getPublicAssetUrl('assets/videos/hero/hero-desktop-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 10.01,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-03': {
    id: 'VID-03',
    title: 'Gala Party Table Atmosphere',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/gala-party-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/events/gala-party-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 15.56,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-04': {
    id: 'VID-04',
    title: 'DJ Playing on Stage',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/dj-stage-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/events/dj-stage-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 9.48,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-05': {
    id: 'VID-05',
    title: 'Audience at a Concert',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/concert-audience-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/events/concert-audience-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 7.0,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-06': {
    id: 'VID-06',
    title: 'Festival Grounds Hyperlapse',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/festival-hyperlapse-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/festivals/festival-hyperlapse-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 9.58,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
    publishingNote: 'Contains daytime UK festival booth signage.',
  },
  'VID-07': {
    id: 'VID-07',
    title: 'DJ Stage with Matrix LED Screens',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/dj-led-stage-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/festivals/dj-led-stage-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 10.03,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-08': {
    id: 'VID-08',
    title: 'Evening Music Festival Audience',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/festival-audience-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/festivals/festival-audience-720p.mp4'),
      width: 1280,
      height: 720,
      durationSeconds: 5.2,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-09': {
    id: 'VID-09',
    title: 'Nighttime Cultural Music Event',
    orientation: 'portrait',
    aspectRatio: '9:16',
    posterUrl: getPublicAssetUrl('assets/posters/cultural-night-event-poster.webp'),
    posterWidth: 720,
    posterHeight: 1280,
    primary: {
      url: getPublicAssetUrl('assets/videos/concerts/cultural-night-event-720p.mp4'),
      width: 720,
      height: 1280,
      durationSeconds: 17.43,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-10': {
    id: 'VID-10',
    title: 'Overhead Outdoor Concert Stage',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/overhead-outdoor-concert-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/concerts/overhead-outdoor-concert-1080p.mp4'),
      width: 1920,
      height: 1080,
      durationSeconds: 12.01,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
    publishingNote: "Contains visible 'ALSEACE 20' stage truss banner.",
  },
  'VID-11': {
    id: 'VID-11',
    title: 'Energetic Concert with Confetti',
    orientation: 'portrait',
    aspectRatio: '9:16',
    posterUrl: getPublicAssetUrl('assets/posters/concert-confetti-poster.webp'),
    posterWidth: 720,
    posterHeight: 1280,
    primary: {
      url: getPublicAssetUrl('assets/videos/concerts/concert-confetti-720p.mp4'),
      width: 720,
      height: 1280,
      durationSeconds: 8.43,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-12': {
    id: 'VID-12',
    title: 'Indian Wedding Gold Stage Decor',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/indian-wedding-gold-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/weddings/indian-wedding-gold-1080p.mp4'),
      width: 1920,
      height: 1080,
      durationSeconds: 12.48,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-13': {
    id: 'VID-13',
    title: 'Illuminated Event Stage Architecture',
    orientation: 'landscape',
    aspectRatio: '16:9',
    posterUrl: getPublicAssetUrl('assets/posters/illuminated-event-stage-poster.webp'),
    posterWidth: 1280,
    posterHeight: 720,
    primary: {
      url: getPublicAssetUrl('assets/videos/weddings/illuminated-event-stage-1080p.mp4'),
      width: 1920,
      height: 1080,
      durationSeconds: 12.0,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
  'VID-14': {
    id: 'VID-14',
    title: 'Ornate Architectural Event Venue',
    orientation: 'portrait',
    aspectRatio: '9:16',
    posterUrl: getPublicAssetUrl('assets/posters/ornate-event-venue-poster.webp'),
    posterWidth: 720,
    posterHeight: 1280,
    primary: {
      url: getPublicAssetUrl('assets/videos/weddings/ornate-event-venue-720p.mp4'),
      width: 720,
      height: 1280,
      durationSeconds: 12.0,
      codec: 'h264',
      hasAudio: false,
    },
    isStockVisual: true,
  },
};

export function getImageSrcSet(id: CanonicalImageId): string {
  const { variants } = IMAGE_REGISTRY[id];
  return [480, 768, 1280, 1920]
    .map((w) => `${variants[w as 480 | 768 | 1280 | 1920].url} ${w}w`)
    .join(', ');
}

function makePhotoAsset(
  id: UpgradedPhotoId,
  slug: string,
  title: string,
  alt: string,
  dims: {
    w480: [number, number];
    w768: [number, number];
    w1280: [number, number];
    w1920: [number, number];
  },
  aspectRatio: string,
  sourceNote: string,
): ResponsiveMediaAsset {
  return {
    id,
    title,
    alt,
    aspectRatio,
    naturalWidth: dims.w1920[0],
    naturalHeight: dims.w1920[1],
    variants: {
      480: {
        width: dims.w480[0],
        height: dims.w480[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/photography/${slug}-480w.webp`),
      },
      768: {
        width: dims.w768[0],
        height: dims.w768[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/photography/${slug}-768w.webp`),
      },
      1280: {
        width: dims.w1280[0],
        height: dims.w1280[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/photography/${slug}-1280w.webp`),
      },
      1920: {
        width: dims.w1920[0],
        height: dims.w1920[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/photography/${slug}-1920w.webp`),
      },
    },
    category: 'stock-photo',
    sourceNote,
  };
}

function makeRender3DAsset(
  id: Render3DId,
  slug: string,
  title: string,
  alt: string,
  dims: { w480: [number, number]; w768: [number, number]; w1280: [number, number] },
  aspectRatio: string,
  sourceNote: string,
): ResponsiveMediaAsset {
  return {
    id,
    title,
    alt,
    aspectRatio,
    naturalWidth: dims.w1280[0],
    naturalHeight: dims.w1280[1],
    variants: {
      480: {
        width: dims.w480[0],
        height: dims.w480[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/3d/${slug}-480w.webp`),
      },
      768: {
        width: dims.w768[0],
        height: dims.w768[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/3d/${slug}-768w.webp`),
      },
      1280: {
        width: dims.w1280[0],
        height: dims.w1280[1],
        url: getPublicAssetUrl(`assets/visual-upgrade/3d/${slug}-1280w.webp`),
      },
    },
    category: 'conceptual-3d-render',
    sourceNote,
  };
}

export const UPGRADED_PHOTO_REGISTRY: Record<UpgradedPhotoId, ResponsiveMediaAsset> = {
  'PHOTO-CONF-HALL': makePhotoAsset(
    'PHOTO-CONF-HALL',
    'photo-conference-hall',
    'Corporate Conference Audience Session',
    'Delegates seated in rows facing a dimly lit conference keynote presentation',
    { w480: [480, 320], w768: [768, 512], w1280: [1280, 853], w1920: [1920, 1280] },
    '3:2',
    'Unsplash (Headway, photo ID F2KRf_QfCqw) — Free commercial license, unbranded crowd.',
  ),
  'PHOTO-STAGE-RIG': makePhotoAsset(
    'PHOTO-STAGE-RIG',
    'photo-stage-lighting',
    'Backstage Lighting Truss & Production Setup',
    'Stage production lighting towers, folded aluminum deck risers and road cases prepared prior to showtime',
    { w480: [480, 320], w768: [768, 512], w1280: [1280, 853], w1920: [1920, 1280] },
    '3:2',
    'Unsplash (Ambitious Studio | Rick Barrett, photo ID dadr6UMaAoA) — Free license, unbranded rigging.',
  ),
  'PHOTO-BANQUET': makePhotoAsset(
    'PHOTO-BANQUET',
    'photo-banquet-decor',
    'Formal Reception Banquet Table Setting',
    'Warmly illuminated evening celebration reception tables with glassware, floral accents and ambient string lighting',
    { w480: [480, 600], w768: [768, 960], w1280: [1280, 1600], w1920: [1920, 2400] },
    '4:5',
    'Unsplash (Francesco Liotti, photo ID Srus1IfxzUc) — Free license, hospitality setup.',
  ),
  'PHOTO-PRESS': makePhotoAsset(
    'PHOTO-PRESS',
    'photo-press-briefing',
    'Press & Stage Microphone Podium',
    'Unbranded stage briefing microphone on a sleek dark stand inside an event hall with soft bokeh lighting',
    { w480: [480, 321], w768: [768, 513], w1280: [1280, 855], w1920: [1920, 1283] },
    '3:2',
    'Unsplash (Clint Patterson, photo ID Wce1i00U8eM) — Unbranded press briefing equipment.',
  ),
  'PHOTO-PODIUM': makePhotoAsset(
    'PHOTO-PODIUM',
    'photo-podium-stage',
    'Keynote Speaking Podium on Timber Stage',
    'Acrylic and aluminum presentation lectern lit from above on a warm timber conference stage',
    { w480: [480, 600], w768: [768, 960], w1280: [1280, 1600], w1920: [1920, 2400] },
    '4:5',
    'Unsplash (Wesley Tingey, photo ID bWRX_obQAl8) — Clean keynote podium.',
  ),
  'PHOTO-CLEAN-BOOTH': makePhotoAsset(
    'PHOTO-CLEAN-BOOTH',
    'photo-clean-booth',
    'Modern Clean Exhibition Booth & Timber Wall',
    'Contemporary minimalist modular exhibition stand with white front counter, backlit wall spotlights and fluted timber wall backdrop',
    { w480: [480, 320], w768: [768, 512], w1280: [1280, 853], w1920: [1920, 1280] },
    '3:2',
    'Unsplash (Mockaps, photo ID ZwUi6HyUVlQ) — Clean unbranded exhibition stand.',
  ),
  'PHOTO-NETWORKING': makePhotoAsset(
    'PHOTO-NETWORKING',
    'photo-networking-hall',
    'Indoor Hall Audience & Overhead Production Truss',
    'Attendees gathered beneath an indoor hall production truss system and wide presentation screen',
    { w480: [480, 320], w768: [768, 512], w1280: [1280, 853], w1920: [1920, 1280] },
    '3:2',
    'Unsplash (Jakob Dalbjörn, photo ID cuKJre3nyYc) — Indoor networking & truss setup.',
  ),
  'PHOTO-SEMINAR': makePhotoAsset(
    'PHOTO-SEMINAR',
    'photo-seminar-notes',
    'Delegate Note-Taking During Seminar Session',
    'Close-up view of conference participants taking notes during a corporate learning session',
    { w480: [480, 320], w768: [768, 512], w1280: [1280, 853], w1920: [1920, 1280] },
    '3:2',
    'Unsplash (The Climate Reality Project, photo ID Hb6uWq0i4MI) — Clean delegate focus.',
  ),
  'PHOTO-MEETING-CIRCLE': makePhotoAsset(
    'PHOTO-MEETING-CIRCLE',
    'photo-meeting-circle',
    'Corporate Workshop & Meeting Hall Setup',
    'Unbranded conference and workshop hall with timber beam ceiling lighting, projection screen and circular delegate seating prepared prior to a session',
    { w480: [480, 640], w768: [768, 1023], w1280: [1280, 1705], w1920: [1920, 2558] },
    '3:4',
    'Unsplash (Kin Shing Lai, photo ID Bx7nJG0x6xo) — Free commercial license, unbranded meeting space.',
  ),
  'PHOTO-CONF-SEATING': makePhotoAsset(
    'PHOTO-CONF-SEATING',
    'photo-conference-seating',
    'Plenary Conference Hall Seating Preparation',
    'Rows of upholstered woven cream and charcoal seating arranged across a plenary conference hall ahead of delegate arrival',
    { w480: [480, 720], w768: [768, 1152], w1280: [1280, 1920], w1920: [1920, 2880] },
    '2:3',
    'Unsplash (Wesley Tingey, photo ID lOe0QvadnI0) — Free commercial license, unbranded conference hall.',
  ),
};

export const RENDER_3D_REGISTRY: Record<Render3DId, ResponsiveMediaAsset> = {
  '3D-ABOUT-PORTAL': makeRender3DAsset(
    '3D-ABOUT-PORTAL',
    'about-portal-3d',
    'Conceptual Stage Door Portal 3D Render',
    'Minimalist matte cream stone portal frame with double matte obsidian doors slightly ajar revealing warm orange studio light',
    { w480: [480, 320], w768: [768, 512], w1280: [1248, 832] },
    '3:2',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1). Not a completed venue photograph.',
  ),
  '3D-SERVICES-ORBIT': makeRender3DAsset(
    '3D-SERVICES-ORBIT',
    'services-orbit-3d',
    'Conceptual Orbital Discipline Model 3D Render',
    'Tactile studio scale maquette showing cream and blush circular stage plinths aligned along a brushed vermilion track',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1).',
  ),
  '3D-EVENTS-RIG': makeRender3DAsset(
    '3D-EVENTS-RIG',
    'events-stage-rig-3d',
    'Conceptual Live Stage Production Rig 3D Render',
    'Architectural 3D dark studio visualization of a box-truss spotlight grid, speaker arrays and multi-level concert stage platform',
    { w480: [480, 360], w768: [768, 576], w1280: [1152, 864] },
    '4:3',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1). Not an engineering drawing.',
  ),
  '3D-EXHIB-HERO': makeRender3DAsset(
    '3D-EXHIB-HERO',
    'exhibitions-pavilion-hero-3d',
    'Conceptual 3D Exhibition Pavilion',
    'Three-quarter architectural 3D model of a modern trade show pavilion with pale oak floor deck, blush acoustic slats, backlit niche and reception counter',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1). Not a completed exhibition booth.',
  ),
  '3D-EXHIB-STAGE-01': makeRender3DAsset(
    '3D-EXHIB-STAGE-01',
    'exhibitions-stage-01',
    'Pavilion Assembly Stage 01: Floor Platform',
    'Raised pale oak exhibition platform with brushed aluminum perimeter trim on a seamless warm studio floor',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Camera-locked 3D progressive render (Stage 01).',
  ),
  '3D-EXHIB-STAGE-03': makeRender3DAsset(
    '3D-EXHIB-STAGE-03',
    'exhibitions-stage-03',
    'Pavilion Assembly Stage 03: Display Walls',
    'Oak floor deck with matte steel canopy frame, blush acoustic walls and recessed central wall bay added',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Camera-locked 3D progressive render (Stage 03).',
  ),
  '3D-EXHIB-STAGE-04': makeRender3DAsset(
    '3D-EXHIB-STAGE-04',
    'exhibitions-stage-04',
    'Pavilion Assembly Stage 04: Reception Counter',
    'Front curved off-white reception desk placed on the front-left aisle alongside completed pavilion wall modules',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Camera-locked 3D progressive render (Stage 04).',
  ),
  '3D-EXHIB-STAGE-05': makeRender3DAsset(
    '3D-EXHIB-STAGE-05',
    'exhibitions-stage-05',
    'Pavilion Assembly Stage 05: Branded Surfaces',
    'Reception desk finished with vermilion orange accent panel and overhead black canopy illuminated with orange trim',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Camera-locked 3D progressive render (Stage 05).',
  ),
  '3D-EXHIB-EXPLODED': makeRender3DAsset(
    '3D-EXHIB-EXPLODED',
    'exhibitions-exploded-3d',
    'Exploded Modular Exhibition Display Stack 3D Render',
    'Four separated architectural exhibition components hovering vertically: overhead black fascia, backlit panel, display desk and oak plinth',
    { w480: [480, 640], w768: [768, 1024], w1280: [864, 1152] },
    '3:4',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1).',
  ),
  '3D-EXP-HERO': makeRender3DAsset(
    '3D-EXP-HERO',
    'experiential-hero-3d',
    'Conceptual Brand Activation Hub 3D Render',
    'Radial architectural 3D installation showing a dark slatted cylindrical experience hub surrounded by blush and vermilion interaction stations',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1). Not a client activation campaign.',
  ),
  '3D-EXP-CAPS': makeRender3DAsset(
    '3D-EXP-CAPS',
    'experiential-caps-3d',
    'Conceptual Pentagonal Experience Monolith 3D Render',
    'Dark charcoal faceted pentagonal frame housing brushed vermilion aluminum cylinder and frosted vertical diffusers on studio sweep',
    { w480: [480, 640], w768: [768, 1024], w1280: [864, 1152] },
    '3:4',
    'Original Nano Banana 3D conceptual studio render (Phase 21.1).',
  ),
  '3D-MICE-HERO': makeRender3DAsset(
    '3D-MICE-HERO',
    'mice-hero-3d',
    'Conceptual MICE & Corporate Journey Globe 3D Render',
    'Matte obsidian metallic wireframe globe encircled by a sculptural burnt-orange orbital ribbon on a warm travertine cream stone plinth alongside an obsidian folio case against soft blush studio background',
    { w480: [480, 270], w768: [768, 432], w1280: [1280, 720] },
    '16:9',
    'Original Nano Banana 3D conceptual studio render (Phase 22). Not a documented client travel itinerary or airline partnership.',
  ),
  '3D-MICE-CAPS': makeRender3DAsset(
    '3D-MICE-CAPS',
    'mice-caps-3d',
    'Conceptual Layered Conference Amphitheater Architectural 3D Render',
    'Three-tier architectural cutaway sculpture in pale oak and cream mineral stone crowned by a matte obsidian executive briefing mezzanine ring with subtle burnt-orange trim lighting',
    { w480: [480, 640], w768: [768, 1024], w1280: [864, 1152] },
    '3:4',
    'Original Nano Banana 3D conceptual studio render (Phase 22). Not an actual venue engineering model.',
  ),
};

export function getUpgradedPhotoSrcSet(id: UpgradedPhotoId): string {
  const { variants } = UPGRADED_PHOTO_REGISTRY[id];
  return [480, 768, 1280, 1920]
    .filter((w) => variants[w as ImageWidth])
    .map((w) => `${variants[w as ImageWidth]!.url} ${w}w`)
    .join(', ');
}

export function getRender3DSrcSet(id: Render3DId): string {
  const { variants } = RENDER_3D_REGISTRY[id];
  return [480, 768, 1280]
    .filter((w) => variants[w as ImageWidth])
    .map((w) => `${variants[w as ImageWidth]!.url} ${w}w`)
    .join(', ');
}
