/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
          light: '#60a5fa',
        },
        slate: {
          950: '#070b16',
        },
      },
      boxShadow: {
        card: '0 20px 45px -30px rgba(37, 99, 235, 0.5)',
      },
      borderRadius: {
        '2xl': '1.5rem',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

