import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["\"Trebuchet MS\"", "\"Segoe UI\"", "sans-serif"],
        heading: ["Georgia", "\"Times New Roman\"", "serif"],
      },
      colors: {
        brand: {
          50: "#f1f5f9",
          100: "#e2e8f0",
          500: "#0f172a",
          600: "#0b1220",
          700: "#060b16"
        },
        accent: {
          500: "#ea580c",
          600: "#c2410c"
        }
      },
      boxShadow: {
        soft: "0 10px 24px -14px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: [],
};

export default config;
