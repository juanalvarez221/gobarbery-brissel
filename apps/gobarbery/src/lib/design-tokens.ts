/**
 * GOBARBERY — Design tokens (UI/UX spec)
 * Headings: Montserrat 700/900, uppercase, tracking 0.15–0.2em
 * Body/UI: Inter 400/500, line-height 1.6
 * Background: #000000–#0C0C0C | Copy: #E0E0E0 | Muted: #8A8A8A
 * Radius: 0–4px | Primary CTA: white bg + black text
 */
export const designTokens = {
  colors: {
    background: '#000000',
    surface: '#080808',
    surfaceRaised: '#0C0C0C',
    foreground: '#FFFFFF',
    copy: '#E0E0E0',
    muted: '#8A8A8A',
    border: '#1F1F1F',
  },
  typography: {
    heading: 'var(--font-montserrat)',
    body: 'var(--font-inter)',
    trackingBrand: '0.15em',
    trackingBrandWide: '0.2em',
    lineHeightBody: 1.6,
  },
  radius: {
    max: '4px',
    default: '0',
  },
} as const;
