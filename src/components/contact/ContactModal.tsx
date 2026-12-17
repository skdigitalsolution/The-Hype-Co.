import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router';
import { gsap } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE } from '@/animations/presets/motionTokens';
import { COMPANY_CONFIG } from '@/config/company';
import { BRAND_LOGO } from '@/data/assets';
import { CONTACT_MODAL_COPY, CONTACT_MODE_CONFIG } from '@/features/contact/contactModes';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ContactForm } from './ContactForm';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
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
  const [directCopyStatus, setDirectCopyStatus] = useState('');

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
      setDirectCopyStatus('');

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

  async function copyDirectDetails() {
    const { brandName, proprietor, region, primaryMarket, contact } = COMPANY_CONFIG;
    const summary = `${brandName} (${proprietor}) — ${primaryMarket}, ${region}\nEmail: ${contact.email}\nPhone: ${contact.phoneDisplay}`;
    try {
      await navigator.clipboard.writeText(summary);
      setDirectCopyStatus('Contact details copied.');
    } catch {
      setDirectCopyStatus('Clipboard unavailable. Use Email Us or Call Us directly.');
    }
  }

  const { contact, brandName, proprietor, region, primaryMarket } = COMPANY_CONFIG;

  return (
    <dialog
      id="global-contact"
      ref={dialogRef}
      className="contact-modal"
      aria-modal="true"
      aria-labelledby="contact-heading"
      aria-describedby="contact-modal-description"
      onKeyDown={containTab}
      onCancel={(event) => {
        event.preventDefault();
        closeContact();
      }}
    >
      <div ref={surfaceRef} className="contact-surface">
        <div ref={scrollRef} className="contact-scroll" data-lenis-prevent>
          <header className="contact-toolbar">
            <img src={BRAND_LOGO.emblem.url} alt={brandName} width="52" height="52" />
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
              <HeroComposition variant="contact">
                <HeroHeading as="h2" id="contact-heading">
                  <span data-hero-line>{CONTACT_MODAL_COPY.headingLines[0]}</span>{' '}
                  <span data-hero-line>{CONTACT_MODAL_COPY.headingLines[1]}</span>
                </HeroHeading>
                <FloatingPill
                  aria-hidden="true"
                  placement={{
                    line: 0,
                    x: 0.72,
                    y: 0.78,
                    angle: 5,
                    mobileLine: 0,
                    mobileX: 0.68,
                    mobileY: 0.78,
                    mobileAngle: 5,
                  }}
                >
                  {CONTACT_MODE_CONFIG.contact.tabLabel}
                </FloatingPill>
                <FloatingPill
                  aria-hidden="true"
                  placement={{
                    line: 1,
                    x: 0.38,
                    y: 0.84,
                    angle: -5,
                    mobileLine: 1,
                    mobileX: 0.32,
                    mobileY: 0.84,
                    mobileAngle: -5,
                  }}
                >
                  {CONTACT_MODE_CONFIG.quote.tabLabel}
                </FloatingPill>
              </HeroComposition>
              <p id="contact-modal-description">{CONTACT_MODAL_COPY.supportingCopy}</p>
              <div className="contact-direct" aria-label="Direct company contact actions">
                <a href={contact.emailHref} className="contact-direct-link">
                  Email Us: {contact.email}
                </a>
                <a href={contact.phoneHref} className="contact-direct-link">
                  Call Us: {contact.phoneDisplay}
                </a>
                {contact.whatsappUrl ? (
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-direct-link"
                  >
                    WhatsApp
                  </a>
                ) : null}
                <button
                  type="button"
                  className="contact-copy-direct"
                  onClick={() => void copyDirectDetails()}
                >
                  Copy contact info
                </button>
              </div>
              <p className="contact-region-meta">
                Operating region: {primaryMarket}, {region} · Contact: {proprietor}
              </p>
              {contact.streetAddress && contact.mapUrl ? (
                <p className="contact-region-meta">
                  <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                    {contact.streetAddress}
                  </a>
                </p>
              ) : null}
              {directCopyStatus ? (
                <p className="contact-direct-status" role="status">
                  {directCopyStatus}
                </p>
              ) : null}
            </div>
            <ContactForm scrollContainerRef={scrollRef} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
