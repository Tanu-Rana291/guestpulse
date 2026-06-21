/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trishul Eco-Homestays palette — forest + clay + sand
        forest: {
          DEFAULT: "#2D4A3E",
          dark: "#1C3128",
        },
        clay: {
          DEFAULT: "#C97B4A",
          dark: "#A8623A",
        },
        sand: {
          DEFAULT: "#F0E6D2",
          dark: "#231F1A",
        },
        sage: "#8AA888",
        charcoal: "#2B2B28",
        positive: "#4F7942",
        negative: "#B5533C",
        neutral: "#B8924A",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
