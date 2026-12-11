import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        walnut: { DEFAULT: "#3B2A1E", 900: "#2A1D14", 700: "#4E3829", 500: "#6B5140" },
        honey: { DEFAULT: "#C8924A", dark: "#8A5A1E", light: "#E0B677" },
        cream: { DEFAULT: "#F4EDE1", 200: "#EBE1D0", 300: "#DDD0BA" },
        charcoal: { DEFAULT: "#1C1A17", soft: "#2B2824" },
        blueprint: { DEFAULT: "#2F4A6B", deep: "#223750", light: "#8FA9C8" },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { measure: "0.18em" },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        sheen: { "0%": { transform: "translateX(-120%) skewX(-18deg)" }, "100%": { transform: "translateX(220%) skewX(-18deg)" } },
        pulseRing: { "0%": { transform: "scale(0.6)", opacity: "0.8" }, "100%": { transform: "scale(2.4)", opacity: "0" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        sheen: "sheen 1.1s ease-out",
        pulseRing: "pulseRing 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
