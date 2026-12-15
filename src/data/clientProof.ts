import type { ServiceId } from '@/types/service';

export type PortfolioCategory =
  'corporate-events' | 'exhibitions' | 'weddings' | 'brand-activations' | 'concerts';

/** Only client-authorized, genuine project records may enter this collection. */
export interface FeaturedProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  services: readonly ServiceId[];
  summary: string;
  scope: string;
  media: readonly { url: string; alt: string; kind: 'photo' | 'video'; rightsEvidence: string }[];
  publicationPermission: { approved: true; evidence: string };
  clientName?: string;
  location?: string;
  eventDate?: string;
  verifiedResults?: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  attribution: { name: string; role?: string; company?: string };
  publicationPermission: { approved: true; evidence: string };
  sourceEvidence: string;
}

// Intentional empty integration points. Never seed with fictional production content.
export const featuredProjects: readonly FeaturedProject[] = [];
export const clientTestimonials: readonly ClientTestimonial[] = [];
