import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          DEFAULT: '#1A2126',
          deep: '#12161A',
          light: '#252D34',
        },
        pearl: {
          DEFAULT: '#F9F9F9',
          soft: '#FDFDFD',
          muted: '#E8E6E3',
        },
        champagne: {
          DEFAULT: '#C5A059',
          light: '#D4AF37',
          dark: '#9A7B3C',
        },
        ink: '#1A2126',
        muted: '#9CA3A8',
        border: 'rgba(197, 160, 89, 0.25)',
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'serif'],
        heading: ['var(--font-cinzel)', 'serif'],
        accent: ['var(--font-montserrat)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        data: ['var(--font-inter)', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.25em',
        editorial: '0.12em',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        glow: '0 0 40px rgba(197, 160, 89, 0.25)',
        'glow-strong': '0 0 56px rgba(197, 160, 89, 0.4)',
      },
      backgroundImage: {
        'slate-texture':
          'radial-gradient(ellipse 120% 80% at 50% -20%, rgba(197, 160, 89, 0.06), transparent 50%), linear-gradient(180deg, #1A2126 0%, #12161A 100%)',
        'glass-gradient':
          'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'price-glow': {
          '0%, 100%': { boxShadow: '0 0 24px rgba(197, 160, 89, 0.2)' },
          '50%': { boxShadow: '0 0 48px rgba(197, 160, 89, 0.45)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'price-glow': 'price-glow 2s ease-in-out',
        shimmer: 'shimmer 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
