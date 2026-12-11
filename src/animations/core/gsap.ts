import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CustomBounce } from 'gsap/CustomBounce';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let pluginsRegistered = false;

/**
 * Registers all verified GSAP 3.15.1 plugins once across React StrictMode mounts.
 */
export function registerGsapPlugins(): void {
  if (pluginsRegistered || typeof window === 'undefined') {
    return;
  }

  gsap.registerPlugin(
    useGSAP,
    CustomEase,
    CustomBounce,
    ScrollTrigger,
    SplitText,
    DrawSVGPlugin,
    MotionPathPlugin,
  );

  pluginsRegistered = true;
}

export const GSAP_AVAILABLE_PLUGINS = [
  'ScrollTrigger',
  'SplitText',
  'DrawSVGPlugin',
  'MotionPathPlugin',
  'CustomEase',
  'CustomBounce',
] as const;

/**
 * Creates a GSAP matchMedia container with reduced-motion condition support.
 */
export function createResponsiveMotionContext(): gsap.MatchMedia {
  registerGsapPlugins();
  return gsap.matchMedia();
}

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  MotionPathPlugin,
  CustomEase,
  CustomBounce,
};
