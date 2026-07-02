import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta GameOn. Ojo: no usar "base" como nombre, choca con la utilidad text-base.
        ink: "#000000",
        night: "#0B0B0F", // fondo de la app
        panel: "#1A1A22", // tarjetas, inputs
        panel2: "#22222C",
        hair: "#2A2A36", // bordes finos
        neon: "#39FF14", // acento (CTAs, estados activos)
        "neon-dim": "#2BC70F",
        foreground: "#EDEDEF",
        muted: "#8A8A99",
      },
      fontFamily: {
        sans: ["var(--font-space)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        // Fuentes de marca
        display: ["var(--font-display)", "var(--font-space)", "sans-serif"],
        accent: ["var(--font-accent)", "var(--font-space)", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(57,255,20,0.35), 0 0 24px rgba(57,255,20,0.25)",
        "neon-sm": "0 0 12px rgba(57,255,20,0.30)",
      },
      borderRadius: {
        card: "0.625rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-neon": {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "pulse-neon": "pulse-neon 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
