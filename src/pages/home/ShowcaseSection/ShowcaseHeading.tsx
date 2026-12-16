import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/core/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SHOWCASE_SECTION_COPY } from '../showcaseContent';

/**
 * Editorial showcase split header mirroring Two26 Studio's FEATURED PROJECTS / SELECTED WORKS
 * band while honestly presenting THE HYPE CO. capabilities and stock event atmosphere.
 */
export function ShowcaseHeading({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(
    () => {
      const title = root.current?.querySelector('h2');
      if (!ready || reduced || !title) return;
      const split = SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              id: 'home-showcase-heading',
              trigger: title,
              start: 'top 88%',
              once: true,
            },
          }),
      });
      return () => split.revert();
    },
    { scope: root, dependencies: [ready, reduced], revertOnUpdate: true },
  );
  return (
    <header ref={root} className="home-showcase-header">
      <div className="home-showcase-header-grid">
        <p className="type-label home-showcase-eyebrow">{SHOWCASE_SECTION_COPY.eyebrow}</p>
        <h2 id="home-showcase-heading" className="home-showcase-title">
          {SHOWCASE_SECTION_COPY.headingLines[0]}
          <br />
          {SHOWCASE_SECTION_COPY.headingLines[1]}
        </h2>
      </div>
    </header>
  );
}
