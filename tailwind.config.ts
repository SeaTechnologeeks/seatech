
/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "var(--gradient-radial)",
        "gradient-conic": "var(--gradient-conic)",
        "arrow":"/public/arrow.png"
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        madimi: ['var(--font-madimi-one)'],
        raleway: ['var(--font-raleway)'],
      },
      width: {
        150: "150px",
        190: "190px",
        225: "225px",
        300: "300px",
        340: "340px",
        350: "350px",
        375: "375px",
        460: "460px",
        656: "656px",
        880: "880px",
        508: "508px",
      },
      height: {
        80: "80px",
        150: "150px",
        225: "225px",
        300: "300px",
        370: "370px",
        420: "420px",
        510: "510px",
        600: "600px",
        650: "650px",
        685: "685px",
        800: "800px",
        "90vh": "90vh",
      },
      minWidth: {
        210: "210px",
        350: "350px",
        620: "620px",
      },
      screens: {
        sm: "640px",
        md: "960px",
        lg: "1024px",
        xl: "1280px",
        xxl: "1536px",
      },
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        redi: "var(--color-redi)",
        purple_lite: "var(--color-purple-lite)",
        purple: "var(--color-purple)",
        grey: "var(--color-grey)",
      },
      
    },
  },
  plugins: [],
};

