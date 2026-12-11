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
 * and steep inflection crossings for desktop/tablet viewports (>= 768px).
 * Total measured arc length ~9819 viewBox units.
 */
export const DESKTOP_SERVICES_PATH: ServicesPathSpec = {
  viewBoxWidth: 1600,
  viewBoxHeight: 2450,
  strokeWidth: 16,
  pathD:
    'M1585,24 C1377,50 1135,135 1090,255 C1047.3,369 527.5,421 480,535 C432.5,649 325,817 260,817 C208,817 168,777 168,725 C168,673 208,633 260,633 C312,633 352,670 352,725 C352,771.8 1085,775 1120,895 C1153.3,1009 1373.5,963.5 1365,1040 C1356.5,1116.5 553.3,1071 520,1185 C486.8,1299 216.5,1248.5 225,1325 C233.5,1401.5 1046.8,1356 1080,1470 C1113.3,1584 1383.5,1533.5 1375,1610 C1366.5,1686.5 532.8,1641 490,1755 C447.3,1869 325,2027 260,2027 C208,2027 168,1987 168,1935 C168,1883 208,1843 260,1843 C312,1843 352,1880 352,1935 C352,1981.8 1076.8,1945.8 1110,2055 C1143.3,2164.3 1373.5,2102.8 1365,2175 C1356.5,2247.3 592.3,2200.5 540,2305 C487.8,2409.5 191,2408 15,2430',
  anchors: [
    {
      slug: 'events-live-experiences',
      xPct: (1090 / 1600) * 100,
      yPct: (255 / 2450) * 100,
      pathProgress: 0.0576,
    },
    {
      slug: 'exhibitions-trade-shows-conferences',
      xPct: (480 / 1600) * 100,
      yPct: (535 / 2450) * 100,
      pathProgress: 0.1273,
    },
    {
      slug: 'experiential-marketing-brand-activations',
      xPct: (1120 / 1600) * 100,
      yPct: (895 / 2450) * 100,
      pathProgress: 0.2908,
    },
    {
      slug: 'mice-corporate-travel',
      xPct: (520 / 1600) * 100,
      yPct: (1185 / 2450) * 100,
      pathProgress: 0.4109,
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
      pathProgress: 0.6648,
    },
    {
      slug: 'digital-integrated-communication',
      xPct: (1110 / 1600) * 100,
      yPct: (2055 / 2450) * 100,
      pathProgress: 0.8262,
    },
    {
      slug: 'pr-media-engagement',
      xPct: (540 / 1600) * 100,
      yPct: (2305 / 2450) * 100,
      pathProgress: 0.9436,
    },
  ],
};

/**
 * Simplified 8-node continuous portrait S-curve SVG geometry (no loop-de-loops)
 * with alternating steep outer bends (x=74 / x=326) creating clean text pockets
 * for mobile viewports (< 768px). Total measured arc length ~3091 viewBox units.
 */
export const MOBILE_SERVICES_PATH: ServicesPathSpec = {
  viewBoxWidth: 400,
  viewBoxHeight: 1760,
  strokeWidth: 8,
  pathD:
    'M390,18 C300,53 74,99.3 74,180 C74,260.8 326,309.3 326,390 C326,470.8 74,519.3 74,600 C74,680.8 326,729.3 326,810 C326,890.8 74,939.3 74,1020 C74,1100.8 326,1149.3 326,1230 C326,1310.8 74,1359.3 74,1440 C74,1520.8 326,1564 326,1640 C326,1708 112,1709 12,1744',
  anchors: [
    {
      slug: 'events-live-experiences',
      xPct: (74 / 400) * 100,
      yPct: (180 / 1760) * 100,
      pathProgress: 0.1192,
    },
    {
      slug: 'exhibitions-trade-shows-conferences',
      xPct: (326 / 400) * 100,
      yPct: (390 / 1760) * 100,
      pathProgress: 0.2294,
    },
    {
      slug: 'experiential-marketing-brand-activations',
      xPct: (74 / 400) * 100,
      yPct: (600 / 1760) * 100,
      pathProgress: 0.3397,
    },
    {
      slug: 'mice-corporate-travel',
      xPct: (326 / 400) * 100,
      yPct: (810 / 1760) * 100,
      pathProgress: 0.45,
    },
    {
      slug: 'weddings-social-celebrations',
      xPct: (74 / 400) * 100,
      yPct: (1020 / 1760) * 100,
      pathProgress: 0.5602,
    },
    {
      slug: 'sports-entertainment',
      xPct: (326 / 400) * 100,
      yPct: (1230 / 1760) * 100,
      pathProgress: 0.6705,
    },
    {
      slug: 'digital-integrated-communication',
      xPct: (74 / 400) * 100,
      yPct: (1440 / 1760) * 100,
      pathProgress: 0.7808,
    },
    {
      slug: 'pr-media-engagement',
      xPct: (326 / 400) * 100,
      yPct: (1640 / 1760) * 100,
      pathProgress: 0.889,
    },
  ],
};
