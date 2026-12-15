import { useState } from 'react';
import { COMPANY_CONFIG } from '@/config/company';
import { BRAND_LOGO } from '@/data/assets';
import { cn } from '@/utils/cn';

interface BrandLockupProps {
  /** Use header sizing in the persistent top navigation bar, or default sizing elsewhere. */
  size?: 'nav' | 'md';
  /** Select ink treatment for cream/blush light surfaces vs dark backgrounds. */
  tone?: 'dark-on-light' | 'light-on-dark';
  /** Mark this lockup as the GSAP preloader docking target when mounted in the header. */
  dockTarget?: boolean;
  /** Decorative presentation when wrapped inside an already labeled link or landmark. */
  decorative?: boolean;
  className?: string;
}

/**
 * Shared brand identity lockup: original transparent orange H emblem
 * with exact "The Hype Co." typography centered directly underneath.
 */
export function BrandLockup({
  size = 'nav',
  tone = 'dark-on-light',
  dockTarget = false,
  decorative = false,
  className,
}: BrandLockupProps) {
  const [emblemFailed, setEmblemFailed] = useState(false);

  return (
    <span
      className={cn(
        'hype-brand-lockup',
        `hype-brand-lockup--${size}`,
        `hype-brand-lockup--${tone}`,
        className,
      )}
      {...(dockTarget ? { 'data-brand-dock-target': '' } : {})}
      aria-hidden={decorative || undefined}
    >
      <span className="hype-brand-lockup-emblem">
        {emblemFailed ? (
          <span className="hype-brand-lockup-fallback" aria-hidden="true">
            <span>H</span>
          </span>
        ) : (
          <img
            src={BRAND_LOGO.emblem.url}
            width={BRAND_LOGO.emblem.width}
            height={BRAND_LOGO.emblem.height}
            alt={decorative ? '' : COMPANY_CONFIG.legalTitle}
            decoding="async"
            onError={() => setEmblemFailed(true)}
            className="hype-brand-lockup-img"
          />
        )}
      </span>
      <span className="hype-brand-lockup-name">{COMPANY_CONFIG.legalTitle}</span>
    </span>
  );
}
