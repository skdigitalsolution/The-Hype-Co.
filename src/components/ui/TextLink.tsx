import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import { ArrowIcon } from './ArrowIcon';

export interface TextLinkProps {
  children: ReactNode;
  to?: string;
  href?: string;
  external?: boolean;
  showArrow?: boolean;
  underline?: boolean;
  className?: string;
}

/**
 * Accessible inline and editorial link primitive supporting internal routes
 * and external URLs without imposing generic browser defaults.
 */
export function TextLink({
  children,
  to,
  href,
  external = false,
  showArrow = false,
  underline = true,
  className,
}: TextLinkProps) {
  const sharedClasses = cn(
    'group type-button inline-flex max-w-full flex-wrap items-center gap-1.5 text-current break-words transition-surface hover:text-[var(--color-brand-primary)]',
    underline && 'underline decoration-1 underline-offset-4',
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowIcon
          direction="up-right"
          size="sm"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={sharedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href ?? '#'}
      className={sharedClasses}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}
