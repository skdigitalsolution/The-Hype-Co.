import { Link, useLocation } from 'react-router';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { APP_ROUTES } from '@/config/routes';

/**
 * Honest route fallback keeping the persistent global header mounted
 * when visiting unbuilt future navigation destinations (/about, /services, /work).
 */
export function NotFoundFallback() {
  const { pathname } = useLocation();

  return (
    <section className="surface-cream min-h-[75dvh] pt-32 pb-20">
      <div className="hype-container-narrow flex flex-col items-start gap-5">
        <HeroComposition variant="fallback">
          <HeroHeading data-hero-fallback className="type-section-heading">
            <span data-hero-line>Destination Not Yet Published</span>
          </HeroHeading>
          <FloatingPill>ROUTE · Scheduled Future Phase</FloatingPill>
        </HeroComposition>
        <p className="type-body max-w-xl text-[var(--color-text-muted)]">
          The route <code>{pathname}</code> is reserved in the site navigation and will be built in
          its dedicated page phase. The global header and smooth scroll remain active without
          re-running the initial preloader.
        </p>
        <Link
          to={APP_ROUTES.HOME}
          className="type-button inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-black)] px-6 py-3 text-[var(--color-brand-cream)] transition-surface hover:bg-[var(--color-brand-primary)]"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}
