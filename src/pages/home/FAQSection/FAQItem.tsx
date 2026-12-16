import { useLayoutEffect, useRef } from 'react';
import { gsap } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE } from '@/animations/presets/motionTokens';
import { COMPANY_CONFIG } from '@/config/company';
import { useInteraction } from '@/hooks/useInteraction';

interface FAQItemProps {
  id: string;
  question: string;
  answer: string;
  contact?: true;
  open: boolean;
  reducedMotion: boolean;
  onOpen: () => void;
}

export function FAQItem({
  id,
  question,
  answer,
  contact,
  open,
  reducedMotion,
  onOpen,
}: FAQItemProps) {
  const panel = useRef<HTMLDivElement>(null);
  const previousOpen = useRef(open);
  const { triggerContactAction } = useInteraction();
  const questionId = `faq-question-${id}`;
  const panelId = `faq-answer-${id}`;

  useLayoutEffect(() => {
    const element = panel.current;
    if (!element) return;

    const wasOpen = previousOpen.current;
    previousOpen.current = open;
    if (reducedMotion) {
      element.style.removeProperty('--faq-reveal');
      return;
    }
    if (wasOpen === open) return;

    // An interrupted tween leaves its current track fraction in place for the next tween.
    const start = element.style.getPropertyValue('--faq-reveal') || (wasOpen ? '1fr' : '0fr');
    const tween = gsap.fromTo(
      element,
      { '--faq-reveal': start },
      {
        '--faq-reveal': open ? '1fr' : '0fr',
        duration: MOTION_DURATION.standard,
        ease: MOTION_EASE.gentle,
        onComplete: () => element.style.removeProperty('--faq-reveal'),
      },
    );

    return () => {
      tween.kill();
    };
  }, [open, reducedMotion]);

  return (
    <li className="faq-item" data-open={open}>
      <h3>
        <button
          id={questionId}
          className="faq-question"
          type="button"
          aria-expanded={open}
          aria-disabled={open || undefined}
          aria-controls={panelId}
          onClick={onOpen}
        >
          <span>{question}</span>
          <svg className="faq-indicator" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3 8h10" />
            <path className="faq-indicator-stem" d="M8 3v10" />
          </svg>
        </button>
      </h3>
      <div
        ref={panel}
        id={panelId}
        className="faq-reveal"
        role="region"
        aria-labelledby={questionId}
        inert={!open}
      >
        <div className="faq-reply-clip">
          <div className="faq-reply">
            <div className="faq-answer">
              <p>{answer}</p>
              {contact && (
                <p className="faq-contact">
                  <a href={COMPANY_CONFIG.contact.phoneHref}>Call us</a>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="global-contact"
                    onClick={(event) =>
                      triggerContactAction(event, { mode: 'contact', sourceSection: 'home-faq' })
                    }
                  >
                    Discuss your project
                  </button>
                </p>
              )}
            </div>
            <span className="faq-mark" aria-hidden="true">
              H.
            </span>
          </div>
        </div>
      </div>
    </li>
  );
}
