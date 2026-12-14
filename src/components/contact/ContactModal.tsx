import { useLayoutEffect, useRef, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router';
import { gsap } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE } from '@/animations/presets/motionTokens';
import { COMPANY_CONFIG } from '@/config/company';
import { BRAND_ASSETS } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ContactForm } from './ContactForm';
import './contact.css';

const CONTACT_OWNER = 'contact-modal';

export function ContactModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openingRoute = useRef<string | null>(null);
  const { key: routeKey } = useLocation();
  const { isContactOpen, closeContact, getContactOrigin, unlockScroll } = useInteraction();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    if (!dialog || !surface) return;

    function settleClosed() {
      if (!dialog?.open) return;
      const sameRoute = openingRoute.current === routeKey;
      const origin = sameRoute ? getContactOrigin() : null;
      const trigger = origin?.trigger;
      dialog.close();
      delete dialog.dataset.phase;
      openingRoute.current = null;

      const target =
        trigger?.isConnected && trigger.getClientRects().length
          ? trigger
          : document.getElementById('main-content');
      target?.focus({ preventScroll: true });
      if (origin && origin.width === window.innerWidth && origin.height === window.innerHeight) {
        window.scrollTo({ left: origin.scrollX, top: origin.scrollY, behavior: 'instant' });
      }
      unlockScroll(CONTACT_OWNER);
    }

    if (dialog.open && openingRoute.current !== routeKey) {
      closeContact();
      settleClosed();
      return;
    }

    if (isContactOpen && !dialog.open) {
      openingRoute.current = routeKey;
      if (!reduced) gsap.set(surface, { yPercent: 100 });
      dialog.showModal();
      scrollRef.current?.scrollTo(0, 0);
      closeRef.current?.focus({ preventScroll: true });
    }

    if (!dialog.open) return;

    if (reduced) {
      gsap.set(surface, { yPercent: 0, opacity: 1 });
      if (isContactOpen) dialog.dataset.phase = 'open';
      else settleClosed();
      return;
    }

    dialog.dataset.phase = isContactOpen ? 'opening' : 'closing';
    const tween = gsap.to(surface, {
      yPercent: isContactOpen ? 0 : 100,
      opacity: isContactOpen ? 1 : 0.85,
      duration: isContactOpen ? MOTION_DURATION.slow : 0.55,
      ease: MOTION_EASE.reveal,
      onComplete: () => {
        if (isContactOpen) dialog.dataset.phase = 'open';
        else settleClosed();
      },
    });

    return () => {
      tween.kill();
    };
  }, [closeContact, getContactOrigin, isContactOpen, reduced, routeKey, unlockScroll]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
        unlockScroll(CONTACT_OWNER);
      }
    };
  }, [unlockScroll]);

  function containTab(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeContact();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      ),
    ).filter((control) => control.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  const { contact, brandName } = COMPANY_CONFIG;

  return (
    <dialog
      id="global-contact"
      ref={dialogRef}
      className="contact-modal"
      aria-modal="true"
      aria-labelledby="contact-heading"
      onKeyDown={containTab}
      onCancel={(event) => {
        event.preventDefault();
        closeContact();
      }}
    >
      <div ref={surfaceRef} className="contact-surface">
        <div ref={scrollRef} className="contact-scroll" data-lenis-prevent>
          <header className="contact-toolbar">
            <img src={BRAND_ASSETS.variants[400].url} alt={brandName} width="52" height="52" />
            <button ref={closeRef} type="button" className="contact-close" onClick={closeContact}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path
                  d="m4 4 8 8m0-8-8 8"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.5"
                />
              </svg>
              Close
            </button>
          </header>
          <div className="contact-layout">
            <div className="contact-intro">
              <h2 id="contact-heading">
                <span>Let&apos;s create</span> <span>some hype.</span>
              </h2>
              <p>Tell us a little about your next event.</p>
              <div className="contact-direct">
                <a href={contact.emailHref}>{contact.email}</a>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </dialog>
  );
}
