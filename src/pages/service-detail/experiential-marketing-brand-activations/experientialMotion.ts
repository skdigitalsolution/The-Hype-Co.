import { ScrollTrigger, gsap } from '@/animations/core/gsap';

interface ExperientialMotionArgs {
  root: HTMLElement;
  reducedMotion: boolean;
  ready: boolean;
  onScrollStageChange: (stage: number, progress: number) => void;
}

/**
 * Experiential-specific GSAP choreography layered beside shared `ServiceDetailLayout`:
 * - Hero radial hub DrawSVG trace on load
 * - Subtle ScrollTrigger entrance on the journey viewport frame
 * - Discrete 5-stage progress callbacks (01->05 forward, 05->01 reverse) without per-frame React updates
 */
export function setupExperientialMotion({
  root,
  reducedMotion,
  ready,
  onScrollStageChange,
}: ExperientialMotionArgs) {
  const heroDrawEls = root.querySelectorAll<SVGGeometryElement>('.exp-hero-draw');
  const journeyRoot = root.querySelector<HTMLElement>('[data-exp-journey-root]');
  const journeyFrame = root.querySelector<HTMLElement>('.exp-journey-frame');

  if (reducedMotion || !ready) {
    if (heroDrawEls.length) {
      gsap.set(heroDrawEls, { drawSVG: '0% 100%', opacity: 1 });
    }
    if (journeyFrame) {
      gsap.set(journeyFrame, { y: 0, opacity: 1 });
    }
    return () => undefined;
  }

  if (heroDrawEls.length) {
    gsap.fromTo(
      heroDrawEls,
      { drawSVG: '0% 0%' },
      {
        drawSVG: '0% 100%',
        duration: 1.15,
        stagger: 0.05,
        ease: 'power2.out',
        delay: 0.18,
      },
    );
  }

  if (journeyFrame) {
    gsap.fromTo(
      journeyFrame,
      { y: 24, opacity: 0.92 },
      {
        y: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          id: 'experiential-journey-frame',
          trigger: journeyFrame,
          start: 'top 90%',
          end: 'top 46%',
          scrub: 0.5,
        },
      },
    );
  }

  if (journeyRoot) {
    ScrollTrigger.create({
      id: 'experiential-journey-stages',
      trigger: journeyRoot,
      start: 'top 72%',
      end: 'bottom 58%',
      scrub: true,
      onUpdate: (self) => {
        const mapped = Math.min(5, Math.max(1, Math.floor(self.progress * 4.999) + 1));
        onScrollStageChange(mapped, self.progress);
      },
    });
  }

  return () => undefined;
}
