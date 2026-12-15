import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/animations/core/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { TextLink } from '@/components/ui/TextLink';
import { HOMEPAGE_SERVICES } from '../servicesContent';
import { ServiceNode } from './ServiceNode';
import { ServicesHeading } from './ServicesHeading';
import { ServicesPath } from './ServicesPath';
import { DESKTOP_SERVICES_PATH, MOBILE_SERVICES_PATH } from './servicesGeometry';
import { SERVICES_PATH_MOTION, getActivationThreshold } from './servicesMotion';

function getIsMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(SERVICES_PATH_MOTION.mobileMediaQuery).matches;
}

/**
 * Phase 11 Homepage Animated Services Section:
 * Renders a scroll-drawn S-curve SVG ribbon with loop-de-loops (desktop/tablet)
 * and simplified wave (mobile) synchronized with all 8 confirmed service nodes.
 */
export function ServicesSection({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(getIsMobileViewport);

  useEffect(() => {
    const mq = window.matchMedia(SERVICES_PATH_MOTION.mobileMediaQuery);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const pathSpec = isMobile ? MOBILE_SERVICES_PATH : DESKTOP_SERVICES_PATH;

  const anchorBySlug = useMemo(
    () => new Map(pathSpec.anchors.map((anchor) => [anchor.slug, anchor])),
    [pathSpec],
  );

  useGSAP(
    () => {
      const stage = stageRef.current;
      const activePath = activePathRef.current;
      if (!stage || !activePath) return;

      const nodeEls = Array.from(stage.querySelectorAll<HTMLElement>('.home-services-node'));
      const badgeEls = nodeEls.map((el) => el.querySelector<HTMLElement>('[data-service-badge]'));
      const capsuleEls = nodeEls.map((el) =>
        el.querySelector<HTMLElement>('[data-service-capsule]'),
      );

      if (reducedMotion) {
        gsap.set(activePath, { drawSVG: '0% 100%' });
        badgeEls.forEach((badge) => {
          if (badge) gsap.set(badge, { scale: 1, opacity: 1 });
        });
        capsuleEls.forEach((capsule) => {
          if (capsule) gsap.set(capsule, { scale: 1, opacity: 1 });
        });
        return;
      }

      if (!ready) return;

      gsap.set(activePath, { drawSVG: '0% 0%' });
      badgeEls.forEach((badge) => {
        if (badge) gsap.set(badge, { scale: SERVICES_PATH_MOTION.badgeHiddenScale, opacity: 0 });
      });
      capsuleEls.forEach((capsule) => {
        if (capsule)
          gsap.set(capsule, { scale: SERVICES_PATH_MOTION.badgeHiddenScale, opacity: 0 });
      });

      const thresholds = HOMEPAGE_SERVICES.map((service) => {
        const anchor = anchorBySlug.get(service.slug);
        return getActivationThreshold(anchor ? anchor.pathProgress : 0.5);
      });
      const activeStates = new Array<boolean>(HOMEPAGE_SERVICES.length).fill(false);

      const syncNodesToProgress = (progress: number) => {
        thresholds.forEach((threshold, idx) => {
          const isActive = activeStates[idx];
          const shouldReveal = progress >= threshold;
          const shouldHide = progress < threshold - 0.015;
          const badge = badgeEls[idx];
          const capsule = capsuleEls[idx];
          if (!badge || !capsule) return;

          if (!isActive && shouldReveal) {
            activeStates[idx] = true;
            gsap.to(badge, {
              scale: 1,
              opacity: 1,
              duration: SERVICES_PATH_MOTION.badgePopDurationSec,
              ease: SERVICES_PATH_MOTION.badgePopEase,
              overwrite: 'auto',
            });
            gsap.to(capsule, {
              scale: 1,
              opacity: 1,
              duration: SERVICES_PATH_MOTION.badgePopDurationSec,
              delay: SERVICES_PATH_MOTION.capsulePopDelaySec,
              ease: SERVICES_PATH_MOTION.badgePopEase,
              overwrite: 'auto',
            });
          } else if (isActive && shouldHide) {
            activeStates[idx] = false;
            gsap.to([badge, capsule], {
              scale: SERVICES_PATH_MOTION.badgeHiddenScale,
              opacity: 0,
              duration: 0.22,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          }
        });
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          id: SERVICES_PATH_MOTION.scrollTriggerId,
          trigger: stage,
          start: SERVICES_PATH_MOTION.triggerStart,
          end: SERVICES_PATH_MOTION.triggerEnd,
          scrub: SERVICES_PATH_MOTION.scrub,
          refreshPriority: SERVICES_PATH_MOTION.refreshPriority,
          invalidateOnRefresh: true,
          onUpdate: (self) => syncNodesToProgress(self.progress),
          onRefresh: (self) => syncNodesToProgress(self.progress),
        },
      });

      tl.fromTo(
        activePath,
        { drawSVG: '0% 0%' },
        { drawSVG: '0% 100%', ease: 'none', duration: 1 },
      );
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion, isMobile], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="home-services"
      aria-labelledby="home-services-heading"
      className="home-services"
    >
      <ServicesHeading />

      <div
        ref={stageRef}
        className={`home-services-stage ${isMobile ? 'home-services-stage--mobile' : 'home-services-stage--desktop'}`}
      >
        <ServicesPath spec={pathSpec} activePathRef={activePathRef} />

        <ol className="home-services-nodes">
          {HOMEPAGE_SERVICES.map((service, index) => {
            const anchor = anchorBySlug.get(service.slug);
            if (!anchor) return null;
            return (
              <ServiceNode key={service.slug} service={service} anchor={anchor} index={index} />
            );
          })}
        </ol>
      </div>
      <div className="home-services-explore">
        <TextLink to="/services" showArrow>
          Explore all services
        </TextLink>
      </div>
    </section>
  );
}
