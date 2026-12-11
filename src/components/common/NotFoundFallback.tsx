import { Link, useLocation } from 'react-router';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { APP_ROUTES } from '@/config/routes';

/**
 * Honest Phase 06 route fallback keeping the persistent global header mounted
 * when testing future navigation destinations (/about, /services, /work).
 */
export function NotFoundFallback() {
  const { pathname } = useLocation();

  return (
    <section className="surface-cream min-h-[75dvh] pt-32 pb-20">
      <div className="hype-container-narrow flex flex-col items-start gap-5">
        <SectionLabel index="ROUTE" tone="accent">
          Scheduled Future Phase
        </SectionLabel>
        <h1 className="type-section-heading text-[var(--color-text-primary)]">
          Destination Not Yet Published
        </h1>
        <p className="type-body max-w-xl text-[var(--color-text-muted)]">
          The route <code>{pathname}</code> is registered in the centralized navigation architecture
          and will be built in its dedicated page phase. Note that the global header and Lenis
          smooth scroll remain mounted cleanly without re-running the initial preloader.
        </p>
        <Link
          to={APP_ROUTES.HOME}
          className="type-button inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-black)] px-6 py-3 text-[var(--color-brand-cream)] transition-surface hover:bg-[var(--color-brand-primary)]"
        >
          Return to Phase 06 Shell Verification
        </Link>
      </div>
    </section>
  );
}
