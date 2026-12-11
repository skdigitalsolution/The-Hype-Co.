import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { ArrowIcon, type ArrowDirection } from './ArrowIcon';

export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  arrowDirection?: ArrowDirection;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-brand-primary)] text-[var(--color-brand-cream)] border border-[var(--color-brand-primary)] hover:bg-[var(--color-interactive-primary-hover)] hover:border-[var(--color-interactive-primary-hover)]',
  dark: 'bg-[var(--color-brand-black)] text-[var(--color-brand-cream)] border border-[var(--color-brand-black)] hover:bg-[var(--color-brand-primary)] hover:border-[var(--color-brand-primary)]',
  outline:
    'bg-transparent text-[var(--color-text-primary)] border border-[var(--color-brand-black)] hover:bg-[var(--color-brand-black)] hover:text-[var(--color-brand-cream)]',
  text: 'bg-transparent text-[var(--color-text-primary)] border border-transparent hover:text-[var(--color-brand-primary)] px-0 py-1 rounded-none',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[0.875rem] gap-2',
  md: 'px-5 py-2.5 text-[0.95rem] gap-3',
  lg: 'px-6 py-3 text-[1rem] gap-3.5',
};

const BADGE_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--color-brand-black)] text-[var(--color-brand-cream)]',
  dark: 'bg-[var(--color-brand-primary)] text-[var(--color-brand-cream)] group-hover:bg-[var(--color-brand-black)]',
  outline:
    'bg-[var(--color-brand-primary)] text-[var(--color-brand-cream)] group-hover:bg-[var(--color-brand-cream)] group-hover:text-[var(--color-brand-black)]',
  text: 'bg-transparent text-current',
};

/**
 * Reusable semantic button primitive matching Two26 Studio's pill proportions,
 * dark/orange contrast hierarchy, and accessible keyboard focus states.
 * Magnetic cursor physics are deferred to dedicated interaction phases.
 */
export function Button({
  type = 'button',
  variant = 'dark',
  size = 'md',
  showArrow = true,
  arrowDirection = 'up-right',
  className,
  children,
  ...rest
}: ButtonProps) {
  const isTextVariant = variant === 'text';

  return (
    <button
      type={type}
      className={cn(
        'group type-button inline-flex items-center justify-center rounded-full font-medium cursor-pointer transition-surface disabled:opacity-45 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        !isTextVariant && SIZE_CLASSES[size],
        isTextVariant && 'gap-2',
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {showArrow ? (
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
            isTextVariant ? 'h-5 w-5' : 'h-7 w-7',
            BADGE_CLASSES[variant],
          )}
        >
          <ArrowIcon direction={arrowDirection} size="sm" />
        </span>
      ) : null}
    </button>
  );
}
