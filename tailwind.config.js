/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        romantic: {
          pink: "#ffe4e6",
          pastel: "#fce7f3",
          deep: "#fb7185",
          red: "#e11d48",
          glow: "#ff4d6d",
          gold: "#e2a89c",
        },
      },
      fontFamily: {
        cursive: ['"Great Vibes"', "cursive"],
        serif: ['"Playfair Display"', "serif"],
        modern: ["Inter", "sans-serif"],
      },
      animation: {
        heartbeat: "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
