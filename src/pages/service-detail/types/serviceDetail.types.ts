import type { CanonicalImageId, UpgradedPhotoId, VideoAssetId } from '@/types/media';
import type { ServiceId, ServiceSlug } from '@/types/service';

export interface ServiceDetailHeroConfig {
  eyebrow: string;
  canonicalTitle: string;
  headlineLines: readonly [string, string];
  pills: readonly string[];
  supportingCopy: string;
  backLinkLabel: string;
  illustrationDisclosure?: string;
  media?: {
    videoId?: VideoAssetId;
    fallbackImageId?: CanonicalImageId;
    videoVariant?: 'primary' | 'alternate';
    alt: string;
    disclosure: string;
  };
}

export interface ServiceDetailIntroConfig {
  eyebrow: string;
  asideLabel: string;
  asideDetail: string;
  headingLines: readonly [string, string];
  paragraphs: readonly string[];
  scopeTags: readonly string[];
  media?: {
    upgradedPhotoId: UpgradedPhotoId;
    caption: string;
  };
}

export interface ServiceExperienceCategoryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  coordinationFocus: string;
  examples: readonly string[];
}

export interface ServiceDetailCategoriesConfig {
  eyebrow: string;
  headingLines: readonly [string, string];
  lead: string;
  items: readonly ServiceExperienceCategoryItem[];
}

export interface ServiceGalleryTileConfig {
  id: string;
  layoutRole: 'wide' | 'feature' | 'tall' | 'supporting';
  caption: string;
  imageId?: CanonicalImageId;
  upgradedPhotoId?: UpgradedPhotoId;
  videoId?: VideoAssetId;
  useVideoPlayer?: boolean;
  autoPlay?: boolean;
  videoVariant?: 'primary' | 'alternate';
  alt: string;
  aspectLabel: string;
}

export interface ServiceDetailGalleryConfig {
  eyebrow: string;
  headingLines: readonly [string, string];
  lead: string;
  disclosure: string;
  tiles: readonly ServiceGalleryTileConfig[];
}

export interface ServiceCapabilityItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceDetailCapabilitiesConfig {
  eyebrow: string;
  headingLines: readonly [string, string];
  lead: string;
  items: readonly ServiceCapabilityItem[];
}

export interface ServiceProcessStage {
  step: string;
  title: string;
  description: string;
  photoId?: UpgradedPhotoId;
}

export interface ServiceDetailProcessConfig {
  eyebrow: string;
  headingLines: readonly [string, string];
  lead: string;
  variant?: 'horizon' | 'architectural' | 'ribbon';
  stages: readonly ServiceProcessStage[];
}

export interface ServiceDetailContactConfig {
  eyebrow: string;
  headingLines: readonly [string, string];
  copy: string;
  ctaLabel: string;
  serviceId: ServiceId;
}

export interface RelatedServiceReference {
  id: ServiceId;
  slug: ServiceSlug;
  title: string;
  reason: string;
  photoId?: UpgradedPhotoId;
}

export interface ServiceDetailRelatedConfig {
  eyebrow: string;
  heading: string;
  backLabel: string;
  items: readonly RelatedServiceReference[];
}

export interface ServiceDetailPageConfig {
  serviceId: ServiceId;
  slug: ServiceSlug;
  motionNamespace: string;
  hero: ServiceDetailHeroConfig;
  intro: ServiceDetailIntroConfig;
  categories: ServiceDetailCategoriesConfig;
  gallery?: ServiceDetailGalleryConfig;
  capabilities: ServiceDetailCapabilitiesConfig;
  process: ServiceDetailProcessConfig;
  contact: ServiceDetailContactConfig;
  related: ServiceDetailRelatedConfig;
}
