import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/animations/core/gsap';
import { MOTION_EASE, MOTION_STAGGER } from '@/animations/presets/motionTokens';
import { Pill } from '@/components/ui/Pill';
import { TextLink } from '@/components/ui/TextLink';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useFloatingLabels } from '@/hooks/useFloatingLabels';
import { homeContent } from './homeContent';
import './about.css';

export function AboutSection({ ready }: { ready: boolean }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const manifesto = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();
  const editorial = useRef<HTMLDivElement>(null);
  useFloatingLabels(editorial, '(min-width: 0px)');

  useGSAP(
    () => {
      const panel = stage.current;
      const copy = content.current;
      const text = manifesto.current;
      if (!ready || reducedMotion || !panel || !copy || !text) return;

      let active = true;
      let animation: gsap.Context | undefined;
      let pending: gsap.core.Tween | undefined;
      let lastGeometry = '';
      const header = document.querySelector<HTMLElement>('.hype-header');
      const pills = copy.querySelectorAll('.home-about-pill');

      const build = () => {
        if (!active) return;
        const headerHeight = header?.getBoundingClientRect().height ?? 72;
        const geometry = [
          panel.clientWidth,
          window.innerHeight,
          headerHeight,
          getComputedStyle(copy).fontSize,
        ].join(':');
        if (geometry === lastGeometry) return;
        lastGeometry = geometry;
        animation?.revert();
        animation = gsap.context(() => {
          gsap.set(panel, { '--about-header-clearance': headerHeight + 16 + 'px' });
          const split = SplitText.create(text, { type: 'words', wordsClass: 'home-about-word' });
          const styles = getComputedStyle(panel);
          const availableHeight =
            window.innerHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
          const pin = copy.offsetHeight <= availableHeight && window.innerHeight >= 420;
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
                start: pin ? 'top top' : 'top 80%',
                end: pin
                  ? () =>
                      '+=' +
                      Math.round(
                        gsap.utils.clamp(
                          420,
                          1440,
                          window.innerWidth < 768
                            ? copy.offsetHeight * 1.1
                            : window.innerHeight * 1.25,
                        ),
                      )
                  : 'bottom 35%',
                pin,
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
        ScrollTrigger.refresh();
      };
      const schedule = () => {
        pending?.kill();
        pending = gsap.delayedCall(0.15, build);
      };
      // Observe stable width/header geometry, not split text or the pin spacer's own mutations.
      const observer = new ResizeObserver(schedule);
      void document.fonts.ready.then(() => {
        if (!active) return;
        build();
        observer.observe(section.current!);
        if (header) observer.observe(header);
        window.addEventListener('resize', schedule);
      });
      return () => {
        active = false;
        pending?.kill();
        observer.disconnect();
        window.removeEventListener('resize', schedule);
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
          <div ref={editorial} className="home-about-editorial">
            <p ref={manifesto} className="type-manifesto home-about-manifesto">
              {homeContent.about.manifesto.split(' ').map((word, i) => {
                const anchor =
                  word === 'execution,'
                    ? 'creative'
                    : word === 'Creating'
                      ? 'planning'
                      : word === 'impact.'
                        ? 'execution'
                        : undefined;
                return (
                  <span key={i}>
                    {i > 0 ? ' ' : ''}
                    <span data-floating-anchor={anchor}>{word}</span>
                  </span>
                );
              })}
            </p>
            <ul className="home-about-annotations" aria-label="Our approach" role="list">
              {homeContent.about.annotations.map(({ label, tilt }, i) => (
                <li
                  key={label}
                  className="home-about-annotation"
                  data-floating-label={['creative', 'planning', 'execution'][i]}
                >
                  <Pill variant="orange" tiltDeg={tilt} className="home-about-pill">
                    {label}
                  </Pill>
                </li>
              ))}
            </ul>
            <TextLink to="/about" showArrow>
              More about us
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
