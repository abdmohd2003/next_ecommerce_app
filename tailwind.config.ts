// tailwind.config.ts
// Configuration file for Tailwind CSS. This tells Tailwind which files to
// scan for class names and adds some custom theme values such as fonts,
// colors, and shadows. Beginners generally don't need to modify this
// frequently, but it's useful to know where the design tokens live.

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // tell Tailwind to look in our app and components folders for class names
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // custom font families are set using CSS variables injected by next/font
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      // brand colors that can be referenced using `text-brand-500` etc.
      colors: {
        brand: {
          50: "#fef7ee",
          100: "#fdedd6",
          200: "#f9d7ad",
          300: "#f4b978",
          400: "#ee9242",
          500: "#ea751e",
          600: "#db5b14",
          700: "#b54412",
          800: "#903717",
          900: "#742f16",
          950: "#3f1609",
        },
        slate: {
          850: "#172033",
          950: "#0c1222",
        },
      },
      // shadows used by cards in the UI
      boxShadow: {
        card: "0 4px 24px -4px rgba(0,0,0,0.08), 0 8px 16px -6px rgba(0,0,0,0.04)",
        "card-hover":
          "0 20px 40px -12px rgba(0,0,0,0.12), 0 8px 16px -6px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
