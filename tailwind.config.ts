import type { Config } from "tailwindcss";

/**
 * Tailwind v4 : chargé via `@config` dans `src/styles/global.css`.
 * Palette (papier, noyer, chêne, encre, info, danger) : variables dans `@theme` du même fichier.
 */
export default {
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    extend: {
      fontFamily: {
        display: [
          "Castoro",
          "ui-serif",
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
        sans: ["Gentium Book Plus", "ui-serif", "Georgia", "serif"],
        ui: ["Alegreya Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
} satisfies Config;
