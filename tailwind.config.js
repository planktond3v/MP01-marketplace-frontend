/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#ee4d2d',
          dark: '#d73211',
          light: '#fff1ec',
        },
      },
    },
  },
  plugins: [],
}
