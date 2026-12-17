import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { Footer } from '@/components/layout/Footer/Footer';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { UPGRADED_PHOTO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { WORK_CATEGORIES, WORK_ENTRIES } from './workContent';
import { setupWorkCards, setupWorkMotion } from './workMotion';
import { WorkMediaCard } from './WorkMediaCard';
import { WorkLightbox } from './WorkLightbox';
import type { WorkCategory, WorkEntry } from './workTypes';
import './work.css';

type Filters = { category: WorkCategory | 'all'; media: 'all' | 'photo' | 'video' };
export function Component() {
  const root = useRef<HTMLDivElement>(null),
    grid = useRef<HTMLDivElement>(null);
  const transition = useRef<gsap.core.Tween | null>(null);
  const { hasCompletedPreloader, triggerContactAction } = useInteraction();
  const reduced = useReducedMotion();
  const [filters, setFilters] = useState<Filters>({ category: 'all', media: 'all' });
  const requested = useRef(filters);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const entries = useMemo(
    () =>
      WORK_ENTRIES.filter(
        (item) =>
          (filters.category === 'all' || item.category === filters.category) &&
          (filters.media === 'all' || item.mediaType === filters.media),
      ),
    [filters],
  );
  const selected = entries.find((entry) => entry.id === selectedId);
  const dismiss = useCallback(() => setSelectedId(null), [setSelectedId]);
  const preview = useCallback(
    (entry: WorkEntry, target: HTMLElement) => {
      setOrigin(target);
      setSelectedId(entry.id);
    },
    [setOrigin, setSelectedId],
  );
  const heroPhoto = UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-PREP'];
  useGSAP(
    () =>
      root.current ? setupWorkMotion(root.current, reduced, hasCompletedPreloader) : undefined,
    { scope: root, dependencies: [hasCompletedPreloader, reduced], revertOnUpdate: true },
  );
  useGSAP(
    () => {
      if (!grid.current) return;
      if (!reduced)
        gsap.fromTo(
          grid.current,
          { opacity: 0.25, y: 8 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
        );
      return setupWorkCards(grid.current, reduced, hasCompletedPreloader);
    },
    {
      scope: grid,
      dependencies: [filters.category, filters.media, hasCompletedPreloader, reduced],
      revertOnUpdate: true,
    },
  );
  useEffect(
    () => () => {
      transition.current?.kill();
    },
    [],
  );

  function changeFilter(update: Partial<Filters>) {
    requested.current = { ...requested.current, ...update };
    const next = { ...requested.current };
    transition.current?.kill();
    if (next.category === filters.category && next.media === filters.media) {
      if (grid.current) {
        transition.current = gsap.to(grid.current, {
          opacity: 1,
          y: 0,
          duration: reduced ? 0 : 0.2,
        });
      }
      return;
    }
    const apply = () => {
      setSelectedId(null);
      setFilters(next);
    };
    if (reduced || !grid.current) apply();
    else
      transition.current = gsap.to(grid.current, {
        opacity: 0.25,
        y: 8,
        duration: 0.12,
        onComplete: apply,
      });
  }
  function filterKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? buttons.length - 1
          : (current + (event.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[next]?.focus();
  }
  return (
    <div ref={root} className="work-page">
      <section className="work-hero work-container" aria-labelledby="work-title">
        <p className="work-eyebrow">(EVENTS. EXHIBITIONS. EXPERIENCES.)</p>
        <HeroComposition className="work-hero-heading" variant="work">
          <HeroHeading id="work-title" data-work-heading>
            <span className="work-hero-line work-hero-line-first" data-hero-line>
              THIS IS WHAT
            </span>
            <span className="work-hero-line" data-hero-line>
              HYPE LOOKS LIKE.
            </span>
          </HeroHeading>
          <FloatingPill
            data-work-label
            placement={{
              line: 0,
              x: 0.68,
              y: 0.8,
              angle: 5,
              mobileLine: 0,
              mobileX: 0.66,
              mobileY: 0.8,
              mobileAngle: 5,
            }}
          >
            Experience studies
          </FloatingPill>
          <FloatingPill
            data-work-label
            placement={{
              line: 1,
              x: 0.24,
              y: 0.84,
              angle: -6,
              mobileLine: 1,
              mobileX: 0.26,
              mobileY: 0.84,
              mobileAngle: -6,
            }}
          >
            In focus
          </FloatingPill>
        </HeroComposition>
        <div className="work-hero-bottom">
          <figure data-work-hero-media>
            <img
              src={heroPhoto.variants[768].url}
              srcSet={getUpgradedPhotoSrcSet('PHOTO-STAGE-PREP')}
              sizes="(max-width: 767px) 92vw, 38vw"
              width={heroPhoto.variants[768].width}
              height={heroPhoto.variants[768].height}
              alt={heroPhoto.alt}
              fetchPriority="high"
            />
            <figcaption>Before the show — illustrative stock preparation photography.</figcaption>
          </figure>
          <div className="work-hero-copy">
            <p>
              Explore the settings, details and visual possibilities behind events, exhibitions,
              celebrations and brand communication.
            </p>
            <p className="work-disclosure">
              An illustrative experience gallery, not a record of completed The Hype Co. projects.
              All photographs and films below are licensed stock.
            </p>
          </div>
        </div>
      </section>
      <section className="work-gallery-section work-container" aria-labelledby="work-gallery-title">
        <div className="work-section-header">
          <p className="work-eyebrow">(PHOTOGRAPHY. FILMS. PREPARATION.)</p>
          <h2 id="work-gallery-title" className="work-display" data-work-heading>
            EXPERIENCES
            <br />
            IN FOCUS.
          </h2>
        </div>
        <div
          className="work-filters"
          aria-label="Experience categories"
          role="group"
          onKeyDown={filterKeys}
        >
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className="work-pill"
              aria-pressed={filters.category === category.id}
              onClick={() => changeFilter({ category: category.id })}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="work-browse-row">
          <div
            role="group"
            aria-label="Media format"
            className="work-format-filters"
            onKeyDown={filterKeys}
          >
            {(['all', 'photo', 'video'] as const).map((media) => (
              <button
                key={media}
                type="button"
                className="work-pill"
                aria-pressed={filters.media === media}
                onClick={() => changeFilter({ media })}
              >
                {media === 'all' ? 'All media' : media === 'photo' ? 'Photographs' : 'Films'}
              </button>
            ))}
          </div>
          <p role="status" aria-live="polite">
            {entries.length} {entries.length === 1 ? 'experience study' : 'experience studies'}
          </p>
        </div>
        {filters.category === 'behind-the-scenes' ? (
          <div className="work-editorial-note">
            <h3>BEFORE THE SHOW BEGINS.</h3>
            <p>
              Preparation and production details, shown through licensed stock. Not our crew,
              equipment or completed events.
            </p>
          </div>
        ) : null}
        <div ref={grid} className="work-grid" data-work-grid>
          {entries.map((entry, index) => (
            <WorkMediaCard key={entry.id} entry={entry} index={index} onPreview={preview} />
          ))}
          {!entries.length ? (
            <div className="work-empty">
              <p>No media matches this combination.</p>
              <button
                type="button"
                className="work-pill"
                onClick={() => changeFilter({ category: 'all', media: 'all' })}
              >
                View all experiences
              </button>
            </div>
          ) : null}
        </div>
        <p className="work-gallery-disclosure">
          Illustrative stock media. No pictured venue, person or brand endorsement is implied. Each
          preview links to the relevant service.
        </p>
      </section>
      <section className="work-contact work-container" aria-labelledby="work-contact-title">
        <svg viewBox="0 0 1000 80" fill="none" aria-hidden="true">
          <path
            className="work-process-line"
            d="M10 55 C180 5 340 75 510 36 S810 12 990 52"
            stroke="#FF5400"
            strokeWidth="3"
          />
        </svg>
        <p className="work-eyebrow">(YOUR NEXT EXPERIENCE)</p>
        <h2 id="work-contact-title" className="work-display" data-work-heading>
          LET’S CREATE
          <br />
          THE NEXT BIG THING.
        </h2>
        <p>Have an event or experience in mind? Share your ideas and requirements with us.</p>
        <MagneticCTA
          size="lg"
          label="Let's Talk"
          onClick={(event) =>
            triggerContactAction(event, { mode: 'contact', sourceSection: 'work-closing' })
          }
          dialogId="global-contact"
        />
      </section>
      <Footer />
      {selected ? (
        <WorkLightbox
          entry={selected}
          entries={entries}
          origin={origin}
          onDismiss={dismiss}
          onSelect={setSelectedId}
        />
      ) : null}
    </div>
  );
}
