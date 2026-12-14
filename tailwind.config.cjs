/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      opacity: {
        15: "0.15",
        35: "0.35",
        45: "0.45",
        85: "0.85",
      },
      colors: {
        space: {
          950: "#050816",
          900: "#090f24",
          800: "#111a38",
          700: "#1a274d",
        },
        nebula: {
          cyan: "#38bdf8",
          violet: "#818cf8",
          amber: "#f59e0b",
          emerald: "#34d399",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        thruster: {
          "0%, 100%": { transform: "scaleY(0.85)", opacity: "0.85" },
          "50%": { transform: "scaleY(1.25)", opacity: "1" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.9)" },
          "50%": { opacity: "0.95", transform: "scale(1.15)" },
        },
        orbitSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        thruster: "thruster 0.28s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        "orbit-slow": "orbitSpin 26s linear infinite",
        "orbit-reverse": "orbitSpin 38s linear infinite reverse",
      },
      boxShadow: {
        hud: "0 0 0 1px rgba(56, 189, 248, 0.16), 0 18px 45px -18px rgba(2, 6, 23, 0.85)",
        "glow-cyan": "0 0 24px rgba(56, 189, 248, 0.35)",
        "glow-amber": "0 0 20px rgba(245, 158, 11, 0.45)",
      },
    },
  },
  plugins: [],
};
