import { gsap, ScrollTrigger } from '@/animations/core/gsap';

/**
 * Extends shared ServiceDetail animations under unique namespace `pr-media-detail`:
 * - Reversible 5-stage process milestone highlight (with native aria-current sync)
 * - Controlled staggered entrance across process stage cards with clean teardown
 */
export function setupPrMediaMotion({
  root,
  reducedMotion,
  ready,
}: {
  root: HTMLElement;
  reducedMotion: boolean;
  ready: boolean;
}) {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-sdetail-process-card]')];

  const clearState = () => {
    cards.forEach((card) => {
      delete card.dataset.processCurrent;
      delete card.dataset.processComplete;
      card.removeAttribute('aria-current');
    });
  };

  if (!ready || !cards.length) {
    return clearState;
  }

  if (reducedMotion) {
    cards.forEach((card) => {
      card.dataset.processComplete = 'true';
    });
    return clearState;
  }

  const updateProgress = (progress: number) => {
    const activeIdx = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    cards.forEach((card, index) => {
      card.dataset.processCurrent = String(index === activeIdx);
      card.dataset.processComplete = String(index < activeIdx || progress >= 0.98);
      if (index === activeIdx) card.setAttribute('aria-current', 'step');
      else card.removeAttribute('aria-current');
    });
  };

  const progressTrigger = ScrollTrigger.create({
    id: 'pr-media-detail-process-stages',
    trigger: root.querySelector('.sdetail-process-stage'),
    start: 'top 84%',
    end: 'bottom 68%',
    onUpdate: (self) => updateProgress(self.progress),
    onRefresh: (self) => updateProgress(self.progress),
  });

  updateProgress(progressTrigger.progress);

  const cardsTween = gsap.from(cards, {
    y: 18,
    opacity: 0.45,
    stagger: 0.09,
    duration: 0.55,
    ease: 'power2.out',
    scrollTrigger: {
      id: 'pr-media-detail-process-cards',
      trigger: root.querySelector('.sdetail-process-grid'),
      start: 'top 88%',
      once: true,
    },
  });

  return () => {
    cardsTween.scrollTrigger?.kill();
    cardsTween.kill();
    progressTrigger.kill();
    clearState();
  };
}
