/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors:{
        chart:{
          primary:"",
          secondary:"",
          accent:"",
          danger:""

        }
      }
    },
  },
  plugins: [],
};
