import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        foreground: '#FFFFFF',
        copy: '#E0E0E0',
        surface: {
          DEFAULT: '#080808',
          raised: '#0C0C0C',
        },
        carbon: '#000000',
        ink: '#FFFFFF',
        graphite: '#141414',
        platinum: {
          DEFAULT: '#C8C8C8',
          light: '#E8E8E8',
          dark: '#A8A8A8',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E8D48B',
          dark: '#9A7721',
          muted: '#B8932E',
        },
        muted: '#8A8A8A',
        border: '#1F1F1F',
        'border-subtle': '#2A2A2A',
        champagne: '#D4AF37',
        accent: {
          DEFAULT: '#C5C5C5',
          soft: '#9A9A9A',
          glow: 'rgba(255, 255, 255, 0.06)',
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        elegant: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        elegant: '500ms',
        slow: '800ms',
      },
      keyframes: {
        'ambient-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(3%, -4%) scale(1.06)' },
        },
        'ambient-drift-alt': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-4%, 3%) scale(1.04)' },
        },
        'ambient-drift-slow': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(2%, 2%)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'line-shimmer': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'fade-edge': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'ambient-drift': 'ambient-drift 20s ease-in-out infinite',
        'ambient-drift-alt': 'ambient-drift-alt 24s ease-in-out infinite',
        'ambient-drift-slow': 'ambient-drift-slow 28s ease-in-out infinite',
        'float-soft': 'float-soft 5.5s ease-in-out infinite',
        'line-shimmer': 'line-shimmer 5s ease-in-out infinite',
        'fade-edge': 'fade-edge 3s ease-in-out infinite',
      },
      fontFamily: {
        display: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.15em',
        'brand-wide': '0.2em',
        nav: '0.22em',
      },
      lineHeight: {
        body: '1.6',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
        DEFAULT: '0',
        md: '4px',
        lg: '4px',
        xl: '4px',
        '2xl': '4px',
        '3xl': '4px',
        full: '4px',
      },
      spacing: {
        section: '6rem',
        'section-lg': '8rem',
      },
      boxShadow: {
        gold: '0 8px 32px rgba(201, 162, 39, 0.08)',
        'gold-lg': '0 12px 40px rgba(201, 162, 39, 0.12)',
        elegant: '0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 20px 50px rgba(0, 0, 0, 0.65)',
        elevated: '0 24px 64px rgba(0, 0, 0, 0.75)',
        sharp: '0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        'subtle-grid':
          'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        'platinum-gradient':
          'linear-gradient(135deg, #FFFFFF 0%, #D8D8D8 40%, #A8A8A8 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
