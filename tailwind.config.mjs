import defaultTheme from "tailwindcss/defaultTheme";

// Colors come from CSS variables in src/styles/global.css, so light and dark
// themes swap in one place.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      colors: {
        paper: v("paper"),
        raised: v("raised"),
        ink: v("ink"),
        "ink-soft": v("ink-soft"),
        muted: v("muted"),
        hairline: v("hairline"),
        accent: v("accent"),
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ["Space Grotesk", ...defaultTheme.fontFamily.sans],
        mono: ["JetBrains Mono", ...defaultTheme.fontFamily.mono],
      },
      maxWidth: {
        sheet: "1200px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
