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

export function getServiceRoute(slug: ServiceSlug): `/services/${ServiceSlug}` {
  return `/services/${slug}`;
}
