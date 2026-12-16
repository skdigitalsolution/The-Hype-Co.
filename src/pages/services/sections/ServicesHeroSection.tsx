import { SERVICES_HERO_CONTENT } from '../data/servicesPageContent';
import { HeroComposition, HeroHeading, FloatingPill } from '@/components/ui/HeroHeading';
import { ServicesHeroArt } from '../components/ServicesHeroArt';

/**
 * Editorial Services Overview hero distinct from Homepage video hero and About door art.
 * Features asymmetrical oversized condensed display lines, tilted discipline tags,
 * custom vector orbital stage artwork, and AA-compliant `#c03f00` lead copy.
 */
export function ServicesHeroSection() {
  return (
    <section className="services-hero" aria-labelledby="services-hero-title">
      <div className="services-container">
        <p className="services-eyebrow">{SERVICES_HERO_CONTENT.eyebrow}</p>

        <HeroComposition className="services-hero-heading-wrap" variant="services">
          <HeroHeading
            id="services-hero-title"
            className="services-hero-title"
            data-services-hero-reveal
          >
            <span className="services-hero-line" data-hero-line>
              {SERVICES_HERO_CONTENT.headlineLine1}
            </span>
            <span className="services-hero-line services-hero-line-end" data-hero-line>
              {SERVICES_HERO_CONTENT.headlineLine2}
            </span>
          </HeroHeading>

          <FloatingPill className="services-hero-pill services-hero-pill-a">
            {SERVICES_HERO_CONTENT.pills[0]}
          </FloatingPill>
          <FloatingPill className="services-hero-pill services-hero-pill-b">
            {SERVICES_HERO_CONTENT.pills[1]}
          </FloatingPill>
        </HeroComposition>

        <div className="services-hero-subrow">
          <div className="services-hero-art-box">
            <ServicesHeroArt className="services-hero-art" />
          </div>
          <p className="services-hero-intro">{SERVICES_HERO_CONTENT.introCopy}</p>
        </div>
      </div>
    </section>
  );
}
