import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;/** @type {import('tailwindcss').Config} */


module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  
  ],
    theme: {
      extend: {
        fontFamily: {
          sans: ['var(--font-inter)'],
          madimi: ['var(--font-madimi-one)'],
          raleway: ['var(--font-raleway)']
        },
        width: {
          150:"150px",
          190:"190px",
          225:"225px",
          300:"300px",
          340:"340px",
          350:"350px",
          375:"375px",
          460:"460px",
          656:"656px",
          880:"880px",
          508:"508px",
        },
        height : {
          80:"80px",
          150:"150px",
          225:"225px",
          300:"300px",
          370:"370px",
          420:"420px",
          510:"510px",
          600:"600px",
          650:"650px",
          685:"685px",
          800:"800px",
          "90vh": "90vh",
        },
        minWidth : {
          210:"210px",
          350:"350px",
          620:"620px",
        },
        screens: {
          sm:"640px",
          md:"960px",
          lg:"1024px",
          xl:"1280px",
          xxl:"1536px",
        },
        colors: {
          primary:"FAFAFA",
          secondary:"D8D9F8",
          red:"3A3B7B",
          purple_lite:"3A3B7B",
          purple:"3D3FBD",

      },
      
    },
    },
    plugins: [],
  }
