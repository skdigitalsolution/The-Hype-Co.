import { IMAGE_REGISTRY, getImageSrcSet } from '@/data/assets';
import type { CanonicalImageId } from '@/types/media';
import { cn } from '@/utils/cn';

interface AssetVerifyImageProps {
  id: CanonicalImageId;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function AssetVerifyImage({ id, sizes, className, eager = false }: AssetVerifyImageProps) {
  const asset = IMAGE_REGISTRY[id];
  const fallback = asset.variants[768];

  return (
    <img
      src={fallback.url}
      srcSet={getImageSrcSet(id)}
      sizes={sizes}
      width={fallback.width}
      height={fallback.height}
      alt={asset.altTemplate}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('w-full h-full object-cover', className)}
    />
  );
}
