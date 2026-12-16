import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

const SRV_02 = SERVICE_CATEGORIES.find((item) => item.id === 'SRV-02')!;

/**
 * Grounded content configuration for SRV-02: Exhibitions, Trade Shows & Conferences (`/services/exhibitions-trade-shows-conferences`).
 * Strictly bound to documented capabilities from `THE HYPE CO..docx` and `The_Hype_Co_Stock_Visual_Asset_Guide (1).docx`.
 * Avoids inventing unverified double-decker capabilities, owned factory premises, or completed client exhibition photos.
 */
export const EXHIBITIONS_CONTENT: ServiceDetailPageConfig = {
  serviceId: SRV_02.id,
  slug: SRV_02.slug,
  motionNamespace: 'exhibitions-detail',
  hero: {
    eyebrow: '(SERVICE 02 — EXHIBITIONS, TRADE SHOWS & CONFERENCES)',
    canonicalTitle: SRV_02.title,
    headlineLines: ['BUILT TO', 'STAND OUT.'],
    pills: ['Design', 'Fabrication', 'Installation'],
    supportingCopy:
      'Custom and modular exhibition stalls, brand pavilions, display counters and show-floor coordination shaped around hall visibility and practical assembly.',
    backLinkLabel: 'Back to All Services',
    illustrationDisclosure:
      'Conceptual axonometric pavilion diagram illustrated in-house. Represents spatial stall layout and zones, not a completed client exhibition or engineering drawing.',
  },
  intro: {
    eyebrow: '(EXHIBITION PRESENCE)',
    asideLabel: 'Service 02 · Exhibition Architecture',
    asideDetail:
      'Coordinated from spatial floor planning and stall fabrication briefs through organizer liaison and on-site installation across trade fairs.',
    headingLines: ['SPACE WITH', 'A PURPOSE.'],
    paragraphs: [
      'A trade fair floor gives your brand only a brief corridor moment to draw a decision-maker inward. Clear sightlines, purposeful product placement and welcoming reception zones turn bare hall space into active business conversation.',
      'We plan, design, fabricate and install custom and modular stalls alongside branded display counters, signage and conference support so technical build details stay disciplined from load-in to dismantling.',
    ],
    scopeTags: [
      'Custom Exhibition Stalls',
      'Modular Systems',
      'Brand Pavilions',
      'Reception Counters',
      'Trade Fair Coordination',
      'Conferences & Seminars',
      'Branding & Signage',
      'On-Site Installation',
    ],
  },
  categories: {
    eyebrow: '(EXHIBITION FORMATS)',
    headingLines: ['STRUCTURES', 'WE DELIVER.'],
    lead: 'Every hall bay imposes unique corner clearances, visitor sightlines and assembly timelines. Explore our six exhibition and trade-show formats.',
    items: [
      {
        id: 'custom-exhibition-stalls',
        number: '01',
        title: 'Custom Exhibition Stalls',
        summary:
          'Bespoke open-bay and corner exhibition booths tailored to product demonstrations and brand identity.',
        coordinationFocus:
          'Translating brand visual guidelines into custom backdrop elevations, lighting accents, meeting zones and cohesive material finishes.',
        examples: [
          'Corner & island bays',
          'Custom feature walls',
          'Product plinths',
          'Private lounge corners',
        ],
      },
      {
        id: 'modular-exhibition-systems',
        number: '02',
        title: 'Modular Exhibition Systems',
        summary:
          'Flexible reconfigurable booth frameworks engineered for efficient transport, multi-city fairs and rapid setup.',
        coordinationFocus:
          'Specifying reusable structural kits and replaceable printed graphic skins suited to repeating domestic trade-show calendars.',
        examples: [
          'Scalable hall booths',
          'Swap-ready graphic frames',
          'Compact storage kits',
          'Multi-show rollouts',
        ],
      },
      {
        id: 'pavilions-reception-counters',
        number: '03',
        title: 'Pavilions & Reception Counters',
        summary:
          'Multi-brand pavilions, welcome counters and interactive information desks built for organized visitor intake.',
        coordinationFocus:
          'Separating high-footfall inquiry counters at aisle edges from deeper consultative zones inside unified pavilion layouts.',
        examples: [
          'Sector pavilions',
          'Front reception desks',
          'Brochure & scan stations',
          'Information kiosks',
        ],
      },
      {
        id: 'trade-fair-conference-coordination',
        number: '04',
        title: 'Trade Fair & Conference Coordination',
        summary:
          'Synchronized exhibitor stall build-up alongside parallel seminar tracks, networking zones and delegate sessions.',
        coordinationFocus:
          'Managing organizer technical submissions, exhibitor badge access, stage signage and smooth schedule transitions across multi-hall programmes.',
        examples: [
          'B2B expo booths',
          'Conference breakout zones',
          'Sponsor exhibition bays',
          'Delegate wayfinding',
        ],
      },
      {
        id: 'display-backlit-signage',
        number: '05',
        title: 'Display, Backlit & Signage Systems',
        summary:
          'High-visibility header fascias, backlit graphic panels and floor directional graphics that anchor corridor legibility.',
        coordinationFocus:
          'Preparing print-ready artwork proportions, balanced surface illumination and crisp directional signage across entrance and stall interiors.',
        examples: [
          'Backlit brand panels',
          'Overhead fascia branding',
          'Directional totems',
          'Product spec graphics',
        ],
      },
      {
        id: 'venue-setup-onsite-logistics',
        number: '06',
        title: 'Venue Setup & On-Site Logistics',
        summary:
          'Hands-on supervision across load-in windows, electrical hookups, carpet laying and structured post-show dismantling.',
        coordinationFocus:
          'Assigning dedicated ground coordinators from hall possession through exhibitor handover so deadlines and finishing checks hold steady.',
        examples: [
          'Hall load-in supervision',
          'Electrical & light placement',
          'Show-day touchups',
          'Clean dismantling',
        ],
      },
    ],
  },
  gallery: {
    eyebrow: '(EXPERIENCE IN FOCUS)',
    headingLines: ['SPACE TO', 'MAKE CONNECTIONS.'],
    lead: 'Real exhibition displays and conference environments complement the conceptual pavilion assembly above.',
    disclosure:
      'Illustrative licensed stock photography and footage. These scenes are not completed The Hype Co. projects; no pictured organisation, person or venue endorsement is implied.',
    tiles: [
      {
        id: 'photo-0',
        layoutRole: 'wide',
        upgradedPhotoId: 'PHOTO-EXHIBITION-HALL',
        alt: 'Modular displays and visitors inside a real exhibition hall.',
        caption:
          'Illustrative stock — Modular displays and visitors inside a real exhibition hall.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-1',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-CONF-SEATING',
        alt: 'Seating and circulation in a conference setting.',
        caption: 'Illustrative stock — Seating and circulation in a conference setting.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-2',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-NETWORKING',
        alt: 'Delegates seated in a bright conference hall.',
        caption: 'Illustrative stock — Delegates seated in a bright conference hall.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-3',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-STAGE-RIG',
        alt: 'Lighting and production detail supporting a presentation environment.',
        caption:
          'Illustrative stock — Lighting and production detail supporting a presentation environment.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'clip-0',
        layoutRole: 'feature',
        videoId: 'VID-16',
        useVideoPlayer: true,
        alt: 'A corporate meeting, illustrating the conference side of this service.',
        caption:
          'Illustrative stock footage — A corporate meeting, illustrating the conference side of this service.',
        aspectLabel: '16:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(TECHNICAL EXECUTION)',
    headingLines: ['EVERY DETAIL', 'ON DISPLAY.'],
    lead: 'Practical design coordination, fabrication partner management and disciplined floor installation under strict hall possession hours.',
    items: [
      {
        number: '01',
        title: 'Space Planning & Flow',
        description:
          'Mapping open aisle entry points, traffic circulation and sightline hierarchy based on your assigned floor bay.',
      },
      {
        number: '02',
        title: 'Fabrication & Production Coordination',
        description:
          'Briefing specialist fabrication partners across carpentry, modular aluminum, graphic printing and lighting assembly.',
      },
      {
        number: '03',
        title: 'Graphic Sizing & Signage Setup',
        description:
          'Aligning fascia panels, backlit vinyl prints, wall messaging and wayfinding graphics for uniform corridor visibility.',
      },
      {
        number: '04',
        title: 'Hall Organizer Liaison',
        description:
          'Tracking exhibition manual drawings, power load requests and contractor pass timelines ahead of hall entry.',
      },
      {
        number: '05',
        title: 'Lighting & Finish Supervision',
        description:
          'Checking display spotlight angles, surface clean-up, seam alignment and concealed cabling prior to exhibitor handover.',
      },
      {
        number: '06',
        title: 'Dismantling & Clearance',
        description:
          'Supervising orderly pack-down, reusable modular recovery and timely bay clearance when exhibition hours conclude.',
      },
    ],
  },
  process: {
    eyebrow: '(EXHIBITION WORKFLOW)',
    headingLines: ['FROM CONCEPT', 'TO SHOW FLOOR.'],
    lead: 'Five focused coordination milestones taking your exhibition brief from stall concept through on-ground handover.',
    variant: 'architectural',
    stages: [
      {
        step: '01',
        title: 'Understand the Brief',
        description:
          'Review hall dimensions, booth openness, display goals and exhibitor schedules.',
      },
      {
        step: '02',
        title: 'Concept & Stall Layout',
        description:
          'Define booth zoning, structural mood, counter placement and branding surfaces.',
      },
      {
        step: '03',
        title: 'Production & Print Prep',
        description:
          'Coordinate fabrication drawings, material specs, graphic proofs and hall submissions.',
      },
      {
        step: '04',
        title: 'On-Site Fabrication & Fit-Out',
        description:
          'Erect structure, fit backlit graphics, mount reception counters and align lighting.',
      },
      {
        step: '05',
        title: 'Bring the Space to Life',
        description:
          'Inspect final finishes, hand over ready floor space and stay available through close.',
      },
    ],
  },
  contact: {
    eyebrow: '(PLAN YOUR EXHIBITION)',
    headingLines: ["LET'S BUILD", 'SOMETHING.'],
    copy: 'Preparing for an upcoming exhibition, trade fair or conference pavilion? Share your stall dimensions and dates.',
    ctaLabel: 'Discuss Your Exhibition',
    serviceId: 'SRV-02',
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
          'Combine exhibition floor presence with keynote conferences, dealer conventions and structured launch programmes.',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason:
          'Turn static exhibition footfall into hands-on product trials, interactive installations and live visitor engagement.',
      },
      {
        id: 'SRV-04',
        slug: 'mice-corporate-travel',
        title: 'MICE & Corporate Travel',
        reason:
          'Coordinate conference delegate stays, dealer itineraries and executive travel alongside your exhibition presence.',
      },
    ],
  },
};
