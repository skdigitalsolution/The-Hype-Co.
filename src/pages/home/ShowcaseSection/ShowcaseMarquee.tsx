import { Fragment, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/animations/core/gsap';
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
import { SHOWCASE_MARQUEE_TILES, type ShowcaseMarqueeTile } from '../showcaseContent';
import { SHOWCASE_MARQUEE_MOTION } from './showcaseMotion';

interface MarqueeVideoTileProps {
  tile: ShowcaseMarqueeTile;
  canPlay: boolean;
  ariaHidden?: boolean;
}

function MarqueeMediaTile({ tile, canPlay, ariaHidden }: MarqueeVideoTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const imageAsset = tile.imageId ? IMAGE_REGISTRY[tile.imageId] : undefined;
  const upgradedPhoto = tile.upgradedPhotoId
    ? UPGRADED_PHOTO_REGISTRY[tile.upgradedPhotoId]
    : undefined;
  const videoAsset = tile.videoId ? VIDEO_REGISTRY[tile.videoId] : undefined;

  useEffect(() => {
    const node = tileRef.current;
    if (!node || tile.mediaKind !== 'video') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '80px 120px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [tile.mediaKind]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || tile.mediaKind !== 'video') return;

    if (canPlay && inView && !videoFailed) {
      void el.play().catch(() => {
        // Autoplay restriction handled cleanly by underlying poster frame
      });
    } else if (!el.paused) {
      el.pause();
    }
  }, [canPlay, inView, tile.mediaKind, videoFailed]);

  if (tile.mediaKind === 'image' && upgradedPhoto) {
    return (
      <div ref={tileRef} aria-hidden={ariaHidden || undefined} className="home-showcase-slide">
        <img
          src={upgradedPhoto.variants[768].url}
          srcSet={getUpgradedPhotoSrcSet(tile.upgradedPhotoId!)}
          sizes="(max-width: 767px) 54vw, 34vw"
          width={upgradedPhoto.variants[768].width}
          height={upgradedPhoto.variants[768].height}
          alt={tile.alt}
          loading="lazy"
          decoding="async"
          className="home-showcase-slide-media"
        />
      </div>
    );
  }

  if (tile.mediaKind === 'image' && imageAsset) {
    return (
      <div ref={tileRef} aria-hidden={ariaHidden || undefined} className="home-showcase-slide">
        <img
          src={imageAsset.variants[768].url}
          srcSet={getImageSrcSet(imageAsset.id)}
          sizes="(max-width: 767px) 54vw, 34vw"
          width={imageAsset.variants[768].width}
          height={imageAsset.variants[768].height}
          alt={tile.alt}
          loading="lazy"
          decoding="async"
          className="home-showcase-slide-media"
        />
      </div>
    );
  }

  if (videoAsset) {
    const showVideo = tile.mediaKind === 'video' && canPlay && inView && !videoFailed;
    return (
      <div ref={tileRef} aria-hidden={ariaHidden || undefined} className="home-showcase-slide">
        <img
          src={videoAsset.posterUrl}
          width={videoAsset.posterWidth}
          height={videoAsset.posterHeight}
          alt={tile.alt}
          loading="lazy"
          decoding="async"
          className="home-showcase-slide-media"
        />
        {tile.mediaKind === 'video' && canPlay && !videoFailed ? (
          <video
            ref={videoRef}
            src={videoAsset.primary.url}
            poster={videoAsset.posterUrl}
            preload="none"
            muted
            playsInline
            loop
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            className="home-showcase-slide-media absolute inset-0"
            style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 0.25s ease' }}
          />
        ) : null}
      </div>
    );
  }

  return null;
}

/**
 * Infinite horizontal square-tile marquee matching Two26 Studio's `.section-slider-showcase`:
 * - Continuous ~144 px/s right-to-left loop (`3x` track clone width)
 * - Dynamic scroll-velocity boost & upward reversal synchronized via ScrollTrigger
 * - Center proximity scale (`0.95` center -> `1.0` edges) using cached ResizeObserver metrics
 * - Zero DOM layout reads inside RAF ticker; auto-pauses offscreen, on hidden tab, or reduced motion
 */
export function ShowcaseMarquee({ ready }: { ready: boolean }) {
  const reducedMotion = useReducedMotion();
  const isDocVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen;
  const bandRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const stateRef = useRef({
    x: 0,
    setWidth: 0,
    viewportWidth: 0,
    slideSpan: 0,
    slideHalf: 0,
    direction: -1 as -1 | 1,
    boostPxPerSec: 0,
    activeMotion: false,
  });

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    const intersection = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: '120px 0px',
    });

    intersection.observe(band);
    return () => {
      intersection.disconnect();
    };
  }, []);

  useEffect(() => {
    stateRef.current.activeMotion =
      ready && !reducedMotion && !isPaused && isVisible && isDocVisible && !overlayOpen;
  }, [ready, reducedMotion, isPaused, isVisible, isDocVisible, overlayOpen]);

  useGSAP(
    () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track || reducedMotion) return;

      const setTrackX = gsap.quickSetter(track, 'x', 'px');
      let slides = Array.from(track.querySelectorAll<HTMLElement>('.home-showcase-slide'));

      const measureLayout = () => {
        slides = Array.from(track.querySelectorAll<HTMLElement>('.home-showcase-slide'));
        if (slides.length < 18) return;

        const firstSlide = slides[0];
        const secondSetFirst = slides[SHOWCASE_MARQUEE_TILES.length];
        const tileWidth = firstSlide.offsetWidth;
        const measuredSetWidth = secondSetFirst.offsetLeft - firstSlide.offsetLeft;
        const gap =
          SHOWCASE_MARQUEE_TILES.length > 1
            ? slides[1].offsetLeft - (firstSlide.offsetLeft + tileWidth)
            : 4;

        stateRef.current.viewportWidth = viewport.clientWidth;
        stateRef.current.setWidth = measuredSetWidth > 0 ? measuredSetWidth : tileWidth * 6;
        stateRef.current.slideSpan = tileWidth + Math.max(0, gap);
        stateRef.current.slideHalf = tileWidth / 2;
      };

      measureLayout();

      const resizeObserver = new ResizeObserver(measureLayout);
      resizeObserver.observe(viewport);
      resizeObserver.observe(track);

      const scrollWatcher = ScrollTrigger.create({
        id: 'home-showcase-marquee-velocity',
        trigger: bandRef.current,
        start: 'top bottom',
        end: 'bottom top',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (Math.abs(velocity) < 12) return;
          stateRef.current.direction = velocity > 0 ? -1 : 1;
          stateRef.current.boostPxPerSec = Math.min(
            Math.abs(velocity) * 0.25,
            SHOWCASE_MARQUEE_MOTION.maxBoostPxPerSec,
          );
        },
      });

      const onTick = (_time: number, deltaMs: number) => {
        const s = stateRef.current;
        if (!s.activeMotion || s.setWidth <= 0) return;

        const dt = Math.min(deltaMs, 50) / 1000;
        const speed = SHOWCASE_MARQUEE_MOTION.baseSpeedPxPerSec + s.boostPxPerSec;

        s.x += speed * s.direction * dt;
        s.boostPxPerSec *= Math.pow(
          SHOWCASE_MARQUEE_MOTION.boostDecayPerFrame,
          Math.max(1, deltaMs / 16.667),
        );
        if (s.boostPxPerSec < 1) s.boostPxPerSec = 0;

        // Seamless modular wrap within [-setWidth, 0]
        if (s.x <= -s.setWidth) {
          s.x += s.setWidth;
        } else if (s.x > 0) {
          s.x -= s.setWidth;
        }

        setTrackX(s.x);

        // Cached-math center proximity scaling (0 DOM reads inside ticker)
        const halfView = s.viewportWidth / 2;
        const radius = Math.max(1, s.viewportWidth * SHOWCASE_MARQUEE_MOTION.proximityRadiusFactor);
        for (let i = 0; i < slides.length; i++) {
          const centerX = s.x + i * s.slideSpan + s.slideHalf;
          const normDist = Math.min(1, Math.abs(centerX - halfView) / radius);
          const scale =
            SHOWCASE_MARQUEE_MOTION.centerMinScale +
            (1 - SHOWCASE_MARQUEE_MOTION.centerMinScale) * normDist;
          slides[i].style.transform = `scale(${scale.toFixed(4)})`;
        }
      };

      gsap.ticker.add(onTick);

      return () => {
        gsap.ticker.remove(onTick);
        scrollWatcher.kill();
        resizeObserver.disconnect();
        gsap.set(track, { clearProps: 'transform' });
        for (const el of slides) {
          el.style.transform = '';
        }
      };
    },
    { scope: bandRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const canPlayVideos =
    ready && !reducedMotion && !isPaused && isVisible && isDocVisible && !overlayOpen;
  const sets = reducedMotion ? [0] : [0, 1, 2];

  return (
    <div ref={bandRef} className="home-showcase-marquee-band">
      <div
        ref={viewportRef}
        className="home-showcase-marquee-viewport"
        aria-label="Event atmosphere gallery strip"
      >
        <div ref={trackRef} className="home-showcase-marquee-track">
          {sets.map((setIdx) => (
            <Fragment key={setIdx}>
              {SHOWCASE_MARQUEE_TILES.map((tile) => (
                <MarqueeMediaTile
                  key={`${setIdx}-${tile.id}`}
                  tile={tile}
                  canPlay={setIdx === 0 && canPlayVideos}
                  ariaHidden={setIdx > 0}
                />
              ))}
            </Fragment>
          ))}
        </div>
      </div>

      {!reducedMotion ? (
        <div className="home-showcase-marquee-controls">
          <button
            type="button"
            aria-pressed={isPaused}
            onClick={() => setIsPaused((prev) => !prev)}
            className="type-pill cursor-pointer rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-brand-cream)] px-4 py-1.5 text-[var(--color-brand-black)] transition-surface hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)]"
          >
            {isPaused ? 'Play showcase reel' : 'Pause showcase reel'}
          </button>
        </div>
      ) : null}
    </div>
  );
}
