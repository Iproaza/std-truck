/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        toastIn: { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        popIn: { from: { opacity: 0, transform: "scale(.96) translateY(6px)" }, to: { opacity: 1, transform: "scale(1) translateY(0)" } },
      },
      animation: {
        toastIn: "toastIn .25s ease-out",
        fadeIn: "fadeIn .15s ease-out",
        popIn: "popIn .18s ease-out",
      },
    },
  },
  plugins: [],
};
