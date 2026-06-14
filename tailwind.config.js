/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef5ff',
          100: '#d9e9ff',
          500: '#194c7f',
          700: '#0d3156',
          900: '#071d35',
        },
        teal: {
          500: '#14b8a6',
          600: '#0d9488',
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(7, 29, 53, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
