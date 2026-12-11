/**
 * Motion parameters grounded in targeted Chrome DevTools inspection of Two26 Studio:
 * - DrawSVG path reveal scrubbed along scroll (start 'top 70%', end 'bottom 70%', scrub 1.2)
 * - No pinning; lower refreshPriority (-2) so About pinned spacer (0) and Showcase (-1) settle first
 * - Elastic badge + scope capsule reveal (`back.out(3.5)`) slightly leading path stroke contact
 */
export const SERVICES_PATH_MOTION = {
  scrollTriggerId: 'home-services-path',
  triggerStart: 'top 70%',
  triggerEnd: 'bottom 70%',
  scrub: 1.2,
  refreshPriority: -2,
  /** Lead offset ahead of geometric arc-length progress so the badge pops right as the stroke arrives */
  activationLeadProgress: 0.032,
  badgePopDurationSec: 0.44,
  badgePopEase: 'back.out(3.5)',
  badgeHiddenScale: 0,
  capsulePopDelaySec: 0.06,
  /** Pure visual polish for mobile breakpoint sync matching Two26 CSS switch */
  mobileMaxWidthPx: 767,
} as const;

export function getActivationThreshold(pathProgress: number): number {
  return Math.max(0.01, pathProgress - SERVICES_PATH_MOTION.activationLeadProgress);
}
