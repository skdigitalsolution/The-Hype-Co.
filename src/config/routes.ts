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
]);

export function isServiceDetailImplemented(slug: ServiceSlug): boolean {
  return IMPLEMENTED_SERVICE_SLUGS.has(slug);
}

export function getServiceRoute(slug: ServiceSlug): `/services/${ServiceSlug}` {
  return `/services/${slug}`;
}
