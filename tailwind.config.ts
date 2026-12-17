import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/features/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-bg-muted-rgb) / <alpha-value>)",
        elevated: "rgb(var(--color-bg-elevated-rgb) / <alpha-value>)",
        border: "var(--color-border)",
        "border-hover": "var(--color-border-hover)",
        ink: "rgb(var(--color-text-rgb) / <alpha-value>)",
        secondary: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        "accent-hover": "rgb(var(--color-accent-hover-rgb) / <alpha-value>)",
        "accent-soft": "rgb(var(--color-accent-soft-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter-vi)",
          "var(--font-inter)",
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans Thai",
          "Leelawadee UI",
          "Thonburi",
          "Tahoma",
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "var(--container)",
        matrix: "var(--matrix)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        float: "var(--shadow-float)",
      },
      spacing: {
        section: "var(--section-y)",
      },
      backdropBlur: {
        header: "var(--header-blur)",
      },
      transitionDuration: {
        ui: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;
