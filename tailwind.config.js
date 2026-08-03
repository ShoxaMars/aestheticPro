/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Указываем файлы, в которых Tailwind должен искать классы
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  // 2. Включаем темный режим по классу (ОБЯЗАТЕЛЬНО для переключателя)
  darkMode: 'class',

  theme: {
    extend: {
      // 3. Кастомные фирменные цвета под твой логотип
      colors: {
        brand: {
          blue: '#002157',   // Основной глубокий синий из логотипа
          gold: '#BDA06A',   // Фирменное золото из логотипа
          dark: '#00102b',   // Тёмный фон для Dark Mode
          'gold-hover': '#a28a5a', // Цвет кнопки при наведении
          'gold-bright': '#D4AF37', // Яркий золотой акцент
        },
      },
      // Кастомные шрифты (если понадобятся)
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },

  plugins: [],
}