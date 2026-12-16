import { UPGRADED_PHOTO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import type { UpgradedPhotoId } from '@/types/media';

/** Responsive photography inside the established category/art slots. */
export function ServicePhoto({
  id,
  decorative = false,
}: {
  id: UpgradedPhotoId;
  decorative?: boolean;
}) {
  const asset = UPGRADED_PHOTO_REGISTRY[id];
  return (
    <img
      className="sdetail-service-photo"
      src={asset.variants[768].url}
      srcSet={getUpgradedPhotoSrcSet(id)}
      sizes={decorative ? '64px' : '(max-width: 767px) 90vw, 36vw'}
      width={asset.variants[768].width}
      height={asset.variants[768].height}
      alt={decorative ? '' : asset.alt}
      loading="lazy"
      decoding="async"
    />
  );
}
