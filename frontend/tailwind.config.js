/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6D28D9',
          light: '#8B5CF6',
          dark: '#5B21B6',
          glow: 'rgba(109, 40, 217, 0.15)',
        },
        dark: {
          bg: '#030014',
          card: 'rgba(15, 12, 30, 0.5)',
          border: 'rgba(109, 40, 217, 0.15)',
          text: '#f3f4f6'
        },
        light: {
          bg: '#f8fafc',
          card: 'rgba(255, 255, 255, 0.7)',
          border: 'rgba(109, 40, 217, 0.1)',
          text: '#0f172a'
        }
      },
      boxShadow: {
        'purple-glow': '0 0 15px rgba(109, 40, 217, 0.4)',
        'purple-glow-lg': '0 0 25px rgba(109, 40, 217, 0.6)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
