import { VIDEO_REGISTRY } from '@/data/assets';
import type { HeroMediaConfig } from '@/types/media';

const desktopHero = VIDEO_REGISTRY['VID-02'];
const mobileHero = VIDEO_REGISTRY['VID-01'];

/**
 * Typed hero media manifest resolved directly from verified Phase 03 production assets.
 * Runtime components must select either desktop or mobile conditionally so both videos
 * are never preloaded simultaneously.
 */
export const HERO_MEDIA_CONFIG: HeroMediaConfig = {
  desktop: {
    sourceId: 'VID-02',
    primary: desktopHero.primary,
    lightweight: desktopHero.alternate!,
    posterUrl: desktopHero.posterUrl,
    posterWidth: desktopHero.posterWidth,
    posterHeight: desktopHero.posterHeight,
    orientation: 'landscape',
    reducedMotionFallbackUrl: desktopHero.posterUrl,
  },
  mobile: {
    sourceId: 'VID-01',
    primary: mobileHero.primary,
    highQuality: mobileHero.alternate!,
    posterUrl: mobileHero.posterUrl,
    posterWidth: mobileHero.posterWidth,
    posterHeight: mobileHero.posterHeight,
    orientation: 'portrait',
    reducedMotionFallbackUrl: mobileHero.posterUrl,
  },
};
