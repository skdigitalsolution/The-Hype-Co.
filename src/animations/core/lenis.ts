import Lenis from 'lenis';
import { gsap, ScrollTrigger, registerGsapPlugins } from './gsap';

export interface SmoothScrollController {
  lenis: Lenis;
  destroy: () => void;
}

/**
 * Exponential ease-out curve delivering silky, controllable deceleration
 * matching Two26 Studio's desktop scroll feel without laggy overshooting.
 */
function smoothOutExpo(t: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

/**
 * Creates a single application-level Lenis smooth-scroll instance synchronized
 * to GSAP's ticker and ScrollTrigger without spawning duplicate RAF loops.
 */
export function createLenisController(): SmoothScrollController {
  registerGsapPlugins();

  const lenis = new Lenis({
    duration: 1.1,
    easing: smoothOutExpo,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
    anchors: true,
  });

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };

  lenis.on('scroll', onLenisScroll);

  const onTickerTick = (timeSeconds: number) => {
    lenis.raf(timeSeconds * 1000);
  };

  gsap.ticker.add(onTickerTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy: () => {
      gsap.ticker.remove(onTickerTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    },
  };
}
