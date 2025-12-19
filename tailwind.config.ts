import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        wedding: {
          bg: "#faf7f2",
          accent: "#c6a87d",
          text: "#1f2937",
        },
      },
    },
  },
  plugins: [],
};

export default config;
