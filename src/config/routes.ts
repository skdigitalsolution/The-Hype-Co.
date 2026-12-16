import type { ServiceSlug } from '@/types/service';

export const APP_ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  SERVICE_DETAIL: '/services/:slug',
  WORK: '/work',
  WORK_DETAIL: '/work/:slug',
  CONTACT: '/contact',
} as const;

export const IMPLEMENTED_SERVICE_SLUGS: ReadonlySet<ServiceSlug> = new Set([
  'events-live-experiences',
  'exhibitions-trade-shows-conferences',
  'experiential-marketing-brand-activations',
  'mice-corporate-travel',
  'weddings-social-celebrations',
  'sports-entertainment',
  'digital-integrated-communication',
  'pr-media-engagement',
]);

export function isServiceDetailImplemented(slug: ServiceSlug): boolean {
  return IMPLEMENTED_SERVICE_SLUGS.has(slug);
}

/** Dedicated page implementations; client approval/readiness is tracked separately in docs. */
export const COMPLETED_SERVICE_SLUGS: ReadonlySet<ServiceSlug> = new Set([
  ...IMPLEMENTED_SERVICE_SLUGS,
]);

export function isServiceDetailComplete(slug: ServiceSlug): boolean {
  return COMPLETED_SERVICE_SLUGS.has(slug);
}

export function getServiceRoute(slug: ServiceSlug): `/services/${ServiceSlug}` {
  return `/services/${slug}`;
}
