import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#d4af37",
        "gold-soft": "#f5e4a8",
        "charcoal": "#0b0b0b"
      },
      boxShadow: {
        glow: "0 0 35px rgba(212, 175, 55, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
