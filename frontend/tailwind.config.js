/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Signature accent — a refined indigo/blue, used sparingly and consistently
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#312e81',
        },
        // ── Landing: "Flight Instrument / Editorial" palette ──
        paper: { DEFAULT: '#F3F0E8', 2: '#EAE6DB', 3: '#DFDACC' },
        coal:  { DEFAULT: '#121110', 2: '#1C1A17', 3: '#2A2723' },
        signal: { DEFAULT: '#FF5A1F', soft: '#FFE3D6', deep: '#D9430F' },
        stone: { 500: '#6E695F', 400: '#8F897D' },
        // Warm-neutral ink for near-black surfaces (softer than pure slate-900)
        ink: {
          900: '#0b0c10',
          800: '#14161c',
          700: '#1d2029',
        },
      },
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
      fontSize: {
        // Display scale with baked-in tracking + line-height for headline polish
        'display-sm': ['2.75rem', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'display':    ['3.5rem',  { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        'display-lg': ['4.75rem', { lineHeight: '1.0',  letterSpacing: '-0.04em' }],
        'display-xl': ['5.75rem', { lineHeight: '0.98', letterSpacing: '-0.04em' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,23,42,0.04), 0 4px 16px rgba(15,23,42,0.06)',
        card: '0 2px 4px rgba(15,23,42,0.03), 0 12px 32px -8px rgba(15,23,42,0.10)',
        float: '0 24px 60px -20px rgba(15,23,42,0.28), 0 8px 24px -12px rgba(15,23,42,0.14)',
        glow: '0 0 0 1px rgba(99,102,241,0.08), 0 20px 50px -12px rgba(79,70,229,0.28)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(100deg, #4f46e5 0%, #6366f1 32%, #3b82f6 62%, #8b5cf6 100%)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
