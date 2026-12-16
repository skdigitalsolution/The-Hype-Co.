import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { UPGRADED_PHOTO_REGISTRY, VIDEO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import { SERVICE_CATEGORIES } from '@/data/services';
import { categoryLabel } from './workContent';
import type { WorkEntry } from './workTypes';

export function WorkMediaCard({
  entry,
  index,
  onPreview,
}: {
  entry: WorkEntry;
  index: number;
  onPreview: (entry: WorkEntry, origin: HTMLElement) => void;
}) {
  const photo = entry.mediaType === 'photo' ? UPGRADED_PHOTO_REGISTRY[entry.assetId] : undefined;
  const clip = entry.mediaType === 'video' ? VIDEO_REGISTRY[entry.assetId] : undefined;
  const service = SERVICE_CATEGORIES.find((s) => s.id === entry.serviceId)!;
  function open(event: MouseEvent<HTMLButtonElement>) {
    onPreview(entry, event.currentTarget);
  }
  return (
    <article className="work-card" data-work-card={entry.id}>
      <button
        type="button"
        className="work-preview"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="work-lightbox"
        aria-label={`${entry.mediaType === 'video' ? 'Play' : 'Preview'} ${entry.title} — ${categoryLabel(entry.category)}`}
      >
        <span className="work-card-frame" data-work-frame>
          <img
            src={photo?.variants[768].url ?? clip!.posterUrl}
            srcSet={
              photo
                ? getUpgradedPhotoSrcSet(
                    photo.id as Extract<WorkEntry, { mediaType: 'photo' }>['assetId'],
                  )
                : undefined
            }
            sizes="(max-width: 767px) 92vw, (max-width: 1199px) 45vw, 31vw"
            width={photo?.variants[768].width ?? clip!.posterWidth}
            height={photo?.variants[768].height ?? clip!.posterHeight}
            alt={entry.alternativeText}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
          />
          <span className="work-preview-label">
            {entry.mediaType === 'video' ? 'Play film ↗' : 'View photograph ↗'}
          </span>
        </span>
      </button>
      <div className="work-card-meta">
        <div>
          <p className="work-category">{categoryLabel(entry.category)}</p>
          <h3>{entry.title}</h3>
        </div>
        <Link
          to={service.route}
          className="work-service-link"
          aria-label={`Explore ${service.title}`}
        >
          ↗
        </Link>
      </div>
      <p className="work-stock-label">
        Illustrative stock {entry.mediaType === 'video' ? 'video' : 'photograph'}
      </p>
    </article>
  );
}
