import { SERVICE_CATEGORIES } from '@/data/services';
import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

const SRV_03 = SERVICE_CATEGORIES.find((item) => item.id === 'SRV-03')!;

/**
 * Grounded content configuration for SRV-03: Experiential Marketing & Brand Activations
 * (`/services/experiential-marketing-brand-activations`).
 * Strictly bound to documented capabilities from `THE HYPE CO..docx` and `src/data/services.ts`.
 * Excludes undocumented AR/VR, digital analytics, sampling stats, client names, or signage-flagged stock imagery.
 */
export const EXPERIENTIAL_CONTENT: ServiceDetailPageConfig = {
  serviceId: SRV_03.id,
  slug: SRV_03.slug,
  motionNamespace: 'experiential-detail',
  hero: {
    eyebrow: '(SERVICE 03 — EXPERIENTIAL MARKETING & BRAND ACTIVATIONS)',
    canonicalTitle: SRV_03.title,
    headlineLines: ["DON'T JUST", 'BE SEEN.'],
    pills: ['Brand Experiences', 'Audience Engagement', 'Activations'],
    supportingCopy:
      'Be experienced. Bringing brands and audiences together through grounded promotional activations, product zones and participatory live spaces.',
    backLinkLabel: 'Back to All Services',
    illustrationDisclosure:
      'Conceptual brand-experience hub diagram illustrated in-house. Depicts spatial touchpoint relationships, not a completed client campaign or campaign outcome.',
  },
  intro: {
    eyebrow: '(SHARED BRAND PRESENCE)',
    asideLabel: 'Service 03 · Brand Activations',
    asideDetail:
      'Built around creative concept planning, branded production coordination and attentive on-ground supervision.',
    headingLines: ['MAKE THE', 'CONNECTION.'],
    paragraphs: [
      'A brand experience creates an opportunity for people to interact with a message, product or idea in person rather than scrolling past it.',
      'We bring creative planning, relevant production and on-ground coordination together around the practical goals and venue conditions of each activation.',
    ],
    scopeTags: [
      'Brand Activations',
      'Experiential Installations',
      'Consumer Engagement',
      'Promotional Activities',
      'Roadshows',
      'Product Experiences',
      'Interactive Spaces',
      'On-Ground Execution',
    ],
  },
  categories: {
    eyebrow: '(ACTIVATION FORMATS)',
    headingLines: ['EXPERIENCES', 'THAT ENGAGE.'],
    lead: 'Each brief balances venue footprint, brand tone and audience comfort differently. Explore the six documented formats we coordinate.',
    items: [
      {
        id: 'brand-activations',
        number: '01',
        title: 'Brand Activations',
        summary:
          'Focused promotional experiences built around a clear campaign objective, visual hook and local audience.',
        coordinationFocus:
          'Translating brand messaging into inviting physical activity zones, welcome backdrops and smooth on-ground crew execution.',
        examples: [
          'Launch activations',
          'Mall & venue zones',
          'Branded activity kiosks',
          'Live brand storytelling',
        ],
      },
      {
        id: 'experiential-installations',
        number: '02',
        title: 'Experiential Installations',
        summary:
          'Physical experience environments shaped around tactile graphics, lighting mood and clear spatial identity.',
        coordinationFocus:
          'Coordinating custom carpentry, printed brand surfaces and safe structural finishes tailored to public event footprints.',
        examples: [
          'Walk-in photo spots',
          'Branded arch installations',
          'Sensory showcase corners',
          'Custom prop builds',
        ],
      },
      {
        id: 'consumer-engagement',
        number: '03',
        title: 'Consumer Engagement',
        summary:
          'Participatory public-facing activities hosted directly where everyday audiences naturally gather.',
        coordinationFocus:
          'Structuring queue discipline, trained promoter briefings and accessible participation mechanics suited to live crowds.',
        examples: [
          'Hosted engagement desks',
          'Crowd-friendly games',
          'Audience Q&A zones',
          'Guided booth activities',
        ],
      },
      {
        id: 'product-experiences',
        number: '04',
        title: 'Product Experiences',
        summary:
          'Structured environments giving visitors time to see, handle and understand a featured product or offering.',
        coordinationFocus:
          'Designing intuitive product plinths, lighting highlights and calm demonstration tables supported by knowledgeable staff.',
        examples: [
          'Hands-on demo tables',
          'Product feature showcases',
          'Guided showcase walks',
          'Comparison counters',
        ],
      },
      {
        id: 'roadshows-promotions',
        number: '05',
        title: 'Roadshows & Promotions',
        summary:
          'Multi-stop promotional activities coordinated smoothly across local venues and public hubs.',
        coordinationFocus:
          'Planning transportable branding fixtures, schedule handovers, site liaison and consistent setup quality from stop to stop.',
        examples: [
          'Multi-venue rollouts',
          'Portable branding setups',
          'Local promotional stops',
          'Crew schedule coordination',
        ],
      },
      {
        id: 'interactive-brand-spaces',
        number: '06',
        title: 'Interactive Brand Spaces',
        summary:
          'Experience environments pairing clear visual presentation with inviting conversation and floor flow.',
        coordinationFocus:
          'Integrating signage, ambient lighting and open seating or demo pockets so guests feel welcomed across every touchpoint.',
        examples: [
          'Open lounge footprints',
          'Signage & narrative walls',
          'Coordinated hosting desks',
          'Flexible event overlays',
        ],
      },
    ],
  },
  gallery: {
    eyebrow: '(EXPERIENCE IN FOCUS)',
    headingLines: ['INVITE PEOPLE', 'INTO THE IDEA.'],
    lead: 'Participation, interaction and a considered environment turn a message into something people can explore.',
    disclosure:
      'Illustrative licensed stock photography and footage. These scenes are not completed The Hype Co. projects; no pictured organisation, person or venue endorsement is implied.',
    tiles: [
      {
        id: 'photo-0',
        layoutRole: 'wide',
        upgradedPhotoId: 'PHOTO-PARTICIPATION',
        alt: 'Participants exploring an interactive VR experience.',
        caption: 'Illustrative stock — Participants exploring an interactive VR experience.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-1',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-NETWORKING',
        alt: 'An audience gathered for a conference presentation.',
        caption: 'Illustrative stock — An audience gathered for a conference presentation.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-2',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-SEMINAR',
        alt: 'A participant taking notes during a group experience.',
        caption: 'Illustrative stock — A participant taking notes during a group experience.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'photo-3',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-EXHIBITION-HALL',
        alt: 'Visitors exploring display environments in an exhibition hall.',
        caption:
          'Illustrative stock — Visitors exploring display environments in an exhibition hall.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'clip-0',
        layoutRole: 'feature',
        videoId: 'VID-17',
        useVideoPlayer: true,
        alt: 'Participants responding to a shared interactive experience.',
        caption:
          'Illustrative stock footage — Participants responding to a shared interactive experience.',
        aspectLabel: '16:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(ACTIVATION EXECUTION)',
    headingLines: ['EVERY TOUCHPOINT', 'MATTERS.'],
    lead: 'End-to-end coordination across creative direction, branding fabrication and steady on-ground crew management.',
    items: [
      {
        number: '01',
        title: 'Creative Concept Development',
        description:
          'Framing relevant themes, visitor flow ideas and clear visual cues aligned with your brand brief.',
      },
      {
        number: '02',
        title: 'Promotional Space Design',
        description:
          'Arranging entry sightlines, demo counters and open activity footprints to fit real venue clearances.',
      },
      {
        number: '03',
        title: 'Branding & Visual Production',
        description:
          'Coordinating fabricated backdrops, dimensional emblems, fascia graphics and clean on-site finishes.',
      },
      {
        number: '04',
        title: 'Prop & Production Support',
        description:
          'Sourcing bespoke display pieces, printed collateral frames and lighting highlights with specialist vendors.',
      },
      {
        number: '05',
        title: 'Promoter & Host Briefing',
        description:
          'Aligning on-ground staff roles, talking points, crowd courtesy and transition timing before doors open.',
      },
      {
        number: '06',
        title: 'On-Ground Supervision',
        description:
          'Managing setup inspections, safety checks, maintenance and pack-down discipline across active hours.',
      },
    ],
  },
  process: {
    eyebrow: '(ACTIVATION WORKFLOW)',
    headingLines: ['FROM BRIEF TO', 'BRAND EXPERIENCE.'],
    lead: 'Five practical stages keeping brand voice, production readiness and venue execution aligned.',
    variant: 'ribbon',
    stages: [
      {
        step: '01',
        title: 'Understand the Brand',
        description: 'Discuss the message, target audience, venues and practical timeline.',
      },
      {
        step: '02',
        title: 'Shape the Experience',
        description: 'Develop an approachable creative theme around your activation brief.',
      },
      {
        step: '03',
        title: 'Plan the Touchpoints',
        description: 'Define visual elements, interaction stations and staffing flow cleanly.',
      },
      {
        step: '04',
        title: 'Bring It Together',
        description: 'Coordinate fabrication, print quality, logistics and venue readiness.',
      },
      {
        step: '05',
        title: 'Activate the Experience',
        description: 'Supervise live public flow, hospitality and safe site close.',
      },
    ],
  },
  contact: {
    eyebrow: '(PLAN AN ACTIVATION)',
    headingLines: ["LET'S ACTIVATE", 'YOUR BRAND.'],
    copy: 'Planning a brand activation, promotional roadshow or experiential zone? Share your brief and target dates.',
    ctaLabel: 'Discuss Your Activation',
    serviceId: 'SRV-03',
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
          'Anchor brand activations inside corporate product launches, milestone gatherings and public live programmes.',
      },
      {
        id: 'SRV-02',
        slug: 'exhibitions-trade-shows-conferences',
        title: 'Exhibitions, Trade Shows & Conferences',
        reason:
          'Pair participatory activation zones with custom or modular exhibition booths across trade fair floors.',
      },
      {
        id: 'SRV-07',
        slug: 'digital-integrated-communication',
        title: 'Digital & Integrated Communication',
        reason:
          'Align event signage, stage LED visuals and cohesive on-ground brand presentation across launch campaigns.',
      },
    ],
  },
};
