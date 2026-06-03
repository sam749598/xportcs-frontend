import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // ── Core brand palette ──────────────────────────
        navy: {
          50:  "#eef1f8",
          100: "#d5dcee",
          200: "#aab8dd",
          300: "#7a90c8",
          400: "#5168b0",
          500: "#3a4e96",
          600: "#1e2d6b",
          700: "#152050",
          800: "#0e1638",
          900: "#080e24",
          950: "#040810",
        },
        gold: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#e8a020",
          600: "#d48512",
          700: "#b56a09",
          800: "#92510a",
          900: "#78410d",
        },
        cream: {
          50:  "#fdfcf8",
          100: "#f8f5ec",
          200: "#f0ebd8",
          300: "#e5ddc0",
          400: "#d4c898",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body:    ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono:    ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(2.5rem,6vw,4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-xl":  ["clamp(2rem,4.5vw,3.5rem)",  { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-lg":  ["clamp(1.75rem,3.5vw,2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-md":  ["clamp(1.5rem,2.5vw,2rem)",  { lineHeight: "1.15" }],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
        "diagonal-lines": "repeating-linear-gradient(135deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px)",
        "hero-gradient":  "linear-gradient(135deg, #080e24 0%, #0e1638 40%, #152050 70%, #1e2d6b 100%)",
        "gold-shimmer":   "linear-gradient(90deg, #e8a020, #fbbf24, #fcd34d, #fbbf24, #e8a020)",
        "section-fade":   "linear-gradient(180deg, transparent 0%, rgba(8,14,36,0.03) 100%)",
      },
      boxShadow: {
        "gold":    "0 0 0 1px rgba(232,160,32,0.3), 0 4px 24px rgba(232,160,32,0.12)",
        "navy":    "0 4px 40px rgba(8,14,36,0.25)",
        "card":    "0 1px 3px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.06)",
        "card-hover": "0 2px 8px rgba(0,0,0,0.1), 0 16px 48px rgba(0,0,0,0.1)",
        "glow-gold": "0 0 40px rgba(232,160,32,0.2)",
      },
      animation: {
        "fade-up":      "fadeUp 0.6s ease forwards",
        "fade-in":      "fadeIn 0.5s ease forwards",
        "shimmer":      "shimmer 3s linear infinite",
        "float":        "float 6s ease-in-out infinite",
        "pulse-gold":   "pulseGold 2s ease-in-out infinite",
        "slide-in-left":"slideInLeft 0.5s ease forwards",
      },
      keyframes: {
        fadeUp:      { "0%": { opacity: "0", transform: "translateY(24px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn:      { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        shimmer:     { "0%": { backgroundPosition: "200% center" }, "100%": { backgroundPosition: "-200% center" } },
        float:       { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        pulseGold:   { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.6" } },
        slideInLeft: { "0%": { opacity: "0", transform: "translateX(-24px)" }, "100%": { opacity: "1", transform: "translateX(0)" } },
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
