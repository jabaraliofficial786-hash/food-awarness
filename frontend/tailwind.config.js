/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          500: "#22a559",
          600: "#178a48",
          700: "#136b39",
        },
      },
    },
  },
  plugins: [],
};
