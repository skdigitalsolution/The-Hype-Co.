import { gsap, ScrollTrigger } from '@/animations/core/gsap';

/** Extends the existing shared text/DrawSVG motion with reversible process stage emphasis. */
export function setupWeddingsMotion(root: HTMLElement, reduced: boolean, ready: boolean) {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-sdetail-process-card]')];
  const clear = () =>
    cards.forEach((card) => {
      delete card.dataset.processCurrent;
      delete card.dataset.processComplete;
      card.removeAttribute('aria-current');
    });
  if (!ready) return clear;
  if (reduced) {
    cards.forEach((card) => {
      card.dataset.processComplete = 'true';
    });
    return clear;
  }
  const update = (progress: number) => {
    const current = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    cards.forEach((card, index) => {
      card.dataset.processCurrent = String(index === current);
      card.dataset.processComplete = String(index < current || progress === 1);
      if (index === current) card.setAttribute('aria-current', 'step');
      else card.removeAttribute('aria-current');
    });
  };
  const trigger = ScrollTrigger.create({
    id: 'weddings-detail-process-stages',
    trigger: root.querySelector('.sdetail-process-stage'),
    start: 'top 84%',
    end: 'bottom 68%',
    onUpdate: (self) => update(self.progress),
    onRefresh: (self) => update(self.progress),
  });
  update(trigger.progress);
  gsap.from(cards, {
    y: 16,
    opacity: 0.55,
    stagger: 0.1,
    duration: 0.5,
    scrollTrigger: {
      id: 'weddings-detail-process-cards',
      trigger: root.querySelector('.sdetail-process-grid'),
      start: 'top 88%',
      once: true,
    },
  });
  return () => {
    trigger.kill();
    clear();
  };
}
