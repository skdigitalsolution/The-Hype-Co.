import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, SplitText, ScrollTrigger } from '@/animations/core/gsap';
import { Footer } from '@/components/layout/Footer/Footer';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import {
  IMAGE_REGISTRY,
  RENDER_3D_REGISTRY,
  UPGRADED_PHOTO_REGISTRY,
  VIDEO_REGISTRY,
  getRender3DSrcSet,
  getUpgradedPhotoSrcSet,
} from '@/data/assets';
import { SERVICE_CATEGORIES } from '@/data/services';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { audiences, questions } from './data/aboutContent';
import { CompanyPurposeAndProcess } from './CompanyPurposeAndProcess';
import './about.css';

function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const loops = useRef<gsap.core.Tween[]>([]);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const visible = useDocumentVisible();
  const reduced = useReducedMotion();
  const { isScrollLocked } = useInteraction();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useGSAP(
    () => {
      if (reduced) return;
      loops.current = gsap.utils
        .toArray<HTMLElement>('.about-gallery-track', ref.current)
        .map((el, i) =>
          gsap.fromTo(
            el,
            { xPercent: i ? -50 : 0 },
            { xPercent: i ? 0 : -50, duration: 36, repeat: -1, ease: 'none', paused: true },
          ),
        );
      gsap.from('.about-gallery-window', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          id: 'about-gallery-entrance',
          trigger: ref.current,
          start: 'top 82%',
          once: true,
        },
      });
      return () => {
        loops.current = [];
      };
    },
    { scope: ref, dependencies: [reduced], revertOnUpdate: true },
  );
  useEffect(() => {
    loops.current.forEach((t) => t.paused(paused || !visible || !inView || isScrollLocked));
  }, [paused, visible, inView, isScrollLocked, reduced]);
  const media = [
    {
      src: VIDEO_REGISTRY['VID-07'].posterUrl,
      alt: 'A silhouette against a lit production screen',
    },
    { src: VIDEO_REGISTRY['VID-14'].posterUrl, alt: 'An ornate celebration venue' },
    { src: IMAGE_REGISTRY['IMG-01'].variants[768].url, alt: 'Stage lighting across an auditorium' },
    {
      src: IMAGE_REGISTRY['IMG-03'].variants[768].url,
      alt: 'Floral decoration on a celebration stage',
    },
    { src: VIDEO_REGISTRY['VID-11'].posterUrl, alt: 'Confetti above a concert audience' },
    {
      src: UPGRADED_PHOTO_REGISTRY['PHOTO-EXHIBITION-HALL'].variants[768].url,
      alt: 'Visitors exploring modular displays in an exhibition hall',
    },
  ];
  return (
    <section className="about-gallery" ref={ref} aria-labelledby="gallery-title">
      <p className="about-eyebrow">A sense of atmosphere</p>
      <h2 id="gallery-title" className="about-display about-center" data-about-reveal>
        The room
        <br />
        in motion
      </h2>
      <button
        type="button"
        className="about-pause"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? 'Resume motion' : 'Pause motion'}
      </button>
      {[media.slice(0, 3), media.slice(3)].map((row, i) => (
        <div className="about-gallery-window" key={i}>
          <div className="about-gallery-track">
            {(reduced ? [0] : [0, 1, 2, 3]).map((copy) => (
              <div className="about-gallery-group" key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map((item) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={copy ? '' : item.alt}
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="about-disclosure">
        Illustrative stock imagery. These scenes do not depict The Hype Co. projects.
      </p>
    </section>
  );
}

function Audience() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const { lockScroll, unlockScroll, isContactOpen, isMobileMenuOpen } = useInteraction();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (selected === null) return;
    const el = dialog.current!;
    lockScroll('about-audience');
    el.showModal();
    el.querySelector<HTMLButtonElement>('button')?.focus();
    const tween = reduced
      ? undefined
      : gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
        );
    return () => {
      tween?.kill();
      el.close();
      unlockScroll('about-audience');
      opener.current?.focus({ preventScroll: true });
    };
  }, [selected, lockScroll, unlockScroll, reduced]);
  useEffect(() => {
    if (isContactOpen || isMobileMenuOpen) dialog.current?.close();
  }, [isContactOpen, isMobileMenuOpen]);
  return (
    <section className="about-audience" aria-labelledby="audience-title">
      <p className="about-eyebrow">Who we create for</p>
      <h2 className="about-display about-center" id="audience-title">
        Three ways to
        <br />
        read a room
      </h2>
      <div className="about-audience-grid">
        {audiences.map((a, i) => (
          <button
            className="about-audience-card"
            key={a.name}
            aria-haspopup="dialog"
            onClick={(e) => {
              opener.current = e.currentTarget;
              setSelected(i);
            }}
          >
            <span className="about-audience-picture">
              <img
                className="about-art about-art-photo"
                src={UPGRADED_PHOTO_REGISTRY[a.photoId].variants[768].url}
                srcSet={getUpgradedPhotoSrcSet(a.photoId)}
                sizes="(max-width: 767px) 92vw, 31vw"
                width={UPGRADED_PHOTO_REGISTRY[a.photoId].variants[768].width}
                height={UPGRADED_PHOTO_REGISTRY[a.photoId].variants[768].height}
                alt={UPGRADED_PHOTO_REGISTRY[a.photoId].alt}
                loading="lazy"
                decoding="async"
              />
              <span className="about-card-index">0{i + 1}</span>
            </span>
            <span className="about-card-label">
              {a.name}
              <span aria-hidden="true">↗</span>
            </span>
            <span>{a.question}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="about-audience-dialog"
        aria-labelledby="audience-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setSelected(null);
        }}
        onClose={(event) => {
          if (!event.currentTarget.open) setSelected(null);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            setSelected(null);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              setSelected(null);
          }
        }}
      >
        <button className="about-dialog-close" onClick={() => setSelected(null)} autoFocus>
          Close ×
        </button>
        {selected !== null && (
          <div className="about-dialog-grid">
            <figure className="about-dialog-media">
              <img
                className="about-art about-art-photo"
                src={UPGRADED_PHOTO_REGISTRY[audiences[selected].photoId].variants[768].url}
                srcSet={getUpgradedPhotoSrcSet(audiences[selected].photoId)}
                sizes="(max-width: 767px) 84vw, 380px"
                width={UPGRADED_PHOTO_REGISTRY[audiences[selected].photoId].variants[768].width}
                height={UPGRADED_PHOTO_REGISTRY[audiences[selected].photoId].variants[768].height}
                alt={UPGRADED_PHOTO_REGISTRY[audiences[selected].photoId].alt}
              />
              <figcaption className="about-caption">Illustrative licensed photography.</figcaption>
            </figure>
            <div>
              <p className="about-eyebrow">An audience perspective</p>
              <h2 id="audience-dialog-title">{audiences[selected].name}</h2>
              <h3>{audiences[selected].question}</h3>
              <p>{audiences[selected].copy}</p>
              <p>{audiences[selected].detail}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export function Component() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { hasCompletedPreloader, triggerContactAction } = useInteraction();
  useGSAP(
    () => {
      if (!hasCompletedPreloader || reduced) return;
      const splits: SplitText[] = [];
      root.current?.querySelectorAll<HTMLElement>('[data-about-reveal]').forEach((el, i) => {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.85,
              stagger: 0.08,
              ease: 'back.out(1.4)',
              scrollTrigger:
                i === 0
                  ? undefined
                  : { id: 'about-reveal-' + i, trigger: el, start: 'top 88%', once: true },
            }),
        });
        splits.push(split);
      });
      gsap.from('.about-hero .about-art', { y: 24, opacity: 0, duration: 0.85, delay: 0.2 });
      gsap.from('.about-hero-tag', {
        scale: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'back.out(1.7)',
      });
      gsap.fromTo(
        '.about-path-active',
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          ease: 'none',
          scrollTrigger: {
            id: 'about-narrative-path',
            trigger: '.about-stories',
            start: 'top 80%',
            end: 'bottom 65%',
            scrub: 0.8,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>('.about-rule').forEach((el, i) =>
        gsap.from(el.querySelector('.about-rule-progress'), {
          scaleX: 0,
          transformOrigin: 'left',
          ease: 'none',
          scrollTrigger: {
            id: 'about-rule-' + i,
            trigger: el,
            start: 'top 90%',
            end: 'top 25%',
            scrub: true,
          },
        }),
      );
      let mounted = true;
      const refresh = () => {
        if (mounted) ScrollTrigger.refresh();
      };
      document.fonts.ready.then(refresh);
      return () => {
        mounted = false;
        splits.forEach((s) => s.revert());
      };
    },
    { scope: root, dependencies: [hasCompletedPreloader, reduced], revertOnUpdate: true },
  );
  return (
    <div className="about-page" ref={root}>
      <section className="about-hero" aria-labelledby="about-title">
        <HeroComposition className="about-hero-heading-wrap" variant="about">
          <HeroHeading id="about-title" data-about-reveal>
            <span className="about-title-line" data-hero-line>
              <span data-floating-anchor="planning">Before the</span>
            </span>{' '}
            <span className="about-title-line about-title-end" data-hero-line>
              <span data-floating-anchor="production">doors open</span>
            </span>
          </HeroHeading>
          <FloatingPill
            className="about-hero-tag"
            placement={{
              line: 0,
              x: 0.64,
              y: 0.78,
              angle: 6,
              mobileLine: 0,
              mobileX: 0.28,
              mobileY: 0.78,
              mobileAngle: -5,
            }}
          >
            Planning
          </FloatingPill>
          <FloatingPill
            className="about-hero-tag second"
            placement={{
              line: 1,
              x: 0.34,
              y: 0.84,
              angle: -6,
              mobileLine: 1,
              mobileX: 0.66,
              mobileY: 0.84,
              mobileAngle: 6,
            }}
          >
            Production
          </FloatingPill>
        </HeroComposition>
        <div className="about-hero-bottom">
          <figure className="about-hero-media">
            <img
              className="about-art about-art-render"
              src={RENDER_3D_REGISTRY['3D-ABOUT-PORTAL'].variants[1280].url}
              srcSet={getRender3DSrcSet('3D-ABOUT-PORTAL')}
              sizes="(max-width: 767px) 92vw, 46vw"
              width={RENDER_3D_REGISTRY['3D-ABOUT-PORTAL'].variants[1280].width}
              height={RENDER_3D_REGISTRY['3D-ABOUT-PORTAL'].variants[1280].height}
              alt={RENDER_3D_REGISTRY['3D-ABOUT-PORTAL'].alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="about-caption">
              Conceptual architectural 3D render illustrating pre-show readiness.
            </figcaption>
          </figure>
          <p>
            The Hype Co. plans and produces events, exhibitions and brand activations in
            Maharashtra, with a focus on the Mumbai Metropolitan Region.
          </p>
        </div>
      </section>
      <div className="about-stories">
        <svg
          className="about-story-path"
          viewBox="0 0 1440 1800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="about-path-active"
            d="M1200 -80C1550 240 240 80 330 430S1260 600 1100 1000S200 1100 250 1480S1100 1550 900 1850"
            fill="none"
            stroke="#FF5400"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>
        <section className="about-story" aria-labelledby="narrative-title">
          <figure className="about-story-media">
            <img
              className="about-art about-art-photo"
              src={UPGRADED_PHOTO_REGISTRY['PHOTO-CONF-HALL'].variants[1280].url}
              srcSet={getUpgradedPhotoSrcSet('PHOTO-CONF-HALL')}
              sizes="(max-width: 767px) 92vw, 42vw"
              width={UPGRADED_PHOTO_REGISTRY['PHOTO-CONF-HALL'].variants[1280].width}
              height={UPGRADED_PHOTO_REGISTRY['PHOTO-CONF-HALL'].variants[1280].height}
              alt={UPGRADED_PHOTO_REGISTRY['PHOTO-CONF-HALL'].alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about-caption">Illustrative conference environment.</figcaption>
          </figure>
          <div className="about-story-copy">
            <p className="about-eyebrow">Our story / start with the people</p>
            <h2 id="narrative-title" data-about-reveal>
              It starts
              <br />
              with an idea.
            </h2>
            <p>
              The Hype Co. brings creative thinking, event planning, production and on-ground
              coordination together for brands, businesses and individuals. From concept and design
              to final execution, our purpose is to connect the idea with the experience.
            </p>
          </div>
        </section>
        <section className="about-story about-story-reverse" aria-labelledby="philosophy-title">
          <figure className="about-story-media">
            <img
              className="about-art about-art-photo"
              src={UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-RIG'].variants[1280].url}
              srcSet={getUpgradedPhotoSrcSet('PHOTO-STAGE-RIG')}
              sizes="(max-width: 767px) 92vw, 42vw"
              width={UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-RIG'].variants[1280].width}
              height={UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-RIG'].variants[1280].height}
              alt={UPGRADED_PHOTO_REGISTRY['PHOTO-STAGE-RIG'].alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about-caption">
              Production equipment and stage lighting. Illustrative licensed photography, not our
              own behind-the-scenes record.
            </figcaption>
          </figure>
          <div className="about-story-copy">
            <p className="about-eyebrow">Our approach / design meets delivery</p>
            <h2 id="philosophy-title" data-about-reveal>
              From drawing
              <br />
              to show floor
            </h2>
            <p>
              A stage on paper becomes a place people need to see, hear and move through. That’s
              where design and on-site coordination meet.
            </p>
          </div>
        </section>
      </div>
      <CompanyPurposeAndProcess />
      <Audience />
      <Gallery />
      <section className="about-showtime" aria-labelledby="showtime-title">
        <p className="about-eyebrow">The details behind the experience</p>
        <h2 id="showtime-title" className="about-display" data-about-reveal>
          Questions
          <br />
          before showtime
        </h2>
        <ol>
          {questions.map(([heading, copy], i) => (
            <li
              key={heading}
              className="about-rule"
              style={{ top: 'calc(6rem + ' + i + ' * 2.2rem)' }}
            >
              <p className="about-eyebrow">Before showtime / 0{i + 1}</p>
              <div className="about-rule-body">
                <h3 data-about-reveal>{heading}</h3>
                <p>{copy}</p>
              </div>
              <span className="about-rule-progress" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>
      <section className="about-capabilities" aria-labelledby="capabilities-title">
        <p className="about-eyebrow">Connected disciplines</p>
        <h2 id="capabilities-title" className="about-display" data-about-reveal>
          Where it
          <br />
          comes together
        </h2>
        <p>One brief can bring several disciplines together. Which ones does yours need?</p>
        <ul>
          {SERVICE_CATEGORIES.map((service) => (
            <li key={service.id}>{service.title}</li>
          ))}
        </ul>
        <MagneticCTA
          size="lg"
          onClick={(event) =>
            triggerContactAction(event, { mode: 'contact', sourceSection: 'about-closing' })
          }
          dialogId="global-contact"
        />
      </section>
      <Footer />
    </div>
  );
}
