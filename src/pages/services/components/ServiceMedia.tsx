import { useEffect, useRef, useState } from 'react';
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
import type { ServiceId } from '@/types/service';
import type { ServiceMediaPlan } from '../data/servicesPageContent';
import { ServicesExhibitionDiagram } from './ServicesHeroArt';

interface ServiceMediaProps {
  serviceId: ServiceId;
  media: ServiceMediaPlan;
  activeVideoId: ServiceId | null;
  onClaimVideo: (serviceId: ServiceId) => void;
  onReleaseVideo: (serviceId: ServiceId) => void;
}

/**
 * Poster-first editorial media presenter for `/services`.
 * - Enforces responsive WebP `srcSet` or crisp vector architectural art (`SRV-02`).
 * - Defers video requests until intersected AND coordinates playback so at most 1 video plays at a time.
 * - Pauses cleanly on reduced motion, tab hide, offscreen exit, or Contact/Mobile overlays.
 * - Preserves explicit user pause/play controls without overriding manual pauses.
 */
export function ServiceMedia({
  serviceId,
  media,
  activeVideoId,
  onClaimVideo,
  onReleaseVideo,
}: ServiceMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const docVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen, isPreloaderActive } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen || isPreloaderActive;

  const hasVideo =
    Boolean(media.videoId) && media.kind !== 'vector-exhibition' && media.kind !== 'photo';
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userPlayRequested, setUserPlayRequested] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const imageAsset = media.imageId ? IMAGE_REGISTRY[media.imageId] : undefined;
  const upgradedPhoto = media.upgradedPhotoId
    ? UPGRADED_PHOTO_REGISTRY[media.upgradedPhotoId]
    : undefined;
  const videoAsset = media.videoId ? VIDEO_REGISTRY[media.videoId] : undefined;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !hasVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible && !userPaused && !reducedMotion) {
          onClaimVideo(serviceId);
        } else if (!visible) {
          onReleaseVideo(serviceId);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onReleaseVideo(serviceId);
    };
  }, [hasVideo, onClaimVideo, onReleaseVideo, reducedMotion, serviceId, userPaused]);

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
    activeVideoId === serviceId;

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

  const handleTogglePlayback = () => {
    if (!hasVideo || reducedMotion || videoFailed) return;
    if (isPlaying || (!userPaused && activeVideoId === serviceId)) {
      setUserPaused(true);
      setUserPlayRequested(false);
      onReleaseVideo(serviceId);
      setIsPlaying(false);
      videoRef.current?.pause();
    } else {
      setUserPaused(false);
      setUserPlayRequested(true);
      onClaimVideo(serviceId);
    }
  };

  const posterSrc = upgradedPhoto
    ? upgradedPhoto.variants[1280].url
    : imageAsset
      ? imageAsset.variants[1280].url
      : videoAsset
        ? videoAsset.posterUrl
        : '';
  const posterSrcSet = upgradedPhoto
    ? getUpgradedPhotoSrcSet(media.upgradedPhotoId!)
    : imageAsset
      ? getImageSrcSet(imageAsset.id)
      : undefined;
  const posterWidth = upgradedPhoto
    ? upgradedPhoto.variants[1280].width
    : imageAsset
      ? imageAsset.variants[1280].width
      : (videoAsset?.posterWidth ?? 1280);
  const posterHeight = upgradedPhoto
    ? upgradedPhoto.variants[1280].height
    : imageAsset
      ? imageAsset.variants[1280].height
      : (videoAsset?.posterHeight ?? 720);

  return (
    <figure className="services-media-figure">
      <div
        ref={containerRef}
        className={`services-media-frame services-media-aspect-${media.aspect}`}
      >
        {media.kind === 'vector-exhibition' ? (
          <ServicesExhibitionDiagram className="services-media-svg" />
        ) : (
          <>
            {posterSrc ? (
              <img
                src={posterSrc}
                srcSet={posterSrcSet}
                sizes={
                  posterSrcSet
                    ? '(max-width: 767px) 92vw, (max-width: 991px) 86vw, 48vw'
                    : undefined
                }
                width={posterWidth}
                height={posterHeight}
                alt={media.alt}
                loading="lazy"
                decoding="async"
                className="services-media-img"
                style={{ objectPosition: media.objectPosition ?? 'center center' }}
              />
            ) : null}

            {shouldMountVideo && videoAsset ? (
              <video
                ref={videoRef}
                className={`services-media-video${isPlaying ? ' is-playing' : ''}`}
                src={videoAsset.primary.url}
                poster={videoAsset.posterUrl}
                muted
                loop
                playsInline
                preload="none"
                aria-label={media.alt}
                onError={() => {
                  setVideoFailed(true);
                  setIsPlaying(false);
                }}
              />
            ) : null}

            {hasVideo && !reducedMotion && !videoFailed ? (
              <button
                type="button"
                className="services-media-toggle"
                onClick={handleTogglePlayback}
                aria-pressed={isPlaying}
              >
                {isPlaying ? 'Pause clip' : 'Play clip'}
              </button>
            ) : null}
          </>
        )}
      </div>
      <figcaption className="services-media-caption">
        <span>
          {serviceId === 'SRV-07' || serviceId === 'SRV-08'
            ? 'Licensed illustrative stock'
            : 'Illustrative stock & conceptual visual'}
          {' — '}
          {media.assetLabel}.
        </span>
        {media.hasThirdPartySignage ? (
          <span> Third-party signage visible in context only.</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
