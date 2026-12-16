import { gsap, ScrollTrigger, SplitText } from '@/animations/core/gsap';

export function setupWorkMotion(root: HTMLElement, reduced: boolean, ready: boolean) {
  if (!ready || reduced) return () => undefined;
  const splits: SplitText[] = [];
  root.querySelectorAll<HTMLElement>('[data-work-heading]').forEach((el, i) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          ...(i
            ? {
                scrollTrigger: {
                  id: 'work-page-heading-' + i,
                  trigger: el,
                  start: 'top 90%',
                  once: true,
                },
              }
            : {}),
        }),
    });
    splits.push(split);
  });
  gsap.from(root.querySelectorAll('[data-work-label]'), {
    scale: 0.3,
    opacity: 0,
    stagger: 0.1,
    duration: 0.5,
    ease: 'back.out(1.5)',
  });
  gsap.fromTo(
    root.querySelector('[data-work-hero-media]'),
    { clipPath: 'inset(12% 6% 12% 6% round 40px)', rotateX: 7 },
    { clipPath: 'inset(0% 0% 0% 0% round 24px)', rotateX: 0, duration: 1, ease: 'power3.out' },
  );
  const line = root.querySelector('.work-process-line');
  if (line)
    gsap.from(line, {
      drawSVG: '0%',
      scrollTrigger: {
        id: 'work-page-line',
        trigger: line,
        start: 'top 95%',
        end: 'top 30%',
        scrub: true,
      },
    });
  return () => splits.forEach((split) => split.revert());
}

export function setupWorkCards(root: HTMLElement, reduced: boolean, ready: boolean) {
  if (!ready || reduced) return () => undefined;
  const tweens: gsap.core.Tween[] = [];
  root.querySelectorAll<HTMLElement>('[data-work-card]').forEach((card, i) => {
    const frame = card.querySelector('[data-work-frame]');
    if (!frame) return;
    tweens.push(
      gsap.fromTo(
        frame,
        { clipPath: 'inset(8% 4% 8% 4% round 40px)', rotateX: i % 2 ? -5 : 5, y: 28 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          rotateX: 0,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            id: 'work-page-media-' + card.dataset.workCard,
            trigger: card,
            start: 'top 96%',
            once: true,
          },
        },
      ),
    );
  });
  ScrollTrigger.refresh();
  return () =>
    tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
}
