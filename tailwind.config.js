/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cat: {
          primary: '#ff8a65',
          accent: '#f48fb1',
          bg: '#F9F3E0',
          text: '#5d4037',
          subtext: '#a1887f'
        }
      }
    },
  },
  plugins: [],
}