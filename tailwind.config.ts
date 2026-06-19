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
        // Brand colors - Nigerian Green & Presidential Gold
        primary: {
          50:  "#e6fff2",
          100: "#b3ffe0",
          200: "#66ffbf",
          300: "#1aff9e",
          400: "#00e07d",
          500: "#00C864",  // Main brand green
          600: "#00a050",
          700: "#007a3d",
          800: "#005229",
          900: "#002b15",
          DEFAULT: "#00C864",
        },
        gold: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#F5A623",  // Presidential gold
          600: "#d4891a",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          DEFAULT: "#F5A623",
        },
        navy: {
          50:  "#f0f6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#1E40AF",
          700: "#112035",  // Card surface elevated
          800: "#0A1628",  // Card surface
          900: "#050D1B",  // Deep background
          950: "#020810",  // Deepest background
          DEFAULT: "#0A1628",
        },
        cyan: {
          DEFAULT: "#06B6D4",
          light: "#22D3EE",
          dark: "#0891B2",
        },
        danger: "#EF4444",
        warning: "#F59E0B",
        success: "#10B981",
        info: "#06B6D4",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #020810 0%, #050D1B 40%, #0A1628 70%, #050D1B 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(0,200,100,0.06) 0%, rgba(6,182,212,0.04) 100%)",
        "green-glow": "linear-gradient(135deg, #00C864 0%, #00A0FF 100%)",
        "gold-gradient": "linear-gradient(135deg, #F5A623 0%, #FF6B35 100%)",
        "danger-gradient": "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
        "surface-gradient": "linear-gradient(180deg, #0A1628 0%, #112035 100%)",
      },
      boxShadow: {
        "green-glow": "0 0 30px rgba(0,200,100,0.3), 0 4px 20px rgba(0,0,0,0.5)",
        "green-sm": "0 0 15px rgba(0,200,100,0.2)",
        "gold-glow": "0 0 25px rgba(245,166,35,0.35)",
        "card": "0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.3)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,200,100,0.1)",
        "inner-green": "inset 0 1px 0 rgba(0,200,100,0.15)",
        "modal": "0 25px 60px rgba(0,0,0,0.6), 0 0 40px rgba(0,200,100,0.08)",
      },
      animation: {
        "pulse-green": "pulseGreen 2s ease-in-out infinite",
        "pulse-red": "pulseRed 1.5s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "slide-in": "slideIn 0.3s ease-out",
        "fade-in": "fadeIn 0.4s ease-out",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "count-up": "countUp 1s ease-out",
      },
      keyframes: {
        pulseGreen: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0,200,100,0.4)" },
          "50%": { boxShadow: "0 0 0 10px rgba(0,200,100,0)" },
        },
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(239,68,68,0.5)" },
          "50%": { boxShadow: "0 0 0 8px rgba(239,68,68,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        slideIn: {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cal Sans", "Inter", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
