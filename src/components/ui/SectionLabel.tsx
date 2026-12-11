import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface SectionLabelProps {
  children: ReactNode;
  index?: string;
  tone?: 'default' | 'accent' | 'inverse';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<SectionLabelProps['tone']>, string> = {
  default: 'text-[var(--color-text-primary)]',
  accent: 'text-[var(--color-brand-primary)]',
  inverse: 'text-[var(--color-text-inverse)]',
};

/**
 * Uppercase editorial eyebrow/section marker aligned with the typography token scale.
 */
export function SectionLabel({ children, index, tone = 'default', className }: SectionLabelProps) {
  return (
    <div className={cn('type-label inline-flex items-center gap-2', TONE_CLASSES[tone], className)}>
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full bg-[var(--color-brand-primary)]"
      />
      {index ? <span className="opacity-65">{index}</span> : null}
      <span>{children}</span>
    </div>
  );
}
