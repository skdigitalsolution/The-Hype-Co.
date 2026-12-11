/**
 * Canonical color & typography reference constants mirroring src/styles/tokens.css.
 * Do not define contradictory palettes; CSS custom properties remain the styling source of truth.
 */
export const REFERENCE_PALETTE = {
  primaryOrange: 'var(--color-brand-primary)',
  warmCream: 'var(--color-brand-cream)',
  pureBlack: 'var(--color-brand-black)',
  softBlush: 'var(--color-brand-blush)',
  secondaryCream: 'var(--color-brand-cream-secondary)',
  peachAccent: 'var(--color-brand-peach)',
  inactiveServicePath: 'var(--color-brand-path-inactive)',
} as const;

export const REFERENCE_COLOR_SWATCHES = [
  { token: '--color-brand-primary', label: 'Primary Orange', hex: '#FF5400' },
  { token: '--color-brand-cream', label: 'Warm Cream', hex: '#FDF8F5' },
  { token: '--color-brand-black', label: 'Pure Black', hex: '#000000' },
  { token: '--color-brand-blush', label: 'Soft Blush', hex: '#F9E2E1' },
  { token: '--color-brand-cream-secondary', label: 'Secondary Cream', hex: '#F3E6DE' },
  { token: '--color-brand-peach', label: 'Peach Accent', hex: '#F8B89B' },
  { token: '--color-brand-path-inactive', label: 'Inactive Service Path', hex: '#F9C8B3' },
] as const;

export const LOGO_ISOLATED_COLORS = [
  { token: '--color-logo-emblem-orange', label: 'Logo Emblem Orange', hex: '#FF5000' },
  { token: '--color-logo-crest-orange', label: 'Logo Crest Highlight', hex: '#FF6F03' },
  { token: '--color-logo-wordmark-white', label: 'Logo Wordmark White', hex: '#FFFFFF' },
  { token: '--color-logo-tagline-orange', label: 'Logo Tagline Orange', hex: '#FE6C37' },
  { token: '--color-logo-canvas-black', label: 'Logo Canvas Black', hex: '#000000' },
] as const;
