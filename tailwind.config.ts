import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        "card-strong": "rgb(var(--card-strong) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(37, 99, 235, 0.18)",
        glowStrong: "0 28px 100px rgba(34, 211, 238, 0.22)",
        soft: "0 24px 80px rgba(7, 17, 31, 0.12)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(34, 211, 238, 0.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.16), transparent 26%), linear-gradient(180deg, rgba(255, 255, 255, 0.52), rgba(255, 255, 255, 0))",
        "hero-gradient-dark":
          "radial-gradient(circle at top left, rgba(34, 211, 238, 0.16), transparent 28%), radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.2), transparent 26%), linear-gradient(180deg, rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.16))"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.03)" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4.5s ease-in-out infinite",
        shimmer: "pulseGlow 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
