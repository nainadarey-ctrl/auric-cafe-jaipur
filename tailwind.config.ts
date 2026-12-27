/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#080808",
          950: "#080808",
          900: "#0E0E0E",
          850: "#111111",
          800: "#171717",
          700: "#222222",
        },
        gold: {
          DEFAULT: "#C6A15B",
          antique: "#C6A15B",
          champagne: "#E5C991",
          muted: "#8F7547",
          deep: "#5C4B2C",
        },
        ivory: {
          DEFAULT: "#F5F0E8",
          muted: "#A6A098",
          dim: "#6F6A63",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        script: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
      },
      letterSpacing: {
        luxury: "0.28em",
        editorial: "0.18em",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #8F7547 0%, #C6A15B 42%, #E5C991 58%, #C6A15B 76%, #8F7547 100%)",
        "gold-hairline":
          "linear-gradient(90deg, rgba(198,161,91,0) 0%, rgba(198,161,91,0.55) 50%, rgba(198,161,91,0) 100%)",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        "scroll-line": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        "scroll-line": "scroll-line 2.4s cubic-bezier(0.76, 0, 0.24, 1) infinite",
      },
    },
  },
  plugins: [],
};
