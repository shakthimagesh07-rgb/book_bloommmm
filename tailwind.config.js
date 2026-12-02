/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lavender: {
          soft: '#E6E6FA',
          mid: '#DDD6FE',
          rich: '#C4B5FD',
          deep: '#7C3AED',
        },
        babypink: {
          soft: '#FCE7F3',
          mid: '#FBCFE8',
          rich: '#F9A8D4',
          deep: '#DB2777',
        },
        mint: {
          soft: '#D1FAE5',
          mid: '#A7F3D0',
          rich: '#6EE7B7',
          deep: '#059669',
        },
        cream: {
          warm: '#FFFBEB',
          soft: '#FEF9EF',
        },
        butter: {
          soft: '#FEF9C3',
          rich: '#FEF08A',
          deep: '#CA8A04',
        },
        cocoa: {
          soft: '#6D5D6E',
          dark: '#3D314A',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['"Nunito"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        clay: '0 10px 25px -5px rgba(139, 92, 246, 0.14), 0 6px 10px -4px rgba(244, 114, 182, 0.12), inset 0 -4px 0 0 rgba(0, 0, 0, 0.05), inset 0 3px 6px 0 rgba(255, 255, 255, 0.85)',
        'clay-sm': '0 6px 14px -3px rgba(139, 92, 246, 0.12), inset 0 -3px 0 0 rgba(0, 0, 0, 0.05), inset 0 2px 4px 0 rgba(255, 255, 255, 0.85)',
        'clay-btn': '0 6px 0 0 rgba(124, 58, 237, 0.18), 0 10px 18px -4px rgba(124, 58, 237, 0.2), inset 0 2px 4px rgba(255,255,255,0.65)',
        book: '0 22px 45px -12px rgba(61, 49, 74, 0.22), 0 4px 12px rgba(61, 49, 74, 0.08)',
      },
      borderRadius: {
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
    },
  },
  plugins: [],
};
