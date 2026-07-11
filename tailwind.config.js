/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#DEDBC8',
        ink: '#0B0B0A',
        moss: '#687260',
        clay: '#A6684A',
        gold: '#C5A35A',
        paper: '#E1E0CC',
      },
      fontFamily: {
        sans: [
          'Almarai',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'serif'],
      },
      boxShadow: {
        glow: '0 24px 90px rgba(197, 163, 90, 0.14)',
      },
    },
  },
  plugins: [],
};
