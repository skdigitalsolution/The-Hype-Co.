import { getServiceRoute } from '@/config/routes';
import type { ServiceCategory } from '@/types/service';

/**
 * Eight confirmed service categories mapped to canonical stock media IDs.
 * Copy fields remain undefined until client-approved service copy is supplied.
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'SRV-01',
    order: 1,
    title: 'Events & Live Experiences',
    slug: 'events-live-experiences',
    route: getServiceRoute('events-live-experiences'),
    primaryImageId: 'IMG-01',
    isSharedImage: true,
    optionalVideoIds: ['VID-02', 'VID-04', 'VID-05', 'VID-09', 'VID-11'],
    visualContextNote: 'Shares canonical auditorium image IMG-01 with MICE & Digital support.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-02',
    order: 2,
    title: 'Exhibitions, Trade Shows & Conferences',
    slug: 'exhibitions-trade-shows-conferences',
    route: getServiceRoute('exhibitions-trade-shows-conferences'),
    primaryImageId: 'IMG-02',
    isSharedImage: true,
    optionalVideoIds: [],
    visualContextNote:
      'Uses India-grounded street booth proxy IMG-02; replace with genuine trade-show booth photography when available.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-03',
    order: 3,
    title: 'Experiential Marketing & Brand Activations',
    slug: 'experiential-marketing-brand-activations',
    route: getServiceRoute('experiential-marketing-brand-activations'),
    primaryImageId: 'IMG-02',
    isSharedImage: true,
    optionalVideoIds: ['VID-06'],
    visualContextNote: 'Shares canonical activation stall image IMG-02 with Exhibitions.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-04',
    order: 4,
    title: 'MICE & Corporate Travel',
    slug: 'mice-corporate-travel',
    route: getServiceRoute('mice-corporate-travel'),
    primaryImageId: 'IMG-01',
    isSharedImage: true,
    optionalVideoIds: ['VID-03', 'VID-14'],
    visualContextNote:
      'Shares canonical corporate auditorium image IMG-01; gala clip VID-03 available.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-05',
    order: 5,
    title: 'Weddings & Social Celebrations',
    slug: 'weddings-social-celebrations',
    route: getServiceRoute('weddings-social-celebrations'),
    primaryImageId: 'IMG-03',
    isSharedImage: false,
    optionalVideoIds: ['VID-12', 'VID-13', 'VID-14'],
    visualContextNote: 'Dedicated Indian wedding stage photo IMG-03 and 3 wedding video clips.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-06',
    order: 6,
    title: 'Sports & Entertainment',
    slug: 'sports-entertainment',
    route: getServiceRoute('sports-entertainment'),
    primaryImageId: 'IMG-04',
    isSharedImage: false,
    optionalVideoIds: ['VID-04', 'VID-08', 'VID-10'],
    visualContextNote:
      'Dedicated Hyderabad stadium photo IMG-04; third-party stadium signage visible (context only).',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-07',
    order: 7,
    title: 'Digital & Integrated Communication',
    slug: 'digital-integrated-communication',
    route: getServiceRoute('digital-integrated-communication'),
    primaryImageId: 'IMG-01',
    isSharedImage: true,
    optionalVideoIds: ['VID-07'],
    visualContextNote:
      'Supporting auditorium image IMG-01 paired with Mixkit LED stage clip VID-07; add genuine interactive tech photo later.',
    isStockVisualOnly: true,
  },
  {
    id: 'SRV-08',
    order: 8,
    title: 'PR & Media Engagement',
    slug: 'pr-media-engagement',
    route: getServiceRoute('pr-media-engagement'),
    primaryImageId: 'IMG-05',
    isSharedImage: false,
    optionalVideoIds: [],
    visualContextNote: 'Dedicated Indian media/press photo IMG-05; third-party mic logos visible.',
    isStockVisualOnly: true,
  },
];
