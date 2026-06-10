import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#114A9F",
          dark: "#0D3A7D",
          light: "#1A5BB8",
        },
        secondary: {
          DEFAULT: "#1DA1F2",
          light: "#4DB8F5",
        },
        background: "#F7FAFF",
        surface: "#FFFFFF",
        text: {
          DEFAULT: "#23395D",
          muted: "#5A7294",
        },
        border: "#DCE6F2",
        success: "#28A745",
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(17, 74, 159, 0.08)",
        soft: "0 2px 12px rgba(35, 57, 93, 0.06)",
        glow: "0 8px 32px rgba(17, 74, 159, 0.18)",
        "glow-lg": "0 16px 48px rgba(17, 74, 159, 0.22)",
        glass: "0 8px 32px rgba(17, 74, 159, 0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        lift: "0 12px 40px rgba(17, 74, 159, 0.14)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.5rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        shimmer: "shimmer 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "200% center" },
          "50%": { backgroundPosition: "-200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #114A9F 0%, #1DA1F2 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, rgba(17,74,159,0.08) 0%, rgba(29,161,242,0.12) 100%)",
        "gradient-radial-brand":
          "radial-gradient(ellipse at top, rgba(29,161,242,0.15) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
