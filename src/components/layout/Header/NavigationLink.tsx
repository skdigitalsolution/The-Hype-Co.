import { useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { DrawSVGPlugin, gsap, useGSAP } from '@/animations/core/gsap';
import { MOTION_DURATION } from '@/animations/presets/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { NavigationItem } from '@/types/navigation';
import { cn } from '@/utils/cn';

interface NavigationLinkProps {
  item: NavigationItem;
  className?: string;
}

/**
 * Desktop navigation pill featuring Two26 Studio's DrawSVG fill choreography:
 * ~0.5s forward orange stroke fill and ~1.4x speed smooth reversal on leave,
 * backed by an accessible SVG path generated independently for THE HYPE CO.
 */
export function NavigationLink({ item, className }: NavigationLinkProps) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const isActive =
    item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(`${item.to}/`);

  useGSAP(
    () => {
      if (prefersReducedMotion || !strokeRef.current) {
        return;
      }

      const strokePath = strokeRef.current;
      gsap.set(strokePath, { drawSVG: '0%' });

      const tl = gsap.timeline({ paused: true });
      tl.to(strokePath, {
        drawSVG: '100%',
        duration: MOTION_DURATION.navHover,
        ease: 'power2.inOut',
      });

      timelineRef.current = tl;

      return () => {
        tl.kill();
        timelineRef.current = null;
      };
    },
    { scope: linkRef, dependencies: [prefersReducedMotion, DrawSVGPlugin] },
  );

  const handleEnter = () => {
    const tl = timelineRef.current;
    if (!tl || prefersReducedMotion) return;
    tl.timeScale(1).play();
  };

  const handleLeave = () => {
    const tl = timelineRef.current;
    if (!tl || prefersReducedMotion) return;
    tl.timeScale(MOTION_DURATION.navHoverReverseScale).reverse();
  };

  return (
    <Link
      ref={linkRef}
      to={item.to}
      aria-current={isActive ? 'page' : undefined}
      data-active={isActive ? 'true' : 'false'}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={cn('hype-nav-pill type-nav', className)}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 180 48"
        preserveAspectRatio="none"
        className="hype-nav-pill-stroke"
      >
        <path
          ref={strokeRef}
          d="M-18,34 C45,10 120,38 198,16"
          fill="none"
          stroke="var(--color-brand-primary)"
          strokeWidth="84"
          strokeLinecap="round"
        />
      </svg>
      <span className="hype-nav-pill-label">{item.label}</span>
    </Link>
  );
}
