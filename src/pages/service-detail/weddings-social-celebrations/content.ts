import type { ServiceDetailPageConfig } from '../types/serviceDetail.types';
export const CONTENT: ServiceDetailPageConfig = {
  serviceId: 'SRV-05',
  slug: 'weddings-social-celebrations',
  motionNamespace: 'weddings-detail',
  hero: {
    eyebrow: '(05 — WEDDINGS & SOCIAL CELEBRATIONS)',
    canonicalTitle: 'Weddings & Social Celebrations',
    headlineLines: ['MOMENTS MADE', 'TO LAST.'],
    pills: ['Weddings', 'Celebrations', 'Experiences'],
    supportingCopy: 'Thoughtfully designed celebrations. Beautifully coordinated experiences.',
    backLinkLabel: 'Back to All Services',
    media: {
      videoId: 'VID-12',
      videoVariant: 'alternate',
      alt: 'Indian wedding stage decorated with gold details and floral garlands',
      disclosure:
        'Illustrative licensed stock footage. Not a completed The Hype Co. project or an endorsement.',
    },
  },
  intro: {
    eyebrow: '(THE PURPOSE)',
    asideLabel: 'Weddings & Social',
    asideDetail: 'Concept, design and execution shaped around your brief.',
    headingLines: ['EVERY CELEBRATION', 'TELLS A STORY.'],
    paragraphs: [
      'Every celebration begins with a vision: the people, traditions and atmosphere you want to bring together.',
      'From creative concepts and visual details to planning and on-ground coordination, The Hype Co. connects the elements of a celebration into one considered experience.',
    ],
    scopeTags: [
      'Wedding Celebrations',
      'Social Celebrations',
      'Creative Concepts',
      'Design & Production',
      'On-Ground Coordination',
    ],
    media: {
      upgradedPhotoId: 'PHOTO-WEDDING-MANDAP',
      caption: 'Illustrative licensed stock photography, not client project work.',
    },
  },
  categories: {
    eyebrow: '(SERVICE FORMATS)',
    headingLines: ['MADE FOR', 'YOUR MOMENT.'],
    lead: 'Celebration formats and coordination disciplines shaped around the occasion and the agreed brief.',
    items: [
      {
        id: 'wedding-celebrations',
        number: '01',
        title: 'Wedding Celebrations',
        summary: 'A considered setting for the occasion and the people coming together.',
        coordinationFocus:
          'Bring the concept, visual direction and on-ground plan together around the wedding brief.',
        examples: ['Celebration concept', 'Visual presentation', 'Event coordination'],
      },
      {
        id: 'social-celebrations',
        number: '02',
        title: 'Social Celebrations',
        summary: 'Personal gatherings with their own atmosphere and priorities.',
        coordinationFocus:
          'Shape the setting and execution plan around the type of social occasion agreed with you.',
        examples: ['Occasion planning', 'Guest setting', 'Programme coordination'],
      },
      {
        id: 'celebration-design',
        number: '03',
        title: 'Celebration Design',
        summary: 'Creative concepts and visual details that feel part of one idea.',
        coordinationFocus:
          'Coordinate the design brief, presentation and production requirements without separating the look from the practical plan.',
        examples: ['Creative concepts', 'Decor direction', 'Stage presentation'],
      },
      {
        id: 'celebration-production',
        number: '04',
        title: 'Production & Coordination',
        summary: 'The practical detail behind a setting that is ready for guests.',
        coordinationFocus:
          'Align the agreed setup requirements and on-ground activity with the venue and production teams.',
        examples: ['Production planning', 'Setup coordination', 'On-ground execution'],
      },
    ],
  },
  gallery: {
    eyebrow: '(EXPERIENCE IN FOCUS)',
    headingLines: ['CELEBRATIONS', 'IN MOTION.'],
    lead: 'Ceremony settings, reception details and a glimpse of the preparation behind them.',
    disclosure:
      'Licensed stock imagery and footage illustrate service contexts. They are not The Hype Co. portfolio projects; no pictured venue, person or brand endorsement is implied.',
    tiles: [
      {
        id: 'indian-stage',
        layoutRole: 'wide',
        imageId: 'IMG-03',
        alt: 'Golden columns and floral garlands on an Indian wedding stage',
        caption: 'Illustrative wedding stage — gold details and floral garlands.',
        aspectLabel: '3:2',
      },
      {
        id: 'mandap',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-WEDDING-MANDAP',
        alt: 'Indian mandap decorated with hanging floral garlands',
        caption: 'Illustrative ceremony setting — an Indian floral mandap.',
        aspectLabel: '2:3',
      },
      {
        id: 'wedding-stage-film',
        layoutRole: 'feature',
        videoId: 'VID-12',
        videoVariant: 'alternate',
        useVideoPlayer: true,
        alt: 'Floral and gold details on an Indian wedding stage',
        caption:
          'Illustrative wedding-stage film; the same licensed footage also introduces this page.',
        aspectLabel: '16:9',
      },
      {
        id: 'reception-detail',
        layoutRole: 'supporting',
        upgradedPhotoId: 'PHOTO-WEDDING-FLORALS',
        alt: 'Wedding reception table with colorful floral centerpieces and glassware',
        caption: 'Illustrative finished reception table — floral detail and glassware.',
        aspectLabel: '2:3',
      },
      {
        id: 'table-setting',
        layoutRole: 'feature',
        upgradedPhotoId: 'PHOTO-WEDDING-TABLE',
        alt: 'Finished wedding table setting with floral arrangements and pastel details',
        caption: 'Illustrative finished table setting — flowers and place settings.',
        aspectLabel: '2:3',
      },
      {
        id: 'preparation',
        layoutRole: 'tall',
        upgradedPhotoId: 'PHOTO-WEDDING-PREP',
        alt: 'A decorator arranging flowers beneath a chandelier during wedding preparation',
        caption: 'Illustrative preparation — a decorator arranging flowers before the event.',
        aspectLabel: '2:3',
      },
      {
        id: 'banquet',
        layoutRole: 'wide',
        upgradedPhotoId: 'PHOTO-BANQUET',
        alt: 'Outdoor banquet tables with glassware, candles and warm decorative lighting',
        caption: 'Illustrative social celebration setting — an outdoor banquet.',
        aspectLabel: '4:5',
      },
      {
        id: 'social-film',
        layoutRole: 'supporting',
        videoId: 'VID-03',
        useVideoPlayer: true,
        autoPlay: false,
        alt: 'Guests and table settings at an evening gala celebration',
        caption: 'Illustrative social celebration footage. Select Play clip to watch.',
        aspectLabel: '16:9',
      },
    ],
  },
  capabilities: {
    eyebrow: '(COORDINATED DETAILS)',
    headingLines: ['BEAUTY IN', 'EVERY DETAIL.'],
    lead: 'Practical coordination disciplines, agreed to suit the scope of your event.',
    items: [
      {
        number: '01',
        title: 'Creative Concepts',
        description:
          'Connect the occasion, visual direction and practical brief in one considered concept.',
      },
      {
        number: '02',
        title: 'Design Coordination',
        description:
          'Bring the agreed decor direction and presentation details into a coherent setting.',
      },
      {
        number: '03',
        title: 'Production Planning',
        description:
          'Translate the creative brief into coordinated preparation and setup requirements.',
      },
      {
        number: '04',
        title: 'Experience Planning',
        description: 'Consider how the setting and programme support the people attending.',
      },
      {
        number: '05',
        title: 'Detail Coordination',
        description:
          'Keep the agreed visual, venue and production details connected through preparation.',
      },
      {
        number: '06',
        title: 'On-Ground Execution',
        description: 'Coordinate setup readiness and live activity with the agreed event teams.',
      },
    ],
  },
  process: {
    eyebrow: '(EXECUTION PROCESS)',
    headingLines: ['FROM FIRST IDEA', 'TO FINAL CELEBRATION.'],
    lead: 'A clear sequence from the first conversation to on-ground delivery.',
    variant: 'ribbon',
    stages: [
      {
        step: '01',
        title: 'Understand the Vision',
        description: 'Discuss the occasion, priorities and practical event brief.',
        photoId: 'PHOTO-WEDDING-TABLE',
      },
      {
        step: '02',
        title: 'Shape the Celebration',
        description: 'Connect the concept and visual direction with the setting.',
        photoId: 'PHOTO-WEDDING-MANDAP',
      },
      {
        step: '03',
        title: 'Coordinate the Details',
        description: 'Align the agreed design and production requirements.',
        photoId: 'PHOTO-WEDDING-FLORALS',
      },
      {
        step: '04',
        title: 'Prepare the Experience',
        description: 'Coordinate preparation and check the setting before guests arrive.',
        photoId: 'PHOTO-WEDDING-PREP',
      },
      {
        step: '05',
        title: 'Bring It Together',
        description: 'Coordinate the live occasion and its planned transitions.',
        photoId: 'PHOTO-BANQUET',
      },
    ],
  },
  contact: {
    eyebrow: '(YOUR NEXT BRIEF)',
    headingLines: ['LET’S CELEBRATE', 'SOMETHING.'],
    copy: 'Planning a wedding or a special celebration? Share your ideas and event requirements with us.',
    ctaLabel: 'Plan Your Celebration',
    serviceId: 'SRV-05',
  },
  related: {
    eyebrow: '(CONNECTED SERVICES)',
    heading: 'Explore the possibilities.',
    backLabel: 'All Services',
    items: [
      {
        id: 'SRV-01',
        slug: 'events-live-experiences',
        title: 'Events & Live Experiences',
        reason: 'Explore coordinated planning and production for live occasions.',
        photoId: 'PHOTO-CONF-HALL',
      },
      {
        id: 'SRV-03',
        slug: 'experiential-marketing-brand-activations',
        title: 'Experiential Marketing & Brand Activations',
        reason: 'Bring people into an audience-focused experience.',
        photoId: 'PHOTO-PARTICIPATION',
      },
    ],
  },
};
