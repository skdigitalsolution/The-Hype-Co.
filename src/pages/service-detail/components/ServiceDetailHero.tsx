import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { APP_ROUTES } from '@/config/routes';
import { IMAGE_REGISTRY, VIDEO_REGISTRY, getImageSrcSet } from '@/data/assets';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ServiceDetailHeroConfig } from '../types/serviceDetail.types';

interface ServiceDetailHeroProps {
  hero: ServiceDetailHeroConfig;
  heroIllustration?: ReactNode;
  activeVideoSlot: string | null;
  onClaimVideo: (slotId: string) => void;
  onReleaseVideo: (slotId: string) => void;
}

const HERO_SLOT_ID = 'hero-media';

/**
 * Editorial detail-page hero inspired by Two26 project-detail compositions:
 * - Back navigation pill + contextual eyebrow above monumental condensed display H1
 * - Subtle tilted black pill tags & concise supporting copy
 * - Separate 16:9 cinema media frame with poster-first loading & explicit playback toggle
 */
export function ServiceDetailHero({
  hero,
  heroIllustration,
  activeVideoSlot,
  onClaimVideo,
  onReleaseVideo,
}: ServiceDetailHeroProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const docVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen, isPreloaderActive } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen || isPreloaderActive;

  const videoAsset = hero.media?.videoId ? VIDEO_REGISTRY[hero.media.videoId] : undefined;
  const fallbackImage = hero.media?.fallbackImageId
    ? IMAGE_REGISTRY[hero.media.fallbackImageId]
    : undefined;

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userPlayRequested, setUserPlayRequested] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const hasVideo = Boolean(videoAsset) && !heroIllustration;

  useEffect(() => {
    const el = frameRef.current;
    if (!el || !hasVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible && !userPaused && !reducedMotion) {
          onClaimVideo(HERO_SLOT_ID);
        } else if (!visible) {
          onReleaseVideo(HERO_SLOT_ID);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onReleaseVideo(HERO_SLOT_ID);
    };
  }, [hasVideo, onClaimVideo, onReleaseVideo, reducedMotion, userPaused]);

  const shouldMountVideo =
    hasVideo &&
    Boolean(videoAsset) &&
    !reducedMotion &&
    !videoFailed &&
    (inView || userPlayRequested);
  const canPlay =
    shouldMountVideo &&
    docVisible &&
    !overlayOpen &&
    !userPaused &&
    inView &&
    activeVideoSlot === HERO_SLOT_ID;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !shouldMountVideo) return;
    if (canPlay) {
      void videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    } else if (!videoEl.paused) {
      videoEl.pause();
      setIsPlaying(false);
    }
  }, [canPlay, shouldMountVideo]);

  const togglePlayback = () => {
    if (!hasVideo || reducedMotion || videoFailed) return;
    if (isPlaying || (!userPaused && activeVideoSlot === HERO_SLOT_ID)) {
      setUserPaused(true);
      setUserPlayRequested(false);
      onReleaseVideo(HERO_SLOT_ID);
      setIsPlaying(false);
      videoRef.current?.pause();
    } else {
      setUserPaused(false);
      setUserPlayRequested(true);
      onClaimVideo(HERO_SLOT_ID);
    }
  };

  const posterUrl = videoAsset ? videoAsset.posterUrl : (fallbackImage?.variants[1280].url ?? '');
  const posterWidth = videoAsset
    ? videoAsset.posterWidth
    : (fallbackImage?.variants[1280].width ?? 1280);
  const posterHeight = videoAsset
    ? videoAsset.posterHeight
    : (fallbackImage?.variants[1280].height ?? 720);

  const posterSrcSet = !videoAsset && fallbackImage ? getImageSrcSet(fallbackImage.id) : undefined;
  const posterSizes = !videoAsset && fallbackImage ? '(max-width: 767px) 94vw, 92vw' : undefined;

  return (
    <section className="sdetail-hero" aria-labelledby="service-detail-hero-title">
      <div className="sdetail-container">
        <div className="sdetail-hero-topbar">
          <Link to={APP_ROUTES.SERVICES} className="sdetail-back-pill">
            <span aria-hidden="true">←</span>
            <span>{hero.backLinkLabel}</span>
          </Link>
          <p className="sdetail-eyebrow sdetail-hero-eyebrow">{hero.eyebrow}</p>
        </div>

        <HeroComposition className="sdetail-hero-heading-wrap" variant={hero.canonicalTitle}>
          <HeroHeading
            id="service-detail-hero-title"
            className="sdetail-hero-title"
            data-sdetail-hero-reveal
          >
            <span className="sdetail-hero-line" data-hero-line>
              {hero.headlineLines[0]}
            </span>
            <span className="sdetail-hero-line sdetail-hero-line-end" data-hero-line>
              {hero.headlineLines[1]}
            </span>
          </HeroHeading>

          {hero.pills.map((pill, idx) => {
            const letter = (['a', 'b', 'c', 'd'] as const)[idx] ?? 'c';
            return (
              <FloatingPill
                key={pill}
                className={`sdetail-hero-pill sdetail-hero-pill-${letter}`}
                tone={
                  (hero.canonicalTitle.includes('MICE') && (idx === 1 || idx === 3)) ||
                  ((hero.canonicalTitle.includes('Exhibitions') ||
                    hero.canonicalTitle.includes('Experiential')) &&
                    idx === 2)
                    ? 'orange'
                    : 'black'
                }
              >
                {pill}
              </FloatingPill>
            );
          })}
        </HeroComposition>

        <div className="sdetail-hero-meta-row">
          <p className="sdetail-hero-canonical">{hero.canonicalTitle}</p>
          <p className="sdetail-hero-supporting">{hero.supportingCopy}</p>
        </div>

        <figure className="sdetail-hero-figure" data-sdetail-media-reveal>
          {heroIllustration ? (
            <>
              <div className="sdetail-hero-diagram-frame">{heroIllustration}</div>
              {hero.illustrationDisclosure ? (
                <figcaption className="sdetail-caption">{hero.illustrationDisclosure}</figcaption>
              ) : null}
            </>
          ) : hero.media ? (
            <>
              <div ref={frameRef} className="sdetail-hero-media-frame">
                <img
                  src={posterUrl}
                  srcSet={posterSrcSet}
                  sizes={posterSizes}
                  width={posterWidth}
                  height={posterHeight}
                  alt={hero.media.alt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="sdetail-hero-poster"
                />

                {shouldMountVideo && videoAsset ? (
                  <video
                    ref={videoRef}
                    className={`sdetail-hero-video${isPlaying ? ' is-playing' : ''}`}
                    src={
                      (hero.media?.videoVariant === 'alternate'
                        ? (videoAsset.alternate ?? videoAsset.primary)
                        : videoAsset.primary
                      ).url
                    }
                    poster={videoAsset.posterUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={hero.media.alt}
                    onError={() => {
                      setVideoFailed(true);
                      setIsPlaying(false);
                    }}
                  />
                ) : null}

                {hasVideo && !reducedMotion && !videoFailed ? (
                  <button
                    type="button"
                    className="sdetail-video-toggle"
                    onClick={togglePlayback}
                    aria-pressed={isPlaying}
                  >
                    {isPlaying ? 'Pause video' : 'Play video'}
                  </button>
                ) : null}
              </div>
              <figcaption className="sdetail-caption">{hero.media.disclosure}</figcaption>
            </>
          ) : null}
        </figure>
      </div>
    </section>
  );
}
