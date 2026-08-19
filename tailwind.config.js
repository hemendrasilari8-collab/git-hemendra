/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        secondary: '#8B5CF6',
        accent: '#0EA5E9',
        night: '#020617',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(79, 70, 229, 0.25)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(99,102,241,0.22) 0, transparent 42%)',
      },
    },
  },
  plugins: [],
};
