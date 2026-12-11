/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        body: ["Manrope", "sans-serif"]
      },
      colors: {
        ivory: "var(--color-ivory)",
        "warm-white": "var(--color-warm-white)",
        blush: "var(--color-soft-blush)",
        petal: "var(--color-petal)",
        terracotta: "var(--color-terracotta)",
        wine: "var(--color-wine)",
        cocoa: "var(--color-cocoa)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)"
      }
    }
  },
  plugins: []
};
