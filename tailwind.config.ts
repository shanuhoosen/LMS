import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand: deep ink navy + warm amber accent
        ink: { 50: "#f4f6fa", 100: "#e6eaf2", 200: "#c9d1e1", 300: "#9fadc7", 400: "#6f80a5", 500: "#4d5f88", 600: "#3a4a70", 700: "#2e3b5a", 800: "#1f2840", 900: "#141a2b", 950: "#0b0f1a" },
        brand: { 50: "#fff8eb", 100: "#feecc7", 200: "#fdd68a", 300: "#fcbb4d", 400: "#fba324", 500: "#f5850b", 600: "#d96206", 700: "#b44309", 800: "#92340e", 900: "#782c0f" },
        accent: { 500: "#14b8a6", 600: "#0d9488" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      maxWidth: { prose: "70ch" },
    },
  },
  plugins: [typography],
} satisfies Config;
