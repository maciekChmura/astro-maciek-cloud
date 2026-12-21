import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://maciek.cloud",
  // Astro 7 defaults to "jsx", which drops whitespace between inline elements.
  compressHTML: true,
  integrations: [mdx(), sitemap()],
  redirects: {
    "/projects": "/software",
  },
  vite: {
    build: {
      // Astro builds CSS for "esnext", which strips vendor prefixes such as
      // -webkit-backdrop-filter (needed by Safari before 18). Keep Vite's baseline.
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
});
