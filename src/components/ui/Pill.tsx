import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';

export type PillVariant = 'nav' | 'dark' | 'orange' | 'blush' | 'sand' | 'outline';

export interface PillProps {
  children: ReactNode;
  variant?: PillVariant;
  tiltDeg?: number;
  to?: string;
  href?: string;
  className?: string;
}

const PILL_VARIANTS: Record<PillVariant, string> = {
  nav: 'bg-[var(--color-brand-cream)] text-[var(--color-brand-black)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-brand-primary)] hover:text-[var(--color-brand-cream)] hover:border-[var(--color-brand-primary)]',
  dark: 'bg-[var(--color-brand-black)] text-[var(--color-brand-cream)] border border-[var(--color-brand-black)]',
  orange:
    'bg-[var(--color-brand-primary)] text-[var(--color-brand-cream)] border border-[var(--color-brand-primary)]',
  blush:
    'bg-[var(--color-brand-blush)] text-[var(--color-brand-black)] border border-[var(--color-border-subtle)]',
  sand: 'bg-[var(--color-brand-cream-secondary)] text-[var(--color-brand-black)] border border-[var(--color-border-subtle)]',
  outline:
    'bg-transparent text-[var(--color-text-primary)] border border-[var(--color-brand-black)] hover:bg-[var(--color-brand-black)] hover:text-[var(--color-brand-cream)]',
};

/**
 * Pill badge/navigation primitive supporting editorial micro-annotations,
 * category tags, and navigation links with optional subtle rotation.
 */
export function Pill({ children, variant = 'nav', tiltDeg, to, href, className }: PillProps) {
  const sharedClasses = cn(
    'type-pill inline-flex items-center justify-center rounded-full px-4 py-1.5 font-medium whitespace-nowrap transition-surface',
    PILL_VARIANTS[variant],
    className,
  );

  const inlineStyle =
    typeof tiltDeg === 'number' && tiltDeg !== 0
      ? { transform: `rotate(${tiltDeg}deg)` }
      : undefined;

  if (to) {
    return (
      <Link to={to} className={sharedClasses} style={inlineStyle}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={sharedClasses} style={inlineStyle}>
        {children}
      </a>
    );
  }

  return (
    <span className={sharedClasses} style={inlineStyle}>
      {children}
    </span>
  );
}
