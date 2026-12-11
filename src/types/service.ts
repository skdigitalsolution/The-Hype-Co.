import type { CanonicalImageId, VideoAssetId } from './media';

export type ServiceSlug =
  | 'events-live-experiences'
  | 'exhibitions-trade-shows-conferences'
  | 'experiential-marketing-brand-activations'
  | 'mice-corporate-travel'
  | 'weddings-social-celebrations'
  | 'sports-entertainment'
  | 'digital-integrated-communication'
  | 'pr-media-engagement';

export interface ServiceCategory {
  id: string;
  order: number;
  title: string;
  slug: ServiceSlug;
  route: `/services/${ServiceSlug}`;
  primaryImageId: CanonicalImageId;
  isSharedImage: boolean;
  optionalVideoIds: VideoAssetId[];
  visualContextNote: string;
  /** Future client-approved copy fields; kept undefined until client copy is finalized. */
  shortSummary?: string;
  detailedDescription?: string;
  deliverables?: string[];
  isStockVisualOnly: true;
}
