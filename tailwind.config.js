/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#093d5c",
        secondary: "#fbcc15",
        neutral: "#777b82",
        background: "#fbfaf8",
        darkText: "#202a37",
        lightText: "#c6d3e2",
        lightBackground: "#202a37",
        buttonColor: "#FB8C00",
      },
      fontFamily: {
        display: ["Poppins"],
        body: ["Noto Sans"],
      },
    },
    screens: {
      xl: { max: "1279px" },
      lg: { max: "1023px" },
      md: { max: "767px" },
      sm: { max: "639px" },
    },
  },
  plugins: [],
};
