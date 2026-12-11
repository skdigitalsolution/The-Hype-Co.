import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/animations/core/gsap';
import { MOTION_EASE, MOTION_STAGGER } from '@/animations/presets/motionTokens';
import { Pill } from '@/components/ui/Pill';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { homeContent } from './homeContent';
import './about.css';

export function AboutSection({ ready }: { ready: boolean }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const manifesto = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const panel = stage.current;
      const copy = content.current;
      const text = manifesto.current;
      if (!ready || reducedMotion || !panel || !copy || !text) return;

      let active = true;
      let animation: gsap.Context | undefined;
      const pills = copy.querySelectorAll('.home-about-annotation');

      const reconcile = () => {
        if (!active) return;
        const styles = getComputedStyle(panel);
        const availableHeight =
          window.innerHeight -
          Number.parseFloat(styles.paddingTop) -
          Number.parseFloat(styles.paddingBottom);

        if (copy.offsetHeight > availableHeight || window.innerHeight < 420) {
          animation?.revert();
          animation = undefined;
          return;
        }

        if (animation) {
          ScrollTrigger.refresh();
          return;
        }

        animation = gsap.context(() => {
          const split = SplitText.create(text, { type: 'words', wordsClass: 'home-about-word' });
          const colors = getComputedStyle(text);
          const inactive = colors.getPropertyValue('--about-inactive').trim();
          const orange = colors.getPropertyValue('--color-brand-primary').trim();
          const ink = colors.getPropertyValue('--color-text-primary').trim();

          gsap.set(split.words, { color: inactive });
          gsap.set(pills, { opacity: 0, scale: 0.84 });

          gsap
            .timeline({
              defaults: { ease: MOTION_EASE.linear },
              scrollTrigger: {
                id: 'home-about-reveal',
                trigger: panel,
                start: 'top top',
                end: () =>
                  `+=${Math.round(gsap.utils.clamp(420, 1440, window.innerHeight * (window.innerWidth < 768 ? 0.9 : 1.25)))}`,
                pin: true,
                pinSpacing: true,
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(split.words, {
              keyframes: [
                { color: orange, duration: 0.12 },
                { color: ink, duration: 0.12 },
              ],
              stagger: { amount: 0.72 },
            })
            .to(
              pills,
              {
                opacity: 1,
                scale: 1,
                duration: 0.14,
                stagger: MOTION_STAGGER.relaxed * 2,
                ease: MOTION_EASE.standard,
              },
              0.38,
            );

          return () => split.revert();
        }, panel);
      };

      const observer = new ResizeObserver(reconcile);
      void document.fonts.ready.then(() => {
        if (!active) return;
        reconcile();
        observer.observe(copy);
        window.addEventListener('resize', reconcile);
      });

      return () => {
        active = false;
        observer.disconnect();
        window.removeEventListener('resize', reconcile);
        animation?.revert();
      };
    },
    { scope: section, dependencies: [ready, reducedMotion], revertOnUpdate: true },
  );

  return (
    <section ref={section} className="home-about" aria-labelledby="home-about-heading">
      <div ref={stage} className="home-about-stage">
        <div ref={content} className="home-about-copy">
          <h2 id="home-about-heading" className="type-label home-about-label">
            {homeContent.about.label}
          </h2>
          <div className="home-about-editorial">
            <p ref={manifesto} className="type-manifesto home-about-manifesto">
              {homeContent.about.manifesto}
            </p>
            <ul className="home-about-annotations" aria-label="Our approach" role="list">
              {homeContent.about.annotations.map(({ label, tilt }) => (
                <li key={label} className="home-about-annotation">
                  <Pill variant="orange" tiltDeg={tilt} className="home-about-pill">
                    {label}
                  </Pill>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
