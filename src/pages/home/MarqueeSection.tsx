import { useEffect, useId, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { MOTION_DURATION, MOTION_EASE } from '@/animations/presets/motionTokens';
import { COMPANY_CONFIG } from '@/config/company';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { useInteraction } from '@/hooks/useInteraction';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import './marquee.css';

const tagline = COMPANY_CONFIG.tagline;
const repeat = `${tagline} •\u00a0`;

function ribbonGeometry(width: number, height: number, thickness: number, cycle: number) {
  const rise = width * 0.13;
  const crest = 0.68;
  const heightAt = (x: number) =>
    thickness / 2 + 2 + (rise * (x / width - crest) ** 2) / crest ** 2;
  const slopeAt = (x: number) => (2 * rise * (x / width - crest)) / (width * crest ** 2);
  const overscan = cycle + thickness;
  const left = heightAt(0) - overscan * slopeAt(0);
  const right = heightAt(width) + overscan * slopeAt(width);
  const control = heightAt(0) + (slopeAt(0) * width) / 2;
  const curve = `M ${-overscan} ${left} L 0 ${heightAt(0)} Q ${width / 2} ${control} ${width} ${heightAt(width)} L ${width + overscan} ${right}`;
  const pathLengthLimit = (width + overscan * 2) * 1.05;

  return {
    width,
    height,
    thickness,
    cycle,
    curve,
    repeatCount: Math.ceil(pathLengthLimit / cycle) + 1,
    midpoint: Math.hypot(overscan, left - heightAt(0)) + width * 0.514,
  };
}

export function MarqueeSection({ ready }: { ready: boolean }) {
  const pathId = useId();
  const ribbon = useRef<HTMLDivElement>(null);
  const sample = useRef<SVGTextElement>(null);
  const track = useRef<SVGTextPathElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  const phase = useRef(0);
  const reducedMotion = useReducedMotion();
  const pageVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen } = useInteraction();
  const overlayOpen = isMobileMenuOpen || isContactOpen;
  const [geometry, setGeometry] = useState<ReturnType<typeof ribbonGeometry>>();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const box = ribbon.current;
    const measureText = sample.current;
    if (!box || !measureText) return;

    const measure = () => {
      const { clientWidth: width, clientHeight: height } = box;
      const fontSize = Number.parseFloat(getComputedStyle(measureText).fontSize);
      const bandRatio = Number.parseFloat(
        getComputedStyle(box).getPropertyValue('--marquee-band-ratio'),
      );
      const thickness = fontSize * bandRatio;
      const cycle = measureText.getComputedTextLength();
      if (!width || !height || !cycle) return;
      phase.current = tween.current?.progress() ?? phase.current;
      setGeometry((previous) =>
        previous?.width === width && previous.height === height && previous.cycle === cycle
          ? previous
          : ribbonGeometry(width, height, thickness, cycle),
      );
    };

    const resize = new ResizeObserver(measure);
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    resize.observe(box);
    intersection.observe(box);
    document.fonts.addEventListener('loadingdone', measure);
    measure();

    return () => {
      resize.disconnect();
      intersection.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, []);

  const canAnimate = ready && !reducedMotion && !!geometry;

  useGSAP(
    () => {
      const element = track.current;
      if (!canAnimate || !geometry || !element) return;

      const loop = gsap.fromTo(
        element,
        { attr: { startOffset: 0 } },
        {
          attr: { startOffset: -geometry.cycle },
          duration: MOTION_DURATION.marqueeLoop,
          ease: MOTION_EASE.linear,
          repeat: -1,
          paused: true,
        },
      );
      loop.progress(phase.current);
      tween.current = loop;

      return () => {
        tween.current = null;
      };
    },
    { scope: ribbon, dependencies: [canAnimate, geometry], revertOnUpdate: true },
  );

  useEffect(() => {
    tween.current?.paused(paused || !visible || !pageVisible || overlayOpen);
  }, [canAnimate, geometry, overlayOpen, paused, visible, pageVisible]);

  return (
    <section className="home-marquee" aria-label="The Hype Co. services">
      <p className={geometry ? 'sr-only' : 'home-marquee-fallback'}>{tagline}</p>
      <div ref={ribbon} className="home-marquee-ribbon" aria-hidden="true">
        <svg
          viewBox={geometry && `0 0 ${geometry.width} ${geometry.height}`}
          className="home-marquee-svg"
          aria-hidden="true"
          focusable="false"
        >
          <text ref={sample} visibility="hidden">
            {repeat}
          </text>
          {geometry && (
            <>
              <path
                d={`${geometry.curve} V 0 H ${-geometry.cycle - geometry.thickness} Z`}
                fill="var(--color-bg-hero)"
              />
              <path
                id={pathId}
                d={geometry.curve}
                fill="none"
                stroke="var(--color-brand-primary)"
                strokeWidth={geometry.thickness}
              />
              <text dy=".34em" textAnchor={canAnimate ? 'start' : 'middle'}>
                <textPath
                  key={canAnimate ? 'moving' : 'static'}
                  ref={track}
                  href={`#${pathId}`}
                  startOffset={canAnimate ? 0 : geometry.midpoint}
                >
                  {canAnimate ? repeat.repeat(geometry.repeatCount) : tagline}
                </textPath>
              </text>
            </>
          )}
        </svg>
      </div>
      <div className="home-marquee-controls">
        {canAnimate && (
          <button
            className="home-marquee-toggle type-pill"
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? 'Resume marquee' : 'Pause marquee'}
          </button>
        )}
      </div>
    </section>
  );
}
