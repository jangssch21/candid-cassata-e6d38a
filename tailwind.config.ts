import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: "#0C1F38",
            50: "#F0F5FA",
            100: "#E2EDF7",
            200: "#C4DBEE",
            300: "#98C1E0",
            400: "#65A1CF",
            500: "#3E83BC",
            600: "#2B689C",
            700: "#22527D",
            800: "#1A4062",
            900: "#0C1F38",
            950: "#071324",
          },
          teal: {
            DEFAULT: "#0D9488",
            50: "#F0FDFA",
            100: "#CCFBF1",
            200: "#99F6E4",
            300: "#5EEAD4",
            400: "#2DD4BF",
            500: "#14B8A6",
            600: "#0D9488",
            700: "#0F766E",
            800: "#115E59",
            900: "#134E4A",
          },
          blue: {
            DEFAULT: "#0284C7",
            light: "#E0F2FE",
          },
          gold: {
            DEFAULT: "#F59E0B",
            light: "#FEF3C7",
            dark: "#B45309",
          }
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Inter"',
          '"Segoe UI"',
          '"Noto Sans KR"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(12, 31, 56, 0.08)",
        card: "0 10px 30px -4px rgba(12, 31, 56, 0.1)",
        elevated: "0 20px 40px -6px rgba(12, 31, 56, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
