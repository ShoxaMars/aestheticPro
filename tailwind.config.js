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
        brand: {
          blue: '#002157',
          gold: '#BDA06A',
          dark: '#00102b',
          'gold-hover': '#a28a5a',
          'gold-bright': '#D4AF37',
        },
      },
    },
  },
  plugins: [],
}