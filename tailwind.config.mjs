/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        exo: ['var(--font-exo)'],
        poppins: ['var(--font-poppins)'],
        cursive: ['var(--font-dancing)'],
        montserrat: ['var(--font-montserrat)'],
      },
    },
  },
  plugins: [],
}