import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

const SRV_01 = SERVICE_CATEGORIES.find((item) => item.id === 'SRV-01')!;

/**
 * Grounded content & media configuration for SRV-01: Events & Live Experiences (`/services/events-live-experiences`).
 * Strictly reflects documented capabilities from `THE HYPE CO..docx` and approved stock footage.
 */
export const EVENTS_LIVE_CONTENT: ServiceDetailPageConfig = {
  serviceId: SRV_01.id,
  slug: SRV_01.slug,
  motionNamespace: 'events-detail',
  hero: {
    eyebrow: '(SERVICE 01 — EVENTS & LIVE EXPERIENCES)',
    canonicalTitle: SRV_01.title,
    headlineLines: ['MADE TO BE', 'EXPERIENCED.'],
    pills: ['Corporate & Public Events', 'Concept to Ground'],
    supportingCopy:
      'From the first concept to the final moment, bringing people, production and live experiences together across Maharashtra.',
    backLinkLabel: 'Back to All Services',
    media: {
      videoId: 'VID-05',
      fallbackImageId: 'IMG-01',
      alt: 'Audience gathered before a brightly lit live concert stage in an auditorium atmosphere',
      disclosure:
        'Illustrative stock video and poster imagery (Mixkit audience footage & Pexels auditorium visual). Shows live event atmosphere, not completed The Hype Co. client work.',
    },
  },
  intro: {
    eyebrow: '(THE PURPOSE)',
    asideLabel: 'Service 01 · Live Coordination',
    asideDetail:
      'Structured for corporate clients, brands and institutions seeking unified concept, design and on-site delivery.',
    headingLines: ['MORE THAN', 'JUST AN EVENT.'],
    paragraphs: [
      'An event is more than a room or a schedule. It is a shared environment where corporate teams, partners, customers and communities connect directly.',
      'We approach every brief with creative planning, coordinated production and attentive on-ground supervision so staging, guest flow and timing stay aligned.',
    ],
    scopeTags: [
      'Corporate Events',
      'Product Launches',
      'Conferences & Seminars',
      'Annual & Dealer Meets',
      'Award Functions',
      'Public Gatherings',
    ],
  },
  categories: {
    eyebrow: '(EVENT FORMATS)',
    headingLines: ['EXPERIENCES', 'WE CREATE.'],
    lead: 'Each gathering asks for a distinct atmosphere, pacing and floor setup. Below are the core formats supported within our Services scope.',
    items: [
      {
        id: 'corporate-events',
        number: '01',
        title: 'Corporate Events',
        summary: 'Purpose-built internal towns, executive leadership meets and company milestones.',
        coordinationFocus:
          'Coordinating venue selection, stage presentation, seating sightlines and programme transitions tailored around formal business schedules.',
        examples: [
          'Town halls',
          'Milestone gatherings',
          'Leadership sessions',
          'Hospitality coordination',
        ],
      },
      {
        id: 'product-launches',
        number: '02',
        title: 'Product Launches',
        summary: 'Reveal moments structured around live storytelling, staging and audience focus.',
        coordinationFocus:
          'Aligning visual reveal cues, stage backdrop presentation, lighting coordination and guest arrival timing for impactful launch announcements.',
        examples: ['Brand unveils', 'Reveal staging', 'Venue preparation', 'Guest seating & flow'],
      },
      {
        id: 'conferences-seminars',
        number: '03',
        title: 'Conferences & Seminars',
        summary:
          'Multi-session knowledge programmes requiring clear transitions and delegate comfort.',
        coordinationFocus:
          'Planning delegate registration flow, auditorium seating geometry, speaker transitions and on-site timekeeping across sessions.',
        examples: ['Keynote stages', 'Panel sessions', 'Delegate movement', 'Programme cueing'],
      },
      {
        id: 'annual-dealer-meets',
        number: '04',
        title: 'Annual & Dealer Meets',
        summary:
          'Channel partner, distributor and team conventions combining recognition and celebration.',
        coordinationFocus:
          'Balancing daytime business briefings with evening networking dinners, recognition moments and coordinated guest hospitality.',
        examples: [
          'Partner conventions',
          'Annual retreats',
          'Networking dinners',
          'On-site hospitality',
        ],
      },
      {
        id: 'award-functions',
        number: '05',
        title: 'Award Functions',
        summary:
          'Ceremonial recognition evenings built around stage pacing, audio-visual cues and honouring recipients.',
        coordinationFocus:
          'Managing winner flow behind stage, trophy presentation sequence, spotlight timing and formal dinner coordination.',
        examples: [
          'Award ceremonies',
          'Stage scripting cues',
          'Backstage calling',
          'Evening galas',
        ],
      },
      {
        id: 'public-institutional',
        number: '06',
        title: 'Public & Institutional Events',
        summary:
          'Inauguration ceremonies, civic awareness gatherings and cultural programmes for public audiences.',
        coordinationFocus:
          'Supporting permission coordination, ceremonial setup, stage operations, safety readiness and public arrival routes.',
        examples: ['Inaugurations', 'Awareness drives', 'Cultural shows', 'Public crowd flow'],
      },
    ],
  },
  gallery: {
    eyebrow: '(ATMOSPHERE GALLERY)',
    headingLines: ['FEEL THE', 'MOMENT.'],
    lead: 'Visual studies showing auditorium scale, stage lighting architecture and live crowd energy.',
    disclosure:
      'Illustrative stock photography and unflagged Mixkit/Pixabay footage for mood presentation only; these scenes do not depict executed The Hype Co. client events.',
    tiles: [
      {
        id: 'auditorium',
        layoutRole: 'wide',
        imageId: 'IMG-01',
        alt: 'Rows of corporate delegates seated inside an illuminated auditorium beneath purple and blue stage lighting',
        caption: 'Conference & corporate auditorium atmosphere (IMG-01, Pexels commercial stock)',
        aspectLabel: '16:9',
      },
      {
        id: 'confetti-crowd',
        layoutRole: 'tall',
        videoId: 'VID-11',
        useVideoPlayer: false,
        alt: 'Live audience celebrating beneath shimmering confetti during an energized concert event',
        caption:
          'Live celebration & crowd highlight still (VID-11 poster, Pixabay commercial stock)',
        aspectLabel: '4:5',
      },
      {
        id: 'illuminated-stage',
        layoutRole: 'feature',
        videoId: 'VID-13',
        useVideoPlayer: true,
        alt: 'Wide illuminated indoor event hall showcasing scenic stage lighting and ceiling architecture',
        caption: 'Stage lighting & venue architecture preview (VID-13, Pixabay commercial stock)',
        aspectLabel: '16:10',
      },
      {
        id: 'gala-table',
        layoutRole: 'supporting',
        videoId: 'VID-03',
        useVideoPlayer: false,
        alt: 'Evening gala banquet tables illuminated under ambient warm event lighting',
        caption: 'Gala hospitality & networking dinner atmosphere (VID-03 poster, Mixkit Free)',
        aspectLabel: '21:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(PRODUCTION CAPABILITIES)',
    headingLines: ['BEHIND EVERY', 'EXPERIENCE.'],
    lead: 'Practical coordination disciplines that carry an event brief from initial outline through on-ground close.',
    items: [
      {
        number: '01',
        title: 'Creative Concept & Planning',
        description:
          'Shaping an event format, thematic tone and realistic running order aligned with your brief and budget outline.',
      },
      {
        number: '02',
        title: 'Venue Identification & Layout',
        description:
          'Matching spaces across Maharashtra and the Mumbai Metropolitan Region with seating sightlines and smooth entry routes.',
      },
      {
        number: '03',
        title: 'Stage & Production Coordination',
        description:
          'Coordinating staging fabrication, lighting aesthetics and sound partners under clear technical load-in schedules.',
      },
      {
        number: '04',
        title: 'Branding & Visual Presentation',
        description:
          'Organising entrance arches, backdrops, wayfinding signage and focal stage graphics for cohesive guest orientation.',
      },
      {
        number: '05',
        title: 'Permission & Liaison Assistance',
        description:
          'Coordinating administrative documentation timelines and venue compliance checks ahead of live setup.',
      },
      {
        number: '06',
        title: 'Guest Hospitality & Execution',
        description:
          'Managing check-in desks, speaker movement, safety checks and live show calling until guest departure.',
      },
    ],
  },
  process: {
    eyebrow: '(EXECUTION SEQUENCE)',
    headingLines: ['FROM IDEA', 'TO APPLAUSE.'],
    lead: 'Five practical coordination steps built around clarity, quality, safety and timely delivery.',
    stages: [
      {
        step: '01',
        title: 'Understand the Brief',
        description:
          'Review event goals, audience profile, target dates and practical constraints.',
      },
      {
        step: '02',
        title: 'Shape the Concept',
        description: 'Develop stage mood, visual look and experiential flow tailored to guests.',
      },
      {
        step: '03',
        title: 'Plan the Details',
        description: 'Structure venue requirements, budgets, vendor briefs and compliance steps.',
      },
      {
        step: '04',
        title: 'Bring It Together',
        description: 'Coordinate fabrication, branding assets, staging setup and pre-show checks.',
      },
      {
        step: '05',
        title: 'Deliver the Experience',
        description: 'Supervise on-ground transitions, live timing and safety until event close.',
      },
    ],
  },
  contact: {
    eyebrow: '(START PLANNING)',
    headingLines: ["LET'S MAKE", 'IT HAPPEN.'],
    copy: 'Planning a corporate event, product launch or live experience? Tell us what you have in mind.',
    ctaLabel: 'Discuss Your Event',
    serviceId: 'SRV-01',
  },
  related: {
    eyebrow: '(COMPLEMENTARY SERVICES)',
    heading: 'MORE WAYS WE CAN HELP',
    backLabel: 'Back to All Services',
    items: [
      {
        id: 'SRV-02',
        slug: 'exhibitions-trade-shows-conferences',
        title: 'Exhibitions, Trade Shows & Conferences',
        reason:
          'Pair live summits with custom stall architecture, sponsor pavilions and directional trade-show signage.',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason:
          'Extend product launches into public interactive installations, roadshows and hands-on consumer engagement.',
      },
      {
        id: 'SRV-06',
        slug: 'sports-entertainment',
        title: 'Sports & Entertainment',
        reason:
          'Coordinate concert programming, cultural evenings and large public-crowd entertainment formats.',
      },
    ],
  },
};
