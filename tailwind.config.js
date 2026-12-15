/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { navy: { 950: '#080d1a', 900: '#0c1326', 800: '#111b33' }, electric: { DEFAULT: '#2f7bff', soft: '#6aa3ff' } },
      fontFamily: { display: ['Sora', 'system-ui', 'sans-serif'], sans: ['"DM Sans"', 'system-ui', 'sans-serif'] },
      boxShadow: { glow: '0 0 40px -8px rgba(47,123,255,.55)' },
    },
  },
  plugins: [],
}
