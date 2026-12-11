import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { Pill } from '@/components/ui/Pill';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TextLink } from '@/components/ui/TextLink';
import { COMPANY_CONFIG } from '@/config/company';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Temporary Phase 06 Shell & Interaction Verification Surface.
 * Validates fixed header alignment over Blush/Cream/Sand bands, DrawSVG pill hover,
 * MagneticCTA, Preloader completion & scroll locking, Mobile Menu, and Lenis smooth scroll
 * without constructing a premature Homepage hero or marketing page.
 */
export function ShellVerificationPage() {
  const prefersReducedMotion = useReducedMotion();
  const { isEnabled: lenisEnabled, scrollTo } = useSmoothScroll();
  const {
    preloaderStatus,
    hasCompletedPreloader,
    isMobileMenuOpen,
    isScrollLocked,
    activeScrollLocks,
    replayPreloader,
    triggerContactAction,
  } = useInteraction();

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.round(window.scrollY));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="w-full">
      {/* Top Band — Soft Blush Backdrop Testing Fixed Header Clearances */}
      <section className="surface-blush pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="hype-container flex flex-col gap-6">
          <SectionLabel index="06">Global Shell &amp; Interaction Verification</SectionLabel>
          <h1 className="type-display-lg max-w-4xl text-[var(--color-text-primary)]">
            NAVIGATION, PRELOADER &amp; LENIS SHELL
          </h1>
          <p className="type-body-lg max-w-2xl text-[var(--color-text-muted)]">
            Minimal temporary verification surface for <strong>{COMPANY_CONFIG.brandName}</strong>.
            Evaluates desktop/tablet/mobile navigation, DrawSVG pill sweeps, Magnetic CTA physics,
            Blush Preloader choreography, and GSAP + Lenis smooth scroll coordination.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticCTA
              label="Test Magnetic CTA"
              size="lg"
              onClick={triggerContactAction}
              ariaLabel={`Email ${COMPANY_CONFIG.contact.email}`}
            />
            <Button
              variant="outline"
              size="md"
              arrowDirection="down"
              onClick={() => scrollTo('#scroll-telemetry-band')}
            >
              Smooth Scroll Down
            </Button>
            {import.meta.env.DEV ? (
              <Button variant="primary" size="md" showArrow={false} onClick={replayPreloader}>
                Replay Preloader (Dev)
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Band 2 — Runtime Telemetry & Scroll State Readout */}
      <section id="scroll-telemetry-band" className="surface-cream hype-section-compact">
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="STATE">Coordinated Runtime Diagnostics</SectionLabel>
            <h2 className="type-section-heading">Preloader, Menu &amp; Scroll Locks</h2>
          </div>

          <div className="hype-grid-3">
            <div className="surface-sand rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Preloader Lifecycle</p>
              <p className="type-body mt-2">
                Status: <strong>{preloaderStatus}</strong> (Ready:{' '}
                <strong>{hasCompletedPreloader ? 'true' : 'false'}</strong>)
              </p>
              <p className="type-caption mt-2 text-[var(--color-text-muted)]">
                Runs once per browser session via sessionStorage with a 3000ms fail-safe timeout.
              </p>
            </div>

            <div className="surface-sand rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Lenis &amp; GSAP Sync</p>
              <p className="type-body mt-2">
                Lenis Active: <strong>{lenisEnabled ? 'true' : 'false'}</strong> | Reduced Motion:{' '}
                <strong>{prefersReducedMotion ? 'reduce' : 'no-preference'}</strong>
              </p>
              <p className="type-caption mt-2 text-[var(--color-text-muted)]">
                Live Scroll Y: <strong>{scrollY}px</strong> (single GSAP ticker loop).
              </p>
            </div>

            <div className="surface-sand rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Overlay Scroll Lock</p>
              <p className="type-body mt-2">
                Mobile Drawer: <strong>{isMobileMenuOpen ? 'Open' : 'Closed'}</strong> | Locked:{' '}
                <strong>{isScrollLocked ? 'true' : 'false'}</strong>
              </p>
              <p className="type-caption mt-2 text-[var(--color-text-muted)]">
                Active Lock Owners:{' '}
                <strong>{activeScrollLocks.length ? activeScrollLocks.join(', ') : 'none'}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3 — Temporary Scroll & Anchor Test Surface */}
      <section id="scroll-anchor-test" className="surface-blush hype-section">
        <div className="hype-container flex flex-col gap-6">
          <SectionLabel index="ANCHORS">Scroll Length &amp; Anchor Check</SectionLabel>
          <h2 className="type-section-heading">Fixed Header Contrast Over Blush</h2>
          <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
            Scroll cleanly from top to bottom using mouse wheel, touch swipe, or keyboard PageDown
            keys while verifying that the persistent cream header pills (Home, About, Services,
            Work) remain crisp without remounting or jitter.
          </p>
          <div className="flex flex-wrap gap-3">
            <Pill variant="dark">Phase 06 Interactive Shell</Pill>
            <Pill variant="orange">Zero Homepage Hero Built Yet</Pill>
            <Pill variant="sand">Zero Video Downloads</Pill>
          </div>
        </div>
      </section>

      {/* Band 4 — Bottom Return Band */}
      <section className="surface-cream hype-section">
        <div className="hype-container flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <SectionLabel index="RETURN">Top Anchor Verification</SectionLabel>
            <p className="type-body-lg">
              Use Lenis anchor scrolling or click the button to verify smooth scroll-to-top
              behavior.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="type-caption text-[var(--color-text-muted)]">
                Temporary CTA Target:
              </span>
              <TextLink href={COMPANY_CONFIG.contact.emailHref} showArrow className="break-all">
                {COMPANY_CONFIG.contact.email}
              </TextLink>
            </div>
          </div>

          <Button variant="dark" size="lg" arrowDirection="up" onClick={() => scrollTo(0)}>
            Back to Top
          </Button>
        </div>
      </section>
    </div>
  );
}
