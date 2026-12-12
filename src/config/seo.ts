import { useEffect } from 'react';
import { COMPANY_CONFIG } from '@/config/company';
import { APP_ROUTES } from '@/config/routes';

export const SEO_DEFAULTS = {
  title: 'The Hype Co. | Events, Exhibitions & Experiences',
  description:
    'The Hype Co. provides event management, exhibitions, brand activations and production services, from creative concept to on-ground execution.',
  siteName: COMPANY_CONFIG.brandName,
  ogImagePath: '/assets/brand/the-hype-co-og.png',
  ogImageAlt: 'THE HYPE CO. — Events, Exhibitions and Experiences',
} as const;

const DISALLOWED_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  '::1',
  '0.0.0.0',
  'two26.studio',
  'www.two26.studio',
  'example.com',
  'example.org',
  'your-domain.com',
]);

/**
 * Validates that a configured site origin is a real public HTTPS (or non-local HTTP) domain
 * before emitting canonical, Open Graph URL, or structured-data absolute links.
 */
export function resolveConfirmedSiteUrl(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:') return null;
    if (DISALLOWED_HOSTS.has(host) || host.endsWith('.local')) return null;
    return `${parsed.origin}`;
  } catch {
    return null;
  }
}

export function isIndexingEnabled(flag: string | undefined, siteUrl: string | null): boolean {
  return flag === 'true' && siteUrl !== null;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  robots: string;
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const siteUrl = resolveConfirmedSiteUrl(import.meta.env.VITE_SITE_URL);
  const allowIndex = isIndexingEnabled(import.meta.env.VITE_ENABLE_INDEXING, siteUrl);

  if (pathname === APP_ROUTES.HOME) {
    return {
      title: SEO_DEFAULTS.title,
      description: SEO_DEFAULTS.description,
      robots: allowIndex ? 'index, follow' : 'noindex, nofollow',
    };
  }

  return {
    title: `Scheduled Future Page | ${COMPANY_CONFIG.legalTitle}`,
    description: SEO_DEFAULTS.description,
    robots: 'noindex, nofollow',
  };
}

function upsertMetaTag(name: string, content: string): void {
  if (typeof document === 'undefined') return;
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * Synchronizes document title, meta description, and route-level robots directives cleanly
 * without emitting fake canonical URLs when no confirmed domain is configured.
 */
export function useRouteSeo(pathname: string): void {
  useEffect(() => {
    const meta = getRouteSeoMeta(pathname);
    document.title = meta.title;
    upsertMetaTag('description', meta.description);
    upsertMetaTag('robots', meta.robots);
  }, [pathname]);
}
