/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#08111f",
        aurora: {
          50: "#eef9ff",
          100: "#d9f1ff",
          300: "#81dbff",
          400: "#47c6ff",
          500: "#19a7ff",
          600: "#0077ff",
        },
        coral: {
          300: "#ffab8f",
          400: "#ff8a65",
          500: "#ff6b5f",
        },
        gold: {
          300: "#ffd86f",
          400: "#f6c25b",
          500: "#e7a83b",
        },
        mint: {
          300: "#6df0c2",
          400: "#32d7a2",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 80px rgba(32, 189, 255, 0.25)",
        glass: "0 16px 60px rgba(15, 23, 42, 0.18)",
        soft: "0 18px 45px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
      },
      animation: {
        "float-slow": "float 10s ease-in-out infinite",
        "float-delay": "float 12s ease-in-out infinite 1.2s",
        shimmer: "shimmer 1.8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
