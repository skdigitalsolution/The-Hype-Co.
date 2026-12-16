export type MediaOrientation = 'landscape' | 'portrait' | 'square';

export type ImageWidth = 480 | 768 | 1280 | 1920;

export interface ImageVariant {
  width: number;
  height: number;
  url: string;
}

export interface BrandAsset {
  id: 'BRAND-01';
  originalUrl: string;
  variants: {
    400: ImageVariant;
    800: ImageVariant;
    1600: ImageVariant;
  };
  aspectRatio: '1:1';
  hasOpaqueBlackBackground: true;
}

export type CanonicalImageId = 'IMG-01' | 'IMG-02' | 'IMG-03' | 'IMG-04' | 'IMG-05';

export type UpgradedPhotoId =
  | 'PHOTO-PR-INTERVIEW'
  | 'PHOTO-PR-CAMERA'
  | 'PHOTO-DIGITAL-WORKSPACE'
  | 'PHOTO-VISUAL-EDITOR'
  | 'PHOTO-SPORTS-STADIUM'
  | 'PHOTO-CONCERT-ARENA'
  | 'PHOTO-FESTIVAL-DUSK'
  | 'PHOTO-STAGE-PREP'
  | 'PHOTO-SOUND-CONSOLE'
  | 'PHOTO-STAGE-SPOTS'
  | 'PHOTO-NIGHT-CROWD'
  | 'PHOTO-WEDDING-PREP'
  | 'PHOTO-WEDDING-TABLE'
  | 'PHOTO-WEDDING-FLORALS'
  | 'PHOTO-EXHIBITION-HALL'
  | 'PHOTO-WEDDING-MANDAP'
  | 'PHOTO-PARTICIPATION'
  | 'PHOTO-CONF-HALL'
  | 'PHOTO-STAGE-RIG'
  | 'PHOTO-BANQUET'
  | 'PHOTO-PRESS'
  | 'PHOTO-PODIUM'
  | 'PHOTO-CLEAN-BOOTH'
  | 'PHOTO-NETWORKING'
  | 'PHOTO-SEMINAR'
  | 'PHOTO-MEETING-CIRCLE'
  | 'PHOTO-CONF-SEATING';

export type Render3DId =
  | '3D-ABOUT-PORTAL'
  | '3D-SERVICES-ORBIT'
  | '3D-EVENTS-RIG'
  | '3D-EXHIB-HERO'
  | '3D-EXHIB-STAGE-01'
  | '3D-EXHIB-STAGE-03'
  | '3D-EXHIB-STAGE-04'
  | '3D-EXHIB-STAGE-05'
  | '3D-EXHIB-EXPLODED'
  | '3D-EXP-HERO'
  | '3D-EXP-CAPS'
  | '3D-MICE-HERO'
  | '3D-MICE-CAPS';

export interface ResponsiveMediaAsset {
  id: string;
  title: string;
  alt: string;
  aspectRatio: string;
  naturalWidth: number;
  naturalHeight: number;
  variants: Partial<Record<ImageWidth, ImageVariant>> & {
    480: ImageVariant;
    768: ImageVariant;
    1280: ImageVariant;
  };
  category: 'stock-photo' | 'conceptual-3d-render';
  sourceNote: string;
}

export interface CanonicalImageAsset {
  id: CanonicalImageId;
  title: string;
  altTemplate: string;
  aspectRatio: '3:2' | '3:4';
  orientation: MediaOrientation;
  naturalWidth: number;
  naturalHeight: number;
  variants: Record<ImageWidth, ImageVariant>;
  isStockVisual: true;
  publishingNote?: string;
}

export type VideoAssetId =
  | 'VID-01'
  | 'VID-02'
  | 'VID-03'
  | 'VID-04'
  | 'VID-05'
  | 'VID-06'
  | 'VID-07'
  | 'VID-08'
  | 'VID-09'
  | 'VID-10'
  | 'VID-11'
  | 'VID-12'
  | 'VID-13'
  | 'VID-14'
  | 'VID-15'
  | 'VID-16'
  | 'VID-17'
  | 'VID-18'
  | 'VID-19';

export interface VideoVariant {
  url: string;
  width: number;
  height: number;
  durationSeconds: number;
  codec: 'h264';
  hasAudio: false;
}

export interface CanonicalVideoAsset {
  id: VideoAssetId;
  title: string;
  orientation: Exclude<MediaOrientation, 'square'>;
  aspectRatio: '16:9' | '9:16';
  posterUrl: string;
  posterWidth: number;
  posterHeight: number;
  primary: VideoVariant;
  alternate?: VideoVariant;
  isStockVisual: true;
  publishingNote?: string;
}

export interface HeroMediaConfig {
  desktop: {
    sourceId: 'VID-02';
    primary: VideoVariant;
    lightweight: VideoVariant;
    posterUrl: string;
    posterWidth: number;
    posterHeight: number;
    orientation: 'landscape';
    reducedMotionFallbackUrl: string;
  };
  mobile: {
    sourceId: 'VID-01';
    primary: VideoVariant;
    highQuality: VideoVariant;
    posterUrl: string;
    posterWidth: number;
    posterHeight: number;
    orientation: 'portrait';
    reducedMotionFallbackUrl: string;
  };
}
