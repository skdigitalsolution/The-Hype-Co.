import { ShowcaseGrid } from './ShowcaseGrid';
import { ShowcaseHeading } from './ShowcaseHeading';
import { ShowcaseMarquee } from './ShowcaseMarquee';

/**
 * Phase 10 Homepage Animated Media Showcase Section:
 * Renders seamlessly below the pinned About section on warm cream `#FDF8F5`.
 */
export function ShowcaseSection({ ready }: { ready: boolean }) {
  return (
    <section id="home-showcase" aria-labelledby="home-showcase-heading" className="home-showcase">
      <ShowcaseMarquee ready={ready} />
      <ShowcaseHeading ready={ready} />
      <ShowcaseGrid ready={ready} />
    </section>
  );
}
