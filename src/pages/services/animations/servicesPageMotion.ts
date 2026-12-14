import { ScrollTrigger, SplitText, gsap } from '@/animations/core/gsap';

interface ServicesMotionArgs {
  root: HTMLElement;
  reducedMotion: boolean;
  ready: boolean;
}

/**
 * Registers scoped GSAP & ScrollTrigger animations for ServicesPage (`/services`).
 * Uses unique `services-*` ScrollTrigger IDs, preserves SplitText cleanup,
 * and ensures complete immediate visibility when prefers-reduced-motion is enabled.
 */
export function setupServicesPageMotion({ root, reducedMotion, ready }: ServicesMotionArgs) {
  if (reducedMotion || !ready) {
    gsap.set(root.querySelector('.services-capabilities-path'), { drawSVG: '0% 100%' });
    gsap.set(root.querySelector('.services-hero-orbit'), { drawSVG: '0% 100%' });
    return () => undefined;
  }

  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();

  // Hero entrance (line mask reveal + pill bounce + orbital stroke)
  root.querySelectorAll<HTMLElement>('[data-services-hero-reveal]').forEach((el) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 108,
          duration: 0.85,
          stagger: 0.1,
          ease: 'back.out(1.3)',
        }),
    });
    splits.push(split);
  });

  gsap.from(root.querySelectorAll('.services-hero-pill'), {
    scale: 0,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12,
    delay: 0.15,
    ease: 'back.out(1.7)',
  });

  const heroOrbit = root.querySelector('.services-hero-orbit');
  if (heroOrbit) {
    gsap.fromTo(
      heroOrbit,
      { drawSVG: '0% 0%' },
      { drawSVG: '0% 100%', duration: 1.1, delay: 0.2, ease: 'power3.out' },
    );
  }

  // Editorial intro word transition (scrubbed color settle on warm background)
  const introEl = root.querySelector<HTMLElement>('[data-services-word-reveal]');
  if (introEl) {
    const introSplit = SplitText.create(introEl, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { color: '#F8B89B' },
          {
            color: '#000000',
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: {
              id: 'services-intro-words',
              trigger: introEl,
              start: 'top 86%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          },
        ),
    });
    splits.push(introSplit);
  }

  // Section heading line reveals across body bands
  root.querySelectorAll<HTMLElement>('[data-services-reveal]').forEach((el, index) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            id: `services-heading-reveal-${index}`,
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }),
    });
    splits.push(split);
  });

  // Service feature media reveals (responsive subtle perspective settle on desktop, crisp slide on smaller views)
  mm.add('(min-width: 992px)', () => {
    root.querySelectorAll<HTMLElement>('[data-services-feature]').forEach((featureEl, index) => {
      const mediaEl = featureEl.querySelector<HTMLElement>('[data-services-media]');
      if (!mediaEl) return;
      gsap.fromTo(
        mediaEl,
        {
          y: 36,
          opacity: 0.35,
          rotateX: 7,
          scale: 0.96,
          transformPerspective: 900,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            id: `services-feature-${index}`,
            trigger: featureEl,
            start: 'top 84%',
            once: true,
          },
        },
      );
    });
  });

  mm.add('(max-width: 991px)', () => {
    root.querySelectorAll<HTMLElement>('[data-services-feature]').forEach((featureEl, index) => {
      const mediaEl = featureEl.querySelector<HTMLElement>('[data-services-media]');
      if (!mediaEl) return;
      gsap.fromTo(
        mediaEl,
        { y: 20, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            id: `services-feature-${index}`,
            trigger: featureEl,
            start: 'top 88%',
            once: true,
          },
        },
      );
    });
  });

  // Integrated Capabilities DrawSVG connecting track + staggered cluster lift
  const capabilitiesPath = root.querySelector<SVGPathElement>('.services-capabilities-path');
  if (capabilitiesPath) {
    gsap.fromTo(
      capabilitiesPath,
      { drawSVG: '0% 0%' },
      {
        drawSVG: '0% 100%',
        ease: 'none',
        scrollTrigger: {
          id: 'services-capabilities-path',
          trigger: root.querySelector('.services-capabilities-stage'),
          start: 'top 82%',
          end: 'bottom 68%',
          scrub: 0.7,
        },
      },
    );
  }

  // Approach horizontal progress line draw per stage
  root.querySelectorAll<HTMLElement>('[data-services-approach-row]').forEach((rowEl, index) => {
    const ruleEl = rowEl.querySelector<HTMLElement>('.services-approach-rule');
    if (!ruleEl) return;
    gsap.fromTo(
      ruleEl,
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: 'left center',
        ease: 'none',
        scrollTrigger: {
          id: `services-approach-row-${index}`,
          trigger: rowEl,
          start: 'top 88%',
          end: 'top 42%',
          scrub: true,
        },
      },
    );
  });

  let mounted = true;
  document.fonts.ready.then(() => {
    if (mounted) ScrollTrigger.refresh();
  });

  return () => {
    mounted = false;
    mm.revert();
    splits.forEach((split) => split.revert());
  };
}
