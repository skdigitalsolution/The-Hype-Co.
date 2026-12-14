import type { UpgradedPhotoId } from '@/types/media';

export interface AboutAudienceItem {
  name: string;
  question: string;
  copy: string;
  detail: string;
  photoId: UpgradedPhotoId;
}

export const audiences: readonly AboutAudienceItem[] = [
  {
    name: 'Companies',
    question: 'What should delegates take away?',
    copy: 'From a conference session to a corporate gathering, the experience starts with a clear purpose. Consider the journey from arrival to the final conversation.',
    detail:
      'A room needs to work for the people in it. Sightlines, stage design and the flow between sessions all shape how a message is received.',
    photoId: 'PHOTO-SEMINAR',
  },
  {
    name: 'Brands',
    question: 'What makes someone stop and join in?',
    copy: 'An exhibition or activation creates a meeting point between a brand and its audience. Give people a reason to pause, explore and take part.',
    detail:
      'Think about what a visitor sees first, how they approach the space and what they can do there. Design and production bring those moments together.',
    photoId: 'PHOTO-CLEAN-BOOTH',
  },
  {
    name: 'Individuals',
    question: 'How should guests feel when they arrive?',
    copy: 'Social celebrations bring people together around a shared occasion. The setting, atmosphere and welcome help make that gathering personal.',
    detail:
      'From the entrance to the stage, each part of the setting contributes to the occasion. Start with the people and the feeling you want to create.',
    photoId: 'PHOTO-BANQUET',
  },
];
export const questions = [
  ['Can the back row see?', 'Check the view from the furthest seat as well as the front.'],
  ['Where will people move?', 'Consider arrivals, busy crossings and clear routes out.'],
  ['What needs to happen first?', 'Work back from opening time to make room for setup and checks.'],
  [
    'Who has the next cue?',
    'Connect the people designing the experience with those delivering it on site.',
  ],
] as const;
