/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        customBeige: '#FFFEE9',
        customTan: '#ECB984',
        customOrange: '#D58258',
        customReddish: '#963A2F',
        customGreen: '#A8A676'
      },
    },
  },
  plugins: [],
}

