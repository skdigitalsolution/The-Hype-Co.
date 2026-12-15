import type { JSX, KeyboardEvent } from 'react';
import { UPGRADED_PHOTO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import type { UpgradedPhotoId } from '@/types/media';

interface JourneyStageItem {
  id: number;
  code: string;
  title: string;
  headline: string;
  description: string;
  photoId: UpgradedPhotoId;
  caption: string;
}

const MICE_JOURNEY_STAGES: readonly JourneyStageItem[] = [
  {
    id: 1,
    code: '01',
    title: 'The Brief',
    headline: 'Clarifying Purpose & Scope',
    description:
      'Understanding audience profile, leadership goals, dealer mix and practical schedule parameters before venue or layout choices begin.',
    photoId: 'PHOTO-SEMINAR',
    caption: 'Illustrative planning & delegate seminar note-taking photography.',
  },
  {
    id: 2,
    code: '02',
    title: 'Planning',
    headline: 'Programme & Production Mapping',
    description:
      'Aligning venue technical specs, hall seating setups, stage readiness and documented group coordination notes ahead of move-in.',
    photoId: 'PHOTO-STAGE-RIG',
    caption: 'Illustrative venue production lighting & staging preparation photography.',
  },
  {
    id: 3,
    code: '03',
    title: 'Arrival',
    headline: 'Hospitality & Welcome Flow',
    description:
      'Welcoming visiting guests with calm orientation, organized welcome tables and coordinated programme-level travel transitions.',
    photoId: 'PHOTO-BANQUET',
    caption: 'Illustrative evening corporate reception hospitality photography.',
  },
  {
    id: 4,
    code: '04',
    title: 'Experience',
    headline: 'Live Programme Delivery',
    description:
      'Keeping main-hall conferences, leadership addresses, breakout meets and interactive spaces running calmly on cue.',
    photoId: 'PHOTO-CONF-HALL',
    caption: 'Illustrative corporate conference session photography.',
  },
  {
    id: 5,
    code: '05',
    title: 'Completion',
    headline: 'Clean Wrap-Up & Handover',
    description:
      'Following closing keynote sessions through orderly venue clear-down, departure coordination and final programme closure.',
    photoId: 'PHOTO-PODIUM',
    caption: 'Illustrative keynote stage podium & closing session photography.',
  },
];

const ROUTE_NODES = [
  { id: 1, x: 96, y: 52 },
  { id: 2, x: 278, y: 28 },
  { id: 3, x: 460, y: 56 },
  { id: 4, x: 642, y: 28 },
  { id: 5, x: 824, y: 52 },
] as const;

interface MiceJourneyProps {
  activeStage: number;
  onSelectStage: (stageId: number) => void;
}

/**
 * Signature interactive conceptual corporate journey (`EVERY JOURNEY, CONNECTED.`)
 * pairing crossfading licensed event photographs, a 5-node connected SVG route track,
 * accessible manual selection, and discrete ScrollTrigger synchronization.
 */
export function MiceJourney({ activeStage, onSelectStage }: MiceJourneyProps): JSX.Element {
  const current =
    MICE_JOURNEY_STAGES.find((stage) => stage.id === activeStage) ?? MICE_JOURNEY_STAGES[4];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = MICE_JOURNEY_STAGES[(index + 1) % MICE_JOURNEY_STAGES.length];
      onSelectStage(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        MICE_JOURNEY_STAGES[(index - 1 + MICE_JOURNEY_STAGES.length) % MICE_JOURNEY_STAGES.length];
      onSelectStage(prev.id);
    } else if (event.key === 'Home') {
      event.preventDefault();
      onSelectStage(MICE_JOURNEY_STAGES[0].id);
    } else if (event.key === 'End') {
      event.preventDefault();
      onSelectStage(MICE_JOURNEY_STAGES[MICE_JOURNEY_STAGES.length - 1].id);
    }
  };

  const progressRatio = (activeStage - 1) / (MICE_JOURNEY_STAGES.length - 1);

  return (
    <section
      className="mice-journey-section"
      aria-labelledby="mice-journey-title"
      data-mice-journey-root
    >
      <div className="sdetail-container">
        <div className="mice-journey-header">
          <div>
            <p className="sdetail-eyebrow">(CONCEPTUAL PROGRAMME JOURNEY)</p>
            <h2 id="mice-journey-title" className="sdetail-section-display" data-sdetail-reveal>
              <span className="sdetail-hero-line">EVERY JOURNEY,</span>
              <span className="sdetail-hero-line">CONNECTED.</span>
            </h2>
          </div>
          <p className="sdetail-section-lead">
            Select or scroll through five conceptual business-gathering stages showing how planning,
            arrival flow and conference delivery stay coordinated end to end.
          </p>
        </div>

        <div className="mice-journey-grid">
          <div
            className="mice-journey-controls"
            role="tablist"
            aria-label="Conceptual corporate experience stages"
          >
            {MICE_JOURNEY_STAGES.map((stage, index) => {
              const selected = stage.id === activeStage;
              const visited = stage.id < activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-mice-stage-btn={stage.id}
                  className={`mice-stage-btn${selected ? ' is-active' : visited ? ' is-visited' : ''}`}
                  onClick={() => onSelectStage(stage.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span className="mice-stage-code">{stage.code}</span>
                  <span className="mice-stage-meta">
                    <strong>{stage.title}</strong>
                    <span>{stage.headline}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mice-journey-viewport">
            <div className="mice-journey-frame">
              <div className="mice-journey-media-stack">
                {MICE_JOURNEY_STAGES.map((stage) => {
                  const photo = UPGRADED_PHOTO_REGISTRY[stage.photoId];
                  const isActive = stage.id === activeStage;
                  return (
                    <img
                      key={stage.id}
                      src={photo.variants[1280].url}
                      srcSet={getUpgradedPhotoSrcSet(stage.photoId)}
                      sizes="(max-width: 991px) 92vw, 54vw"
                      width={photo.variants[1280].width}
                      height={photo.variants[1280].height}
                      alt={isActive ? photo.alt : ''}
                      aria-hidden={!isActive || undefined}
                      loading="lazy"
                      decoding="async"
                      className={`mice-journey-photo${isActive ? ' is-active' : ''}`}
                    />
                  );
                })}
                <span className="mice-journey-badge" aria-hidden="true">
                  {current.code} · {current.title}
                </span>
              </div>

              <svg
                className="mice-journey-route-svg"
                viewBox="0 0 920 86"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M96 52 C170 28, 210 28, 278 28 C355 28, 390 56, 460 56 C530 56, 565 28, 642 28 C710 28, 750 52, 824 52"
                  stroke="#E4D2C7"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  className="mice-journey-route-active"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={Math.round((1 - progressRatio) * 100)}
                  d="M96 52 C170 28, 210 28, 278 28 C355 28, 390 56, 460 56 C530 56, 565 28, 642 28 C710 28, 750 52, 824 52"
                  stroke="#FF5400"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {ROUTE_NODES.map((node, index) => {
                  const reached = node.id <= activeStage;
                  const isCurrent = node.id === activeStage;
                  const st = MICE_JOURNEY_STAGES[index];
                  return (
                    <g
                      key={node.id}
                      data-mice-node={node.id}
                      className={`mice-svg-node${isCurrent ? ' is-current' : reached ? ' is-reached' : ''}`}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isCurrent ? 18 : 15}
                        fill={isCurrent ? '#FF5400' : reached ? '#000000' : '#FDF8F5'}
                        stroke={reached ? '#000000' : 'rgba(0,0,0,0.28)'}
                        strokeWidth="2"
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fontFamily="DM Sans, sans-serif"
                        fontWeight="700"
                        fontSize="12"
                        fill={isCurrent ? '#000000' : reached ? '#FDF8F5' : '#000000'}
                      >
                        {st.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mice-journey-readout" aria-live="polite">
              <div className="mice-journey-readout-top">
                <span className="mice-stage-pill">Stage {current.code} of 05</span>
                <h3>{current.headline}</h3>
              </div>
              <p>{current.description}</p>
            </div>

            <p className="sdetail-caption">
              Conceptual corporate programme flow pairing illustrative event photography with a
              connected stage route. Not a booked travel itinerary or confirmed client schedule.{' '}
              {current.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
