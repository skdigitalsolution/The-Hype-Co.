type PrincipleId = 'creativity' | 'quality' | 'safety' | 'timely-delivery' | 'end-to-end';

interface ExecutionPrinciple {
  id: PrincipleId;
  title: string;
  description: string;
  approval: 'client-review';
}

export const executionPrinciples: readonly ExecutionPrinciple[] = [
  {
    id: 'creativity',
    title: 'Creativity',
    description: 'Fresh thinking that turns ideas into engaging experiences.',
    approval: 'client-review',
  },
  {
    id: 'quality',
    title: 'Quality',
    description: 'Attention to detail at every stage of production.',
    approval: 'client-review',
  },
  {
    id: 'safety',
    title: 'Safety',
    description: 'Responsible planning with safety at the centre of execution.',
    approval: 'client-review',
  },
  {
    id: 'timely-delivery',
    title: 'Timely Delivery',
    description: 'Structured coordination that keeps every stage on schedule.',
    approval: 'client-review',
  },
  {
    id: 'end-to-end',
    title: 'End-to-End Execution',
    description: 'From the initial concept to the final on-ground experience.',
    approval: 'client-review',
  },
];

export type { PrincipleId };
