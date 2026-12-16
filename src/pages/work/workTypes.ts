import type { UpgradedPhotoId, VideoAssetId } from '@/types/media';
import type { ServiceId } from '@/types/service';

export type WorkCategory =
  | 'corporate-events'
  | 'exhibitions'
  | 'weddings'
  | 'brand-activations'
  | 'concerts'
  | 'sports'
  | 'mice'
  | 'digital'
  | 'pr'
  | 'behind-the-scenes';
export type WorkClassification =
  | 'verified-client-project'
  | 'client-supplied-pending-attribution'
  | 'licensed-illustrative-photograph'
  | 'licensed-illustrative-video'
  | 'conceptual-render';
interface WorkEntryBase {
  id: string;
  title: string;
  category: WorkCategory;
  serviceId: ServiceId;
  description: string;
  alternativeText: string;
  sourceReference: string;
  projectVerificationStatus: 'not-a-client-project' | 'pending' | 'verified';
  publicationApprovalStatus: 'pending' | 'approved';
  sourceClassification: WorkClassification;
  optionalProjectSlug?: string;
  optionalVerifiedClientName?: string;
  optionalVerifiedDate?: string;
  optionalVerifiedLocation?: string;
}
export type WorkEntry = WorkEntryBase &
  (
    | {
        mediaType: 'photo';
        assetId: UpgradedPhotoId;
      }
    | {
        mediaType: 'video';
        assetId: VideoAssetId;
      }
  );
