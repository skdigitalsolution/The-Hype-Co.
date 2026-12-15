import { ScrollTrigger, gsap } from '@/animations/core/gsap';

interface MiceMotionArgs {
  root: HTMLElement;
  reducedMotion: boolean;
  ready: boolean;
  onScrollStageChange: (stage: number, progress: number) => void;
}

/**
 * MICE-specific GSAP choreography layered cleanly over `ServiceDetailLayout`:
 * - Hero wireframe globe coordinate DrawSVG traces on load
 * - Subtle ScrollTrigger entrance on `.mice-journey-frame`
 * - Discrete 5-stage progress callbacks (01->05 forward, 05->01 reverse)
 */
export function setupMiceMotion({
  root,
  reducedMotion,
  ready,
  onScrollStageChange,
}: MiceMotionArgs) {
  const heroDrawEls = root.querySelectorAll<SVGGeometryElement>('.mice-hero-draw');
  const journeyRoot = root.querySelector<HTMLElement>('[data-mice-journey-root]');
  const journeyFrame = root.querySelector<HTMLElement>('.mice-journey-frame');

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
        duration: 1.1,
        stagger: 0.05,
        ease: 'power2.out',
        delay: 0.16,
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
          id: 'mice-journey-frame',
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
      id: 'mice-journey-stages',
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
