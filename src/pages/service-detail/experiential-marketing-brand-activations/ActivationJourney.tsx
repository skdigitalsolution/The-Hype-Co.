import type { JSX, KeyboardEvent } from 'react';
import { RENDER_3D_REGISTRY } from '@/data/assets';

interface JourneyStage {
  id: number;
  code: string;
  title: string;
  headline: string;
  description: string;
  angleDeg: number;
  cx: number;
  cy: number;
}

const EXPERIENCE_JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    id: 1,
    code: '01',
    title: 'Discover',
    headline: 'Inviting First Touchpoint',
    description:
      'Open-entry visual framing and grounded signage attract footfall naturally without high-pressure intrusion.',
    angleDeg: -90,
    cx: 460,
    cy: 112,
  },
  {
    id: 2,
    code: '02',
    title: 'Explore',
    headline: 'Tactile Product & Brand Discovery',
    description:
      'Clear product displays and spatial storytelling give visitors room to examine details at their own pace.',
    angleDeg: -18,
    cx: 726,
    cy: 214,
  },
  {
    id: 3,
    code: '03',
    title: 'Interact',
    headline: 'Purposeful Participation',
    description:
      'Live brand hosts, guided demonstrations and participatory zone formats turn passive viewers into active guests.',
    angleDeg: 54,
    cx: 626,
    cy: 416,
  },
  {
    id: 4,
    code: '04',
    title: 'Connect',
    headline: 'Direct Message Alignment',
    description:
      'On-ground conversation and curated activation props bridge physical interaction with core brand themes.',
    angleDeg: 126,
    cx: 294,
    cy: 416,
  },
  {
    id: 5,
    code: '05',
    title: 'Remember',
    headline: 'Cohesive Lasting Impression',
    description:
      'Disciplined visual consistency, quality finishes and calm hospitality ensure guests leave with clarity.',
    angleDeg: 198,
    cx: 194,
    cy: 214,
  },
];

interface ActivationJourneyProps {
  activeStage: number;
  onSelectStage: (stageId: number) => void;
}

/**
 * Signature interactive conceptual experience journey (`FROM ATTENTION TO INTERACTION.`).
 * Pairs accessible stage controls, live readout and functional orbital node connectors around
 * a cropped circular 3D architectural hub centerpiece rendered from `3D-EXP-HERO`.
 */
export function ActivationJourney({
  activeStage,
  onSelectStage,
}: ActivationJourneyProps): JSX.Element {
  const current = EXPERIENCE_JOURNEY_STAGES[activeStage - 1] ?? EXPERIENCE_JOURNEY_STAGES[4];
  const centerHubImg = RENDER_3D_REGISTRY['3D-EXP-HERO'].variants[768].url;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const count = EXPERIENCE_JOURNEY_STAGES.length;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      onSelectStage(((currentIndex + 1) % count) + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      onSelectStage(((currentIndex - 1 + count) % count) + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      onSelectStage(1);
    } else if (event.key === 'End') {
      event.preventDefault();
      onSelectStage(count);
    }
  };

  return (
    <section
      className="exp-journey-section"
      aria-labelledby="exp-journey-title"
      data-exp-journey-root
    >
      <div className="sdetail-container">
        <div className="exp-journey-header">
          <div>
            <p className="sdetail-eyebrow">(CONCEPTUAL EXPERIENCE JOURNEY)</p>
            <h2 id="exp-journey-title" className="sdetail-section-display" data-sdetail-reveal>
              <span className="sdetail-hero-line">FROM ATTENTION</span>
              <span className="sdetail-hero-line">TO INTERACTION.</span>
            </h2>
          </div>
          <p className="sdetail-section-lead">
            Explore or scroll through five conceptual activation touchpoints designed to invite
            curiosity and direct conversation.
          </p>
        </div>

        <div className="exp-journey-grid">
          <div
            className="exp-journey-controls"
            role="tablist"
            aria-label="Conceptual activation journey stages"
          >
            {EXPERIENCE_JOURNEY_STAGES.map((stage, index) => {
              const selected = stage.id === activeStage;
              const visited = stage.id <= activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-exp-stage-btn={stage.id}
                  className={`exp-stage-btn${selected ? ' is-active' : visited ? ' is-visited' : ''}`}
                  onClick={() => onSelectStage(stage.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  <span className="exp-stage-code">{stage.code}</span>
                  <span className="exp-stage-meta">
                    <strong>{stage.title}</strong>
                    <span>{stage.headline}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="exp-journey-viewport">
            <div className="exp-journey-frame">
              <svg
                className="exp-journey-svg"
                viewBox="0 0 920 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={`Conceptual engagement diagram showing Stage ${current.code}: ${current.title} — ${current.headline}`}
              >
                <defs>
                  <clipPath id="expCenter3DClip">
                    <circle cx="460" cy="272" r={activeStage === 5 ? 74 : 64} />
                  </clipPath>
                </defs>

                <rect width="920" height="520" rx="18" fill="#FDF8F5" />
                <rect
                  x="18"
                  y="18"
                  width="884"
                  height="484"
                  rx="14"
                  fill="#F9E2E1"
                  fillOpacity="0.34"
                  stroke="#e3d3ca"
                  strokeWidth="1.5"
                />

                <ellipse
                  cx="460"
                  cy="272"
                  rx="276"
                  ry="162"
                  stroke="#e3c8ba"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {[
                  [0, 1],
                  [1, 2],
                  [2, 3],
                  [3, 4],
                ].map(([aIdx, bIdx]) => {
                  const a = EXPERIENCE_JOURNEY_STAGES[aIdx];
                  const b = EXPERIENCE_JOURNEY_STAGES[bIdx];
                  const active = activeStage >= b.id;
                  return (
                    <line
                      key={`${a.code}-${b.code}`}
                      x1={a.cx}
                      y1={a.cy}
                      x2={b.cx}
                      y2={b.cy}
                      stroke={active ? '#FF5400' : '#e6cfc3'}
                      strokeWidth={active ? 4 : 2}
                      strokeLinecap="round"
                    />
                  );
                })}

                {EXPERIENCE_JOURNEY_STAGES.map((stage) => {
                  const reached = activeStage >= stage.id;
                  const isCurrent = activeStage === stage.id;
                  return (
                    <line
                      key={`spoke-${stage.code}`}
                      x1="460"
                      y1="272"
                      x2={stage.cx}
                      y2={stage.cy}
                      stroke={isCurrent ? '#000000' : reached ? '#FF5400' : '#ebd9cf'}
                      strokeWidth={isCurrent ? 3 : 1.6}
                      strokeDasharray={isCurrent ? undefined : '4 5'}
                    />
                  );
                })}

                {/* Real 3D sculptural activation pavilion medallion centered inside functional node ring */}
                <image
                  href={centerHubImg}
                  x="335"
                  y="185"
                  width="250"
                  height="174"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#expCenter3DClip)"
                />
                <circle
                  cx="460"
                  cy="272"
                  r={activeStage === 5 ? 74 : 64}
                  fill="none"
                  stroke="#FF5400"
                  strokeWidth="4"
                />
                <rect x="432" y="330" width="56" height="24" rx="12" fill="#000000" />
                <text
                  x="460"
                  y="347"
                  textAnchor="middle"
                  fill="#FDF8F5"
                  fontFamily="Barlow Condensed, sans-serif"
                  fontWeight="800"
                  fontSize="16"
                >
                  {current.code}
                </text>

                {EXPERIENCE_JOURNEY_STAGES.map((stage) => {
                  const isCurrent = stage.id === activeStage;
                  const reached = stage.id <= activeStage;
                  return (
                    <g
                      key={stage.code}
                      data-exp-node={stage.id}
                      className={`exp-svg-node${isCurrent ? ' is-current' : reached ? ' is-reached' : ''}`}
                    >
                      <circle
                        cx={stage.cx}
                        cy={stage.cy}
                        r={isCurrent ? 34 : 26}
                        fill={isCurrent ? '#FF5400' : reached ? '#000000' : '#FFFFFF'}
                        stroke="#000000"
                        strokeWidth={isCurrent ? 3 : 2}
                      />
                      <text
                        x={stage.cx}
                        y={stage.cy + 5}
                        textAnchor="middle"
                        fill={isCurrent ? '#000000' : reached ? '#FDF8F5' : '#000000'}
                        fontFamily="DM Sans, sans-serif"
                        fontWeight="700"
                        fontSize="14"
                      >
                        {stage.code}
                      </text>
                      <rect
                        x={stage.cx - 46}
                        y={stage.id === 1 ? stage.cy - 62 : stage.cy + 36}
                        width="92"
                        height="24"
                        rx="12"
                        fill={isCurrent ? '#000000' : '#FFFFFF'}
                        stroke="#000000"
                        strokeWidth="1.4"
                      />
                      <text
                        x={stage.cx}
                        y={stage.id === 1 ? stage.cy - 46 : stage.cy + 52}
                        textAnchor="middle"
                        fill={isCurrent ? '#FDF8F5' : '#000000'}
                        fontFamily="DM Sans, sans-serif"
                        fontWeight="700"
                        fontSize="11"
                      >
                        {stage.title.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="exp-journey-readout" aria-live="polite">
              <div className="exp-journey-readout-top">
                <span className="exp-stage-pill">Stage {current.code} of 05</span>
                <h3>{current.headline}</h3>
              </div>
              <p>{current.description}</p>
            </div>

            <p className="sdetail-caption">
              Conceptual audience experience flow combining a 3D studio centerpiece render with
              interactive engagement steps. Not a guaranteed outcome or completed campaign.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
