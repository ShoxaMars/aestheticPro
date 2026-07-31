/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-dark': '#07080c',
        'cyber-card': 'rgba(18, 22, 36, 0.65)',
        'neon-blue': '#00f3ff',
        'neon-pink': '#ff007f',
      },
      boxShadow: {
        'neon-blue': '0 0 15px rgba(0, 243, 255, 0.4), 0 0 30px rgba(0, 243, 255, 0.2)',
        'neon-pink': '0 0 15px rgba(255, 0, 127, 0.4), 0 0 30px rgba(255, 0, 127, 0.2)',
      },
    },
  },
  plugins: [],
}