import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

const SRV_06 = SERVICE_CATEGORIES.find((item) => item.id === 'SRV-06')!;

/**
 * Grounded Phase 24 content & media configuration for `SRV-06` (`Sports & Entertainment`).
 * Balances unbranded sports stadium photography/video with concert, festival, cultural and
 * stage-production visuals under verified commercial licences without implying client/team endorsements.
 */
export const SPORTS_ENTERTAINMENT_CONTENT: ServiceDetailPageConfig = {
  serviceId: SRV_06.id,
  slug: SRV_06.slug,
  motionNamespace: 'sports-detail',
  hero: {
    eyebrow: '(06 — SPORTS & ENTERTAINMENT)',
    canonicalTitle: SRV_06.title,
    headlineLines: ['BUILT FOR THE', 'BIG MOMENT.'],
    pills: ['Sports', 'Concerts', 'Entertainment'],
    supportingCopy: 'Big stages. Electric atmospheres. Experiences that bring people together.',
    backLinkLabel: 'Back to All Services',
    media: {
      videoId: 'VID-19',
      alt: 'Packed live concert crowd beneath warm amber and spotlights framing a festival stage',
      disclosure:
        'Illustrative stock video and WebP poster (Mixkit Stock Video Free ID 4188). Represents live performance energy, not a completed The Hype Co. production or venue endorsement.',
    },
  },
  intro: {
    eyebrow: '(THE PURPOSE)',
    asideLabel: 'Sports, Concerts & Cultural Programmes',
    asideDetail:
      'Creative direction, scheduling and on-ground coordination built around live spectator and audience flow.',
    headingLines: ['FEEL THE', 'ENERGY.'],
    paragraphs: [
      'From the atmosphere of a sporting event to the excitement of live entertainment, powerful experiences bring people together. The Hype Co. combines creative thinking, event planning and coordinated execution to shape experiences around the energy of the occasion.',
      'Across corporate sporting tournaments, live concerts, cultural programmes and public gatherings in Maharashtra, every brief is planned end-to-end so venue readiness, stage cues and audience comfort remain synchronized.',
    ],
    scopeTags: [
      'Sports Events',
      'Live Concerts',
      'Entertainment Events',
      'Cultural Programmes',
      'Festivals',
      'Stage & Production',
    ],
    media: {
      upgradedPhotoId: 'PHOTO-SPORTS-STADIUM',
      caption:
        'Illustrative sports stadium seating under daylight flood (Pexels Free ID 40317576); no sporting league or stadium partnership is implied.',
    },
  },
  categories: {
    eyebrow: '(EVENT FORMATS)',
    headingLines: ['EXPERIENCES THAT', 'MOVE PEOPLE.'],
    lead: 'Six documented live formats spanning sporting occasions, concert stages, cultural gatherings and public programmes.',
    items: [
      {
        id: 'sports-events',
        number: '01',
        title: 'Sports Events',
        summary:
          'Structured planning, ceremony coordination and spectator flow tailored to sporting occasions.',
        coordinationFocus:
          'Coordinating opening moments, venue presentation areas, sponsor-zone layout briefs and clear spectator wayfinding routes with venue hosts.',
        examples: [
          'Sports tournaments & meets',
          'Opening & presentation stages',
          'Spectator arrival zones',
          'On-ground schedule cueing',
        ],
      },
      {
        id: 'live-concerts',
        number: '02',
        title: 'Live Concerts',
        summary:
          'Stage-centric concert environments aligned across sound checks, lighting atmosphere and show flow.',
        coordinationFocus:
          'Structuring artist changeovers, lighting mood transitions, audio desk coordination and crowd viewing comfort for live music formats.',
        examples: [
          'Ticketed & corporate concerts',
          'Live stage presentation',
          'Run-of-show cueing',
          'Backstage readiness',
        ],
      },
      {
        id: 'entertainment-events',
        number: '03',
        title: 'Entertainment Events',
        summary:
          'High-energy live showcases designed around audience engagement, visual focus and seamless pacing.',
        coordinationFocus:
          'Connecting performer entrances, stage visuals, audience seating zones and hospitality flow inside a unified timeline.',
        examples: [
          'Live variety showcases',
          'Audience engagement sets',
          'Special occasion evenings',
          'Coordinated show calling',
        ],
      },
      {
        id: 'cultural-programmes',
        number: '04',
        title: 'Cultural Programmes',
        summary:
          'Community festivals, seasonal celebrations and cultural nights rooted in shared traditions.',
        coordinationFocus:
          'Planning traditional stage layouts, participant preparation areas, lighting ambience and family-friendly gathering routes.',
        examples: [
          'Festive cultural evenings',
          'Community celebrations',
          'Participant stage flow',
          'Site preparation & lighting',
        ],
      },
      {
        id: 'festivals',
        number: '05',
        title: 'Festivals',
        summary:
          'Multi-zone outdoor and open-ground gatherings balancing stage programming with audience exploration.',
        coordinationFocus:
          'Mapping open-air staging orientation, evening lighting setups, entry queue flow and multi-hour programme coordination.',
        examples: [
          'Open-air festival formats',
          'Multi-zone site planning',
          'Entry & wayfinding signage',
          'Dusk-to-night transitions',
        ],
      },
      {
        id: 'stage-production',
        number: '06',
        title: 'Stage & Event Production',
        summary:
          'Coordinated staging builds, backdrop visuals, audio-visual partner scheduling and load-in discipline.',
        coordinationFocus:
          'Bridging creative stage direction with technical vendors, lighting plots, truss setups and pre-show technical checks.',
        examples: [
          'Stage backdrops & signage',
          'Lighting & sound coordination',
          'Technical rehearsal timing',
          'Pre-show site checks',
        ],
      },
    ],
  },
  gallery: {
    eyebrow: '(CINEMATIC SHOWCASE)',
    headingLines: ['LIVE. LOUD.', 'UNFORGETTABLE.'],
    lead: 'Atmospheric photography and motion studies spanning aerial sports arenas, festival mainstages, confetti peaks and sound-desk precision.',
    disclosure:
      'Licensed Pexels photography and Mixkit Commercial Free clips shown solely for mood and format context; they do not depict completed The Hype Co. events or implied team/artist endorsements.',
    tiles: [
      {
        id: 'stadium-aerial',
        layoutRole: 'wide',
        videoId: 'VID-18',
        useVideoPlayer: true,
        alt: 'Aerial camera view sweeping over an open sports stadium bowl and athletics track',
        caption:
          'Aerial sports arena & stadium architecture overview (Mixkit Free ID 4262 — illustrative venue scale)',
        aspectLabel: '16:9',
      },
      {
        id: 'concert-confetti',
        layoutRole: 'tall',
        videoId: 'VID-11',
        useVideoPlayer: true,
        alt: 'Vertical concert crowd celebrating beneath falling confetti under warm spotlights',
        caption:
          'Live performance celebration highlight (VID-11, Pexels Commercial Stock — vertical 9:16)',
        aspectLabel: '4:5',
      },
      {
        id: 'arena-stage-glow',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-CONCERT-ARENA',
        alt: 'Full indoor concert arena audience illuminated by golden warm stage light',
        caption:
          'Main arena sightlines & warm concert lighting atmosphere (Pexels Free ID 17718209)',
        aspectLabel: '16:10',
      },
      {
        id: 'sound-desk',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-SOUND-CONSOLE',
        alt: 'Hands adjusting illuminated channels on an event audio mixing console',
        caption: 'Front-of-house sound coordination & cue monitoring (Pexels Free ID 4889280)',
        aspectLabel: '4:5',
      },
      {
        id: 'festival-audience',
        layoutRole: 'feature',
        videoId: 'VID-08',
        useVideoPlayer: true,
        alt: 'Evening outdoor festival audience facing an illuminated stage across the grounds',
        caption:
          'Evening festival crowd energy & open-air sightlines (VID-08, Mixkit Free ID 4185)',
        aspectLabel: '16:10',
      },
      {
        id: 'dusk-festival',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-FESTIVAL-DUSK',
        alt: 'Outdoor festival attendees silhouetted against warm stage haze at dusk',
        caption: 'Dusk open-air festival horizon & stage scale (Pexels Free ID 15203359)',
        aspectLabel: '21:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(PRODUCTION CAPABILITIES)',
    headingLines: ['BEHIND THE', 'BIG STAGE.'],
    lead: 'Practical planning and multi-team coordination disciplines carrying sporting occasions, concerts and cultural events smoothly from brief to curtain close.',
    items: [
      {
        number: '01',
        title: 'Creative Event Concepts',
        description:
          'Shaping stage look, opening atmosphere and thematic direction aligned with audience expectations and programme tone.',
      },
      {
        number: '02',
        title: 'Event Production Planning',
        description:
          'Organising venue layouts, technical load-in windows, schedule sheets and vendor responsibilities before site build begins.',
      },
      {
        number: '03',
        title: 'Stage Coordination',
        description:
          'Aligning stage platforms, entry routes, presentation desks and seamless act-to-act transitions behind the scenes.',
      },
      {
        number: '04',
        title: 'Lighting & Visual Presentation',
        description:
          'Working alongside lighting and screen partners to maintain clean visibility, stage focus and energetic crowd ambience.',
      },
      {
        number: '05',
        title: 'Entertainment Experience Flow',
        description:
          'Balancing headline performances, ceremonial moments and interval timing so spectators stay engaged throughout.',
      },
      {
        number: '06',
        title: 'On-Ground Execution',
        description:
          'Overseeing admission entry flow, vendor timing and live show-calling coordination on event day until safe dispersal.',
      },
    ],
  },
  process: {
    eyebrow: '(EXECUTION SEQUENCE)',
    headingLines: ['FROM FIRST PLAN', 'TO FINAL CHEER.'],
    lead: 'Five practical coordination stages built around safety awareness, production clarity, timely delivery and memorable crowd moments.',
    variant: 'architectural',
    stages: [
      {
        step: '01',
        title: 'Understand the Occasion',
        description: 'Identify the event purpose, audience scale, venue nature and agreed scope.',
        photoId: 'PHOTO-SEMINAR',
      },
      {
        step: '02',
        title: 'Shape the Experience',
        description: 'Develop creative concepts, visual atmosphere and audience flow concepts.',
        photoId: 'PHOTO-STAGE-SPOTS',
      },
      {
        step: '03',
        title: 'Coordinate Production',
        description: 'Coordinate confirmed staging, audio-visual partners and programme schedules.',
        photoId: 'PHOTO-SOUND-CONSOLE',
      },
      {
        step: '04',
        title: 'Prepare for Showtime',
        description: 'Prepare empty venue staging, lighting readiness and on-ground checks.',
        photoId: 'PHOTO-STAGE-PREP',
      },
      {
        step: '05',
        title: 'Bring It to Life',
        description: 'Coordinate live show transitions, spectators and final moments calmly.',
        photoId: 'PHOTO-SPORTS-STADIUM',
      },
    ],
  },
  contact: {
    eyebrow: '(PLAN YOUR EVENT)',
    headingLines: ["LET'S MAKE", 'SOME NOISE.'],
    copy: 'Planning a sporting event, concert or live entertainment experience? Share your event requirements and ideas with us.',
    ctaLabel: 'Plan Your Live Experience',
    serviceId: 'SRV-06',
  },
  related: {
    eyebrow: '(COMPLEMENTARY SERVICES)',
    heading: 'MORE WAYS WE CAN HELP',
    backLabel: 'Back to All Services',
    items: [
      {
        id: 'SRV-01',
        slug: 'events-live-experiences',
        title: 'Events & Live Experiences',
        reason:
          'Extend high-impact staging and run-of-show discipline to corporate conferences, product unveils and award nights.',
        photoId: 'PHOTO-CONF-HALL',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason:
          'Pair stadium fan zones or festival concourses with interactive public brand installations and roadshow touchpoints.',
        photoId: 'PHOTO-NETWORKING',
      },
      {
        id: 'SRV-07',
        slug: 'digital-integrated-communication',
        title: 'Digital & Integrated Communication',
        reason:
          'Align live venue screens, event communication visuals and launch messaging around public crowd moments.',
        photoId: 'PHOTO-PARTICIPATION',
      },
    ],
  },
};
