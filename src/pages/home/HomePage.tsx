import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/core/gsap';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_OFFSET,
  MOTION_STAGGER,
} from '@/animations/presets/motionTokens';
import { Pill } from '@/components/ui/Pill';
import { Footer } from '@/components/layout/Footer/Footer';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useFloatingLabels } from '@/hooks/useFloatingLabels';
import { AboutSection } from './AboutSection';
import { ExecutionSection } from './ExecutionSection/ExecutionSection';
import { FAQSection } from './FAQSection/FAQSection';
import { HeroMedia } from './HeroMedia';
import { MarqueeSection } from './MarqueeSection';
import { ServicesSection } from './ServicesSection/ServicesSection';

import { ShowcaseSection } from './ShowcaseSection/ShowcaseSection';
import { homeContent } from './homeContent';
import './hero.css';

export function HomePage() {
  const hero = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const composition = useRef<HTMLDivElement>(null);
  useFloatingLabels(composition, '(min-width: 992px)');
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
        <div ref={composition} className="home-hero-copy">
          <h1 ref={heading} id="home-heading" className="type-display-lg home-hero-heading">
            <span className="home-hero-phrase" data-floating-anchor="exhibitions">
              {homeContent.headline[0]}
            </span>{' '}
            <span className="home-hero-phrase" data-floating-anchor="events">
              {homeContent.headline[1]}
            </span>{' '}
            <span className="home-hero-phrase" data-floating-anchor="experiences">
              {homeContent.headline[2]}
            </span>
          </h1>
          <ul className="home-hero-services" aria-label="Services" role="list">
            {homeContent.services.map((service) => (
              <li
                key={service.label}
                className="home-hero-service"
                data-floating-label={service.label.toLowerCase()}
              >
                <Pill variant="dark" tiltDeg={service.tilt} className="home-hero-pill">
                  <span className="home-hero-pill-mask">
                    <span className="home-hero-pill-label">{service.label}</span>
                  </span>
                </Pill>
              </li>
            ))}
          </ul>
        </div>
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
