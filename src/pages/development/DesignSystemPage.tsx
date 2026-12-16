import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_OFFSET,
  MOTION_PRESET_REGISTRY,
  MOTION_STAGGER,
  REDUCED_MOTION_POLICY,
} from '@/animations/presets/motionTokens';
import { MediaFrame } from '@/components/media/MediaFrame';
import { ArrowIcon, type ArrowDirection } from '@/components/ui/ArrowIcon';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { TextLink } from '@/components/ui/TextLink';
import { COMPANY_CONFIG } from '@/config/company';
import { LOGO_ISOLATED_COLORS, REFERENCE_COLOR_SWATCHES } from '@/config/theme';
import { BRAND_ASSETS } from '@/data/assets';
import { HERO_MEDIA_CONFIG } from '@/data/heroMedia';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ViewportReadout {
  width: number;
  breakpoint: string;
  bodyFontPx: string;
  displayXlPx: string;
  bodyPx: string;
}

function getBreakpointLabel(width: number): string {
  if (width >= 992) return 'Desktop (>= 992px)';
  if (width >= 768) return 'Tablet (768px - 991px)';
  if (width >= 480) return 'Mobile Landscape (480px - 767px)';
  return 'Mobile Portrait (320px - 479px)';
}

const SWATCH_META: Record<
  (typeof REFERENCE_COLOR_SWATCHES)[number]['token'],
  { foregroundHex: string; usage: string }
> = {
  '--color-brand-primary': {
    foregroundHex: '#FDF8F5',
    usage: 'Primary brand orange, hover states, active path & statement emphasis',
  },
  '--color-brand-cream': {
    foregroundHex: '#000000',
    usage: 'Primary editorial page background and inverse surface text',
  },
  '--color-brand-black': {
    foregroundHex: '#FDF8F5',
    usage: 'Primary display/body ink, dark CTAs, and footer foundation',
  },
  '--color-brand-blush': {
    foregroundHex: '#000000',
    usage: 'Hero canvas backdrop, card stage surface & preloader curtain',
  },
  '--color-brand-cream-secondary': {
    foregroundHex: '#000000',
    usage: 'FAQ accordion surface, sand callouts & media placeholders',
  },
  '--color-brand-peach': {
    foregroundHex: '#000000',
    usage: 'Pinned reveal initial unlit copy state before orange/black scrub',
  },
  '--color-brand-path-inactive': {
    foregroundHex: '#000000',
    usage: 'Inactive winding services stroke track beneath DrawSVG path',
  },
};

const ARROW_DIRECTIONS: ReadonlyArray<ArrowDirection> = [
  'up-right',
  'right',
  'down-right',
  'up',
  'down',
];

const LOGO_TEST_SURFACES = [
  {
    name: 'Pure Black Canvas',
    hex: '#000000',
    surfaceClass: 'surface-black',
    note: 'Seamless native perimeter match; zero visual box edge.',
  },
  {
    name: 'Warm Cream Surface',
    hex: '#FDF8F5',
    surfaceClass: 'surface-cream border border-[var(--color-border-subtle)]',
    note: 'Opaque #000000 square block contrasts strongly; works best framed inside rounded badge or dark footer.',
  },
  {
    name: 'Soft Blush Pink Surface',
    hex: '#F9E2E1',
    surfaceClass: 'surface-blush border border-[var(--color-border-subtle)]',
    note: 'High contrast; requires intentional pill/card framing when placed above Blush hero fields.',
  },
  {
    name: 'Primary Orange Surface',
    hex: '#FF5400',
    surfaceClass: 'surface-orange',
    note: 'Bold editorial block contrast; outer black square isolates inner #FF5000 emblem cleanly.',
  },
] as const;

/**
 * Isolated development-only Design System Verification Page (Phase 05).
 * Replaces the Phase 04 FoundationVerificationPage to validate colors, self-hosted
 * typography, fluid scaling, primitives, media containers, original logo surfaces,
 * and motion tokens across desktop, tablet, and mobile viewports.
 * Must be replaced or gated before final production homepage launch.
 */
export function DesignSystemPage() {
  const prefersReducedMotion = useReducedMotion();
  const displayXlRef = useRef<HTMLDivElement>(null);
  const bodySampleRef = useRef<HTMLParagraphElement>(null);
  const motionDemoScopeRef = useRef<HTMLDivElement>(null);
  const [motionReplayCount, setMotionReplayCount] = useState(0);
  const [readout, setReadout] = useState<ViewportReadout>({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    breakpoint: getBreakpointLabel(typeof window !== 'undefined' ? window.innerWidth : 1440),
    bodyFontPx: '16px',
    displayXlPx: '160px',
    bodyPx: '16px',
  });

  useEffect(() => {
    const updateMetrics = () => {
      const width = window.innerWidth;
      const bodyStyle = window.getComputedStyle(document.body);
      const displayStyle = displayXlRef.current
        ? window.getComputedStyle(displayXlRef.current)
        : null;
      const sampleStyle = bodySampleRef.current
        ? window.getComputedStyle(bodySampleRef.current)
        : null;

      setReadout({
        width,
        breakpoint: getBreakpointLabel(width),
        bodyFontPx: bodyStyle.fontSize,
        displayXlPx: displayStyle?.fontSize ?? '-',
        bodyPx: sampleStyle?.fontSize ?? bodyStyle.fontSize,
      });
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, []);

  useGSAP(
    () => {
      if (motionReplayCount === 0) return;

      const targets = gsap.utils.toArray<HTMLElement>('[data-motion-sample]');
      if (!targets.length) return;

      if (prefersReducedMotion) {
        gsap.fromTo(
          targets,
          { opacity: 0.4, y: 0 },
          {
            opacity: 1,
            y: 0,
            duration: REDUCED_MOTION_POLICY.duration,
            stagger: 0,
            overwrite: true,
          },
        );
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0, y: MOTION_OFFSET.revealY },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_DURATION.standard,
          stagger: MOTION_STAGGER.standard,
          ease: MOTION_EASE.standard,
          overwrite: true,
        },
      );
    },
    { scope: motionDemoScopeRef, dependencies: [motionReplayCount, prefersReducedMotion] },
  );

  return (
    <div className="surface-cream min-h-screen">
      {/* Development-Only Context Header (Not a Production Navbar) */}
      <header className="surface-blush border-b border-[var(--color-border-subtle)] py-6">
        <div className="hype-container flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <HeroComposition variant="development">
              <HeroHeading className="type-display-md">
                <span data-hero-line>{COMPANY_CONFIG.brandName}</span>
              </HeroHeading>
              <FloatingPill>05 Dev-Only Design System Verification</FloatingPill>
            </HeroComposition>
            <p className="type-body-sm text-[var(--color-text-muted)]">
              {COMPANY_CONFIG.tagline} — Independent reference fidelity baseline. Not a final
              marketing page.
            </p>
          </div>
          <nav aria-label="Verification specimens" className="flex flex-wrap gap-2">
            <Pill variant="nav" href="#colors">
              01 Colors
            </Pill>
            <Pill variant="nav" href="#typography">
              02 Typography
            </Pill>
            <Pill variant="nav" href="#primitives">
              03 UI Primitives
            </Pill>
            <Pill variant="nav" href="#layout">
              04 Layout
            </Pill>
            <Pill variant="nav" href="#media">
              05 Media
            </Pill>
            <Pill variant="nav" href="#logo">
              06 Logo
            </Pill>
            <Pill variant="nav" href="#motion">
              07 Motion
            </Pill>
          </nav>
        </div>
      </header>

      {/* Live Fluid Scaling Telemetry Strip */}
      <aside
        aria-label="Responsive typography telemetry"
        className="surface-black py-3 text-[var(--color-text-inverse)]"
      >
        <div className="hype-container flex flex-wrap items-center justify-between gap-3">
          <span className="type-caption">
            Viewport: <strong>{readout.width}px</strong> ({readout.breakpoint})
          </span>
          <span className="type-caption">
            Fluid Root (<code>--size-font</code>): <strong>{readout.bodyFontPx}</strong> | Display
            XL: <strong>{readout.displayXlPx}</strong> | Body: <strong>{readout.bodyPx}</strong>
          </span>
          <span className="type-caption">
            Reduced Motion: <strong>{prefersReducedMotion ? 'Reduce' : 'No preference'}</strong>
          </span>
        </div>
      </aside>

      {/* 01. Reference Color System */}
      <section
        id="colors"
        className="hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="01">Color System</SectionLabel>
            <h2 className="type-section-heading">Reference Palette &amp; Semantic Tokens</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Warm cream surfaces, blush editorial stage, pure black contrast, and vibrant orange
              interaction ink — mirrored once in CSS tokens and Tailwind theme config.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REFERENCE_COLOR_SWATCHES.map((swatch) => {
              const meta = SWATCH_META[swatch.token];
              return (
                <div
                  key={swatch.token}
                  className="min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white"
                >
                  <div
                    className="flex h-28 flex-col justify-between p-4"
                    style={{
                      backgroundColor: swatch.hex,
                      color: meta.foregroundHex,
                    }}
                  >
                    <span className="type-caption break-words uppercase opacity-85">
                      {swatch.token}
                    </span>
                    <span className="type-pill font-medium">{swatch.hex}</span>
                  </div>
                  <div className="flex flex-col gap-1 p-4">
                    <p className="type-body-sm font-medium text-[var(--color-brand-black)]">
                      {swatch.label}
                    </p>
                    <p className="type-caption text-[var(--color-text-muted)]">{meta.usage}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="surface-sand rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-5">
            <p className="type-label mb-3">Isolated Original Logo Tokens (Unmodified Source)</p>
            <div className="flex flex-wrap gap-3">
              {LOGO_ISOLATED_COLORS.map((entry) => (
                <div
                  key={entry.token}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-brand-cream)] px-3 py-1.5"
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full border border-[var(--color-border-subtle)]"
                    style={{ backgroundColor: entry.hex }}
                  />
                  <span className="type-caption font-medium">{entry.label}</span>
                  <span className="type-caption text-[var(--color-text-muted)]">{entry.hex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02. Typography & Responsive Ramp */}
      <section
        id="typography"
        className="surface-blush hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="02">Typography System</SectionLabel>
            <h2 className="type-section-heading">Barlow Condensed &amp; DM Sans</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Self-hosted SIL OFL 1.1 web fonts (4 WOFF2 files, 71.69 KB total). Tested with
              approved temporary Hype Co. copy specimens across display and editorial weights.
            </p>
          </div>

          {/* Specimen Wall */}
          <div className="flex flex-col gap-6 rounded-[var(--radius-stage)] bg-[var(--color-brand-cream)] p-6 sm:p-8">
            <div ref={displayXlRef} className="type-display-xl break-words">
              WE CREATE HYPE.
            </div>
            <div className="type-display-lg text-[var(--color-brand-primary)]">
              {COMPANY_CONFIG.brandName}
            </div>
            <div className="type-section-heading">WHAT WE DO.</div>
            <p className="type-manifesto text-[var(--color-brand-black)]">
              Experiences that make an impact — from concept to execution.
            </p>
            <div className="type-subheading">EVENTS. EXHIBITIONS. EXPERIENCES.</div>
            <p className="type-body-lg max-w-2xl">
              Body Large (DM Sans 500): Designed for scannable FAQ prompts, service summaries, and
              statement callouts across desktop and mobile viewports.
            </p>
            <p ref={bodySampleRef} className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Body Default (DM Sans 400): {COMPANY_CONFIG.industry} — operating out of{' '}
              {COMPANY_CONFIG.region} with end-to-end concept, design, and on-ground execution.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <span className="type-body-sm">Body Small (14px floor)</span>
              <span className="type-label text-[var(--color-brand-primary)]">
                Label Eyebrow (Barlow/DM 500 Uppercase)
              </span>
              <span className="type-pill">Nav / Pill / Button Text</span>
              <span className="type-caption text-[var(--color-text-muted)]">
                Caption &amp; Metadata (12px floor)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 03. UI Primitives, Buttons, Pills, Links, Icons & Focus States */}
      <section
        id="primitives"
        className="hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="03">Reusable Primitives</SectionLabel>
            <h2 className="type-section-heading">Buttons, Pills, Links &amp; Arrows</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Press Tab to inspect visible orange focus rings across every interactive primitive.
            </p>
          </div>

          <div className="hype-grid-2">
            {/* Button Variants */}
            <div className="surface-sand flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Button Variants &amp; Sizes</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="dark" size="lg">
                  Let&apos;s Talk
                </Button>
                <Button variant="primary" size="md">
                  What We Do
                </Button>
                <Button variant="outline" size="sm">
                  View Scope
                </Button>
                <Button variant="text">Inline Action</Button>
                <Button variant="dark" disabled>
                  Disabled
                </Button>
              </div>
              <p className="type-caption text-[var(--color-text-muted)]">
                Static CSS hover and accessible focus states verified; magnetic cursor physics are
                deferred to component phases.
              </p>
            </div>

            {/* Pill Variants & Tilted Editorial Tags */}
            <div className="surface-sand flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Pills &amp; Editorial Micro-Tags</p>
              <div className="flex flex-wrap items-center gap-3">
                <Pill variant="nav" href="#primitives">
                  Nav Pill
                </Pill>
                <Pill variant="dark" tiltDeg={-3}>
                  Events
                </Pill>
                <Pill variant="orange" tiltDeg={2.5}>
                  Exhibitions
                </Pill>
                <Pill variant="blush" tiltDeg={-2}>
                  Experiences
                </Pill>
                <Pill variant="sand">MICE &amp; Travel</Pill>
                <Pill variant="outline">PR &amp; Media</Pill>
              </div>
              <p className="type-caption text-[var(--color-text-muted)]">
                Supports static pill annotations, subtle editorial tilt (<code>tiltDeg</code>), and
                interactive link states.
              </p>
            </div>

            {/* Inline Links & Section Labels */}
            <div className="surface-sand flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Inline Text Links &amp; Section Labels</p>
              <div className="flex flex-wrap items-center gap-5">
                <TextLink href={COMPANY_CONFIG.contact.emailHref} showArrow>
                  {COMPANY_CONFIG.contact.email}
                </TextLink>
                <TextLink href={COMPANY_CONFIG.contact.phoneHref}>
                  {COMPANY_CONFIG.contact.phoneDisplay}
                </TextLink>
                <TextLink href="#top" underline={false} showArrow>
                  Back to Top
                </TextLink>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <SectionLabel index="01">Default Tone</SectionLabel>
                <SectionLabel index="02" tone="accent">
                  Accent Tone
                </SectionLabel>
                <span className="surface-black rounded-full px-3 py-1">
                  <SectionLabel index="03" tone="inverse">
                    Inverse Tone
                  </SectionLabel>
                </span>
              </div>
            </div>

            {/* Functional SVG Arrow Matrix */}
            <div className="surface-sand flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-6">
              <p className="type-label">Functional SVG Icon Primitives (1.75px Round Stroke)</p>
              <div className="flex flex-wrap items-center gap-4">
                {ARROW_DIRECTIONS.map((direction) => (
                  <div
                    key={direction}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-brand-cream)] px-3 py-1.5"
                  >
                    <ArrowIcon direction={direction} size="md" />
                    <span className="type-caption">{direction}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Layout Containers & Responsive Grid */}
      <section
        id="layout"
        className="surface-sand hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="04">Layout &amp; Spacing Primitives</SectionLabel>
            <h2 className="type-section-heading">Containers &amp; 3 -&gt; 2 -&gt; 1 Grid</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Matches Two26 Studio&apos;s responsive column collapse: 3 columns at 992px+, 2 columns
              at 768–991px tablet, and 1 column below 768px mobile.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="hype-container-wide rounded-[var(--radius-card)] border border-dashed border-[var(--color-brand-primary)] bg-[var(--color-brand-cream)] py-3">
              <p className="type-caption">.hype-container-wide — minimal horizontal gutter</p>
            </div>
            <div className="hype-container rounded-[var(--radius-card)] border border-dashed border-[var(--color-brand-black)] bg-[var(--color-brand-cream)] py-3">
              <p className="type-caption">
                .hype-container — standard <code>--space-gutter</code> responsive margin
              </p>
            </div>
            <div className="hype-container-narrow rounded-[var(--radius-card)] border border-dashed border-[var(--color-brand-black)] bg-[var(--color-brand-cream)] py-3">
              <p className="type-caption">
                .hype-container-narrow — editorial reading width (<code>min(92vw, 68rem)</code>)
              </p>
            </div>
          </div>

          <div className="hype-grid-3">
            {['Column 01 — Desktop 3-Up', 'Column 02 — Tablet 2-Up', 'Column 03 — Mobile 1-Up'].map(
              (title) => (
                <div
                  key={title}
                  className="surface-cream min-w-0 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] p-5"
                >
                  <p className="type-body-sm font-medium">{title}</p>
                  <p className="type-caption mt-1 text-[var(--color-text-muted)]">
                    Spacing governed by <code>--space-grid-gap</code> and section rhythm variables.
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 05. Media Presentation Primitives (Poster-First, Curated Sample Only) */}
      <section
        id="media"
        className="hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="05">Media Presentation</SectionLabel>
            <h2 className="type-section-heading">Landscape, Portrait &amp; Poster Frames</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Renders a small representative sample via <code>MediaFrame</code> (IMG-01, IMG-02,
              IMG-03, and desktop/mobile hero video posters) without loading all 14 MP4 streams.
            </p>
          </div>

          <div className="hype-grid-3 items-start">
            <MediaFrame
              imageId="IMG-01"
              aspect="landscape"
              radius="card"
              perspectiveStage
              caption="IMG-01 — 4:3 Landscape Container + .media-perspective-stage (Pexels Corporate Hall)"
            />
            <MediaFrame
              imageId="IMG-02"
              aspect="portrait"
              radius="card"
              objectPosition="center 20%"
              caption="IMG-02 — 3:4 Portrait Container (Public Street Stall Illustration)"
            />
            <MediaFrame
              imageId="IMG-03"
              aspect="square"
              radius="stage"
              caption="IMG-03 — 1:1 Marquee Square Radius (.radius-stage)"
            />
          </div>

          <div className="hype-grid-2 items-start">
            <MediaFrame
              posterForVideoId={HERO_MEDIA_CONFIG.desktop.sourceId}
              aspect="wide"
              radius="card"
              caption={`Poster-First Desktop Hero (${HERO_MEDIA_CONFIG.desktop.posterWidth}x${HERO_MEDIA_CONFIG.desktop.posterHeight}, MP4 deferred until Hero phase)`}
            />
            <MediaFrame
              posterForVideoId={HERO_MEDIA_CONFIG.mobile.sourceId}
              aspect="portrait"
              radius="card"
              className="max-w-xs"
              caption={`Poster-First Mobile Hero (${HERO_MEDIA_CONFIG.mobile.posterWidth}x${HERO_MEDIA_CONFIG.mobile.posterHeight}, 9:16 preserved)`}
            />
          </div>
        </div>
      </section>

      {/* 06. Original Logo Surface Verification */}
      <section
        id="logo"
        className="surface-blush hype-section-compact border-b border-[var(--color-border-muted)]"
      >
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="06">Original Brand Mark</SectionLabel>
            <h2 className="type-section-heading">Logo Framing Across Surfaces</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Evaluates <code>public/assets/brand/optimized/the-hype-co-logo-400w.webp</code>{' '}
              strictly unmodified (1:1, <code>#000000</code> canvas) across all four reference
              surfaces. Light navbars will require either a dark capsule badge or an approved
              client-supplied transparent/horizontal mark in Phase 06.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOGO_TEST_SURFACES.map((item) => (
              <div key={item.name} className={cnSurfaceCard(item.surfaceClass)}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="type-label">{item.name}</span>
                  <span className="type-caption opacity-80">{item.hex}</span>
                </div>
                <div className="my-4 flex justify-center">
                  <img
                    src={BRAND_ASSETS.variants[400].url}
                    width={160}
                    height={160}
                    alt={`${COMPANY_CONFIG.brandName} original logo tested on ${item.name}`}
                    className="h-36 w-36 object-contain"
                  />
                </div>
                <p className="type-caption opacity-85">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. Motion Design Tokens & Isolated GSAP Verification */}
      <section id="motion" className="hype-section-compact">
        <div className="hype-container flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SectionLabel index="07">Motion Architecture</SectionLabel>
            <h2 className="type-section-heading">GSAP Motion Tokens &amp; Reduced Motion</h2>
            <p className="type-body max-w-2xl text-[var(--color-text-muted)]">
              Centralized timings and curves from{' '}
              <code>src/animations/presets/motionTokens.ts</code>. Full reference choreography
              activates only in dedicated component phases.
            </p>
          </div>

          {/* Isolated Motion Verification Trigger */}
          <div
            ref={motionDemoScopeRef}
            className="surface-sand flex flex-col gap-5 rounded-[var(--radius-stage)] border border-[var(--color-border-subtle)] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="type-label">Isolated GSAP Token Verification</p>
                <p className="type-body-sm mt-1 text-[var(--color-text-muted)]">
                  Uses <code>MOTION_DURATION.standard</code> ({MOTION_DURATION.standard}s),{' '}
                  <code>MOTION_STAGGER.standard</code> ({MOTION_STAGGER.standard}s), and{' '}
                  <code>MOTION_EASE.standard</code> ({MOTION_EASE.standard}).
                </p>
              </div>
              <Button variant="dark" size="sm" onClick={() => setMotionReplayCount((n) => n + 1)}>
                Trigger Token Reveal ({motionReplayCount})
              </Button>
            </div>

            <div className="flex flex-wrap gap-3">
              <span data-motion-sample="true">
                <Pill variant="orange">01 Concept &amp; Strategy</Pill>
              </span>
              <span data-motion-sample="true">
                <Pill variant="dark">02 Spatial &amp; Stage Design</Pill>
              </span>
              <span data-motion-sample="true">
                <Pill variant="blush">03 On-Ground Execution</Pill>
              </span>
            </div>
          </div>

          {/* Preset Reference Table */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {MOTION_PRESET_REGISTRY.map((preset) => (
              <article
                key={preset.id}
                className="flex flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="type-body-sm font-medium text-[var(--color-brand-black)]">
                    {preset.label}
                  </h3>
                  <span className="rounded-full bg-[var(--color-brand-blush)] px-2.5 py-0.5 text-[0.75rem] font-medium">
                    {preset.trigger}
                  </span>
                </div>
                <p className="type-caption text-[var(--color-text-muted)]">{preset.notes}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-muted)] pt-2 text-[0.75rem]">
                  <span>
                    Duration: <strong>{preset.durationSec}s</strong> | Ease:{' '}
                    <code>{preset.ease}</code>
                  </span>
                  <span className="uppercase text-[var(--color-brand-primary)]">
                    {preset.basis}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function cnSurfaceCard(surfaceClass: string): string {
  return `${surfaceClass} flex min-w-0 flex-col justify-between rounded-[var(--radius-card)] p-5`;
}
