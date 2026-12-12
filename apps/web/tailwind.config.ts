import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#07090C",
        charcoal: "#0C0F14",
        surface: "#11161D",
        surfaceAlt: "#171E27",
        border: "#25303B",
        ink: "#F4F6F8",
        muted: "#9BA8B4",
        parchment: "#FFFFFF",
        brass: "#FCD116",
        gold: "#FCD116",
        goldDeep: "#C8961E",
        pitch: "#006B3F",
        emeraldAccent: "#16A34A",
        cobalt: "#3B82F6",
        amberWarn: "#F59E0B",
        crimson: "#CE1126",
        scarlet: "#E11D37",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
