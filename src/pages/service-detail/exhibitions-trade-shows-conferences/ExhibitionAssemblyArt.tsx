import { useState, type JSX } from 'react';

interface AssemblyStage {
  id: number;
  code: string;
  label: string;
  title: string;
  description: string;
}

const ASSEMBLY_STAGES: readonly AssemblyStage[] = [
  {
    id: 1,
    code: '01',
    label: 'Floor Platform',
    title: 'Site Measurement & Floor Platform',
    description:
      'Hall bay boundaries, aisle clearance and raised flooring grid established to match exhibition organizer rules.',
  },
  {
    id: 2,
    code: '02',
    label: 'Structural Frame',
    title: 'Primary Structural Frame',
    description:
      'Modular aluminum or fabricated timber frame elements erected cleanly to define pavilion height and sightlines.',
  },
  {
    id: 3,
    code: '03',
    label: 'Display Walls',
    title: 'Display Walls & Product Niches',
    description:
      'Backlit feature bays, product shelving and visitor walkthrough zones anchored within the open floor footprint.',
  },
  {
    id: 4,
    code: '04',
    label: 'Reception Counter',
    title: 'Reception Counter & Discussion Zones',
    description:
      'Front welcome desk positioned at the primary aisle edge alongside structured demonstration or meeting seating.',
  },
  {
    id: 5,
    code: '05',
    label: 'Branded Surfaces',
    title: 'Brand Fascia, Signage & Illumination',
    description:
      'Overhead fascia signage, large-format graphic skins and architectural accent lighting aligned with brand guidelines.',
  },
  {
    id: 6,
    code: '06',
    label: 'Complete Pavilion',
    title: 'Handover-Ready Exhibition Pavilion',
    description:
      'Pre-show finishes inspected, cabling concealed and on-site supervision active before doors open to trade visitors.',
  },
];

/**
 * Interactive & scroll-synchronized 6-stage conceptual pavilion assembly section (`FROM PLAN TO PAVILION.`).
 * Replaces video gallery slots on SRV-02 with an exhibition-specific architectural diagram showcase.
 * Works equally with interactive stage selection and scroll progression, and renders statically complete under reduced motion.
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
            Select or scroll through the six conceptual build layers from base hall platform to a
            handover-ready exhibition space.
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
              <svg
                className="exhib-assembly-svg"
                viewBox="0 0 920 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={`Conceptual architectural layer ${currentStage.code}: ${currentStage.title}`}
              >
                <rect width="920" height="520" rx="18" fill="#FDF8F5" />
                <rect
                  x="18"
                  y="18"
                  width="884"
                  height="484"
                  rx="14"
                  fill="#F9E2E1"
                  fillOpacity="0.35"
                  stroke="#e3d3ca"
                  strokeWidth="1.5"
                />

                {/* Layer 01: Base Hall Floor Grid & Platform */}
                <g
                  className={`exhib-layer${activeStage >= 1 ? ' is-visible' : ''}`}
                  data-exhib-layer="1"
                >
                  <polygon
                    points="460,446 138,342 460,236 782,342"
                    fill="#F3E6DE"
                    stroke="#000000"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="138,342 460,446 460,466 138,362"
                    fill="#DEC9BD"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <polygon
                    points="782,342 460,446 460,466 782,362"
                    fill="#CBB3A6"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <path
                    d="M299 289 L621 395 M299 395 L621 289"
                    stroke="#FF5400"
                    strokeWidth="1.4"
                    strokeDasharray="6 6"
                    opacity="0.7"
                  />
                </g>

                {/* Layer 02: Primary Structural Columns & Top Perimeter Beam */}
                <g
                  className={`exhib-layer${activeStage >= 2 ? ' is-visible' : ''}`}
                  data-exhib-layer="2"
                >
                  <line x1="226" y1="318" x2="226" y2="152" stroke="#000000" strokeWidth="5" />
                  <line x1="460" y1="240" x2="460" y2="74" stroke="#000000" strokeWidth="5" />
                  <line x1="694" y1="316" x2="694" y2="150" stroke="#000000" strokeWidth="5" />
                  <line
                    x1="460"
                    y1="406"
                    x2="460"
                    y2="234"
                    stroke="#000000"
                    strokeWidth="3.2"
                    strokeDasharray="5 5"
                  />
                  <polygon
                    points="226,152 460,74 694,150 460,228"
                    fill="none"
                    stroke="#000000"
                    strokeWidth="3.4"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Layer 03: Feature Display Walls & Shelving Niches */}
                <g
                  className={`exhib-layer${activeStage >= 3 ? ' is-visible' : ''}`}
                  data-exhib-layer="3"
                >
                  <polygon
                    points="226,318 226,152 460,74 460,240"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="460,240 460,74 694,150 694,316"
                    fill="#FDF8F5"
                    stroke="#000000"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="496,216 496,132 568,156 568,240"
                    fill="#F9E2E1"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <polygon
                    points="588,246 588,162 660,186 660,270"
                    fill="#F9E2E1"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                </g>

                {/* Layer 04: Reception Counter & Seating Kiosk */}
                <g
                  className={`exhib-layer${activeStage >= 4 ? ' is-visible' : ''}`}
                  data-exhib-layer="4"
                >
                  <polygon
                    points="434,394 334,362 394,342 494,374"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points="334,362 434,394 434,430 334,398"
                    fill="#F9E2E1"
                    stroke="#000000"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points="434,394 494,374 494,410 434,430"
                    fill="#000000"
                    stroke="#000000"
                    strokeWidth="2.2"
                  />
                  <ellipse
                    cx="590"
                    cy="356"
                    rx="44"
                    ry="20"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="2"
                  />
                  <line x1="590" y1="356" x2="590" y2="384" stroke="#000000" strokeWidth="3" />
                </g>

                {/* Layer 05: Branded Graphics, Backlit Wall & Overhead Fascia */}
                <g
                  className={`exhib-layer${activeStage >= 5 ? ' is-visible' : ''}`}
                  data-exhib-layer="5"
                >
                  <polygon
                    points="252,290 252,174 434,113 434,229"
                    fill="#FF5400"
                    fillOpacity="0.16"
                    stroke="#FF5400"
                    strokeWidth="2.6"
                  />
                  <polygon
                    points="226,152 460,74 694,150 460,228"
                    fill="#000000"
                    fillOpacity="0.92"
                    stroke="#000000"
                    strokeWidth="2.4"
                  />
                  <polygon
                    points="266,148 460,84 654,148 460,212"
                    fill="none"
                    stroke="#FF5400"
                    strokeWidth="2.4"
                  />
                  <polygon
                    points="334,362 434,394 434,430 334,398"
                    fill="#FF5400"
                    stroke="#000000"
                    strokeWidth="2.2"
                  />
                </g>

                {/* Layer 06: Handover Lighting Beams & Active Threshold */}
                <g
                  className={`exhib-layer${activeStage >= 6 ? ' is-visible' : ''}`}
                  data-exhib-layer="6"
                >
                  <path
                    d="M320 124 L274 220 M402 98 L368 202 M538 112 L592 224"
                    stroke="#FF5400"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="4 5"
                  />
                  <circle cx="320" cy="124" r="5" fill="#FF5400" />
                  <circle cx="402" cy="98" r="5" fill="#FF5400" />
                  <circle cx="538" cy="112" r="5" fill="#FF5400" />
                  <rect x="380" y="34" width="160" height="30" rx="15" fill="#000000" />
                  <text
                    x="460"
                    y="54"
                    textAnchor="middle"
                    fill="#FDF8F5"
                    fontFamily="DM Sans, sans-serif"
                    fontSize="12"
                    fontWeight="700"
                  >
                    SHOW-FLOOR READY
                  </text>
                </g>
              </svg>
            </div>

            <div className="exhib-assembly-readout" aria-live="polite">
              <div className="exhib-assembly-readout-top">
                <span className="exhib-stage-pill">Stage {currentStage.code} of 06</span>
                <h3>{currentStage.title}</h3>
              </div>
              <p>{currentStage.description}</p>
            </div>

            <p className="sdetail-caption">
              Conceptual architectural build illustration showing standard pavilion zoning and
              staging layers (not an engineering blueprint or completed client exhibition).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
