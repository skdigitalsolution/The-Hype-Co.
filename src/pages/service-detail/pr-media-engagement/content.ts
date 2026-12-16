import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';

/** Proposed copy grounded in the client letter's concept/design/production/execution scope. */
export const CONTENT: ServiceDetailPageConfig = {
  serviceId: 'SRV-08',
  slug: 'pr-media-engagement',
  motionNamespace: 'pr-media-detail',
  hero: {
    eyebrow: '(08 — PR & MEDIA ENGAGEMENT)',
    canonicalTitle: 'PR & Media Engagement',
    headlineLines: ['MAKE YOUR', 'MESSAGE HEARD.'],
    pills: ['PR', 'Media', 'Engagement'],
    supportingCopy:
      'Creative planning and coordinated event production for a clear message and a considered conversation.',
    backLinkLabel: 'Back to All Services',
    media: {
      videoId: 'VID-15',
      alt: 'A spokesperson answering questions while reporters hold microphones and a photographer records the interaction',
      disclosure:
        'Illustrative Pexels stock footage by Werner Pfennig. Not a completed The Hype Co. event, client spokesperson or media partnership. Silent visual study; no spoken message is conveyed.',
    },
  },
  intro: {
    eyebrow: '(THE PURPOSE)',
    asideLabel: 'PR & Media Engagement',
    asideDetail: 'Concept, design and on-ground execution, shaped around the agreed brief.',
    headingLines: ['EVERY MESSAGE', 'MATTERS.'],
    paragraphs: [
      'A clear message deserves a setting that helps people listen. The presentation, the space and the sequence of an occasion all shape the conversation.',
      'The Hype Co. brings its concept, design and production approach to agreed PR and media engagement briefs. We connect the creative direction with the event environment and on-ground execution.',
    ],
    scopeTags: [
      'Creative Concepts',
      'Visual Presentation',
      'Production Coordination',
      'On-Ground Execution',
    ],
    media: {
      upgradedPhotoId: 'PHOTO-PR-INTERVIEW',
      caption:
        'Outdoor interview production — licensed illustrative stock by Luis Quintero. Not a Hype Co. project or team.',
    },
  },
  categories: {
    eyebrow: '(COORDINATION FOCUS)',
    headingLines: ['CONNECT.', 'COMMUNICATE.'],
    lead: 'Four connected disciplines, applied to your agreed communication-event brief.',
    items: [
      {
        id: 'creative-concepts',
        number: '01',
        title: 'Creative Concepts',
        summary: 'Start with the message and the occasion.',
        coordinationFocus:
          'Shape an event concept around the agreed objective, audience and setting.',
        examples: ['Communication brief', 'Audience context', 'Creative direction'],
      },
      {
        id: 'visual-presentation',
        number: '02',
        title: 'Visual Presentation',
        summary: 'Give the conversation a considered setting.',
        coordinationFocus: 'Connect the agreed design direction with the presentation environment.',
        examples: ['Design direction', 'Presentation setting', 'Visual consistency'],
      },
      {
        id: 'production-coordination',
        number: '03',
        title: 'Production Coordination',
        summary: 'Bring the practical details into one plan.',
        coordinationFocus:
          'Coordinate confirmed production requirements with the wider event brief.',
        examples: ['Agreed production scope', 'Presentation requirements', 'Team coordination'],
      },
      {
        id: 'on-ground-execution',
        number: '04',
        title: 'On-Ground Execution',
        summary: 'Carry the agreed plan into the live occasion.',
        coordinationFocus:
          'Bring concept, design and production together through on-ground event coordination.',
        examples: ['Event readiness', 'Agreed sequence', 'On-ground delivery'],
      },
    ],
  },
  gallery: {
    eyebrow: '(CINEMATIC MEDIA STUDY)',
    headingLines: ['IN THE', 'SPOTLIGHT.'],
    lead: 'Interview settings, microphones and camera preparation: a closer look at the environments around a conversation.',
    disclosure:
      'Licensed illustrative stock photography and footage. These scenes are not completed The Hype Co. projects, owned equipment, staff or media partnerships. No pictured person, venue or brand endorsement is implied.',
    tiles: [
      {
        id: 'press-interaction',
        layoutRole: 'wide',
        videoId: 'VID-15',
        useVideoPlayer: true,
        alt: 'A spokesperson speaking to reporters holding unbranded microphones',
        caption:
          'Press interaction — silent illustrative Pexels stock by Werner Pfennig, not a company event.',
        aspectLabel: '16:9',
      },
      {
        id: 'microphone',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-PRESS',
        alt: 'An unbranded microphone in a presentation environment',
        caption: 'Microphone detail — illustrative Unsplash stock by Clint Patterson.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'interview',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-PR-INTERVIEW',
        alt: 'Camera operators recording two seated participants in an outdoor interview',
        caption:
          'Outdoor interview setup — illustrative Pexels stock by Luis Quintero; not our team.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'camera-production',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-PR-CAMERA',
        alt: 'Crew operating a professional camera rig on a filming set',
        caption:
          'Behind the scenes on a filming set — illustrative Pexels stock by Maksim Romashkin. Not owned equipment.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'podium',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-PODIUM',
        alt: 'A lectern prepared on a timber presentation stage',
        caption:
          'Presentation platform — illustrative Unsplash stock by Wesley Tingey; not an interview.',
        aspectLabel: 'source-proportioned',
      },
      {
        id: 'seminar-notes',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-SEMINAR',
        alt: 'Participants taking notes during a professional seminar',
        caption:
          'Listening and note-taking — illustrative seminar stock, not a press briefing or planning meeting.',
        aspectLabel: 'source-proportioned',
      },
    ],
  },
  capabilities: {
    eyebrow: '(COORDINATED DETAILS)',
    headingLines: ['BEHIND EVERY', 'CONVERSATION.'],
    lead: 'Concept-to-execution disciplines, with the scope agreed around your occasion.',
    items: [
      {
        number: '01',
        title: 'The Communication Brief',
        description:
          'Understand the purpose, audience and agreed requirements before shaping the occasion.',
      },
      {
        number: '02',
        title: 'Creative Concept',
        description: 'Develop a considered direction for the message and event setting.',
      },
      {
        number: '03',
        title: 'Presentation Design',
        description:
          'Connect the agreed design with the environment in which the conversation takes place.',
      },
      {
        number: '04',
        title: 'Production Coordination',
        description: 'Bring confirmed production requirements into the event plan.',
      },
      {
        number: '05',
        title: 'Event Preparation',
        description: 'Review the agreed details with the project team ahead of delivery.',
      },
      {
        number: '06',
        title: 'On-Ground Execution',
        description: 'Coordinate the agreed event scope as the occasion comes together.',
      },
    ],
  },
  process: {
    eyebrow: '(EXECUTION PROCESS)',
    headingLines: ['FROM MESSAGE', 'TO MOMENT.'],
    lead: 'A proposed planning sequence for bringing an agreed communication-event brief to life.',
    variant: 'horizon',
    stages: [
      {
        step: '01',
        title: 'Understand the Objective',
        description: 'Discuss the message, audience and agreed communication requirements.',
        photoId: 'PHOTO-SEMINAR',
      },
      {
        step: '02',
        title: 'Shape the Direction',
        description: 'Develop the creative concept and presentation direction.',
        photoId: 'PHOTO-DIGITAL-WORKSPACE',
      },
      {
        step: '03',
        title: 'Coordinate the Details',
        description: 'Connect confirmed design, presentation and production requirements.',
        photoId: 'PHOTO-PR-CAMERA',
      },
      {
        step: '04',
        title: 'Prepare the Platform',
        description: 'Review the agreed event environment and presentation details.',
        photoId: 'PHOTO-PODIUM',
      },
      {
        step: '05',
        title: 'Deliver the Experience',
        description: 'Coordinate the agreed event activities on ground.',
        photoId: 'PHOTO-PR-INTERVIEW',
      },
    ],
  },
  contact: {
    eyebrow: '(YOUR NEXT CONVERSATION)',
    headingLines: ['LET’S START', 'THE CONVERSATION.'],
    copy: 'Planning a communication event? Share your objectives, intended format and requirements with us.',
    ctaLabel: 'Discuss Your Media Experience',
    serviceId: 'SRV-08',
  },
  related: {
    eyebrow: '(CONNECTED SERVICES)',
    heading: 'MORE WAYS TO CONNECT',
    backLabel: 'All Services',
    items: [
      {
        id: 'SRV-07',
        slug: 'digital-integrated-communication',
        title: 'Digital & Integrated Communication',
        reason: 'Connect the event environment with a considered visual direction.',
        photoId: 'PHOTO-DIGITAL-WORKSPACE',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason: 'Shape a physical setting for audience interaction.',
        photoId: 'PHOTO-NETWORKING',
      },
      {
        id: 'SRV-01',
        slug: 'events-live-experiences',
        title: 'Events & Live Experiences',
        reason: 'Bring creative planning and production into a live occasion.',
        photoId: 'PHOTO-CONF-HALL',
      },
    ],
  },
};
