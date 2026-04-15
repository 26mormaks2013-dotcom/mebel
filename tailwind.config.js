/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        premium: {
          dark: '#1A1A1A',
          gold: '#C8AA6E',
          wood: '#A67B5B',
          ash: '#D2B48C',
          walnut: '#5C4033',
          light: '#F5F3EF'
        }
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.17, 0.67, 0.83, 0.67)'
      }
    },
  },
  plugins: [],
}