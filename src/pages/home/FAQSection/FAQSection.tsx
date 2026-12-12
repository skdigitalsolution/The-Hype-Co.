import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '@/animations/core/gsap';
import { MOTION_DURATION } from '@/animations/presets/motionTokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { faqContent } from '../faqContent';
import { FAQItem } from './FAQItem';
import './faq.css';

export function FAQSection() {
  const [activeId, setActiveId] = useState(faqContent[0].id);
  const list = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    // Lenis observes the document size. Refresh trigger bounds after heading and panel motion settle.
    let height = element.offsetHeight;
    let timer: number | undefined;
    const observer = new ResizeObserver(() => {
      const next = element.offsetHeight;
      if (next === height) return;
      height = next;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(true), MOTION_DURATION.fast * 1000);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section className="home-faq" id="home-faq" aria-labelledby="home-faq-heading">
      <header className="faq-heading">
        <p>(Good to know)</p>
        <h2 id="home-faq-heading">
          <span>Got</span> <span>Questions?</span>
        </h2>
        <svg
          className="faq-art"
          viewBox="0 0 360 250"
          aria-hidden="true"
          focusable="false"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M50 112 30 86m28 2L48 58m-12 72-29-8M309 135l26-12m-18 35 30-1m-37 23 23 16" />
          <path
            fill="var(--color-brand-peach)"
            d="M180 78h104a33 33 0 0 1 33 33v62a33 33 0 0 1-33 33h-10l-28 24v-24h-66a33 33 0 0 1-33-33v-62a33 33 0 0 1 33-33Z"
          />
          <path
            fill="var(--color-brand-primary)"
            d="m107 61 111-22a35 35 0 0 1 41 27l12 60a35 35 0 0 1-27 41l-101 20-26 31-6-25a35 35 0 0 1-33-28l-12-63a35 35 0 0 1 41-41Z"
          />
          <path d="m131 106 74-15m-68 43 51-10" strokeWidth="8" />
        </svg>
      </header>
      <ul className="faq-list" ref={list} role="list">
        {faqContent.map((item) => (
          <FAQItem
            key={item.id}
            {...item}
            open={item.id === activeId}
            reducedMotion={reducedMotion}
            onOpen={() => setActiveId(item.id)}
          />
        ))}
      </ul>
    </section>
  );
}
