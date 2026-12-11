import type { ReactNode } from 'react';
import { IMAGE_REGISTRY, VIDEO_REGISTRY, getImageSrcSet } from '@/data/assets';
import type { CanonicalImageId, VideoAssetId } from '@/types/media';
import { cn } from '@/utils/cn';

export type MediaAspect = 'landscape' | 'portrait' | 'square' | 'wide' | 'auto';
export type MediaRadius = 'none' | 'card' | 'stage';

export interface MediaFrameProps {
  imageId?: CanonicalImageId;
  posterForVideoId?: VideoAssetId;
  sizes?: string;
  alt?: string;
  aspect?: MediaAspect;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  radius?: MediaRadius;
  perspectiveStage?: boolean;
  eager?: boolean;
  caption?: ReactNode;
  className?: string;
}

const ASPECT_CLASSES: Record<MediaAspect, string> = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
  wide: 'aspect-[16/9]',
  auto: '',
};

const RADIUS_CLASSES: Record<MediaRadius, string> = {
  none: 'rounded-none',
  card: 'rounded-[var(--radius-card)]',
  stage: 'rounded-[var(--radius-stage)]',
};

/**
 * Reusable media container primitive supporting responsive WebP `srcSet`,
 * poster-first video previews (without auto-playing heavy video streams),
 * aspect-ratio discipline, object positioning, and 3D transform containment.
 */
export function MediaFrame({
  imageId,
  posterForVideoId,
  sizes = '(max-width: 767px) 92vw, (max-width: 991px) 46vw, 31vw',
  alt,
  aspect = 'landscape',
  objectFit = 'cover',
  objectPosition = 'center center',
  radius = 'card',
  perspectiveStage = false,
  eager = false,
  caption,
  className,
}: MediaFrameProps) {
  const imageAsset = imageId ? IMAGE_REGISTRY[imageId] : undefined;
  const videoAsset = posterForVideoId ? VIDEO_REGISTRY[posterForVideoId] : undefined;

  const src = imageAsset ? imageAsset.variants[768].url : videoAsset ? videoAsset.posterUrl : '';
  const srcSet = imageAsset ? getImageSrcSet(imageAsset.id) : undefined;
  const width = imageAsset
    ? imageAsset.variants[768].width
    : videoAsset
      ? videoAsset.posterWidth
      : undefined;
  const height = imageAsset
    ? imageAsset.variants[768].height
    : videoAsset
      ? videoAsset.posterHeight
      : undefined;
  const resolvedAlt =
    alt ??
    imageAsset?.altTemplate ??
    (videoAsset ? `${videoAsset.title} poster frame` : 'Production media preview');

  const frameContent = (
    <figure className={cn('m-0 flex flex-col gap-2', className)}>
      <div
        className={cn(
          'relative w-full overflow-hidden bg-[var(--color-brand-cream-secondary)]',
          ASPECT_CLASSES[aspect],
          RADIUS_CLASSES[radius],
        )}
      >
        {src ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            width={width}
            height={height}
            alt={resolvedAlt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            style={{ objectPosition }}
            className={cn(
              'block h-full w-full',
              objectFit === 'contain' ? 'object-contain' : 'object-cover',
            )}
          />
        ) : null}
      </div>
      {caption ? (
        <figcaption className="type-caption text-[var(--color-text-muted)]">{caption}</figcaption>
      ) : null}
    </figure>
  );

  if (perspectiveStage) {
    return <div className="media-perspective-stage">{frameContent}</div>;
  }

  return frameContent;
}
