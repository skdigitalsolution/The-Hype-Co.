import { useEffect, useRef, type RefObject } from 'react';
import { Link, useLocation } from 'react-router';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { COMPANY_CONFIG } from '@/config/company';
import { HEADER_META_TEXT, PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { APP_ROUTES } from '@/config/routes';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MobileNavigationProps {
  triggerRef: RefObject<HTMLButtonElement | null>;
}

/**
 * Accessible frosted-blush mobile navigation overlay (< 768px):
 * - Right-aligned large editorial pill stack matching Two26 mobile drawer
 * - GSAP staggered entrance and reversed exit choreography
 * - Escape key close, Tab containment, and focus restoration to trigger button
 * - Auto-close and scroll-lock cleanup on route change, unmount, or resize >= 768px
 */
export function MobileNavigation({ triggerRef }: MobileNavigationProps) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const {
    isMobileMenuOpen,
    isContactOpen,
    setMobileMenuOpen,
    lockScroll,
    unlockScroll,
    triggerContactAction,
  } = useInteraction();

  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const hasOpenedOnceRef = useRef(false);

  // Coordinate ref-counted Lenis scroll lock while mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      lockScroll('mobile-menu');
    } else {
      unlockScroll('mobile-menu');
    }

    return () => {
      unlockScroll('mobile-menu');
    };
  }, [isMobileMenuOpen, lockScroll, unlockScroll]);

  // Close drawer automatically on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  // Close drawer cleanly when viewport widens to tablet/desktop (>= 768px)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen, setMobileMenuOpen]);

  // Keyboard handling (Escape close, Tab wrap) & focus management
  useEffect(() => {
    if (!isMobileMenuOpen) {
      if (hasOpenedOnceRef.current && !isContactOpen) {
        triggerRef.current?.focus();
      }
      return;
    }

    hasOpenedOnceRef.current = true;
    const rafId = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = [
          triggerRef.current,
          ...Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ),
        ].filter((el): el is HTMLElement => Boolean(el));

        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, isContactOpen, setMobileMenuOpen, triggerRef]);

  // Entrance / Exit GSAP choreography
  useGSAP(
    () => {
      const drawer = drawerRef.current;
      if (!drawer) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-mobile-nav-item]');

      if (prefersReducedMotion) {
        if (isMobileMenuOpen) {
          gsap.set(drawer, { display: 'block', opacity: 1 });
          gsap.set(items, { opacity: 1, x: 0, y: 0 });
        } else {
          gsap.set(drawer, { display: 'none', opacity: 0 });
        }
        return;
      }

      if (isMobileMenuOpen) {
        const tl = gsap.timeline();
        tl.set(drawer, { display: 'block' })
          .fromTo(drawer, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' })
          .fromTo(
            items,
            { opacity: 0, x: 28, y: 12 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.4,
              stagger: 0.055,
              ease: 'power3.out',
            },
            '-=0.12',
          );

        return () => {
          tl.kill();
        };
      }

      if (!hasOpenedOnceRef.current) {
        gsap.set(drawer, { display: 'none', opacity: 0 });
        return;
      }

      const closeTl = gsap.timeline({
        onComplete: () => {
          gsap.set(drawer, { display: 'none' });
        },
      });

      closeTl
        .to(items, {
          opacity: 0,
          x: 20,
          duration: 0.18,
          stagger: 0.03,
          ease: 'power2.in',
        })
        .to(
          drawer,
          {
            opacity: 0,
            duration: 0.2,
            ease: 'power2.in',
          },
          '-=0.06',
        );

      return () => {
        closeTl.kill();
      };
    },
    { scope: drawerRef, dependencies: [isMobileMenuOpen, prefersReducedMotion] },
  );

  return (
    <div
      ref={drawerRef}
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isMobileMenuOpen}
      aria-label="Mobile navigation menu"
      style={{ display: 'none' }}
      className="hype-mobile-drawer md:hidden"
    >
      <div className="flex min-h-full flex-col justify-between gap-10">
        <nav aria-label="Mobile links" className="flex flex-col items-end gap-3.5 pt-2">
          {PRIMARY_NAV_ITEMS.map((item, idx) => {
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                ref={idx === 0 ? firstLinkRef : undefined}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                data-active={isActive ? 'true' : 'false'}
                data-mobile-nav-item="true"
                onClick={() => setMobileMenuOpen(false)}
                className="hype-mobile-nav-pill"
              >
                {item.label}
              </Link>
            );
          })}

          <div data-mobile-nav-item="true" className="pt-2">
            <MagneticCTA
              label={HEADER_META_TEXT.ctaLabel}
              size="lg"
              dialogId="global-contact"
              onClick={(event) =>
                triggerContactAction(event, { mode: 'contact', sourceSection: 'mobile-menu' })
              }
            />
          </div>
        </nav>

        <div
          data-mobile-nav-item="true"
          className="flex flex-col items-end gap-1 border-t border-[var(--color-border-subtle)] pt-4 text-right"
        >
          <span className="type-caption font-medium text-[var(--color-text-primary)]">
            {COMPANY_CONFIG.tagline}
          </span>
          <a
            href={COMPANY_CONFIG.contact.emailHref}
            className="type-caption underline decoration-1 underline-offset-4"
          >
            {COMPANY_CONFIG.contact.email}
          </a>
          <Link
            to={APP_ROUTES.HOME}
            onClick={() => setMobileMenuOpen(false)}
            className="type-caption text-[var(--color-text-muted)]"
          >
            {COMPANY_CONFIG.region}
          </Link>
        </div>
      </div>
    </div>
  );
}
