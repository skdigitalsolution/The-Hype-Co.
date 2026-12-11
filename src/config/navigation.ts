import { APP_ROUTES } from '@/config/routes';
import type { NavigationItem } from '@/types/navigation';

/**
 * Typed primary global navigation aligned with THE HYPE CO. sitemap
 * and Two26 Studio's pill-header hierarchy.
 */
export const PRIMARY_NAV_ITEMS: ReadonlyArray<NavigationItem> = [
  {
    label: 'Home',
    to: APP_ROUTES.HOME,
    implementedInPhase: 'Phase 06–07',
  },
  {
    label: 'About',
    to: APP_ROUTES.ABOUT,
    implementedInPhase: 'Future Page Phase (About Us)',
  },
  {
    label: 'Services',
    to: APP_ROUTES.SERVICES,
    implementedInPhase: 'Future Page Phase (Services Overview)',
  },
  {
    label: 'Work',
    to: APP_ROUTES.WORK,
    implementedInPhase: 'Future Page Phase (Client Portfolio — Pending Real Assets)',
  },
];

export const HEADER_META_TEXT = {
  eyebrow: 'EVENTS • EXHIBITIONS',
  location: 'Maharashtra, India',
  ctaLabel: "Let's Talk",
} as const;
