import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#091424",
          900: "#10233F", // Primary Deep Navy
          800: "#183259",
          700: "#224478",
          600: "#315e9e",
        },
        gold: {
          300: "#E6C687",
          400: "#D7AE5B",
          500: "#C99A3B", // Luxury Gold
          600: "#A97F29",
          700: "#8A641D",
        },
        cream: {
          50: "#FCFAF7",
          100: "#F7F5F0", // Light Cream
          200: "#EDE8DF",
        },
        charcoal: {
          900: "#141414",
          800: "#1C1C1C", // Dark Charcoal
          700: "#2C2C2C",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #DFBA69 0%, #C99A3B 50%, #9F7423 100%)",
        "gold-gradient-soft": "linear-gradient(135deg, rgba(201,154,59,0.15) 0%, rgba(201,154,59,0.05) 100%)",
        "navy-radial": "radial-gradient(ellipse at center, #183259 0%, #10233F 70%, #091424 100%)",
        "luxury-dark": "linear-gradient(180deg, #10233F 0%, #091424 100%)",
      },
      boxShadow: {
        "gold-glow": "0 0 25px -5px rgba(201, 154, 59, 0.35)",
        "luxury-card": "0 20px 40px -15px rgba(16, 35, 63, 0.08)",
        "luxury-hover": "0 25px 50px -12px rgba(16, 35, 63, 0.15)",
        "dark-card": "0 20px 40px -15px rgba(0, 0, 0, 0.5)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
