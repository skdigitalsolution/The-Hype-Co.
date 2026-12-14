import { ScrollTrigger, SplitText, gsap } from '@/animations/core/gsap';

interface ServiceDetailMotionArgs {
  root: HTMLElement;
  namespace: string;
  reducedMotion: boolean;
  ready: boolean;
}

/**
 * Reusable motion orchestrator for individual Service Detail routes.
 * Scoped cleanly inside `useGSAP`, assigning route-namespaced ScrollTrigger IDs
 * (`${namespace}-*`) and reverting `SplitText` & `matchMedia` cleanly on unmount.
 */
export function setupServiceDetailMotion({
  root,
  namespace,
  reducedMotion,
  ready,
}: ServiceDetailMotionArgs) {
  const capRay = root.querySelectorAll('.sdetail-cap-ray');
  const processPath = root.querySelector<SVGPathElement>('.sdetail-process-path');

  if (reducedMotion || !ready) {
    if (processPath) gsap.set(processPath, { drawSVG: '0% 100%' });
    if (capRay.length) gsap.set(capRay, { drawSVG: '0% 100%', opacity: 1 });
    return () => undefined;
  }

  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();

  // 1. Hero headline SplitText mask + tilted black pills
  root.querySelectorAll<HTMLElement>('[data-sdetail-hero-reveal]').forEach((el) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 108,
          duration: 0.85,
          stagger: 0.1,
          ease: 'back.out(1.25)',
        }),
    });
    splits.push(split);
  });

  gsap.from(root.querySelectorAll('.sdetail-hero-pill'), {
    scale: 0,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12,
    delay: 0.15,
    ease: 'back.out(1.7)',
  });

  // 2. Section display headings line reveals
  root.querySelectorAll<HTMLElement>('[data-sdetail-reveal]').forEach((el, index) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            id: `${namespace}-heading-${index}`,
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }),
    });
    splits.push(split);
  });

  // 3. Introduction paragraphs gentle color highlight scrub
  const introWrap = root.querySelector<HTMLElement>('[data-sdetail-word-reveal]');
  if (introWrap) {
    gsap.fromTo(
      introWrap.querySelectorAll('p'),
      { color: '#6b5e57' },
      {
        color: '#000000',
        stagger: 0.15,
        ease: 'none',
        scrollTrigger: {
          id: `${namespace}-intro-prose`,
          trigger: introWrap,
          start: 'top 86%',
          end: 'bottom 64%',
          scrub: 0.5,
        },
      },
    );
  }

  // 4. Media & gallery perspective entrances (responsive)
  mm.add('(min-width: 992px)', () => {
    root.querySelectorAll<HTMLElement>('[data-sdetail-media-reveal]').forEach((frame, index) => {
      gsap.fromTo(
        frame,
        {
          y: 36,
          opacity: 0.4,
          rotateX: 6,
          scale: 0.97,
          transformPerspective: 920,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            id: `${namespace}-media-${index}`,
            trigger: frame,
            start: 'top 86%',
            once: true,
          },
        },
      );
    });
  });

  mm.add('(max-width: 991px)', () => {
    root.querySelectorAll<HTMLElement>('[data-sdetail-media-reveal]').forEach((frame, index) => {
      gsap.fromTo(
        frame,
        { y: 20, opacity: 0.55 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            id: `${namespace}-media-${index}`,
            trigger: frame,
            start: 'top 90%',
            once: true,
          },
        },
      );
    });
  });

  // 5. Capabilities SVG ray DrawSVG animation + staggered cards
  if (capRay.length) {
    gsap.fromTo(
      capRay,
      { drawSVG: '0% 0%' },
      {
        drawSVG: '0% 100%',
        duration: 0.9,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          id: `${namespace}-cap-rays`,
          trigger: root.querySelector('.sdetail-capabilities'),
          start: 'top 80%',
          once: true,
        },
      },
    );
  }

  // 6. Process milestone DrawSVG connector
  if (processPath) {
    gsap.fromTo(
      processPath,
      { drawSVG: '0% 0%' },
      {
        drawSVG: '0% 100%',
        ease: 'none',
        scrollTrigger: {
          id: `${namespace}-process-path`,
          trigger: root.querySelector('.sdetail-process-stage'),
          start: 'top 84%',
          end: 'bottom 68%',
          scrub: 0.65,
        },
      },
    );
  }

  let mounted = true;
  document.fonts.ready.then(() => {
    if (mounted) ScrollTrigger.refresh();
  });

  return () => {
    mounted = false;
    mm.revert();
    splits.forEach((s) => s.revert());
  };
}
