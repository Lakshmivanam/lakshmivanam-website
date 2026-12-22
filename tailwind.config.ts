import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#223629",
          deep: "#18271D",
          moss: "#344E3D",
          sage: "#5E7565",
          mist: "#E7EEE8",
        },
        terracotta: {
          DEFAULT: "#9E4735",
          deep: "#7E3526",
          soft: "#F4E5DF",
        },
        plaster: {
          DEFAULT: "#F6F1E7",
          warm: "#EDE4D4",
          sand: "#E2D7C3",
          stone: "#CFC2AC",
        },
        ink: {
          DEFAULT: "#23201C",
          muted: "#584F45",
          subtle: "#73695E",
        },
        amber: {
          lantern: "#C88A3B",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 40px -18px rgba(24, 39, 29, 0.18)",
        card: "0 10px 30px -16px rgba(35, 32, 28, 0.16)",
      },
      borderRadius: {
        card: "1.125rem",
      },
    },
  },
  plugins: [],
};

export default config;
