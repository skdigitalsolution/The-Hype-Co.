import { useEffect, useLayoutEffect, useRef, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { UPGRADED_PHOTO_REGISTRY, VIDEO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import { SERVICE_CATEGORIES } from '@/data/services';
import { useInteraction } from '@/hooks/useInteraction';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { categoryLabel } from './workContent';
import type { WorkEntry } from './workTypes';

const OWNER = 'work-lightbox';
export function WorkLightbox({
  entry,
  entries,
  origin,
  onDismiss,
  onSelect,
}: {
  entry: WorkEntry;
  entries: readonly WorkEntry[];
  origin: HTMLElement | null;
  onDismiss: () => void;
  onSelect: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closingTween = useRef<gsap.core.Tween | null>(null);
  const closing = useRef(false);
  const { lockScroll, unlockScroll, isContactOpen, isMobileMenuOpen, triggerContactAction } =
    useInteraction();
  const visible = useDocumentVisible();
  const reduced = useReducedMotion();
  const index = entries.findIndex((item) => item.id === entry.id);
  const photo = entry.mediaType === 'photo' ? UPGRADED_PHOTO_REGISTRY[entry.assetId] : undefined;
  const clip = entry.mediaType === 'video' ? VIDEO_REGISTRY[entry.assetId] : undefined;
  const service = SERVICE_CATEGORIES.find((s) => s.id === entry.serviceId)!;

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node) return;
    node.showModal();
    lockScroll(OWNER);
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      closingTween.current?.kill();
      node.querySelector('video')?.pause();
      node.close();
      unlockScroll(OWNER);
      if (!document.querySelector<HTMLDialogElement>('#global-contact')?.open) {
        (origin?.isConnected ? origin : document.getElementById('main-content'))?.focus({
          preventScroll: true,
        });
      }
    };
  }, [lockScroll, unlockScroll, origin]);

  useEffect(() => {
    if (!visible || isContactOpen || isMobileMenuOpen) video.current?.pause();
    if (isContactOpen || isMobileMenuOpen) onDismiss();
  }, [visible, isContactOpen, isMobileMenuOpen, onDismiss]);

  useGSAP(
    () => {
      if (!reduced && surface.current)
        gsap.fromTo(
          surface.current,
          { opacity: 0.5, y: 16 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
        );
    },
    { scope: dialog, dependencies: [entry.id, reduced], revertOnUpdate: true },
  );

  function close() {
    if (closing.current) return;
    closing.current = true;
    video.current?.pause();
    if (reduced) onDismiss();
    else
      closingTween.current = gsap.to(surface.current, {
        opacity: 0,
        y: 12,
        duration: 0.2,
        onComplete: onDismiss,
      });
  }
  function move(direction: number) {
    if (closing.current || !entries.length) return;
    video.current?.pause();
    onSelect(entries[(index + direction + entries.length) % entries.length].id);
  }
  function keyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
    if (event.key === 'Tab') {
      const controls = [
        ...event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]),a[href],video[controls]',
        ),
      ].filter((el) => el.getClientRects().length);
      const first = controls[0],
        last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  }
  function enquire() {
    video.current?.pause();
    dialog.current?.close();
    unlockScroll(OWNER);
    origin?.focus({ preventScroll: true });
    onDismiss();
    triggerContactAction(undefined, {
      mode: 'quote',
      serviceId: entry.serviceId,
      sourceRoute: '/work',
      sourceSection: `work-lightbox-${entry.id}`,
    });
  }
  return (
    <dialog
      ref={dialog}
      id="work-lightbox"
      className="work-lightbox"
      aria-labelledby="work-lightbox-title"
      aria-describedby="work-lightbox-disclosure"
      onKeyDown={keyDown}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <div ref={surface} className="work-lightbox-surface" data-lenis-prevent>
        <div className="work-lightbox-bar">
          <span aria-live="polite">
            {index + 1} / {entries.length} · {categoryLabel(entry.category)}
          </span>
          <button
            ref={closeButton}
            onClick={close}
            type="button"
            className="work-pill"
            aria-label="Close media preview"
          >
            Close ×
          </button>
        </div>
        <div className="work-lightbox-media">
          {photo ? (
            <img
              key={entry.id}
              src={photo.variants[1280].url}
              srcSet={getUpgradedPhotoSrcSet(
                entry.assetId as Extract<WorkEntry, { mediaType: 'photo' }>['assetId'],
              )}
              sizes="(max-width: 767px) 94vw, 88vw"
              width={photo.variants[1280].width}
              height={photo.variants[1280].height}
              alt={entry.alternativeText}
            />
          ) : (
            <video
              key={entry.id}
              ref={video}
              src={clip!.primary.url}
              poster={clip!.posterUrl}
              controls
              muted
              playsInline
              autoPlay={!reduced}
              preload="metadata"
              tabIndex={0}
              aria-label={entry.alternativeText}
            />
          )}
        </div>
        <div className="work-lightbox-info">
          <div>
            <h2 id="work-lightbox-title">{entry.title}</h2>
            <p>{entry.description}</p>
            <p id="work-lightbox-disclosure">
              Licensed illustrative {entry.mediaType === 'video' ? 'silent video' : 'photograph'}.
              Not a completed The Hype Co. project, team or equipment endorsement.
            </p>
          </div>
          <div className="work-lightbox-actions">
            <Link to={service.route}>Explore service ↗</Link>
            <button type="button" className="work-pill" onClick={enquire}>
              Enquire about this service ↗
            </button>
          </div>
        </div>
        <div className="work-lightbox-nav">
          <button
            type="button"
            className="work-pill"
            onClick={() => move(-1)}
            aria-label="Previous media"
          >
            ← Previous
          </button>
          <button
            type="button"
            className="work-pill"
            onClick={() => move(1)}
            aria-label="Next media"
          >
            Next →
          </button>
        </div>
      </div>
    </dialog>
  );
}
