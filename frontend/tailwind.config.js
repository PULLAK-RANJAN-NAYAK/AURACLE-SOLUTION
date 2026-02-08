/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        exo: ['Exo 2', 'sans-serif'],
      },
      colors: {
        void: { 950: '#030014', 900: '#0a0622', 800: '#12102a', 700: '#1a1738' },
        neon: { cyan: '#22d3ee', amber: '#fbbf24', rose: '#fb7185' },
      },
    },
  },
  plugins: [],
};
