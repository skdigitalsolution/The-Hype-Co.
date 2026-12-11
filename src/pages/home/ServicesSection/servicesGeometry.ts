import type { ServiceSlug } from '@/types/service';

export interface ServicePathAnchor {
  slug: ServiceSlug;
  /** Horizontal center along the SVG canvas as percentage (0..100) */
  xPct: number;
  /** Vertical center along the SVG canvas as percentage (0..100) */
  yPct: number;
  /** Exact normalized arc-length progress [0..1] where the path passes this anchor */
  pathProgress: number;
}

export interface ServicesPathSpec {
  viewBoxWidth: number;
  viewBoxHeight: number;
  strokeWidth: number;
  pathD: string;
  anchors: readonly ServicePathAnchor[];
}

/**
 * Original 8-node rollercoaster S-curve SVG geometry with 2 smooth C1 loop-de-loops
 * for desktop/tablet viewports (>= 768px). Total measured arc length ~9940 viewBox units.
 */
export const DESKTOP_SERVICES_PATH: ServicesPathSpec = {
  viewBoxWidth: 1600,
  viewBoxHeight: 2450,
  strokeWidth: 16,
  pathD:
    'M1585,24 C1361,52 1274,145.8 1090,255 C898,369 667.5,428.8 480,535 C322.5,624.3 352.8,817 280,817 C228,817 188,777 188,725 C188,673 228,633 280,633 C332,633 372,671 372,725 C372,776 889,825 1120,895 C1309.8,952.5 1395,902.8 1395,1035 C1395,1167.3 734.5,1113.5 520,1185 C330.3,1248.3 205,1192.8 205,1325 C205,1457.3 865.5,1398.5 1080,1470 C1269.8,1533.3 1395,1477.8 1395,1610 C1395,1742.3 691.5,1657.5 490,1755 C327.3,1833.8 352.8,2027 280,2027 C228,2027 188,1987 188,1935 C188,1883 228,1843 280,1843 C332,1843 372,1881 372,1935 C372,1986 879,1992 1110,2055 C1283.3,2102.3 1390,2075 1390,2175 C1390,2275 754.5,2240 540,2305 C358.5,2360 199,2407 15,2430',
  anchors: [
    {
      slug: 'events-live-experiences',
      xPct: (1090 / 1600) * 100,
      yPct: (255 / 2450) * 100,
      pathProgress: 0.0556,
    },
    {
      slug: 'exhibitions-trade-shows-conferences',
      xPct: (480 / 1600) * 100,
      yPct: (535 / 2450) * 100,
      pathProgress: 0.1232,
    },
    {
      slug: 'experiential-marketing-brand-activations',
      xPct: (1120 / 1600) * 100,
      yPct: (895 / 2450) * 100,
      pathProgress: 0.2808,
    },
    {
      slug: 'mice-corporate-travel',
      xPct: (520 / 1600) * 100,
      yPct: (1185 / 2450) * 100,
      pathProgress: 0.407,
    },
    {
      slug: 'weddings-social-celebrations',
      xPct: (1080 / 1600) * 100,
      yPct: (1470 / 2450) * 100,
      pathProgress: 0.5364,
    },
    {
      slug: 'sports-entertainment',
      xPct: (490 / 1600) * 100,
      yPct: (1755 / 2450) * 100,
      pathProgress: 0.6689,
    },
    {
      slug: 'digital-integrated-communication',
      xPct: (1110 / 1600) * 100,
      yPct: (2055 / 2450) * 100,
      pathProgress: 0.8244,
    },
    {
      slug: 'pr-media-engagement',
      xPct: (540 / 1600) * 100,
      yPct: (2305 / 2450) * 100,
      pathProgress: 0.9456,
    },
  ],
};

/**
 * Simplified 8-node continuous portrait S-curve SVG geometry (no loop-de-loops)
 * for mobile viewports (<= 767px). Total measured arc length ~3187 viewBox units.
 */
export const MOBILE_SERVICES_PATH: ServicesPathSpec = {
  viewBoxWidth: 400,
  viewBoxHeight: 1760,
  strokeWidth: 8,
  pathD:
    'M392,18 C312,56 275,123 205,175 C135,227 46,224.2 46,280 C46,335.8 125,333 195,385 C265,437 354,434.2 354,490 C354,545.8 275,543 205,595 C135,647 46,644.2 46,700 C46,755.8 125,753 195,805 C265,857 354,854.2 354,910 C354,965.8 275,963 205,1015 C135,1067 46,1064.2 46,1120 C46,1175.8 125,1173 195,1225 C265,1277 354,1274.2 354,1330 C354,1385.8 275,1383 205,1435 C135,1487 46,1485.8 46,1538 C46,1590.2 120,1587 195,1635 C270,1683 298,1707 388,1742',
  anchors: [
    {
      slug: 'events-live-experiences',
      xPct: (205 / 400) * 100,
      yPct: (175 / 1760) * 100,
      pathProgress: 0.077,
    },
    {
      slug: 'exhibitions-trade-shows-conferences',
      xPct: (195 / 400) * 100,
      yPct: (385 / 1760) * 100,
      pathProgress: 0.1992,
    },
    {
      slug: 'experiential-marketing-brand-activations',
      xPct: (205 / 400) * 100,
      yPct: (595 / 1760) * 100,
      pathProgress: 0.3214,
    },
    {
      slug: 'mice-corporate-travel',
      xPct: (195 / 400) * 100,
      yPct: (805 / 1760) * 100,
      pathProgress: 0.4436,
    },
    {
      slug: 'weddings-social-celebrations',
      xPct: (205 / 400) * 100,
      yPct: (1015 / 1760) * 100,
      pathProgress: 0.5658,
    },
    {
      slug: 'sports-entertainment',
      xPct: (195 / 400) * 100,
      yPct: (1225 / 1760) * 100,
      pathProgress: 0.6881,
    },
    {
      slug: 'digital-integrated-communication',
      xPct: (205 / 400) * 100,
      yPct: (1435 / 1760) * 100,
      pathProgress: 0.8103,
    },
    {
      slug: 'pr-media-engagement',
      xPct: (195 / 400) * 100,
      yPct: (1635 / 1760) * 100,
      pathProgress: 0.9306,
    },
  ],
};
