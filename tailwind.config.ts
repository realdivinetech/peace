import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FDF3F7",
        ivory: "#FBE8F0",
        gold: {
          DEFAULT: "#A80090",
          soft: "#F3B9D8",
          deep: "#7C0068",
        },
        purple: {
          50: "#FEF5FB",
          100: "#FCE4F3",
          200: "#F9CFE8",
          300: "#F3A8D3",
          400: "#E66FBA",
          500: "#D1339F",
          600: "#A80090",
          700: "#870074",
          800: "#6B005C",
          900: "#520047",
          950: "#330029",
        },
        lavender: {
          DEFAULT: "#F9D4EC",
          soft: "#FCE9F5",
          deep: "#F2A9DA",
        },
        lilac: {
          DEFAULT: "#F5C2E4",
          soft: "#FADCF0",
        },
        wine: "#5C0050",
        ink: "#2B0023",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Inter",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: [
          "ui-serif",
          "Georgia",
          "Cormorant Garamond",
          "Playfair Display",
          "Times New Roman",
          "serif",
        ],
        handwritten: [
          "ui-rounded",
          "Segoe Script",
          "Bradley Hand",
          "cursive",
        ],
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(82, 0, 71, 0.25)",
        romantic: "0 20px 60px -20px rgba(135, 0, 116, 0.4)",
        glow: "0 0 40px rgba(168, 0, 144, 0.18)",
        card: "0 4px 24px -8px rgba(82, 0, 71, 0.18)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(3deg)" },
        },
        floatAlt: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(-4deg)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-alt": "floatAlt 9s ease-in-out infinite",
        sparkle: "sparkle 2.8s ease-in-out infinite",
        "fade-up": "fadeUp 0.9s ease-out both",
        shimmer: "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "purple-gradient":
          "linear-gradient(135deg, #330029 0%, #6B005C 40%, #870074 75%, #A80090 100%)",
        "soft-gradient":
          "radial-gradient(1200px 600px at 10% -10%, rgba(230, 111, 186, 0.35), transparent 60%), radial-gradient(900px 500px at 110% 10%, rgba(243, 185, 216, 0.4), transparent 55%), linear-gradient(180deg, #FDF3F7 0%, #FCE7F4 100%)",
        "night-gradient":
          "radial-gradient(900px 600px at 50% 0%, rgba(230, 111, 186, 0.25), transparent 60%), linear-gradient(180deg, #330029 0%, #520047 55%, #6B005C 100%)",
      },
      letterSpacing: {
        romantic: "0.14em",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
