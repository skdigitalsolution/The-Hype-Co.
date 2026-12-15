import { useRef } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { UPGRADED_PHOTO_REGISTRY, getUpgradedPhotoSrcSet } from '@/data/assets';
import type { UpgradedPhotoId } from '@/types/media';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useInteraction } from '@/hooks/useInteraction';

const stages: readonly { title: string; copy: string; photo: UpgradedPhotoId }[] = [
  {
    title: 'Concept Planning',
    copy: 'Understand the event purpose, audience, requirements and agreed scope.',
    photo: 'PHOTO-SEMINAR',
  },
  {
    title: 'Designing',
    copy: 'Develop creative concepts, layouts and a visual direction suited to the brief.',
    photo: 'PHOTO-CLEAN-BOOTH',
  },
  {
    title: 'Production',
    copy: 'Coordinate confirmed fabrication, branding, media and production requirements.',
    photo: 'PHOTO-STAGE-RIG',
  },
  {
    title: 'Execution',
    copy: 'Coordinate agreed event activities and on-ground operations.',
    photo: 'PHOTO-CONF-HALL',
  },
  {
    title: 'Final Delivery',
    copy: 'Complete the agreed event scope and remaining coordination requirements.',
    photo: 'PHOTO-NETWORKING',
  },
];

function Photo({ id, sizes }: { id: UpgradedPhotoId; sizes: string }) {
  const photo = UPGRADED_PHOTO_REGISTRY[id];
  return (
    <img
      src={photo.variants[768].url}
      srcSet={getUpgradedPhotoSrcSet(id)}
      sizes={sizes}
      width={photo.variants[768].width}
      height={photo.variants[768].height}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export function CompanyPurposeAndProcess() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { hasCompletedPreloader } = useInteraction();
  useGSAP(
    () => {
      if (reduced || !hasCompletedPreloader) return;
      gsap.fromTo(
        '.about-company-process-path',
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          ease: 'none',
          scrollTrigger: {
            id: 'about-company-process-path',
            trigger: '.about-company-process',
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>('[data-company-panel]').forEach((panel, i) => {
        gsap.from(panel, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            id: `about-company-process-panel-${i}`,
            trigger: panel,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    },
    { scope: root, dependencies: [reduced, hasCompletedPreloader], revertOnUpdate: true },
  );
  return (
    <div ref={root}>
      <section className="about-purpose" aria-labelledby="purpose-title">
        <p className="about-eyebrow">Mission &amp; vision</p>
        <h2 className="about-display" id="purpose-title">
          Purpose
          <br />
          in action.
        </h2>
        <div className="about-purpose-grid">
          <figure data-company-panel>
            <Photo id="PHOTO-STAGE-RIG" sizes="(max-width: 767px) 90vw, 45vw" />
            <figcaption className="about-caption">
              Production equipment and stage lighting. Licensed illustrative photography, not a Hype
              Co. project or team.
            </figcaption>
          </figure>
          <div>
            <article className="about-purpose-panel" data-company-panel>
              <p className="about-eyebrow">Our mission / proposed</p>
              <h3>Bring ideas to life.</h3>
              <p>
                To bring ideas to life through creative planning, thoughtful production and
                coordinated execution.
              </p>
            </article>
            <article className="about-purpose-panel" data-company-panel>
              <p className="about-eyebrow">Our vision / proposed</p>
              <h3>Bring people together.</h3>
              <p>
                To create meaningful experiences that bring brands, businesses and people together.
              </p>
            </article>
            <p className="about-caption">Proposed statements, subject to client approval.</p>
          </div>
        </div>
      </section>
      <section className="about-company-process" aria-labelledby="company-process-title">
        <p className="about-eyebrow">Our process</p>
        <h2 id="company-process-title" className="about-display">
          How we make
          <br />
          it happen.
        </h2>
        <p className="about-process-intro">
          From concept to on-ground delivery, shaped around the agreed brief. The stages and their
          scope adapt to each service and event.
        </p>
        <svg
          className="about-company-process-svg"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="about-company-process-path"
            d="M50 0 C95 100 5 100 50 200 S95 300 50 400 S5 500 50 600 S95 700 50 800 S5 900 50 1000"
            fill="none"
            stroke="#FF5400"
            strokeWidth="3"
          />
        </svg>
        <ol className="about-process-list">
          {stages.map((stage, i) => (
            <li key={stage.title} data-company-panel>
              <div className="about-process-copy">
                <span className="about-process-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.copy}</p>
                </div>
              </div>
              <figure>
                <Photo id={stage.photo} sizes="(max-width: 767px) 88vw, 34vw" />
                <figcaption className="about-caption">
                  Illustrative {i === 2 ? 'production equipment' : 'event environment'}.
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
        <p className="about-caption">
          Licensed stock imagery illustrates the process; these are not records of The Hype Co.
          projects.
        </p>
      </section>
    </div>
  );
}
