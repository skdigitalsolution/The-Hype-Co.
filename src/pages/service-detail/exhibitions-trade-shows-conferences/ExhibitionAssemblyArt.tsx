import { useState, type JSX } from 'react';
import { RENDER_3D_REGISTRY, getRender3DSrcSet } from '@/data/assets';
import type { Render3DId } from '@/types/media';

interface AssemblyStage {
  id: number;
  code: string;
  label: string;
  title: string;
  description: string;
  renderId: Render3DId;
  structuralOverlay?: boolean;
}

const ASSEMBLY_STAGES: readonly AssemblyStage[] = [
  {
    id: 1,
    code: '01',
    label: 'Floor Platform',
    title: 'Site Measurement & Floor Platform',
    description:
      'Hall bay boundaries, aisle clearance and raised pale-oak flooring deck established cleanly inside organizer bounds.',
    renderId: '3D-EXHIB-STAGE-01',
  },
  {
    id: 2,
    code: '02',
    label: 'Structural Frame',
    title: 'Primary Structural Frame',
    description:
      'Vertical steel perimeter columns and overhead structural beam frame mapped directly above the bare floor platform.',
    renderId: '3D-EXHIB-STAGE-01',
    structuralOverlay: true,
  },
  {
    id: 3,
    code: '03',
    label: 'Display Walls',
    title: 'Display Walls & Acoustic Panelling',
    description:
      'Fluted blush wall slats, modular display cabinets and central showcase recess assembled onto the frame.',
    renderId: '3D-EXHIB-STAGE-03',
  },
  {
    id: 4,
    code: '04',
    label: 'Reception Counter',
    title: 'Reception Counter & Discussion Zones',
    description:
      'Curved front welcome desk positioned along the open aisle approach while keeping center floor unobstructed.',
    renderId: '3D-EXHIB-STAGE-04',
  },
  {
    id: 5,
    code: '05',
    label: 'Branded Surfaces',
    title: 'Brand Fascia & Overhead Cove Trim',
    description:
      'Vermilion accent finish applied to the front reception panel and overhead canopy illuminated along the perimeter fascia.',
    renderId: '3D-EXHIB-STAGE-05',
  },
  {
    id: 6,
    code: '06',
    label: 'Complete Pavilion',
    title: 'Handover-Ready Exhibition Pavilion',
    description:
      'Recessed central display wall backlit warmly and final floor finishes inspected ahead of trade-floor opening.',
    renderId: '3D-EXHIB-HERO',
  },
];

/**
 * Interactive & scroll-synchronized 6-stage photorealistic 3D pavilion assembly sequence
 * (`FROM PLAN TO PAVILION.`). Renders camera-locked progressive 3D visualizations (`01, 03–06`)
 * plus a precision architectural structural-frame alignment overlay for `02`.
 */
export function ExhibitionArchitecturalShowcase(): JSX.Element {
  const [activeStage, setActiveStage] = useState<number>(6);
  const currentStage = ASSEMBLY_STAGES[activeStage - 1];

  return (
    <section
      className="exhib-assembly-section"
      aria-labelledby="exhib-assembly-title"
      data-exhib-assembly-root
    >
      <div className="sdetail-container">
        <div className="exhib-assembly-header">
          <div>
            <p className="sdetail-eyebrow">(ARCHITECTURAL BUILD SEQUENCE)</p>
            <h2 id="exhib-assembly-title" className="sdetail-section-display" data-sdetail-reveal>
              <span className="sdetail-hero-line">FROM PLAN</span>
              <span className="sdetail-hero-line">TO PAVILION.</span>
            </h2>
          </div>
          <p className="sdetail-section-lead">
            Select through the six progressive architectural build layers from bare oak deck to a
            handover-ready exhibition pavilion.
          </p>
        </div>

        <div className="exhib-assembly-grid">
          <div
            className="exhib-assembly-controls"
            role="tablist"
            aria-label="Pavilion assembly stages"
          >
            {ASSEMBLY_STAGES.map((stage) => {
              const selected = stage.id === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-exhib-stage-btn={stage.id}
                  className={`exhib-stage-btn${selected ? ' is-active' : ''}`}
                  onClick={() => setActiveStage(stage.id)}
                >
                  <span className="exhib-stage-code">{stage.code}</span>
                  <span className="exhib-stage-copy">
                    <strong>{stage.label}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="exhib-assembly-viewport">
            <div className="exhib-assembly-frame">
              <div className="exhib-assembly-stage-stack">
                {(
                  [
                    '3D-EXHIB-STAGE-01',
                    '3D-EXHIB-STAGE-03',
                    '3D-EXHIB-STAGE-04',
                    '3D-EXHIB-STAGE-05',
                    '3D-EXHIB-HERO',
                  ] as const
                ).map((renderId) => {
                  const asset = RENDER_3D_REGISTRY[renderId];
                  const isVisible = currentStage.renderId === renderId;
                  return (
                    <img
                      key={renderId}
                      src={asset.variants[1280].url}
                      srcSet={getRender3DSrcSet(renderId)}
                      sizes="(max-width: 1023px) 94vw, 56vw"
                      width={asset.variants[1280].width}
                      height={asset.variants[1280].height}
                      alt={isVisible ? `${currentStage.code} ${currentStage.title}` : ''}
                      aria-hidden={!isVisible || undefined}
                      loading="lazy"
                      decoding="async"
                      className={`exhib-stage-img${isVisible ? ' is-active' : ''}`}
                    />
                  );
                })}

                {/* Precision structural steel framing overlay shown when Stage 02 is selected over bare deck */}
                <svg
                  className={`exhib-stage2-overlay${currentStage.structuralOverlay ? ' is-active' : ''}`}
                  viewBox="0 0 1344 756"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  {/* Vertical column lines aligned precisely to oak corners & canopy shadow */}
                  <line x1="454" y1="205" x2="454" y2="492" stroke="#1b1a19" strokeWidth="6" />
                  <line x1="1122" y1="202" x2="1122" y2="532" stroke="#1b1a19" strokeWidth="7" />
                  <line
                    x1="744"
                    y1="164"
                    x2="744"
                    y2="472"
                    stroke="#1b1a19"
                    strokeWidth="5"
                    strokeDasharray="8 6"
                  />
                  <line
                    x1="202"
                    y1="208"
                    x2="202"
                    y2="536"
                    stroke="#FF5400"
                    strokeWidth="5"
                    strokeDasharray="8 8"
                  />
                  {/* Overhead primary steel fascia skeleton */}
                  <polygon
                    points="200,174 744,82 1124,158 1124,200 744,124 200,206"
                    fill="#1b1a19"
                    fillOpacity="0.88"
                    stroke="#FF5400"
                    strokeWidth="2.5"
                  />
                  <polygon
                    points="200,206 744,124 1124,200 660,248"
                    fill="none"
                    stroke="#1b1a19"
                    strokeWidth="3.5"
                  />
                </svg>

                {/* Preserved layer status indicators cleanly decoupled cleanly into HTML/SVG overlay badge */}
                <div
                  className={`exhib-stage-layer-track${activeStage === 6 ? ' is-complete' : ''}`}
                  aria-hidden="true"
                >
                  {ASSEMBLY_STAGES.map((stage) => (
                    <span
                      key={stage.id}
                      data-exhib-layer={stage.id}
                      className={`exhib-layer-pip${activeStage >= stage.id ? ' is-visible' : ''}`}
                    >
                      {stage.code}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="exhib-assembly-readout" aria-live="polite">
              <div className="exhib-assembly-readout-top">
                <span className="exhib-stage-pill">Stage {currentStage.code} of 06</span>
                <h3>{currentStage.title}</h3>
              </div>
              <p>{currentStage.description}</p>
            </div>

            <p className="sdetail-caption">
              Conceptual 3D pavilion assembly sequence (camera-locked renders Stages 01, 03–06
              paired with architectural frame overlay at Stage 02). Represents spatial staging
              progression, not a completed client booth or engineering specification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
