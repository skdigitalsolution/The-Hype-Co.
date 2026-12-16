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
import type {
  ServiceDetailGalleryConfig,
  ServiceGalleryTileConfig,
} from '../types/serviceDetail.types';

interface ServiceAtmosphereGalleryProps {
  gallery: ServiceDetailGalleryConfig;
  activeVideoSlot: string | null;
  onClaimVideo: (slotId: string) => void;
  onReleaseVideo: (slotId: string) => void;
}

function GalleryTile({
  tile,
  activeVideoSlot,
  onClaimVideo,
  onReleaseVideo,
}: {
  tile: ServiceGalleryTileConfig;
  activeVideoSlot: string | null;
  onClaimVideo: (slotId: string) => void;
  onReleaseVideo: (slotId: string) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const docVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen, isPreloaderActive } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen || isPreloaderActive;

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userPlayRequested, setUserPlayRequested] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const imageAsset = tile.upgradedPhotoId
    ? UPGRADED_PHOTO_REGISTRY[tile.upgradedPhotoId]
    : tile.imageId
      ? IMAGE_REGISTRY[tile.imageId]
      : undefined;
  const videoAsset = tile.videoId ? VIDEO_REGISTRY[tile.videoId] : undefined;
  const slotId = `gallery-${tile.id}`;
  const hasPlayableVideo = Boolean(tile.useVideoPlayer && videoAsset);
  const autoPlay = tile.autoPlay !== false;

  useEffect(() => {
    const el = frameRef.current;
    if (!el || !hasPlayableVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible && (autoPlay || userPlayRequested) && !userPaused && !reducedMotion) {
          onClaimVideo(slotId);
        } else if (!visible) {
          onReleaseVideo(slotId);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      onReleaseVideo(slotId);
    };
  }, [
    autoPlay,
    hasPlayableVideo,
    onClaimVideo,
    onReleaseVideo,
    reducedMotion,
    slotId,
    userPaused,
    userPlayRequested,
  ]);

  const shouldMountVideo =
    hasPlayableVideo &&
    Boolean(videoAsset) &&
    !reducedMotion &&
    !videoFailed &&
    (autoPlay || userPlayRequested) &&
    (inView || userPlayRequested);

  const canPlay =
    shouldMountVideo &&
    docVisible &&
    !overlayOpen &&
    !userPaused &&
    inView &&
    activeVideoSlot === slotId;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldMountVideo) return;
    if (canPlay) {
      void el
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    } else if (!el.paused) {
      el.pause();
      setIsPlaying(false);
    }
  }, [canPlay, shouldMountVideo]);

  const togglePlayback = () => {
    if (!hasPlayableVideo || reducedMotion || videoFailed) return;
    if (isPlaying || (!userPaused && activeVideoSlot === slotId)) {
      setUserPaused(true);
      setUserPlayRequested(false);
      onReleaseVideo(slotId);
      setIsPlaying(false);
      videoRef.current?.pause();
    } else {
      setUserPaused(false);
      setUserPlayRequested(true);
      onClaimVideo(slotId);
    }
  };

  const imgSrc = imageAsset ? imageAsset.variants[1280].url : (videoAsset?.posterUrl ?? '');
  const imgSrcSet = tile.upgradedPhotoId
    ? getUpgradedPhotoSrcSet(tile.upgradedPhotoId)
    : tile.imageId
      ? getImageSrcSet(tile.imageId)
      : undefined;
  const imgWidth = imageAsset ? imageAsset.variants[1280].width : (videoAsset?.posterWidth ?? 1280);
  const imgHeight = imageAsset
    ? imageAsset.variants[1280].height
    : (videoAsset?.posterHeight ?? 720);

  return (
    <figure
      className={`sdetail-gallery-tile sdetail-gallery-${tile.layoutRole}`}
      data-sdetail-media-reveal
    >
      <div ref={frameRef} className={`sdetail-gallery-frame sdetail-aspect-${tile.layoutRole}`}>
        <img
          src={imgSrc}
          srcSet={imgSrcSet}
          sizes={
            imgSrcSet
              ? tile.layoutRole === 'wide'
                ? '(max-width: 767px) 94vw, 92vw'
                : '(max-width: 767px) 94vw, 46vw'
              : undefined
          }
          width={imgWidth}
          height={imgHeight}
          alt={tile.alt}
          loading="lazy"
          decoding="async"
          className="sdetail-gallery-img"
        />

        {shouldMountVideo && videoAsset ? (
          <video
            ref={videoRef}
            className={`sdetail-gallery-video${isPlaying ? ' is-playing' : ''}`}
            src={
              (tile.videoVariant === 'alternate'
                ? (videoAsset.alternate ?? videoAsset.primary)
                : videoAsset.primary
              ).url
            }
            poster={videoAsset.posterUrl}
            muted
            loop
            playsInline
            preload="none"
            aria-label={tile.alt}
            onError={() => {
              setVideoFailed(true);
              setIsPlaying(false);
            }}
          />
        ) : null}

        {hasPlayableVideo && !reducedMotion && !videoFailed ? (
          <button
            type="button"
            className="sdetail-video-toggle"
            onClick={togglePlayback}
            aria-pressed={isPlaying}
          >
            {isPlaying ? 'Pause clip' : 'Play clip'}
          </button>
        ) : null}
      </div>
      <figcaption className="sdetail-caption">{tile.caption}</figcaption>
    </figure>
  );
}

/**
 * Editorial asymmetric event atmosphere gallery combining full-width keystone still,
 * portrait highlight frame, poster-first video production reel, and supporting event scene.
 */
export function ServiceAtmosphereGallery({
  gallery,
  activeVideoSlot,
  onClaimVideo,
  onReleaseVideo,
}: ServiceAtmosphereGalleryProps) {
  return (
    <section className="sdetail-gallery" aria-labelledby="service-detail-gallery-title">
      <div className="sdetail-container">
        <div className="sdetail-section-header">
          <p className="sdetail-eyebrow">{gallery.eyebrow}</p>
          <h2
            id="service-detail-gallery-title"
            className="sdetail-section-display"
            data-sdetail-reveal
          >
            {gallery.headingLines[0]}
            <br />
            {gallery.headingLines[1]}
          </h2>
          <p className="sdetail-section-lead">{gallery.lead}</p>
        </div>

        <div className="sdetail-gallery-grid">
          {gallery.tiles.map((tile) => (
            <GalleryTile
              key={tile.id}
              tile={tile}
              activeVideoSlot={activeVideoSlot}
              onClaimVideo={onClaimVideo}
              onReleaseVideo={onReleaseVideo}
            />
          ))}
        </div>

        <p className="sdetail-gallery-disclosure">{gallery.disclosure}</p>
      </div>
    </section>
  );
}
