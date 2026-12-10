import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B0F14",
        charcoal: "#141416",
        surface: "#131A22",
        surfaceAlt: "#18212C",
        border: "#22303C",
        ink: "#E8EEF4",
        muted: "#8FA3B5",
        parchment: "#F5F1E8",
        brass: "#C8963E",
        pitch: "#1F7A3D",
        emeraldAccent: "#22C55E",
        cobalt: "#3B82F6",
        amberWarn: "#F59E0B",
        crimson: "#EF4444",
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
