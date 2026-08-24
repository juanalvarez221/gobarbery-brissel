import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#121820',
          900: '#161C24',
          800: '#1C232C',
          700: '#242C36',
        },
        ivory: {
          DEFAULT: '#F3EDE4',
          soft: '#FAF7F2',
        },
        pearl: {
          DEFAULT: '#C9C4BB',
          muted: '#C9C4BB',
        },
        platinum: '#D5DAE1',
        silver: '#ADB3BC',
        stone: '#7A828C',
        champagne: {
          DEFAULT: '#BFA877',
          light: '#C9B485',
          dark: '#A08E5E',
        },
        solar: '#E8DFD0',
        logo: {
          surface: '#30373F',
        },
        /* Legacy aliases — secciones aún no rediseñadas */
        slate: {
          DEFAULT: '#1C232C',
          deep: '#121820',
          light: '#242C36',
        },
        ink: '#121820',
        muted: '#7A828C',
        border: 'rgba(213, 218, 225, 0.16)',
        success: '#8FA892',
        error: '#C97070',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        heading: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        body: ['var(--font-montserrat)', 'Montserrat', 'system-ui', 'sans-serif'],
        ui: ['var(--font-montserrat)', 'Montserrat', 'system-ui', 'sans-serif'],
        accent: ['var(--font-montserrat)', 'Montserrat', 'system-ui', 'sans-serif'],
        data: ['var(--font-montserrat)', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'heading-lg': ['1.75rem', { lineHeight: '1.15', letterSpacing: '-0.005em' }],
        'heading-md': ['1.375rem', { lineHeight: '1.2', letterSpacing: '0' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.7', letterSpacing: '0.01em' }],
        'body-md': ['1rem', { lineHeight: '1.65', letterSpacing: '0.01em' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55', letterSpacing: '0.01em' }],
        label: ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.16em' }],
        data: ['1.25rem', { lineHeight: '1.3', letterSpacing: '0' }],
      },
      maxWidth: {
        content: '720px',
        catalog: '1200px',
        wide: '1440px',
        narrow: '480px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      boxShadow: {
        modal: '0 8px 24px rgba(0, 0, 0, 0.35)',
        header: '0 1px 0 rgba(213, 218, 225, 0.12)',
      },
      zIndex: {
        header: '40',
        overlay: '50',
        skip: '100',
      },
      transitionDuration: {
        feedback: '150ms',
        ui: '220ms',
        editorial: '400ms',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      letterSpacing: {
        luxury: '0.18em',
        editorial: '0.04em',
      },
      backgroundImage: {
        'mineral-texture':
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.035\'/%3E%3C/svg%3E"), linear-gradient(180deg, #161C24 0%, #121820 100%)',
        'logo-panel': 'linear-gradient(180deg, #343C45 0%, #30373F 50%, #2A3139 100%)',
      },
      keyframes: {
        'hero-reveal': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'hero-reveal': 'hero-reveal 400ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
