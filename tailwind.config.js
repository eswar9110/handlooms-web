/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#F8F6F2',
          dark: '#14110D',
        },
        primary: {
          DEFAULT: '#2B2118',
          light: '#3D2F22',
          dark: '#1C150F',
        },
        secondary: '#6E5740',
        gold: {
          DEFAULT: '#C79A3B',
          light: '#D9B25E',
          dark: '#A67E2A',
        },
        beige: '#F4EFE8',
        ink: '#1A1A1A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.32em',
        wider2: '0.18em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(43,33,24,0.18)',
        luxe: '0 30px 90px -30px rgba(43,33,24,0.35)',
        gold: '0 10px 40px -10px rgba(199,154,59,0.4)',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scrolldown: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '30%': { opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'translateY(18px)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        scrolldown: 'scrolldown 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
