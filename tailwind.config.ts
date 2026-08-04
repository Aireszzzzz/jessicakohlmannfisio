import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        white: {
          DEFAULT: "#FFFFFF",
          pure: "#FFFFFF",
          mineral: "#F8F7FA",
        },
        mist: "#EEE9F3",
        lavender: "#D3C4DE",
        purple: {
          mid: "#79558D",
          DEFAULT: "#5A356D",
          deep: "#35213F",
        },
        graphite: "#29262C",
        stone: "#A8A4AB",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1360px",
      },
      backgroundImage: {
        "prism-fade": "linear-gradient(135deg, rgba(53,33,63,0.85) 0%, rgba(211,196,222,0.35) 100%)",
        "mineral-fade": "radial-gradient(120% 120% at 20% 10%, #F8F7FA 0%, #EEE9F3 55%, #D3C4DE 100%)",
      },
      boxShadow: {
        facet: "0 20px 60px -20px rgba(53,33,63,0.35)",
        soft: "0 10px 40px -12px rgba(41,38,44,0.15)",
      },
      transitionTimingFunction: {
        prism: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        shimmer: "shimmer 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
