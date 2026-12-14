import { gsap } from '@/animations/core/gsap';

interface ExhibitionsMotionArgs {
  root: HTMLElement;
  reducedMotion: boolean;
  ready: boolean;
}

/**
 * Exhibition-specific animation enhancements layered safely beside shared `ServiceDetailLayout` motion:
 * - Architectural hero diagram DrawSVG trace on load
 * - Scrolled visibility progression through the 6 isometric pavilion assembly layers
 */
export function setupExhibitionsMotion({ root, reducedMotion, ready }: ExhibitionsMotionArgs) {
  const heroDrawEls = root.querySelectorAll<SVGGeometryElement>('.exhib-hero-draw');
  const assemblyFrame = root.querySelector<HTMLElement>('.exhib-assembly-frame');

  if (reducedMotion || !ready) {
    if (heroDrawEls.length) {
      gsap.set(heroDrawEls, { drawSVG: '0% 100%', opacity: 1 });
    }
    if (assemblyFrame) {
      gsap.set(assemblyFrame, { y: 0, opacity: 1 });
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
        stagger: 0.045,
        ease: 'power2.out',
        delay: 0.2,
      },
    );
  }

  if (assemblyFrame) {
    gsap.fromTo(
      assemblyFrame,
      { y: 28, opacity: 0.92 },
      {
        y: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          id: 'exhibitions-assembly-scrub',
          trigger: assemblyFrame,
          start: 'top 88%',
          end: 'top 42%',
          scrub: 0.5,
        },
      },
    );
  }

  return () => undefined;
}
