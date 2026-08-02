/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#07110f",
        graphite: "#111827",
        steel: "#43515f",
        ivory: "#f7f4ed",
        pearl: "#fbfaf6",
        gold: "#b99252",
        copper: "#9f6a40",
        emerald: "#0b5c4a",
        frost: "rgba(255,255,255,.72)",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(12, 45, 38, .18)",
        panel: "0 18px 60px rgba(7, 17, 15, .12)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: ".35", transform: "scaleX(.82)" },
          "50%": { opacity: "1", transform: "scaleX(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        ticker: "ticker 22s linear infinite",
        pulseLine: "pulseLine 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
