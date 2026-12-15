import { useEffect, useId, useRef, useState } from 'react';
import { DrawSVGPlugin, gsap, useGSAP } from '@/animations/core/gsap';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import {
  IMAGE_REGISTRY,
  UPGRADED_PHOTO_REGISTRY,
  VIDEO_REGISTRY,
  getImageSrcSet,
  getUpgradedPhotoSrcSet,
} from '@/data/assets';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ShowcaseCardItem } from '../showcaseContent';
import { SHOWCASE_CARD_HOVER } from './showcaseMotion';

interface ShowcaseCardProps {
  card: ShowcaseCardItem;
  ready: boolean;
}

/**
 * Editorial showcase media card featuring:
 * - Portrait 3:4/2:3 framing (43em desktop -> 40em tablet -> 35em mobile)
 * - Illustrative non-link `<article>` semantics (no misleading project links)
 * - Lazy-loaded hover brush mask using GSAP DrawSVGPlugin on desktop fine pointers
 * - Poster-first video fallback + offscreen pause for video cards
 */
export function ShowcaseCard({ card, ready }: ShowcaseCardProps) {
  const maskId = useId();
  const prefersReducedMotion = useReducedMotion();
  const docVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen;

  const cardRef = useRef<HTMLElement>(null);
  const maskBrushRef = useRef<SVGPathElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverTlRef = useRef<gsap.core.Timeline | null>(null);

  const [hoveredOnce, setHoveredOnce] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [inView, setInView] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const primaryImage = card.primaryImageId ? IMAGE_REGISTRY[card.primaryImageId] : undefined;
  const upgradedPhoto = card.upgradedPhotoId
    ? UPGRADED_PHOTO_REGISTRY[card.upgradedPhotoId]
    : undefined;
  const primaryVideo = card.primaryVideoId ? VIDEO_REGISTRY[card.primaryVideoId] : undefined;
  const hoverPoster = VIDEO_REGISTRY[card.hoverPosterVideoId];

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || card.primaryKind !== 'video') return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '100px 0px',
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [card.primaryKind]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || card.primaryKind !== 'video') return;

    const allowPlay =
      ready && inView && docVisible && !overlayOpen && !prefersReducedMotion && !videoFailed;
    if (allowPlay) {
      void el.play().catch(() => {
        // Poster image remains visible if autoplay is blocked
      });
    } else if (!el.paused) {
      el.pause();
    }
  }, [card.primaryKind, docVisible, inView, overlayOpen, prefersReducedMotion, ready, videoFailed]);

  const hoverBrushEnabled = finePointer && !prefersReducedMotion;

  useGSAP(
    () => {
      if (!hoverBrushEnabled || !maskBrushRef.current) {
        hoverTlRef.current = null;
        return;
      }

      const brushPath = maskBrushRef.current;
      gsap.set(brushPath, { drawSVG: '100% 100%', strokeWidth: 0 });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: SHOWCASE_CARD_HOVER.ease },
      });

      tl.to(brushPath, {
        drawSVG: '0% 100%',
        strokeWidth: SHOWCASE_CARD_HOVER.strokeWidthEnd,
        duration: SHOWCASE_CARD_HOVER.durationSec,
      });

      hoverTlRef.current = tl;

      return () => {
        tl.kill();
        hoverTlRef.current = null;
      };
    },
    { scope: cardRef, dependencies: [hoverBrushEnabled, DrawSVGPlugin] },
  );

  const handleMouseEnter = () => {
    if (!hoverBrushEnabled) return;
    setHoveredOnce(true);
    hoverTlRef.current?.timeScale(1).play();

    if (arrowRef.current) {
      gsap.killTweensOf(arrowRef.current);
      gsap
        .timeline()
        .to(arrowRef.current, { rotation: -45, duration: 0.25, ease: 'power2.out' })
        .to(arrowRef.current, { rotation: 0, duration: 0.65, ease: 'elastic.out(1.15, 0.35)' });
    }
  };

  const handleMouseLeave = () => {
    if (!hoverBrushEnabled) return;
    hoverTlRef.current?.timeScale(SHOWCASE_CARD_HOVER.reverseTimeScale).reverse();
  };

  return (
    <div className="home-showcase-card-mask" data-showcase-mask="true">
      <article
        ref={cardRef}
        data-showcase-card="true"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="home-showcase-card"
      >
        <div className="home-showcase-card-media">
          {card.primaryKind === 'image' && upgradedPhoto ? (
            <img
              src={upgradedPhoto.variants[768].url}
              srcSet={getUpgradedPhotoSrcSet(card.upgradedPhotoId!)}
              sizes="(max-width: 767px) 96vw, (max-width: 991px) 48vw, 31vw"
              width={upgradedPhoto.variants[768].width}
              height={upgradedPhoto.variants[768].height}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              style={card.objectPosition ? { objectPosition: card.objectPosition } : undefined}
              className="home-showcase-card-img"
            />
          ) : card.primaryKind === 'image' && primaryImage ? (
            <img
              src={primaryImage.variants[768].url}
              srcSet={getImageSrcSet(primaryImage.id)}
              sizes="(max-width: 767px) 96vw, (max-width: 991px) 48vw, 31vw"
              width={primaryImage.variants[768].width}
              height={primaryImage.variants[768].height}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              style={card.objectPosition ? { objectPosition: card.objectPosition } : undefined}
              className="home-showcase-card-img"
            />
          ) : null}

          {card.primaryKind === 'video' && primaryVideo ? (
            <>
              <img
                src={primaryVideo.posterUrl}
                width={primaryVideo.posterWidth}
                height={primaryVideo.posterHeight}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                className="home-showcase-card-poster-bg"
              />
              {ready && !prefersReducedMotion && !videoFailed ? (
                <video
                  ref={videoRef}
                  src={primaryVideo.primary.url}
                  poster={primaryVideo.posterUrl}
                  preload="none"
                  muted
                  playsInline
                  loop
                  aria-hidden="true"
                  onError={() => setVideoFailed(true)}
                  className="home-showcase-card-video"
                />
              ) : null}
            </>
          ) : null}

          {/* Independent SVG Brush Mask Secondary Reveal (Desktop Fine Pointers Only) */}
          {hoverBrushEnabled ? (
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 709 1012"
              preserveAspectRatio="xMidYMid slice"
              className="home-showcase-card-mask-svg"
            >
              <defs>
                <mask id={maskId}>
                  <rect width="709" height="1012" fill="black" />
                  <path
                    ref={maskBrushRef}
                    d={SHOWCASE_CARD_HOVER.brushPathD}
                    fill="none"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </mask>
              </defs>
              {hoveredOnce ? (
                <image
                  href={hoverPoster.posterUrl}
                  width="709"
                  height="1012"
                  preserveAspectRatio="xMidYMid slice"
                  mask={`url(#${maskId})`}
                />
              ) : null}
            </svg>
          ) : null}
        </div>

        <div className="home-showcase-card-detail">
          <div className="flex min-w-0 items-center gap-3">
            <span className="home-showcase-card-badge" aria-hidden="true">
              {card.code}
            </span>
            <div className="min-w-0">
              <h3 className="type-body-sm home-showcase-caption-title font-medium uppercase tracking-wide text-[var(--color-brand-black)]">
                {card.serviceCategory}
              </h3>
              <p className="type-caption home-showcase-caption-title font-medium uppercase tracking-wider text-[var(--color-text-accent-aa)]">
                {card.atmosphereTitle}
              </p>
            </div>
          </div>

          <span ref={arrowRef} aria-hidden="true" className="home-showcase-card-indicator">
            <ArrowIcon direction="up-right" size="sm" />
          </span>
        </div>
      </article>
    </div>
  );
}
