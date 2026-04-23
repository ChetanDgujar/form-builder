/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        mist: '#e2e8f0',
        glow: '#f97316',
        lagoon: '#14b8a6',
        blush: '#fb7185',
      },
      boxShadow: {
        glass: '0 24px 80px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(circle at top left, rgba(251,113,133,0.28), transparent 28%), radial-gradient(circle at top right, rgba(20,184,166,0.24), transparent 30%), radial-gradient(circle at bottom, rgba(249,115,22,0.26), transparent 28%)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
