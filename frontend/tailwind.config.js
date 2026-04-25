/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4fcf7",
          100: "#e6f9ee",
          200: "#c8f0d8",
          300: "#9ae4b4",
          400: "#5fd18c",
          500: "#34b86a",
          600: "#249956",
          700: "#1d7a47",
          800: "#1a613b",
          900: "#165032",
          950: "#0b2c1a",
        },
      },
    },
  },
  plugins: [],
}
