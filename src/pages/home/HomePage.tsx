import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/core/gsap';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_OFFSET,
  MOTION_STAGGER,
} from '@/animations/presets/motionTokens';
import {
  HeroComposition,
  HeroHeading,
  FloatingPill,
  type PillPlacement,
} from '@/components/ui/HeroHeading';
import { Footer } from '@/components/layout/Footer/Footer';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AboutSection } from './AboutSection';
import { ExecutionSection } from './ExecutionSection/ExecutionSection';
import { FAQSection } from './FAQSection/FAQSection';
import { HeroMedia } from './HeroMedia';
import { MarqueeSection } from './MarqueeSection';
import { ServicesSection } from './ServicesSection/ServicesSection';

import { ShowcaseSection } from './ShowcaseSection/ShowcaseSection';
import { homeContent } from './homeContent';
import './hero.css';

const HOME_PILL_PLACEMENTS: readonly PillPlacement[] = [
  {
    line: 0,
    x: 0.72,
    y: 0.76,
    angle: -7,
    mobileLine: 0,
    mobileX: 0.72,
    mobileY: 0.76,
    mobileAngle: -6,
  },
  {
    line: 1,
    x: 0.44,
    y: 0.16,
    angle: 5,
    mobileLine: 1,
    mobileX: 0.24,
    mobileY: 0.8,
    mobileAngle: 5,
  },
  {
    line: 2,
    x: 0.62,
    y: 0.84,
    angle: -5,
    mobileLine: 2,
    mobileX: 0.68,
    mobileY: 0.84,
    mobileAngle: -5,
  },
];

export function HomePage() {
  const hero = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { hasCompletedPreloader } = useInteraction();
  const reducedMotion = useReducedMotion();

  useGSAP(
    (_, contextSafe) => {
      const title = heading.current;
      if (!title || !hasCompletedPreloader || reducedMotion || !contextSafe) return;

      let active = true;
      const reveal = contextSafe(() => {
        if (!active) return;

        const split = SplitText.create(title, {
          type: 'words',
          mask: 'words',
          wordsClass: 'home-hero-word',

          onSplit: (instance) =>
            gsap.from(instance.words, {
              opacity: 0,
              yPercent: MOTION_OFFSET.maskedTextYPercent,
              duration: MOTION_DURATION.slow,
              stagger: MOTION_STAGGER.tight / 2,
              ease: MOTION_EASE.standard,
            }),
        });

        gsap
          .timeline({ defaults: { ease: MOTION_EASE.standard } })
          .from(
            '.home-hero-service .home-hero-pill',
            {
              opacity: 0,
              scale: 0.84,
              duration: MOTION_DURATION.standard,
              stagger: MOTION_STAGGER.standard,
            },
            MOTION_DURATION.fast,
          )
          .from(
            '.home-hero-pill-label',
            {
              yPercent: MOTION_OFFSET.maskedTextYPercent,
              duration: MOTION_DURATION.standard,
              stagger: MOTION_STAGGER.standard,
            },
            MOTION_DURATION.fast + MOTION_STAGGER.tight,
          )
          .from(
            '.home-hero-media',
            {
              opacity: 0,
              duration: MOTION_DURATION.slow,
            },
            0,
          );

        return () => split.revert();
      });

      let revertSplit: (() => void) | undefined;
      if (document.fonts.status === 'loaded') {
        revertSplit = reveal();
      } else {
        void document.fonts.ready.then(() => {
          revertSplit = reveal();
        });
      }

      return () => {
        active = false;
        revertSplit?.();
      };
    },
    { scope: hero, dependencies: [hasCompletedPreloader, reducedMotion], revertOnUpdate: true },
  );

  return (
    <>
      <section ref={hero} className="home-hero" aria-labelledby="home-heading">
        <HeroComposition className="home-hero-copy" variant="home">
          <HeroHeading
            ref={heading}
            id="home-heading"
            className="type-display-lg home-hero-heading"
          >
            <span className="home-hero-phrase" data-hero-line>
              {homeContent.headline[0]}
            </span>{' '}
            <span className="home-hero-phrase" data-hero-line>
              {homeContent.headline[1]}
            </span>{' '}
            <span className="home-hero-phrase" data-hero-line>
              {homeContent.headline[2]}
            </span>
          </HeroHeading>
          <ul className="home-hero-services" aria-label="Services" role="list">
            {homeContent.services.map((service, index) => (
              <li key={service.label} className="home-hero-service">
                <FloatingPill className="home-hero-pill" placement={HOME_PILL_PLACEMENTS[index]}>
                  <span className="home-hero-pill-mask">
                    <span className="home-hero-pill-label">{service.label}</span>
                  </span>
                </FloatingPill>
              </li>
            ))}
          </ul>
        </HeroComposition>
        <HeroMedia ready={hasCompletedPreloader} reducedMotion={reducedMotion} />
      </section>
      <MarqueeSection ready={hasCompletedPreloader} />
      <AboutSection ready={hasCompletedPreloader} />
      <ShowcaseSection ready={hasCompletedPreloader} />
      <ServicesSection ready={hasCompletedPreloader} />
      <ExecutionSection />
      <FAQSection />
      <Footer />
    </>
  );
}
