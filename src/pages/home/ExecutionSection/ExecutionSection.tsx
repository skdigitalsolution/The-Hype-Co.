import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { gsap, SplitText, useGSAP } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE } from '@/animations/presets/motionTokens';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { executionPrinciples } from '../executionContent';
import { ExecutionIllustration } from './ExecutionIllustration';
import './execution.css';

const cardCount = executionPrinciples.length;
const fan = [
  [0, 0, 0, 1],
  [0, 0, 7, 1],
  [-0.75, 0.5, -5.5, 0.99],
  [1, 0, 4, 0.98],
  [-1, 0, -8, 0.97],
];

function fanPosition(slot: number, prefix: 'rest' | 'fan') {
  const [x, y, angle, scale] = fan[slot];
  return {
    [`--${prefix}-x`]: x,
    [`--${prefix}-y`]: y,
    [`--${prefix}-angle`]: angle,
    [`--${prefix}-scale`]: scale,
    [`--${prefix}-layer`]: cardCount - slot,
  };
}

function slotFor(card: number, front: number) {
  return (card - front + cardCount) % cardCount;
}

export function ExecutionSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const transition = useRef<(() => void) | null>(null);
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();
  const { isMobileMenuOpen, isContactOpen } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen;

  useGSAP(
    () => {
      if (reducedMotion || !section.current) return;
      const title = section.current.querySelector('h2');
      if (!title) return;
      const split = SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              id: 'home-execution-heading',
              trigger: title,
              start: 'top 88%',
              once: true,
            },
          }),
      });
      gsap.from('.execution-stack', {
        y: 36,
        opacity: 0,
        rotateX: 6,
        transformPerspective: 920,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'home-execution-stack',
          trigger: stage.current,
          start: 'top 82%',
          once: true,
        },
      });
      return () => split.revert();
    },
    { scope: section, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  useEffect(() => {
    if ((reducedMotion || overlayOpen) && cursor.current) {
      cursor.current.dataset.visible = 'false';
    }
  }, [overlayOpen, reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion && cursor.current) cursor.current.dataset.visible = 'false';
      return () => {
        transition.current?.();
        transition.current = null;
      };
    },
    { scope: stage, dependencies: [current, reducedMotion], revertOnUpdate: true },
  );

  function cycle(direction: 1 | -1) {
    if (transition.current || !stage.current) return;

    const next = (current + direction + cardCount) % cardCount;
    if (reducedMotion) {
      setCurrent(next);
      return;
    }

    const cards = Array.from(stage.current.querySelectorAll<HTMLElement>('.execution-card'));
    const flying = cards[direction === 1 ? current : next];
    const raised = {
      '--flight-y': -140,
      '--flight-angle': 1.5,
    };
    const rest = { '--flight-y': 0, '--flight-angle': 0 };
    const duration = MOTION_DURATION.slow;
    const apex = duration / 2;

    const context = gsap.context(() => {
      const flight = gsap.timeline({
        defaults: { ease: MOTION_EASE.standard },
        onComplete: () => setCurrent(next),
      });

      const destination = direction === 1 ? cardCount - 1 : 0;
      if (direction === 1) {
        flight.set(flying, { '--fan-layer': cardCount + 1 }, 0);
      }
      flight.to(flying, { ...raised, duration: apex, ease: 'power2.in' }, 0);
      flight.set(flying, fanPosition(destination, 'fan'), apex);
      flight.to(flying, { ...rest, duration: duration - apex }, apex);
      cards.forEach((card, index) => {
        if (card === flying) return;
        const slot = slotFor(index, next);
        const position = fanPosition(slot, 'fan');
        const { ['--fan-layer']: layer, ...transform } = position;
        flight.set(card, { '--fan-layer': layer }, apex);
        flight.to(card, { ...transform, duration: apex }, direction === 1 ? 0 : apex);
      });
    }, stage.current);

    transition.current = () => {
      context.revert();
      // A partially initialized timeline can leave shared custom properties inline.
      const animatedProperties = [...Object.keys(fanPosition(0, 'fan')), ...Object.keys(raised)];
      cards.forEach((card) => {
        animatedProperties.forEach((property) => card.style.removeProperty(property));
      });
    };
  }

  function moveCursor(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || reducedMotion || !cursor.current) return;
    cursor.current.style.left = `${event.nativeEvent.offsetX}px`;
    cursor.current.style.top = `${event.nativeEvent.offsetY}px`;
    cursor.current.dataset.visible = 'true';
  }

  function hideCursor() {
    if (cursor.current) cursor.current.dataset.visible = 'false';
  }

  return (
    <section
      ref={section}
      className="execution"
      id="home-execution"
      aria-labelledby="execution-heading"
    >
      <header className="execution-heading">
        <p>(Why choose us)</p>
        <h2 id="execution-heading">
          <span>Good Ideas.</span> <span>Great Execution.</span>
        </h2>
      </header>

      <div className="execution-stage" ref={stage}>
        <ol className="execution-stack" aria-label="Execution principles">
          {executionPrinciples.map((principle, index) => (
            <li
              className="execution-card"
              data-slot={slotFor(index, current)}
              style={fanPosition(slotFor(index, current), 'rest') as CSSProperties}
              key={principle.id}
            >
              <h3>{principle.title}</h3>
              <div className="execution-card-detail">
                <ExecutionIllustration id={principle.id} />
                <p>{principle.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <button
          className="execution-hit-area"
          type="button"
          aria-label="Advance to next principle"
          tabIndex={-1}
          onClick={() => cycle(1)}
          onPointerMove={moveCursor}
          onPointerLeave={hideCursor}
          onPointerCancel={hideCursor}
        />
        <span className="execution-cursor" ref={cursor} aria-hidden="true">
          <ArrowIcon direction="up" size="lg" />
        </span>
        <div className="execution-progress" aria-hidden="true">
          {executionPrinciples.map(({ id }, index) => (
            <span key={id} data-current={index === current} />
          ))}
        </div>
      </div>

      <div className="execution-controls">
        <button type="button" aria-label="Previous principle" onClick={() => cycle(-1)}>
          <ArrowIcon direction="down" />
        </button>
        <span aria-live="polite" aria-atomic="true">
          <span className="sr-only">{executionPrinciples[current].title}, principle </span>
          {current + 1} / {cardCount}
        </span>
        <button type="button" aria-label="Next principle" onClick={() => cycle(1)}>
          <ArrowIcon direction="up" />
        </button>
      </div>
    </section>
  );
}
