import type { Config } from 'tailwindcss';
import { nextui } from '@nextui-org/react';
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  safelist: [
    'text-11xl',
    'text-10xl',
    'text-9xl',
    'text-8xl',
    'text-7xl',
    'text-6xl',
    'text-5xl',
    'text-4xl',
    'text-3xl',
    'text-2xl',
    'text-xl',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      dropShadow: {
        'sm': '0px 0px 5px var(--tw-shadow-color)',
      },
      fontSize: {
        '2xs': '0.7rem',
        '10xl': '10rem',
        '11xl': '11rem',
        '14xl': '14rem',
      }
    },
  },
  darkMode: "class",
  plugins: [nextui({
    themes: {
      "acnh": {
        extend: "light",
        colors: {
          content1:{
            DEFAULT: "#FFFFF7", //offwhite
          },
          primary: {
            DEFAULT: "#04AFA6",
            50: '#ddf7fc',
            100: '#bcebf0',
            200: '#98dee3',
            300: '#72d6d7',
            400: '#4dcbc9',
            500: '#34b2ab',
            600: '#23888a',
            700: '#145d64',
            800: '#02323c',
            900: '#001317',
            foreground: "#fdf8e3"
          },
          foreground: {
            DEFAULT: "#665946",
            500: "#665946",
          },
          default: {
            DEFAULT:"#F7F8E6",
            50: '#FFFFFF',
            100: "#fdf8e3",
            200: "#F7F8E6",
            300: '#b4a897',
            400: '#9d8f7b',
            500: '#847662',
            600: '#685b4b',
            700: '#4a4134',
            800: '#2e271d',
            900: '#160b00',
            foreground: "#756650",
          },
          background: {
            DEFAULT: "#FFFBE7",
          },
          focus: "#04AFA6",
        },
      },
    }
  })],
};
export default config;
