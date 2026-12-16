import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

const SRV_04 = SERVICE_CATEGORIES.find((item) => item.id === 'SRV-04')!;

/**
 * Grounded provisional content configuration for SRV-04: MICE & Corporate Travel
 * (`/services/mice-corporate-travel`).
 * Strictly constrained to documented company capabilities (`THE HYPE CO..docx` and `src/data/services.ts`).
 * Excludes airline partnerships, IATA accreditation, visa processing, hotel rate guarantees,
 * flight ticketing claims, client company names, or delegate statistics.
 */
export const MICE_CONTENT: ServiceDetailPageConfig = {
  serviceId: SRV_04.id,
  slug: SRV_04.slug,
  motionNamespace: 'mice-detail',
  hero: {
    eyebrow: '(SERVICE 04 — MICE & CORPORATE TRAVEL)',
    canonicalTitle: SRV_04.title,
    headlineLines: ['BUSINESS', 'IN MOTION.'],
    pills: ['Meetings', 'Incentives', 'Conferences', 'Exhibitions'],
    supportingCopy:
      'Bringing business gatherings, professional experiences and corporate travel coordination together.',
    backLinkLabel: 'Back to All Services',
    illustrationDisclosure:
      'Conceptual 3D corporate journey globe studio render. Represents programme and coordination relationships, not an airline route map or completed travel itinerary.',
  },
  intro: {
    eyebrow: '(CORPORATE GATHERINGS)',
    asideLabel: 'Service 04 · MICE & Corporate Travel',
    asideDetail:
      'Structured planning, hospitable guest flow and disciplined on-ground coordination built for business occasions.',
    headingLines: ['BRING BUSINESS', 'TOGETHER.'],
    paragraphs: [
      'A well-coordinated corporate programme brings leadership teams, dealers, partners and guests together without friction around schedules, venues or room readiness.',
      'We approach Meetings, Incentives, Conferences and Exhibitions with practical end-to-end event coordination, pairing clear venue logistics, corporate travel coordination alongside client requirements and attentive on-site execution.',
    ],
    media: {
      upgradedPhotoId: 'PHOTO-CONF-HALL',
      caption: 'Illustrative licensed corporate conference audience photography.',
    },
    scopeTags: [
      'Meetings',
      'Incentives',
      'Conferences',
      'Exhibitions',
      'Corporate Travel Coordination',
      'Dealer Gatherings',
      'Venue Arrangements',
      'On-Ground Execution',
    ],
  },
  categories: {
    eyebrow: '(MICE FORMATS)',
    headingLines: ['FOUR WAYS', 'TO CONNECT.'],
    lead: 'MICE spans focused boardroom meetings through structured dealer incentives, conferences and show-floor exhibitions. Explore each confirmed pillar below.',
    items: [
      {
        id: 'mice-meetings',
        number: 'M',
        title: 'Meetings',
        summary:
          'Focused corporate meetings, annual gatherings and dealer meets structured for clarity and calm room flow.',
        coordinationFocus:
          'Coordinating seating configuration, stage and audio-visual readiness, presentation cueing and welcoming guest reception.',
        examples: [
          'Corporate leadership meetings',
          'Annual company meets',
          'Dealer & partner meets',
          'Executive townhalls',
        ],
      },
      {
        id: 'mice-incentives',
        number: 'I',
        title: 'Incentives',
        summary:
          'Curated business reward gatherings and celebratory corporate programmes honoring teams and channel partners.',
        coordinationFocus:
          'Shaping cohesive gala evenings, awards staging, hospitable arrival touches and reliable group movement timelines.',
        examples: [
          'Channel recognition evenings',
          'Milestone award dinners',
          'Hosted corporate gatherings',
          'Hospitality experience flow',
        ],
      },
      {
        id: 'mice-conferences',
        number: 'C',
        title: 'Conferences',
        summary:
          'Structured multi-session business conferences uniting plenary keynotes, breakout formats and delegate comfort.',
        coordinationFocus:
          'Managing main-hall sightlines, speaker pacing, registration desk readiness, signage wayfinding and schedule handoffs.',
        examples: [
          'Business conferences',
          'Multi-speaker symposiums',
          'Delegate desk support',
          'Plenary hall coordination',
        ],
      },
      {
        id: 'mice-exhibitions',
        number: 'E',
        title: 'Exhibitions',
        summary:
          'Exhibition participation and trade-floor presence coordinated smoothly alongside broader corporate conference schedules.',
        coordinationFocus:
          'Integrating stall branding, compact showcase counters, display visibility and on-site management within corporate events.',
        examples: [
          'Corporate exhibition booths',
          'Trade-floor display zones',
          'Modular conference counters',
          'On-site floor coordination',
        ],
      },
    ],
  },
  gallery: {
    eyebrow: '(EXPERIENCE IN FOCUS)',
    headingLines: ['BUSINESS HAS', 'A HUMAN SIDE.'],
    lead: 'Meeting spaces, delegate conversations and conference environments support the corporate journey above.',
    disclosure:
      'Illustrative licensed stock photography and footage. These scenes are not completed The Hype Co. projects; no pictured organisation, person or venue endorsement is implied.',
    tiles: [
      {
        id: 'photo-0',
        layoutRole: 'wide',
        upgradedPhotoId: 'PHOTO-MEETING-CIRCLE',
        alt: 'An empty meeting room with chairs arranged in a circle.',
        caption: 'Illustrative stock — An empty meeting room with chairs arranged in a circle.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-1',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-CONF-HALL',
        alt: 'Delegates seated for a conference presentation.',
        caption: 'Illustrative stock — Delegates seated for a conference presentation.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-2',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-NETWORKING',
        alt: 'Delegates listening to a conference presentation.',
        caption: 'Illustrative stock — Delegates listening to a conference presentation.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-3',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-CONF-SEATING',
        alt: 'Conference seating and room arrangement.',
        caption: 'Illustrative stock — Conference seating and room arrangement.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'clip-0',
        layoutRole: 'feature',
        videoId: 'VID-16',
        useVideoPlayer: true,
        alt: 'Executives in a focused corporate meeting.',
        caption: 'Illustrative stock footage — Executives in a focused corporate meeting.',
        aspectLabel: '16:9',
      },
      {
        id: 'clip-1',
        layoutRole: 'supporting',
        videoId: 'VID-03',
        useVideoPlayer: true,
        alt: 'Hospitality and an evening gala setting.',
        caption: 'Illustrative stock footage — Hospitality and an evening gala setting.',
        aspectLabel: '16:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(PROGRAMME EXECUTION)',
    headingLines: ['BEYOND THE', 'BOARDROOM.'],
    lead: 'Grounded end-to-end event and travel coordination disciplines structured for corporate teams and visiting delegates.',
    items: [
      {
        number: '01',
        title: 'Programme Planning',
        description:
          'Mapping realistic session schedules, running orders and team responsibilities aligned with your corporate objective.',
      },
      {
        number: '02',
        title: 'Meeting & Conference Coordination',
        description:
          'Structuring plenary staging, keynote cueing, breakout sessions and clean hall circulation for focused participation.',
      },
      {
        number: '03',
        title: 'Venue & Technical Arrangements',
        description:
          'Aligning auditoriums, hall layouts, lighting, sound systems and branded signage for dependable presentation quality.',
      },
      {
        number: '04',
        title: 'Delegate & Guest Hospitality',
        description:
          'Supporting welcome desks, registration orientation, seating coordination and courteous on-site guest assistance.',
      },
      {
        number: '05',
        title: 'Corporate Travel Coordination',
        description:
          'Coordinating group schedule alignment, arrival-to-venue movement planning and event logistics with your appointed teams.',
      },
      {
        number: '06',
        title: 'On-Ground Supervision',
        description:
          'Overseeing pre-event checks, safety readiness, vendor timing and smooth programme closure from start to finish.',
      },
    ],
  },
  process: {
    eyebrow: '(CORPORATE WORKFLOW)',
    headingLines: ['FROM BRIEF TO', 'BUSINESS EXPERIENCE.'],
    lead: 'Five focused coordination stages taking corporate MICE briefs cleanly from initial scoping through active on-ground delivery.',
    variant: 'ribbon',
    stages: [
      {
        step: '01',
        title: 'Understand the Objective',
        description:
          'Clarify audience profile, business goals, schedule window and operational boundaries.',
      },
      {
        step: '02',
        title: 'Shape the Programme',
        description:
          'Structure meeting formats, conference sessions, stage visual themes and guest touchpoints.',
      },
      {
        step: '03',
        title: 'Coordinate the Details',
        description:
          'Align venue layout, technical requirements, travel timing notes and fabrication cues.',
      },
      {
        step: '04',
        title: 'Prepare the Experience',
        description:
          'Supervise on-site setup, signage checks, AV rehearsals and hospitality desk readiness.',
      },
      {
        step: '05',
        title: 'Deliver the Programme',
        description:
          'Guide live session flow, delegate support and orderly wrap-up through final departure.',
      },
    ],
  },
  contact: {
    eyebrow: '(PLAN YOUR CORPORATE PROGRAMME)',
    headingLines: ["LET'S PLAN YOUR", 'NEXT MOVE.'],
    copy: 'Planning a corporate meeting, conference or business experience? Share your requirements and programme ideas with us.',
    ctaLabel: 'Plan Your MICE Event',
    serviceId: 'SRV-04',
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
          'Expand corporate conferences and dealer meets with high-energy product launches, milestone galas and award evenings.',
      },
      {
        id: 'SRV-02',
        slug: 'exhibitions-trade-shows-conferences',
        title: 'Exhibitions, Trade Shows & Conferences',
        reason:
          'Support trade-show participation with bespoke pavilions, modular stalls and display counters engineered for hall floors.',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason:
          'Add interactive product showcase zones and participatory brand spaces alongside delegate conference areas.',
      },
    ],
  },
};
