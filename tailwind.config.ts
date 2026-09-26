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
        cream: "#FBF7F2",
        ivory: "#F5EEE6",
        gold: {
          DEFAULT: "#C9A961",
          soft: "#E2CFA0",
          deep: "#A88A47",
        },
        purple: {
          50: "#FAF7FF",
          100: "#F1EBFD",
          200: "#E4D8FB",
          300: "#CFBAF6",
          400: "#B192ED",
          500: "#8E65E0",
          600: "#6E43C9",
          700: "#5531A3",
          800: "#3E2278",
          900: "#2A1654",
          950: "#180B34",
        },
        lavender: {
          DEFAULT: "#E0D2FB",
          soft: "#EDE5FB",
          deep: "#BFA9F5",
        },
        lilac: {
          DEFAULT: "#C8B6EA",
          soft: "#DCCFEF",
        },
        wine: "#4A1942",
        ink: "#1A0F2E",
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
        soft: "0 10px 40px -15px rgba(42, 22, 84, 0.25)",
        romantic: "0 20px 60px -20px rgba(85, 49, 163, 0.4)",
        glow: "0 0 40px rgba(201, 169, 97, 0.18)",
        card: "0 4px 24px -8px rgba(42, 22, 84, 0.18)",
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
          "linear-gradient(135deg, #2A1654 0%, #3E2278 40%, #5531A3 75%, #6E43C9 100%)",
        "soft-gradient":
          "radial-gradient(1200px 600px at 10% -10%, rgba(177, 146, 237, 0.35), transparent 60%), radial-gradient(900px 500px at 110% 10%, rgba(226, 207, 160, 0.25), transparent 55%), linear-gradient(180deg, #FBF7F2 0%, #F1EBFD 100%)",
        "night-gradient":
          "radial-gradient(900px 600px at 50% 0%, rgba(177, 146, 237, 0.25), transparent 60%), linear-gradient(180deg, #180B34 0%, #2A1654 55%, #3E2278 100%)",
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
